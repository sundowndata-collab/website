// Backups for the Sundown quote desk.
// GET            full export of quotes, leads, suppliers and spend as one JSON file.
// GET ?snap=1    also saves that export to backups/YYYY-MM-DD.json and keeps the newest 12.
// GET ?list=1    lists the saved snapshots.
// Allowed: the owner signed in, the weekly Vercel cron (Authorization: Bearer CRON_SECRET),
// or the Google Drive script (x-backup-key header matching BACKUP_KEY).
import { put, list, get, del } from '@vercel/blob';
import { who } from './_auth.js';

const DIRS = { quotes: 'quotes/', leads: 'leads/', suppliers: 'suppliers/', spend: 'spend/' };
const KEEP = 12;
const json = (body, status, extra) => new Response(JSON.stringify(body), {
  status: status || 200,
  headers: Object.assign({ 'content-type': 'application/json; charset=utf-8', 'cache-control': 'private, no-store', 'x-robots-tag': 'noindex' }, extra || {})
});
function same(a, b) { a = String(a); b = String(b); if (!a || a.length !== b.length) return false; let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0; }

async function listAll(prefix) {
  let blobs = [], cursor;
  do {
    const page = await list({ prefix, limit: 1000, cursor });
    blobs = blobs.concat(page.blobs);
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  return blobs;
}
async function readOne(pathname) {
  const r = await get(pathname, { access: 'private', useCache: false });
  if (!r || r.statusCode !== 200) return null;
  return await new Response(r.stream).json();
}
async function readDir(prefix) {
  const blobs = await listAll(prefix), out = [];
  for (let i = 0; i < blobs.length; i += 40) {
    const part = await Promise.all(blobs.slice(i, i + 40).map(b => readOne(b.pathname).catch(() => null)));
    part.forEach(x => { if (x) out.push(x); });
  }
  return out;
}
async function exportAll() {
  const data = {};
  for (const k of Object.keys(DIRS)) data[k] = await readDir(DIRS[k]);
  const counts = {};
  Object.keys(data).forEach(k => { counts[k] = data[k].length; });
  return { app: 'Sundown quote desk', version: 1, exportedAt: new Date().toISOString(), counts, ...data };
}
async function snapshots() {
  const b = await listAll('backups/');
  return b.sort((x, y) => y.pathname.localeCompare(x.pathname)).map(x => ({ name: x.pathname.slice(8), size: x.size, at: x.uploadedAt }));
}

async function handler(request) {
  const url = new URL(request.url);
  const auth = request.headers.get('authorization') || '';
  const isCron = !!process.env.CRON_SECRET && same(auth, 'Bearer ' + process.env.CRON_SECRET);
  const isKey = !!process.env.BACKUP_KEY && same(request.headers.get('x-backup-key') || '', process.env.BACKUP_KEY);
  let isOwner = false;
  if (!isCron && !isKey) { const u = await who(request); isOwner = !!u && u.role === 'owner'; }
  if (!isCron && !isKey && !isOwner) return json({ error: 'Not allowed' }, 401);

  if (url.searchParams.has('list')) return json({ snapshots: await snapshots() });

  const data = await exportAll();
  const day = data.exportedAt.slice(0, 10);
  if (url.searchParams.has('snap') || isCron) {
    await put('backups/' + day + '.json', JSON.stringify(data), { access: 'private', addRandomSuffix: false, allowOverwrite: true, contentType: 'application/json' });
    const all = await listAll('backups/');
    const old = all.sort((x, y) => y.pathname.localeCompare(x.pathname)).slice(KEEP);
    if (old.length) await del(old.map(x => x.url));
    return json({ ok: true, saved: 'backups/' + day + '.json', counts: data.counts, kept: Math.min(all.length, KEEP) });
  }
  return json(data, 200, { 'content-disposition': 'attachment; filename="sundown-backup-' + day + '.json"' });
}

export const GET = handler;
