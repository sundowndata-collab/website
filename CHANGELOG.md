# Sundown Safaris website changelog

A plain record of what changed on sundownsafari.com, why it changed, and how to check it. Newest work first.

# 30 November 2026

## A named founder and an email beside the form

**Why.** A buyer about to pay half of a private safari up front wants to know who they are sending money to. The site was signed only by the Sundown team, and the email address sat in the footer alone.

**What changed.** A founder note from Baraka now closes the Our story section, with his email and WhatsApp. The closing quote is signed Baraka Arome and the Sundown team, Nairobi. A line under the trust badges above the enquiry form reads Prefer to write to a person? Email Baraka at bookings@sundownsafari.com. The homepage structured data now names Baraka Arome as founder, so Google and AI assistants can connect a person to the company.

**Still to add.** A real photo of Baraka in place of the B monogram.

# 27 November 2026

## Safari Matcher on the homepage

**Why.** Most visitors land not knowing which of the ten trips suits them, and that uncertainty is where they leave. The planner inside the enquiry form already matches a trip, but only after the visitor has started a form at the bottom of the page. The matcher catches them earlier, right under the trip grid, with no contact details asked.

**What changed.** A new section under the trip grid asks four questions with one tap each: when, how long, what matters most and budget per person. It picks one trip and a backup using plain rules over the same trip data as the planner and the cost estimator, so every name, price and inclusion is the site's own. A short note explains why the trip fits and says so honestly when the match runs longer than asked or starts above the budget. Budget options and prices follow the visitor's currency. Two buttons follow: Send to us on WhatsApp, with the answers written into the message, and Email me the full plan, which opens the enquiry form with the trip already picked. The sticky bar steps aside while the matcher is on screen. Without JavaScript the section shows a line pointing to the planner and WhatsApp.

**The AI note.** /api/match-note asks Claude to rewrite the explanation in a warmer voice. The browser only sends short answer codes, the trip facts live on the server, and any reply mentioning a price or a link is thrown away, so the AI cannot invent facts. Each of the 720 possible answer sets is cached for 30 days, so the model runs once per combination at most. It stays off until ANTHROPIC_API_KEY is added in Vercel, and until then the written note shows. ANTHROPIC_MODEL can override the default model.

**Tracking.** matcher_start, matcher_complete (with trip, value, timing, length, priority and budget), matcher_whatsapp_click, matcher_form_click, matcher_trip_click and matcher_restart, in GA4 and Clarity. The WhatsApp button also fires whatsapp_click.

**Also fixed.** The planner showed a broken photo for The Long Lens, because no Long Lens card image exists. It now uses The Photographer card, as the matcher does.

**Files.** index.html, js/matcher.js (new), api/match-note.js (new), js/planner.js.

**How to check.** Open the homepage on a phone, scroll past the trips and tap July to October, 7 days, Big cats, $4,000 to $6,000. It should match The Voyager from $4,900. Tap Email me the full plan and the form should open with The Voyager picked.

## Built for AI assistants

**Why.** In the week of 30 September the only key event GA4 recorded came from the AI Assistant channel. People increasingly ask ChatGPT, Claude and Perplexity which safari operator to use, and those tools recommend what they can read clearly.

**What changed.** /llms.txt is a plain summary of Sundown, every trip with its starting price and parks, what is included, how booking works and the main planning guides. /llms-full.txt adds each trip's day by day outline and full inclusions, generated from the trip pages. robots.txt now names the main AI crawlers and allows them, and both text files are served as UTF-8.

**When prices change.** Update llms.txt and llms-full.txt along with the trip pages, the planner, the estimator and the matcher.

**How to check.** Open https://www.sundownsafari.com/llms.txt after deploying.

# 12 November 2026

## Photos now load in WebP, about a third lighter

**Why.** Slow loading was the second problem in the Hong Kong recording. Photos are the heaviest thing on every page, and WebP carries the same picture in fewer bytes.

**What changed.** 154 site photos now have a WebP copy next to the original, saving about 32 percent on average. Every photo tag on 64 pages, the quote desk login and the trip planner now offers the WebP first and keeps the JPEG as a fallback for older browsers. The homepage hero and the weekend page hero, including their preloads, now fetch WebP, and Unsplash images on the blog ask Unsplash for the best format. Social share images are unchanged because some apps still expect JPEG. A handful of photos where WebP saved under 5 percent stay as JPEG.

**How to check.** Open the homepage in Chrome with DevTools, Network tab, filter by Img. Photos should show as webp.

## Local prices now show which dollar, and trip pages load faster

**Why.** A Clarity recording showed a visitor in Hong Kong seeing The Voyager as "From $39,600". The figure was correct in Hong Kong dollars, but the plain $ sign made it read as US dollars, eight times the real price. The same session took 10 seconds to load, with the largest content showing at 6.7 seconds, and the visitor left after 11 seconds.

**What changed.** Converted prices now use each currency's full symbol, so visitors see HK$, CA$, A$ and NZ$ instead of a bare $. US dollars, pounds, euros and shillings look the same as before. On every page the icon library and Google Fonts now load without holding up the first paint, and the WhatsApp tracking script waits until the page has drawn. Hero photos were recompressed, saving about 400 KB across the set, and trip pages gained a 1120 pixel hero size so laptops no longer download the 1400 pixel photo.

**How to check.** In Clarity, filter recordings to visitors outside Kenya and the US and confirm the prices carry a currency code. Run PageSpeed on a trip page and compare the largest contentful paint with the 6.7 seconds seen before.

# 10 November 2026

## A new Safaris menu

**Why.** The old dropdown was one long list mixing two fonts, with quote marks around trip names and repeated labels like 3 Day Adventure, so the names were hard to scan and the prices sat on some pages but not others.

**What changed.** On desktop, Safaris now opens a three column panel, one column each for 3, 5 and 7 day safaris, each headed with its starting price. Every trip shows its name in Playfair, a one line description of its style and parks, and its from price in gold, with a small arrow on hover. A header reads Private safaris from Nairobi, and a footer asks Not sure which one fits? with a Plan my trip button. The phone menu uses the same names, descriptions and prices in a single list. The styles live in css/sd-safaris-menu.css, linked from all 64 pages with the menu, homepage included. Prices still follow the visitor's currency.

## Licence claims removed until the TRA licence is issued

**Why.** The site and the proposal PDFs said KATO bonded and TRA licensed while the TRA licence is still in process, and KATO membership needs a TRA licence first. Lodges are already asking for the licence, so an unbacked claim was a credibility and legal risk. Every claim now says something true.

**What changed.** Footer and team badges now read Registered company and Kenyan owned. The homepage trust bar reads Registered company, Sundown Capital Limited, Nairobi. The homepage trust card now introduces Sundown Capital Limited as a registered Kenyan company. Trip page trust cards read Registered Company, and the booking box line reads Registered Kenyan company, private vehicle and guide. Blog closing lines lead with Registered Kenyan company. The weekend getaway page uses Rated 4.9 on Google and Registered Kenyan Company instead. The proposal and receipt PDF footer now reads Sundown Capital Limited, trading as Sundown Safaris. Articles that advise readers to check KATO and TRA for any operator were left as they are.

**When the licence arrives.** Switch the badges back to TRA licensed, and to KATO bonded only once the KATO bond is in place.

## The Explorer now from $1,700 and The Trailblazer from $2,600

**Why.** A check against real 2026 and 2027 lodge contract rates showed both entry trips could not hold a healthy margin in peak season. At $1,500 and $2,300 the lodge budget left after park fees, vehicle and guide was about $51 and $64 per person a night in July to December, below the cheapest Mara lodge on any rate sheet. The new prices bring both trips back to roughly 30% margin while keeping them the cheapest way into each trip length.

**What changed.** The Explorer moved from $1,500 to $1,700 and The Trailblazer from $2,300 to $2,600, everywhere the price shows: trip page titles, descriptions, social tags, structured data offers, hero and booking prices, the Safaris menu and footer on every page, homepage cards and offer list, the photography hub, the planner, the cost estimator and the price tables in the cost guide and the private safari guide. Local currency figures follow automatically, since they are worked out from the USD price. The budget option of $1,500 to $2,500 on the enquiry form was left as it is, because it is a budget band, not a trip price.

**How to check.** Open the Explorer and Trailblazer pages and the Safaris menu, and confirm $1,700 and $2,600. In Search Console, request indexing for both trip pages so Google shows the new prices in results.

# 1 November 2026

## Cost estimator at the top of the Kenya safari cost guide

**Why.** The cost guide is the strongest commercial page on the blog and Google has never indexed it. Before requesting indexing, the top of the page was rebuilt so that Google's first look sees a planning tool, not a wall of text. A check of the pages ranking for Kenya safari cost 2026 (African Safari Mag, Imara Africa Safaris, SafariFind) found none with a working estimator on the article itself.

**What changed.** A cost estimator now sits directly under the headline. The visitor picks days, style, month and number of travellers, and sees the matching Sundown trip, its starting price per person and for the group, the tips, visa and insurance that sit outside the package, and an all in figure before flights. The month adds an honest note on how the season affects the price. Every figure comes from the guide's own tables. Prices follow the site currency picker. Two buttons follow the result: Send me this plan on WhatsApp, with the choices written into the message, and Get my quote by email, which opens the homepage form with the trip already picked. The default result is written into the page itself, so it reads even before the script runs. The intro paragraph moved to the start of the article. Updated date, dateModified and sitemap lastmod set to 1 November.

**Tracking.** estimator_start on the first change, estimator_whatsapp_click and estimator_form_click on the buttons, in GA4 and Clarity, carrying trip, days, style, guests and value. The WhatsApp button also fires whatsapp_click as before.

**Files.** blog/kenya-safari-cost-2026.html, js/cost-estimator.js (new), sitemap.xml.

**How to check.** Open the cost guide on a phone. The estimator should start on the first screen. Pick 7 days, Luxury Lite, August and 4 travellers: it should show The Constellation from $6,500 per person, $26,000 for the group, and a migration peak note. Then request indexing for the page in Search Console.

# 26 October 2026

This round started from a review of Microsoft Clarity data for 1 September to 26 October. That data showed 61 real visits, 150 bot visits filtered out, and 4 enquiries. The site was converting well but losing some buyers to bugs, and most pages were not being measured at all. Everything below came out of that review.

## Confirmed by Baraka on 26 October

The testimonials from David K. and from Tom and Linda B. are real guests. The desktop hero video is Sundown's own footage. generate_lead is imported into Google Ads as the lead conversion.

## Already live

These went live through GitHub uploads during the day and were confirmed on Vercel production.

### 1. The enquiry form can no longer fail after a successful send

**What was wrong.** After Formspree saved an enquiry, the code tried to send the guest a confirmation through EmailJS. If EmailJS had not loaded, which happens on slow mobile data and with some browser blockers, the code crashed at that point. The visitor saw "Something went wrong, please try again" even though their enquiry had gone through, no lead was recorded, and retrying sent duplicates. One recorded Clarity session shows a visitor doing exactly this before leaving.

**What changed.** The success message now shows first, the moment Formspree confirms. The lead tracking and the guest email each run separately, so neither can undo a successful enquiry. The button can no longer send the same enquiry twice. The form is ready the instant the page loads instead of waiting for the browser to be idle.

**Tracking.** generate_lead in GA4, Lead in Meta and generate_lead in Clarity fire once per enquiry, only after Formspree confirms. The double counting fix from 16 October is kept.

### 2. Navigation dead clicks fixed

**What was wrong.** Our Safaris in the desktop menu was plain text that only opened when hovered, so clicking it did nothing and the trip menu could not be opened on touchscreen laptops and tablets. The 3, 5 and 7 Day Safaris labels looked clickable but were not. Clarity recorded dead clicks in four sessions.

**What changed.** Our Safaris now links to the trip grid and the menu also opens on tap and keyboard focus. The duration labels in both the desktop and mobile menus jump to their row of trips on the homepage.

### 3. Header phone number

Now reads +254 724 491 210 and opens WhatsApp. It was a phone call link, which does nothing on a laptop, and roughly three quarters of visits come from laptops.

### 4. Clarity now records every page

Clarity was only installed on the homepage, so blog posts, trip pages and the weekend getaway landing page were never recorded. It is now on all 71 of those pages, using the same consent rule as the homepage, where visitors in the UK, the EU and Switzerland are asked first.

### 5. Date picker rebuilt for phones

**What was wrong.** The calendar showed two months side by side, about 620 pixels wide on a phone screen of about 390, so it pushed the page sideways. It needed two taps to open, gave no hint that a second date was needed, and its month arrows were white on white.

**What changed.**

1. Phones show one month, fixed in the centre of the screen with the page dimmed behind it and no sliding animation.
2. The first tap opens it, because it loads quietly while the visitor scrolls towards the form.
3. A gold bar guides the visitor. It says Step 1 of 2, tap your arrival date, then names their arrival and asks for the departure.
4. Once both dates are picked, a line under the field confirms the nights and dates in plain words.
5. If only an arrival date is chosen, it is kept with a reminder to add the departure.
6. If the calendar ever fails to load, the field becomes a normal text box so the enquiry can still go through.
7. The brand green month bar and visible month arrows are restored on every device.

### 6. Sticky enquiry bar

The floating WhatsApp bubble is replaced with a bar fixed to the bottom of the screen. It holds two buttons side by side, WhatsApp us and Plan my trip, under the line "Private safaris across Kenya. We reply within 2 hours." It runs full width on phones and is a compact box on desktop. It hides while the enquiry form is on screen, so it never covers a field or the submit button.

**Tracking.** Plan my trip clicks fire sticky_form_click in GA4 and Clarity. WhatsApp clicks were already tracked as whatsapp_click.

### 7. Homepage banner refreshed

The Mashujaa Weekend item, for 17 to 19 October, and the October Safaris item were replaced with November and December Safaris, Christmas and New Year, and The Mara after the migration. Review again in early January.

### 8. GA4 settings

Confirmed done in GA4: form_submit is no longer a key event, so each enquiry counts once, and whatsapp_click is now a key event.

## In this upload

### 9. Structured data on 70 pages

Structured data tells Google, in its own format, what each page is about.

1. **Homepage.** Sundown Safaris as a tour operator in Westlands, Nairobi, with phone, email, booking contact, a catalogue of all nine trips with prices, and all ten FAQs.
2. **Nine trip pages.** Trip name, from price in US dollars, the full day by day itinerary, and breadcrumbs.
3. **57 blog posts.** Marked as articles published by Sundown Safaris, with date and image.
4. **Three featured posts.** Their existing structured data pointed at the bare domain and has been corrected to the live www addresses.

No star ratings are marked up on purpose. Google does not allow a business to mark up reviews about itself, and doing so can lead to a penalty.

### 10. Link previews on trip pages

Trip pages had no preview tags at all, so a trip shared on WhatsApp showed no image or summary. Each now previews with its photo, name, price and description.

### 11. Broken blog links

Five links inside blog posts pointed at addresses from an older version of the site. The most important sent readers of the Kenya versus Tanzania post to a dead link instead of the Ultimate Kenya trip. All five now point to the right pages. A full scan of the site found no other broken internal links.

### 12. Own photos replace stock photos

**Where.** The homepage hero shows the sunset Land Cruiser. The Explorer shows the open Land Rover, the Sundowner shows the sundowner setup at golden hour, and the Dreamcatcher shows the lion walking past the vehicle. Each appears on its homepage card and its trip page.

**Cleaned.** Other camp and operator names, a permit sticker and a number plate were removed. Each photo carries a small Sundown Safaris mark in the bottom corner.

**Files.** All photos live in a new images folder, compressed to about 2 megabytes in total.

**Hero video.** The desktop hero video is unchanged and still plays on desktop only. The still image shown before it loads is now the sunset Land Cruiser. Phones see the photo instead of the video, so the page loads fast on mobile data.

### 13. Link preview images

The homepage, the three trips above and the three featured posts now preview with real images. This also fixes the Kenya safari cost guide, whose preview pointed at an image that never existed.

### 14. Trip page image descriptions

The image descriptions on all nine trip pages had doubled quote marks, so Google and screen readers read them badly. All nine are fixed.

### 15. Every blog post now leads to a trip

48 older posts had no link to any trip, so a reader arriving from Google had nowhere to go. Each now has a related trips block before the closing call to action, in the same design as the eight posts linked on 7 October. Each block names the two trips that best fit the post's topic. For example, walking safari posts point to the Explorer and the Trailblazer, honeymoon posts to the Sundowner and the Constellation, and packing guides to Ultimate Kenya and the Dreamcatcher. Every block also links to the 2026 cost guide. Every blog post now links to at least one trip.

### 16. Trip page header phone

All nine trip pages now show +254 724 491 210 in the header, opening WhatsApp, matching the homepage.

### 17. Stock faces removed from testimonials

The three featured posts showed guest quotes with random stock faces from randomuser.me. Each face is replaced with an initials badge in the brand colours, DK and TB. The unused connection to randomuser.me was removed from the homepage.

### 18. Duplicate blog index

blog/blog-index-tracked.html is an older copy of the blog index, missing the three featured posts. It now tells Google that the real blog index is the original and asks not to be indexed. It still loads, in case it is used in a campaign link. The structured data wrongly added to it earlier today was removed.

## Sharpness and polish, second upload of the day

### 19. Sharp images on phones

**What was wrong.** On phones the homepage hero is a tall box, about 390 by 1218 points, because the headline and text stack up. The landscape sunset photo had to be cropped to a thin vertical strip and enlarged about two and a half times to fill it, so it looked soft and showed only part of the vehicle. The trip cards also loaded images too small for high resolution phone screens.

**What changed.** On phones the hero photo now sits as a sharp 6 by 5 band across the top, showing the whole vehicle against the sun, then fades into the brand green with the headline below. The Sundowner trip page uses the same treatment. Every image is now sized for the frame it fills, and measured sharpness is 100 percent on an iPhone 13 and a Pixel 7 for the hero, the Sundowner page and all three cards. The desktop hero is now up to 2576 pixels wide, the full size of the original photo. Desktop is otherwise unchanged and the video still plays.

**Source limits.** The Explorer and Dreamcatcher photos arrived compressed, 720 and 1280 pixels wide, likely by WhatsApp. They have been enlarged carefully for phone screens, but original files would be sharper still. Their trip page banners stay on the stock images for now, because a full width banner needs far more pixels than those files have.

### 20. Sundown mark always fully visible

Each image is now cropped to the exact shape of its frame, so the corner mark is never cut off. The mark sits further in from the edge, the SAFARIS line is in warm white, and a soft dark backing keeps it readable on bright grass and dark sunsets alike. Link preview images keep the mark well inside, so square thumbnails show it too.

### 21. Logo icon restored

The logo circle used an elephant icon that only exists in the paid version of Font Awesome, while the site loads the free version, so the logo showed an empty green circle on all 14 pages that use it. It is now an elephant silhouette by Delapouite from game-icons.net, licensed CC BY 3.0, built into the page. The licence requires credit, which sits in the homepage footer.

### 22. Trip page header on phones

The Book With Us button on trip pages squashed into a large green blob on phones. It now reads Book on phones, on one line, and Book With Us on larger screens.

### 23. Sticky bar on desktop

On desktop the sticky bar slightly overlapped the hero's See the Nine Journeys button. It now appears once the visitor scrolls past the hero, and still hides at the form. Phones are unchanged.

## More of Sundown's own photos, third upload of the day

### 24. Guest photo with zebras

A guest feeding zebras, used with her consent, now appears in two places. On the homepage it sits at the top of the Our Story figures. On the weekend getaway page, the paid ads landing page, it replaces the stock photo labelled Guests on a private safari vehicle. The weekend page strip also swaps a stock golden hour photo for Sundown's sunset Land Cruiser. The strip's photos are now taller, so they are no longer thin 150 pixel bands on phones.

### 25. The Explorer shows the partner Land Rover

The Explorer card, its link preview and its phone banner now use a sharper, 1200 pixel photo of the same partner Land Rover, shown under Sundown's agreement with the partner. The vehicle's name was removed from the grille and the number plate is cropped out or removed. On desktop the Explorer banner keeps its stock image, because the photo is not wide enough for a sharp full width banner.

All new images measure 100 percent sharp on an iPhone 13 sized screen and on a high resolution desktop.

### 26. Licensed photos for Ultimate Kenya and the rhino story

Baraka confirmed Sundown has the rights to these photos. The lion with Kilimanjaro now leads the Ultimate Kenya card, its phone banner and its link preview, which matches the trip's Amboseli and Masai Mara itinerary. The two white rhinos are now the featured image and link preview of the blog post I Pointed My Rifle, a story set at Ol Pejeta. These photos carry no Sundown mark, because a brand mark on licensed photos would suggest Sundown took them. On desktop the Ultimate Kenya banner keeps its stock image, since the photo is 720 pixels and too small for a full width banner.

Two further photos were held back. The tusker elephant was enlarged from a thumbnail before it arrived and looks smeared even at card size. The lions feeding with elephants behind them has the hallmarks of an AI generated image.

### 27. Blog posts on phones

56 blog posts had a typo in their phone styles, with every bracket doubled, so the phone layout never applied. Their navigation and page padding stayed at desktop sizes, and the featured image stayed 400 pixels tall, which zoomed and blurred it. All 56 are fixed.

### 28. From the field gallery

A new homepage section, From the field, sits just above the enquiry form. It shows seven real photos with short captions: a white rhino crossing the track, a rhino grazing in Nairobi National Park with the skyline behind, Point Lenana on Mount Kenya, a guide with guests at their vehicle, an open Land Cruiser at a lunch stop, the partner Land Rover's leather seats, and the Land Rover ready for a Nairobi pickup. It ends with a Plan my trip button that jumps to the form, tracked as field_gallery_click in GA4 and Clarity.

It is placed right before the form on purpose. A visitor who has just seen real vehicles and real sightings meets the form at the moment of highest trust. The layout is two columns on phones and three on desktop, every image loads only when scrolled to, and all seven measure 100 percent sharp on phone and desktop. The Land Rover front photo is cropped above its number plate.

## Compact layout, 26 October afternoon

### 29. Homepage made compact

The phone homepage is about 40 percent shorter, from roughly 18,000 to 11,000 pixels of scrolling, and desktop about 13 percent shorter. Section spacing is now 40 to 56 pixels on phones and 56 to 64 on desktop, instead of up to 96. On phones each row of trips (3, 5 and 7 days) is a swipeable row showing one card with the next peeking in, with a small Swipe hint, instead of nine full height cards stacked. The four guest reviews swipe the same way. Card descriptions are trimmed to three lines on phones, and the full text stays on the trip pages.

### 30. Hero with one centred call to action

The hero is now centred, with one button, Get My Free Itinerary, tracked as hero_cta_click. The See the Nine Journeys button and the side panel holding the rating and the Sundown Promise were removed. Below the button sits a row of four trust badges with gold icons: 4.9 on Google from 16 guest reviews, KATO bonded, 4 guests max, and Reply in 2 hours. They sit in one bar on desktop and a two by two grid on phones. The intro paragraph was shortened. The desktop video still plays behind it, now with an even overlay so centred text stays readable.

### 31. Three years operating

Every mention of seven years now says three years: the Our Story figures and text, the footer, the Explorer trip page and the cost guide.

### 32. Icons in Our Story

The four figures, years operating, guests per vehicle, private journeys and conservancy licences, each have a gold icon in a circle. The three cards below them use matching circled icons. The credentials under The Sundown Safaris Team, Nairobi, Kenya are now pills with icons: KATO bonded, KWS compliant, TRA licensed and Nairobi based. The guest photo now uses its wider crop, which removes the empty space beside it on desktop and keeps the Sundown mark in view on phones.

### 33. Testimonials tightened

The figures and credentials repeated in the testimonials section were removed, since Our Story already shows them. The closing button is now rounded to match the rest of the site.

### 34. Compact footer

The footer is rebuilt in about half the height. It has the brand, a one line promise, WhatsApp and email, then three link columns: Our Safaris, Travel Guide and Company. Our Safaris now links straight to each duration row. Below sits a row of credential pills and a single line for copyright and the icon credit. On desktop the floating WhatsApp and Plan my trip bar steps aside when the footer is in view, so it never covers it.

### 35. Logo icon swapped, footer credit removed

The elephant in the logo circle is now the Lucide Lab elephant, ISC licence, which allows commercial use without a visible credit. A short licence note sits in the page code beside each icon. The previous elephant was licensed CC BY 3.0, which required the visible footer credit, so both were replaced together. Applies to all 14 pages with the logo.

### 36. Prices in each visitor's own currency

Visitors now see prices in their country's official currency, worked out from their location by Vercel. A visitor in the UK sees the Explorer from £1,160, in Kenya from KES 201,000, and in the US from $1,500 as before. It covers the homepage cards, the safaris menu, the budget options in the enquiry form, both prices on every trip page, and the 105 From prices in blog posts. A small picker under the trip grid and on each trip page lets anyone switch currency, and their choice is remembered.

**Rates.** A small function at /api/fx returns the visitor's country and the day's market rates for 154 currencies, from the free exchange-api feed with a second mirror as backup. Rates refresh daily and are kept on the visitor's device for three hours. If the rates ever fail to load, prices simply stay in US dollars.

**No FX loss to Sundown.** Prices stay set in US dollars, and bookings are still invoiced in US dollars (or shillings for resident quotes), so what Sundown receives never depends on a visitor's currency. The local figure adds 3% for bank conversion spreads and is rounded up, so the guide price is never below what the guest will actually pay. The page says so plainly: Prices in GBP at today's rate, plus 3% for bank conversion. Invoiced in US dollars. The 3% is one setting, FX_BUFFER, at the top of js/currency.js.

Search engines and the structured data still see US dollars, and the enquiry form still sends the US dollar budget band. GA4 records currency_shown and currency_change, which shows where visitors come from.

## Legal name, deposit, quotes and compact pages, 26 October night

### 37. Legal name in every footer

Every page now carries the same compact footer as the homepage, ending with: Copyright 2026 Sundown Capital Limited, trading as Sundown Safaris. Westlands, Nairobi, Kenya. The old footers said Sundown Safaris Ltd., which is not the registered company. The homepage structured data now lists Sundown Capital Limited as the legal name, with Sundown Safaris as the trading name. The trip and blog footers use built in icons, so blog posts don't need an extra icon library to show them.

### 38. Deposit is now 50 percent

The booking answer in the homepage FAQ, both on the page and in the structured data, now says a 50 percent deposit confirms the booking, with the balance due 60 days before travel. It was 30 percent.

### 39. Quotes and reviews in Montserrat, upright

Guest reviews, the Our Story quote, the review on every trip page, the testimonial on the featured posts, quotes inside blog posts and the reviews on the weekend getaway page now use Montserrat in an upright style instead of italic serif. Blog quotes also get a gold side bar and a soft background so they stand out from the text.

### 40. Compact trip and blog pages

Trip pages are about 13 percent shorter on phones and desktop before the footer. The itinerary days sit closer together, the three feature cards become slim rows on phones, and section and card padding is tighter. Standard blog posts are about 7 to 13 percent shorter, with a smaller header image, tighter headings and paragraph spacing, and a slightly larger 17 pixel text size on phones for easier reading. Tables in articles now keep a readable width and scroll sideways on phones instead of squeezing into tall narrow rows; 29 tables are covered. The featured posts' header button now reads Book on phones instead of squashing. The shared styles live in css/sundown-shared.css.

### 41. Homepage meta description

Google was rewriting the homepage snippet for searches of the brand name, stitching page fragments into "sell Nine private journeys. From $1,500 per ,". The old description never mentioned Sundown Safaris, so Google went looking elsewhere for it. The new description leads with the brand, the difference, proof and price, at 152 characters so it is not cut off: Sundown Safaris runs private Kenya safaris from Nairobi. Your own Land Cruiser and guide, at your own pace. Rated 4.9 on Google, from $1,500 per person. The same text is in the structured data. WhatsApp and Facebook previews get a version that ends with Free itinerary in 24 hours. Google picks this up on its next crawl; requesting indexing for the homepage in Search Console speeds it up.

### 42. No guest limit anywhere on the site

Sundown arranges private safaris for any size of group and plans the vehicles around it, so every claim of four guests at most has been removed: about 200 mentions across 73 pages, including the hero badge, the Our Story figures, the trip page stats and feature cards, trip and blog descriptions, the cost guide, the private versus group guide, the footer and the weekend page. They now say what Sundown does offer: your own vehicle and guide, never shared with strangers, for a couple, a family or a big group. The hero badge reads Any group size, Never shared, and the Our Story figure reads 0 strangers in your vehicle. General advice in articles, such as typical walking safari group sizes, is unchanged.

### 43. Brand search result: title and site icon

The homepage title now leads with the brand: Sundown Safaris | Private Kenya Safaris from Nairobi, 51 characters so it shows in full. The share preview titles match. The site icon, which Google shows beside search results and browsers show in tabs, was a lion emoji that looked different on every device. It is now the gold elephant on a green circle, the same as the logo, as favicon.svg plus PNG versions for older browsers (favicon-48.png), iPhone home screens (apple-touch-icon.png) and Android (icon-192.png, icon-512.png, listed in site.webmanifest). All 72 pages carry the new icon tags. Google refreshes the icon in search results on its own schedule, usually within a few weeks.

### 44. Premium header and hero on the homepage

**Announcement bar.** The scrolling ticker is replaced by a slim dark bar showing one message at a time, fading to the next every few seconds and pausing on hover, with an Ask on WhatsApp link. Messages are in sentence case. It folds away once the visitor scrolls.

**Header.** The header now sits transparently over the hero video with white menu links and a gold Plan my trip button, then turns solid white with green links as soon as the visitor scrolls. The menu is shorter and plainer: About, Safaris (with the trip dropdown), From the field, Reviews and Travel guide, with the WhatsApp number beside the button. Links get a gold underline on hover. Phones show the logo, the Plan my trip button and the menu button.

**Hero.** It fills the screen and is built around one bold element: the headline, now one sentence over two lines, Right now in the Mara, the light is turning gold. Above it, a gold star badge shows 4.9 from 16 Google reviews and links to the reviews. Below it, a shorter lead, one gold Get my free itinerary button (still tracked as hero_cta_click), and one line of reassurance: A draft itinerary and a real price within 24 hours. Nothing to pay to ask. A dark glass credentials band runs along the bottom edge: KATO bonded, Any group size, Private conservancies and Reply in 2 hours. The video gets a softer, even overlay so the text stays readable. Everything fits above the fold on a 1366 by 640 laptop and on an iPhone. There is one gentle entrance on page load, switched off for visitors who prefer reduced motion.

**Floating bar.** The WhatsApp and Plan my trip bar now waits until the hero's own button has scrolled out of view, on phones as well as desktop, so the two never sit on top of each other.

Trip pages and blog posts keep their own header for now.

### 45. New hero on all nine trip pages
Each page now opens with the trip name, a short description, the Google rating, one gold Get my free itinerary button with a quieter Ask on WhatsApp button beside it, and a framed photo on the right. The full width stock banner is gone. On phones the photo sits on top and the button is visible without scrolling.

### 46. Only real safari photos on trip pages
Every trip hero is now one of Sundown's own photos or a licensed one, branded with the Sundown mark. Explorer has the safari Land Rover, Photographer the guest with the zebra, Sundowner the sundowner setup, Trailblazer the open Land Cruiser, Dreamcatcher the lion past the vehicle, Horizon Chaser the sunset Land Cruiser, Ultimate Kenya the lion below Kilimanjaro, Voyager the guide with guests, and Constellation a close sunset crop. No stock photos remain on any trip page.

### 47. Facts strip under the hero
Duration, group, region, best season and the starting price sit in one clean row, and the price still converts to the visitor's currency.

### 48. Below the fold in a clear order
Overview, a day by day timeline, three field photos, what is included and not included, the guest review and the trust cards, with the booking card alongside on desktop.

### 49. Softer availability note
The red banner that said we keep every vehicle small is gone. The booking card now says peak months book out early and invites guests to send their dates.

### 50. Small fixes
WhatsApp messages no longer read "the The Explorer". Link previews and structured data for five trips now use Sundown photos instead of stock ones.

### 51. Giraffes and a rhino with her calf added
The homepage From the field gallery now has nine photos: a tower of giraffes leads it, and a rhino with her calf at a waterhole sits in the third column. The giraffe photo also appears in the field photo row on all nine trip pages. The rhino photo stays on the homepage only, because white rhinos are not part of any current trip route.

### 52. Eleven more real photos
The From the field gallery now shows twelve photos, with eight more behind a See more button so the homepage stays compact. The new photos are lions beside the vehicle, a black rhino, a zebra herd, two lionesses on the track, breakfast under a tree, the Land Rover at golden hour, rafting on the river, a rafting group, two vehicle interiors and a helicopter. Number plates, another company's door sticker, a TV channel sticker and a rafting company logo were painted out, and every photo carries the Sundown mark. The field photo row on each trip page now mixes the new wildlife photos, so no two trips show the same three.

### 53. Partner photos of hippos and young lions
Two photos from a partner, used with permission: a pod of hippos and two young lions lying on the track. The partner's caption label was cropped out and the Sundown mark added. Both now sit in the first twelve gallery photos, with the rafting river and helicopter moved behind See more, and they also appear on the Horizon Chaser, Dreamcatcher, Voyager and Constellation pages.

### 54. One consistent Sundown mark on every photo
Every Sundown photo on the site was regenerated from its original with the same mark: SUNDOWN in white with SAFARIS in gold beneath, bottom right, sized to the photo so it carries the same weight on a wide strip or a tall portrait, with equal margins and a soft shadow so it reads on sky, sand or water. Frames that crop the photo get extra margin, so the mark is never cut. On phones the trip hero photo now anchors to the bottom so the mark stays in view. The last five stock photos on the homepage trip cards were replaced with Sundown photos, and the trip page rows no longer use photos whose mark was cut off. Checked on a phone and a laptop across the homepage, the weekend page and all nine trip pages. The homepage hero stays clean behind the headline, and the licensed lion below Kilimanjaro carries no mark because Sundown did not take it.

### 55. Faster trip and guide pages
The 9 trip pages and the 3 featured guides loaded Tailwind as a live script, around 300 KB of code that rebuilt the styles in the visitor's browser before the page could appear. They now load one small ready made stylesheet, css/site.css, at about 14 KB. Pages look exactly the same and paint sooner, most noticeably on phones.

### 56. One premium header across the site
The trip pages and all 60 travel guide pages now use the same header as the homepage: the dark announcement bar with the rotating messages, the Sundown brand, About, a Safaris dropdown with every trip and its price, From the field, Reviews, Travel guide, WhatsApp, and a Plan my trip button. On phones a menu opens with the full safari list. The bar folds away as you scroll so the header stays slim. It runs on its own small stylesheet and script, css/sd-header.css and js/sd-header.js, with built in icons, so it adds almost nothing to load time. The old travel guide link to /#contact, which went nowhere, is gone.

### 57. Weekend page WhatsApp buttons repaired
All four WhatsApp buttons on the weekend landing page had their style and tracking names stuck inside the link, so the buttons showed as plain text and the WhatsApp message carried stray words. They now show as proper green buttons, open WhatsApp with a clean message, and carry their tracking names again.

### 58. Trip planner in the enquiry form
The enquiry form now runs in three short steps with a progress bar: your trip (dates and who is coming), your style (budget and what would make it special), and where to send your plan (name, email, an optional WhatsApp number, how you found us and notes). Beside it a Your plan card builds as the visitor answers: the matching trip with its photo, length, travellers, comfort level, the starting price in the visitor's own currency, and the first days of the itinerary. On phones the card shows as a slim line above the button. The last button reads Send me this plan.
Every enquiry now arrives with two extra lines, plan_trip and plan_estimate, plus the WhatsApp number when given. The "Get my free itinerary" buttons on each trip page carry that trip into the form, so the card shows the trip the visitor picked and presets its budget. Formspree, the guest confirmation email and the generate_lead tracking are unchanged. New GA4 and Clarity events show the funnel: form_start, form_step (steps 2 and 3) and form_plan_sent. If a browser blocks scripts, the form shows every field at once as before.

### 59. Live percentage on the planner progress bar
The progress bar now fills as each answer is given, not just when the step changes, with a live counter such as 45% complete and a short line saying what is left. It starts at 10% so nobody begins at zero. Dates add 20, who is coming 15, budget 15, what would make it special 5, name 15, email 15 and WhatsApp 5. With the required answers done the form sits at 95% and invites a WhatsApp number to reach 100%, which gently gathers the channel most deals close on.

# How to check the work

1. **Form.** Submit one test enquiry from a phone. The success message should appear straight away, and GA4 Realtime should show generate_lead once with a value.
2. **Date picker.** On a phone, tap the date field once. One month should open in the centre with the gold step bar.
3. **Sticky bar.** Scroll the homepage on a phone. The two buttons stay at the bottom, disappear at the form and return after it.
4. **Structured data.** Paste a trip page address into Google's Rich Results Test. It should detect the product and its price.
5. **Link previews.** Send a trip page link to yourself on WhatsApp. It should show the photo and price. WhatsApp keeps old previews for a while, so a link shared before this change may take time to refresh.
6. **Search Console.** Check the Pages report weekly. Indexed pages were 16 on 19 October, up from 9 on 7 October.

# Still to do

1. Horizon Chaser and Constellation both use the sunset Land Cruiser, in different crops. A river crossing, a night sky camp or Samburu wildlife photo would give each trip its own picture.
2. The Dreamcatcher and Ultimate Kenya photos are small originals, so they look slightly soft on large phones. Larger originals would fix this.
3. Send the original file for the Dreamcatcher lion photo, shared as a document rather than a photo so WhatsApp does not compress it.
4. Add the DMARC email record in Vercel DNS. Name _dmarc, type TXT, value v=DMARC1; p=none; rua=mailto:bookings@sundownsafari.com
5. Review the homepage and site header banner in early January, when the festive messages go out of date.
6. Write supporting content for Ultimate Kenya once Search Console passes 30 indexed pages.
