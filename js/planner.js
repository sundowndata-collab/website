/*
 * Sundown trip planner.
 * Turns the enquiry form into three short steps with a progress bar, and builds a
 * live "Your plan" card from the answers: trip length from the dates, comfort level
 * from the budget, and the matching trip with its published starting price.
 * The form still posts to Formspree through the existing handler; this script only
 * adds steps, the card, and two hidden fields (plan_trip, plan_estimate).
 * Without JavaScript the form shows every field at once, exactly as before.
 */
(function () {
  'use strict';
  var form = document.getElementById('enquiry-form');
  if (!form || !form.querySelector('.sd-pl-step')) return;

  var TRIPS = [
    { id: 'explorer', slug: '3-day-a-adventure-the-explorer', name: 'The Explorer', kind: '3 Day Adventure', tier: 'a', len: 3, usd: 1700, days: ["Arrival and evening game drive", "Full day deep field tracking", "Morning drive and departure"] },
    { id: 'photographer', slug: '3-day-b-classic-the-photographer', name: 'The Photographer', kind: '3 Day Classic', tier: 'b', len: 3, usd: 2800, days: ["Arrival and golden hour session", "Pre dawn to dusk full day", "Final dawn session and departure"] },
    { id: 'sundowner', slug: '3-day-c-luxury-lite-the-sundowner', name: 'The Sundowner', kind: '3 Day Luxury Lite', tier: 'c', len: 3, usd: 3400, days: ["Fly in and sunset champagne", "Full day private game drive", "Morning drive and fly out"] },
    { id: 'trailblazer', slug: '5-day-a-adventure-the-trailblazer', name: 'The Trailblazer', kind: '5 Day Adventure', tier: 'a', len: 5, usd: 2600, days: ["Nairobi to Samburu", "Full day Samburu", "Samburu to Masai Mara", "Full day Masai Mara", "Morning drive and departure"] },
    { id: 'dreamcatcher', slug: '5-day-b-classic-the-dreamcatcher', name: 'The Dreamcatcher', kind: '5 Day Classic', tier: 'b', len: 5, usd: 3900, days: ["Arrival and afternoon drive", "Big cat territory focus", "River crossing and migration", "Private conservancy access", "Final drive and departure"] },
    { id: 'horizon-chaser', slug: '5-day-c-luxury-lite-the-horizon-chaser', name: 'The Horizon Chaser', kind: '5 Day Luxury Lite', tier: 'c', len: 5, usd: 4800, days: ["Arrival and orientation", "Dawn balloon flight", "Full day Mara drive", "Private conservancy", "Final drive and departure"] },
    { id: 'ultimate-kenya', slug: '7-day-a-flagship-ultimate-kenya', name: 'Ultimate Kenya', kind: '7 Day Flagship', tier: 'a', len: 7, usd: 5900, days: ["Nairobi to Amboseli", "Full day Amboseli", "Amboseli to Masai Mara", "Masai Mara big cat day", "River crossing positioning", "Private conservancy access", "Final dawn drive and departure"] },
    { id: 'voyager', slug: '7-day-b-classic-the-voyager', name: 'The Voyager', kind: '7 Day Classic', tier: 'b', len: 7, usd: 4900, days: ["Arrival and woodland zone", "Riverine corridor focus", "Open plains transition", "Big cat intensive", "Private conservancy", "Mara Triangle access", "Final drive and departure"] },
    { id: 'longlens', slug: '7-day-photography-the-long-lens', name: 'The Long Lens', kind: '7 Day Photography', tier: 'b', len: 7, usd: 4900, days: ["Arrival and woodland light", "Riverine corridor", "Open plains at golden hour", "Big cat day", "Private conservancy", "Mara Triangle", "Final dawn session and departure"] },
    { id: 'constellation', slug: '7-day-c-luxury-lite-the-constellation', name: 'The Constellation', kind: '7 Day Luxury Lite', tier: 'c', len: 7, usd: 6500, days: ["Arrival and luxury camp welcome", "Full day game drive", "Star bed night", "Post star bed and Mara Triangle", "Private conservancy", "Night drive and astronomy", "Final dawn drive and departure"] }
  ];
  var TIER_NAME = { a: 'Adventure', b: 'Classic', c: 'Luxury Lite' };
  var GROUP = { '1': 'Just you', '2': 'Two of you', '3': 'Three of you', '4': 'Four of you', '5+': 'Five or more' };
  var STEP_TITLES = ['Your trip', 'Your style', 'Where to send your plan'];
  var IMG = '/images/trip-%s-card-600.jpg';

  var steps = Array.prototype.slice.call(form.querySelectorAll('.sd-pl-step'));
  var bar = form.querySelector('.sd-pl-bar span');
  var label = form.querySelector('.sd-pl-label');
  var progress = form.querySelector('.sd-pl-progress');
  var STEP_SHORT = ['Your trip', 'Your style', 'Send plan'];
  var stepper = document.createElement('ol');
  stepper.className = 'sd-steps';
  stepper.innerHTML = STEP_SHORT.map(function (t, k) {
    return '<li data-k="' + k + '"><button type="button" tabindex="-1"><span class="sd-steps-dot" aria-hidden="true">' + (k + 1) + '</span><span class="sd-steps-t">' + t + '</span></button></li>';
  }).join('');
  if (progress) progress.insertBefore(stepper, progress.firstChild);
  var nextBtn = form.querySelector('.sd-pl-next');
  var backBtn = form.querySelector('.sd-pl-back');
  var submitBtn = document.getElementById('submit-btn');
  var btnText = document.getElementById('btn-text');
  var card = document.getElementById('sd-pl-card');
  var mini = form.querySelector('.sd-pl-mini');
  var dp = document.getElementById('date-range-picker');
  var current = 0, reached = 0;

  var params = new URLSearchParams(location.search);
  var picked = null;
  TRIPS.forEach(function (t) { if (t.id === params.get('trip')) picked = t; });

  function val(name) { var el = form.elements[name]; return el ? el.value : ''; }
  // Which Sundown page sent the visitor to this form, e.g. /trip/7-day-c-luxury-lite-the-constellation.html.
  // Lets GA4 credit trip, blog and cost pages for leads that finish on the homepage.
  function sdOrigin() {
    try {
      var r = document.referrer ? new URL(document.referrer) : null;
      if (r && /(^|\.)sundownsafari\.com$/.test(r.hostname) && r.pathname !== location.pathname) return r.pathname;
    } catch (e) {}
    return '(entry)';
  }
  window.sdOrigin = sdOrigin;
  var originField = form.elements.origin_page;
  if (originField) originField.value = sdOrigin();

  function track(name, data) {
    try { if (typeof gtag !== 'undefined') gtag('event', name, data || {}); } catch (e) {}
    try { if (typeof clarity === 'function') clarity('event', name); } catch (e) {}
  }
  function money(usd) { return window.sdFx ? window.sdFx.price(usd) : 'US$' + usd.toLocaleString('en'); }

  // ---------- working out the plan ----------
  function nights() {
    var fp = dp && dp._flatpickr;
    if (fp && fp.selectedDates.length === 2) return Math.round((fp.selectedDates[1] - fp.selectedDates[0]) / 86400000);
    return null;
  }
  function lengthFor(n) {
    if (n === null) return null;
    var days = n + 1;
    return days <= 4 ? 3 : days <= 6 ? 5 : 7;
  }
  function tierFor(budget, priority) {
    var t = { '1500-2500': 'a', '2500-4000': 'b', '4000-6000': 'c', '6000+': 'c', 'flexible': 'b' }[budget] || null;
    if (priority === 'luxury' || priority === 'honeymoon') t = 'c';
    if (priority === 'photography' && t !== 'c') t = 'b';
    return t;
  }
  function match() {
    var len = lengthFor(nights());
    var tier = tierFor(val('budget_range'), val('safari_priority'));
    if (!len && !tier) return null;
    len = len || 3; tier = tier || 'b';
    for (var i = 0; i < TRIPS.length; i++) if (TRIPS[i].len === len && TRIPS[i].tier === tier) return TRIPS[i];
    return null;
  }
  function reason(t) {
    var bits = [];
    var n = nights();
    if (n !== null) bits.push('your ' + (n + 1) + ' days');
    var b = val('budget_range');
    if (b) bits.push(b === 'flexible' ? 'a flexible budget' : 'a ' + TIER_NAME[t.tier] + ' budget');
    var p = { big_cats: 'big cats', photography: 'photography', migration: 'the migration', luxury: 'comfort', honeymoon: 'a romantic trip', family: 'a family trip', first_time: 'a first safari' }[val('safari_priority')];
    if (p) bits.push(p);
    if (!bits.length) return '';
    return 'Matched to ' + (bits.length > 1 ? bits.slice(0, -1).join(', ') + ' and ' + bits[bits.length - 1] : bits[0]) + '.';
  }

  // ---------- drawing the card ----------
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function render() {
    var suggested = match();
    var t = picked || suggested;
    var n = nights();
    var hidTrip = form.elements.plan_trip, hidEst = form.elements.plan_estimate;
    if (!t) {
      card.innerHTML = '<p class="sd-pl-card-kicker">Your plan, free</p>' +
        '<figure class="sd-pl-photo"><picture style="display:contents"><source type="image/webp" srcset="/images/strip-lions-vehicle-600.webp"><img src="/images/strip-lions-vehicle-600.jpg" alt="Lions a few metres from a Sundown Land Cruiser" width="600" height="450"></picture><figcaption>Builds as you answer</figcaption></figure>' +
        '<p class="sd-pl-empty-h" style="font-family:\'Playfair Display\',Georgia,serif;font-size:21px;font-weight:800;color:#fff;margin:0 0 4px">Here is what you get</p>' +
        '<ul class="sd-pl-promise">' +
        '<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg><span>A day by day draft itinerary matched to your dates</span></li>' +
        '<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg><span>A straight price with park fees included</span></li>' +
        '<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg><span>Your price held for 30 days, no deposit to ask</span></li>' +
        '<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg><span>A real person in Nairobi replying within 2 hours</span></li>' +
        '</ul>' +
        '<div class="sd-pl-proof"><p>Thanks to him, I got to see the Big Five for the very first time.</p><span>Doreen L., on her guide Omar. Google review, rated 4.9 by 16 guests</span></div>';
      mini.hidden = true; hidTrip.value = ''; hidEst.value = '';
      return;
    }
    var lenText = n !== null ? (n + 1) + ' days, ' + n + (n === 1 ? ' night' : ' nights') : t.len + ' days';
    var more = t.days.length > 3 ? '<li class="sd-pl-more">and ' + (t.days.length - 3) + ' more days</li>' : '';
    var alt = (picked && suggested && suggested.id !== picked.id)
      ? '<p class="sd-pl-alt">Your answers also suit <a href="/trip/' + suggested.slug + '.html" target="_blank" rel="noopener">' + esc(suggested.name) + '</a>, from ' + money(suggested.usd) + '. We can quote both.</p>' : '';
    card.innerHTML =
      '<p class="sd-pl-card-kicker">' + (picked ? 'The trip you picked' : 'Your matched trip') + '</p>' +
      '<figure class="sd-pl-photo"><img src="' + IMG.replace('%s', t.id === 'longlens' ? 'photographer' : t.id) + '" alt="' + esc(t.name) + ' safari" width="600" height="375"><figcaption>' + esc(t.kind) + '</figcaption></figure>' +
      '<h3 class="sd-pl-name">' + esc(t.name) + '</h3>' +
      (picked ? '' : '<p class="sd-pl-why">' + esc(reason(t)) + '</p>') +
      '<dl class="sd-pl-facts"><div><dt>Length</dt><dd>' + lenText + '</dd></div>' +
      '<div><dt>Travellers</dt><dd>' + (GROUP[val('group_size')] || 'Any group size') + '</dd></div>' +
      '<div><dt>Style</dt><dd>' + TIER_NAME[t.tier] + '</dd></div></dl>' +
      '<p class="sd-pl-price"><span>From</span> <b>' + money(t.usd) + '</b> <span>per person</span></p>' +
      '<ol class="sd-pl-days">' + t.days.slice(0, 3).map(function (d, i) { return '<li><span>Day ' + (i + 1) + '</span>' + esc(d) + '</li>'; }).join('') + more + '</ol>' +
      alt +
      '<p class="sd-pl-note">A guide price. Your exact quote follows within 24 hours, based on your dates and group, and is invoiced in US dollars.</p>';
    mini.hidden = false;
    mini.innerHTML = '<img src="' + IMG.replace('%s', t.id === 'longlens' ? 'photographer' : t.id) + '" alt="" width="64" height="40"><span><b>' + esc(t.name) + '</b> from ' + money(t.usd) + ' per person</span>';
    hidTrip.value = t.name + ' (' + t.kind + ')' + (picked ? ', picked on the trip page' : ', matched by the planner');
    hidEst.value = 'From US$' + t.usd.toLocaleString('en') + ' per person' + (window.sdFx && window.sdFx.code !== 'USD' ? ', shown to guest as ' + money(t.usd) : '');
  }

  // ---------- live progress ----------
  // Starts at 10 percent so nobody begins at zero; each answer adds its share.
  var WEIGHTS = { travel_dates: 20, group_size: 15, budget_range: 15, safari_priority: 5, full_name: 15, email: 15, whatsapp: 5 };
  var pctNow = 10;
  function filled(name) {
    var el = form.elements[name]; if (!el) return false;
    var v = (el.value || '').trim();
    if (name === 'travel_dates') return v.length > 0;
    if (name === 'email') return /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(v);
    if (name === 'whatsapp') return v.replace(/\D/g, '').length >= 7;
    if (name === 'full_name') return v.length >= 2;
    return v.length > 0;
  }
  function percent() {
    var p = 10;
    for (var k in WEIGHTS) if (filled(k)) p += WEIGHTS[k];
    return Math.min(100, p);
  }
  function hint(p) {
    if (p >= 100) return 'All set. Send it and your plan is on its way.';
    var need = [];
    if (!filled('travel_dates')) need.push('your dates');
    if (!filled('group_size')) need.push('who is coming');
    if (!filled('budget_range')) need.push('your budget');
    if (!filled('full_name')) need.push('your name');
    if (!filled('email')) need.push('your email');
    if (!need.length) return filled('whatsapp') ? 'Nearly there. Tell us what would make it special for the full 100%.' : 'Ready to send. Add your WhatsApp for a faster reply and the full 100%.';
    if (p < 40) return 'Good start. Next: ' + need[0] + '.';
    if (p < 70) return 'Halfway there. Still to go: ' + need.join(', ') + '.';
    return 'Almost done. Just ' + need.join(' and ') + ' left.';
  }
  var pctEl = form.querySelector('.sd-pl-pct');
  var hintEl = form.querySelector('.sd-pl-hint');
  function updateProgress() {
    var target = percent();
    bar.style.width = target + '%';
    ['travel_dates', 'group_size', 'budget_range', 'safari_priority', 'full_name', 'email', 'whatsapp', 'referral_source', 'additional_notes'].forEach(function (n) {
      var el = form.elements[n]; if (!el) return;
      var lab = el.parentNode.querySelector('label');
      if (lab) lab.classList.toggle('is-ok', n === 'referral_source' || n === 'additional_notes' ? !!(el.value || '').trim() : filled(n));
    });
    if (hintEl) hintEl.textContent = hint(target);
    if (!pctEl) return;
    form.querySelector('.sd-pl-bar').setAttribute('aria-valuenow', target);
    // count the number up or down so the change is felt
    var from = pctNow; pctNow = target;
    if (from === target) { pctEl.textContent = target + '% complete'; return; }
    var t0 = null;
    function tick(ts) {
      if (t0 === null) t0 = ts;
      var k = Math.min(1, (ts - t0) / 450);
      pctEl.textContent = Math.round(from + (target - from) * k) + '% complete';
      if (k < 1 && pctNow === target) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    pctEl.classList.toggle('is-done', target >= 100);
  }

  // ---------- group size as one tap chips (the select stays for the form post) ----------
  var groupSel = form.elements.group_size;
  var chips = form.querySelector('.sd-chips');
  var chipErrEl = form.querySelector('.sd-chips-err');
  function chipErr(on) {
    if (!chips) return;
    chips.classList.toggle('is-err', on);
    if (chipErrEl) chipErrEl.hidden = !on;
  }
  function sync() {
    if (!chips) return;
    Array.prototype.forEach.call(chips.querySelectorAll('button'), function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-v') === groupSel.value ? 'true' : 'false');
    });
  }
  if (chips && groupSel) {
    chips.hidden = false;
    groupSel.classList.add('sd-sr');
    groupSel.setAttribute('tabindex', '-1');
    groupSel.setAttribute('aria-hidden', 'true');
    chips.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      groupSel.value = b.getAttribute('data-v');
      groupSel.dispatchEvent(new Event('change', { bubbles: true }));
      sync(); chipErr(false); start();
      track('form_group_pick', { group_size: groupSel.value });
    });
  }

  // ---------- every other choice as tap cards and pills (the selects stay for the post) ----------
  var TIER_NOTE = { Adventure: 'Value camps, active days', Classic: 'Comfortable lodges', 'Luxury Lite': 'Luxury tented camps', 'Full Luxury': 'The finest lodges' };
  var OPTS = [
    { name: 'budget_range', variant: 'cards' },
    { name: 'safari_priority', variant: 'pills' },
    { name: 'referral_source', variant: 'pills sd-opts-sm' }
  ];
  var optSets = [];
  function buildOpts(set) {
    var sel = set.sel, wrap = set.wrap;
    wrap.innerHTML = '';
    Array.prototype.forEach.call(sel.options, function (o) {
      if (o.disabled || !o.value) return;
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('data-v', o.value);
      var text = o.textContent.trim();
      if (set.variant === 'cards') {
        var label = o.getAttribute('data-usd-label');
        var title = label || 'Flexible', sub;
        if (label) { sub = text.replace(new RegExp(',\\s*' + label + '$'), '') + ' per person'; }
        else { sub = 'Show me options at different prices'; }
        b.innerHTML = '<b>' + esc(title) + '</b><span>' + esc(sub) + '</span>' + (TIER_NOTE[title] ? '<small>' + esc(TIER_NOTE[title]) + '</small>' : '');
      } else {
        b.textContent = text;
      }
      b.setAttribute('aria-pressed', o.value === sel.value ? 'true' : 'false');
      wrap.appendChild(b);
    });
  }
  function syncOpts() {
    optSets.forEach(function (set) {
      Array.prototype.forEach.call(set.wrap.querySelectorAll('button'), function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-v') === set.sel.value ? 'true' : 'false');
      });
    });
  }
  OPTS.forEach(function (o) {
    var sel = form.elements[o.name];
    if (!sel || sel.tagName !== 'SELECT') return;
    var wrap = document.createElement('div');
    wrap.className = 'sd-opts sd-opts-' + o.variant;
    wrap.setAttribute('role', 'group');
    var lab = sel.parentNode.querySelector('label');
    if (lab) { if (!lab.id) lab.id = 'lbl-' + o.name; wrap.setAttribute('aria-labelledby', lab.id); }
    var err = document.createElement('p');
    err.className = 'sd-chips-err'; err.hidden = true; err.textContent = 'Choose one to continue';
    sel.parentNode.insertBefore(wrap, sel);
    sel.parentNode.insertBefore(err, sel);
    sel.classList.add('sd-sr'); sel.setAttribute('tabindex', '-1'); sel.setAttribute('aria-hidden', 'true');
    var set = { sel: sel, wrap: wrap, err: err, variant: o.variant };
    optSets.push(set);
    buildOpts(set);
    wrap.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      sel.value = b.getAttribute('data-v');
      sel.dispatchEvent(new Event('change', { bubbles: true }));
      syncOpts(); wrap.classList.remove('is-err'); err.hidden = true; start();
    });
  });
  // prices in the budget cards follow the currency picker
  document.addEventListener('sd:fx', function () { optSets.forEach(buildOpts); });
  window.addEventListener('load', function () { optSets.forEach(buildOpts); });
  function optErr(f) {
    for (var i = 0; i < optSets.length; i++) if (optSets[i].sel === f) {
      optSets[i].wrap.classList.add('is-err'); optSets[i].err.hidden = false;
      optSets[i].wrap.scrollIntoView({ block: 'center', behavior: 'smooth' });
      return true;
    }
    return false;
  }

  // ---------- steps ----------
  function show(i) {
    current = i;
    steps.forEach(function (s, k) { s.classList.toggle('is-active', k === i); });
    Array.prototype.forEach.call(stepper.children, function (li, k) {
      li.classList.toggle('is-done', k < i);
      li.classList.toggle('is-current', k === i);
      var b = li.querySelector('button');
      b.tabIndex = k < i ? 0 : -1;
      b.setAttribute('aria-label', STEP_SHORT[k] + (k < i ? ', done, go back to edit' : k === i ? ', current step' : ''));
    });
    label.innerHTML = '<b>Step ' + (i + 1) + ' of ' + steps.length + '</b> ' + STEP_TITLES[i];
    updateProgress();
    backBtn.hidden = i === 0;
    nextBtn.hidden = i === steps.length - 1;
    if (i < steps.length - 1) nextBtn.textContent = ['Next: your style', 'Next: your details'][i] || 'Continue';
    submitBtn.hidden = i !== steps.length - 1;
    if (i === steps.length - 1 && btnText.textContent.indexOf('Sending') === -1) btnText.textContent = 'Send me this plan';
    if (i > reached) { reached = i; track('form_step', { step: i + 1, step_name: STEP_TITLES[i] }); }
  }
  function stepValid(i) {
    var ok = true;
    var fields = steps[i].querySelectorAll('input, select, textarea');
    for (var k = 0; k < fields.length; k++) {
      var f = fields[k];
      if (f === dp) {
        if (!dp.value) {
          ok = false;
          var help = document.getElementById('date-help');
          if (help) { help.textContent = 'Choose your dates to continue'; help.style.color = '#b91c1c'; help.style.fontWeight = '700'; }
          dp.click();
          break;
        }
        continue;
      }
      if (f.name === 'group_size' && chips && !f.value) { chipErr(true); ok = false; break; }
      if (f.tagName === 'SELECT' && f.required && !f.value && optErr(f)) { ok = false; break; }
      if (!f.checkValidity()) { f.reportValidity(); ok = false; break; }
    }
    return ok;
  }
  nextBtn.addEventListener('click', function () {
    if (!stepValid(current)) return;
    show(current + 1);
    var top = form.getBoundingClientRect().top + window.scrollY - 90;
    if (window.scrollY > top) window.scrollTo({ top: top, behavior: 'smooth' });
  });
  backBtn.addEventListener('click', function () { show(current - 1); });
  stepper.addEventListener('click', function (e) {
    var li = e.target.closest('li'); if (!li) return;
    var k = +li.getAttribute('data-k');
    if (k < current) show(k);
  });

  // Pressing Enter before the last step moves on instead of sending early.
  // Capture phase on the document runs before the form's own submit handler.
  document.addEventListener('submit', function (e) {
    if (e.target !== form) return;
    if (current < steps.length - 1) {
      e.preventDefault(); e.stopPropagation();
      nextBtn.click();
      return;
    }
    render();
    track('form_plan_sent', { plan: form.elements.plan_trip.value });
  }, true);

  var started = false;
  function start() { if (!started) { started = true; track('enquiry_start', { step: 1, step_name: STEP_TITLES[0], trip: form.elements.plan_trip.value || 'none', origin_page: sdOrigin() }); } }
  form.addEventListener('focusin', start);
  form.addEventListener('change', function () { render(); updateProgress(); });
  form.addEventListener('input', function (e) { if (e.target === dp) render(); updateProgress(); });
  document.addEventListener('sd:fx', render);
  if (dp) {
    // flatpickr loads later; re-render whenever the dates change
    var last = '';
    setInterval(function () { if (dp.value !== last) { last = dp.value; render(); updateProgress(); } }, 400);
  }

  // Once the enquiry is sent the existing handler hides the form; hide the card with it
  var success = document.getElementById('form-success');
  if (success && 'MutationObserver' in window) {
    new MutationObserver(function () {
      if (!success.classList.contains('hidden')) card.style.display = 'none';
    }).observe(success, { attributes: true, attributeFilter: ['class'] });
  }

  form.classList.add('is-stepped');
  sync();
  progress.hidden = false;
  if (picked) {
    var opt = form.querySelector('select[name="budget_range"] option[data-usd-label="' + TIER_NAME[picked.tier] + '"]');
    if (opt && !val('budget_range')) opt.selected = true;
    syncOpts();
  }
  show(0);
  render();
})();
