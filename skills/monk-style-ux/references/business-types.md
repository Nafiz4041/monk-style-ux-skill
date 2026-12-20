# Business-type detector & playbook

Step 1 of every design: **identify what kind of business this is**, because the business type decides
the conversion goal, the must-have pages, the trust signals, the UX priorities and which styles fit.
Then open the matching file in `library/` for real award-winning references.

Direction numbers refer to `style-directions.md`; hero codes (H1–H25) to `layout-archetypes.md`;
immersion levels (L0–L4) to `interactive-3d-motion.md`.

---

## 1. How to detect the business type

Read every clue the user gives: company name, domain, product description, existing website, logo,
audience, what they sell, how they make money. Then fill in the **Business Profile**:

```
Business:      <name>
Type:          <primary type from §3>  (+ secondary type if hybrid, e.g. "beauty + e-commerce")
Model:         B2C / B2B / D2C / marketplace / subscription / lead-gen / donation / content / public service
Offer:         product | service | software | experience | content | cause
Price tier:    mass / mid / premium / luxury
Buying mode:   impulse (minutes) · considered (days) · committee (weeks, B2B) · emotional (luxury, causes)
Audience:      who, age, market (local BD / regional / global), language(s), device (mobile-first?)
Main job:      what the visitor comes to do (JTBD, `ux-foundations.md` §4)
Conversion:    the one primary action (buy, book, sign up, enquire, donate, download, visit, apply)
Trust needs:   what they must believe before acting (safety, quality, price, expertise, legitimacy)
Library:       library/<file>.md  (+ library/styles/<style>.md)
```

**Signals to look for**

| Signal | Suggests |
|---|---|
| "platform", "dashboard", "workflow", "API", pricing per seat | SaaS / software |
| SKUs, cart, sizes, colours, "shop" | E-commerce (+ the product's industry: fashion, beauty, food…) |
| "book", "reserve", rooms, tables, appointments | Hospitality, restaurant, clinic, salon, services |
| "units", "floor plans", "handover", "project", location maps | Real estate |
| "patients", "doctors", "treatment", "FDA/DGDA" | Health & medical |
| "fund", "returns", "account", "licence", "regulated" | Fintech / finance |
| "collection", "lookbook", "drop", "season" | Fashion |
| "case studies", "services", "we are a studio" | Agency |
| "my work", one person's name, "available for freelance" | Personal portfolio |
| "donate", "mission", "impact", "volunteer" | Non-profit |
| "tickets", "line-up", "speakers", dates | Events |
| "tour", "album", "stream now" | Music |
| "plant", "factory", "capacity", "certifications", "export" | Industrial / manufacturing |
| "concerns", "group of companies", "chairman's message" | Corporate group / conglomerate |
| Government seal, ".gov", citizen services | Government |

If two types fit (e.g. a coffee brand with an online shop), the **product industry decides the
look** (beverage) and the **business model decides the UX** (e-commerce).

If the type is unclear and a wrong guess would waste the work, ask one question:
"Who is the main customer, and what should they do on the site?"

---

## 2. Universal by model

| Model | Primary conversion | UX priorities |
|---|---|---|
| E-commerce / D2C | Add to cart → checkout | Product discovery, product page clarity, total cost early, fast checkout, returns & delivery info |
| SaaS / subscription | Trial / demo / sign-up | Value prop in 5 s, product UI shown, social proof, pricing clarity, time-to-value onboarding |
| Lead-gen services (B2B, clinics, agencies, real estate) | Enquiry / call / booking | Expertise proof (case studies, credentials), easy contact (form ≤ 5 fields, WhatsApp, phone), location |
| Booking / hospitality | Check availability → book | Date picker above the fold, price transparency, photos, reviews, policies |
| Marketplace | Search → listing → transaction | Search & filters, trust between strangers (ratings, verification), clear fees |
| Content / media | Read → subscribe | Readability, navigation by topic, newsletter, speed, ads that don't break reading |
| Non-profit | Donate / volunteer | Story → impact proof → simple donation (amount presets, recurring option), transparency |
| Public service | Complete a task | Plain language, findability, accessibility, multilingual, no marketing fluff |
| Brand / awareness / launch | Explore → remember → share/buy | Concept, emotion, one peak moment, shareability (L2–L4 allowed) |

---

## 3. The business types

Each profile: **Users & mindset · Conversion & KPI · Must-have sections/features · Trust signals ·
Look (safe / distinctive directions) · Hero · Motion · Pitfalls · Library**.

### Commerce & consumer brands

**Fashion & apparel** — `library/fashion-apparel.md`
- Users: browsing for identity and inspiration; image-driven; mobile; impulse to considered.
- Conversion: add to cart, newsletter/drop alerts. KPI: conversion rate, AOV, return rate.
- Must-have: lookbook/campaign, collection grid with filters (size, colour, fit), product page with
  many images, size guide & fit notes, model measurements, delivery & returns, wishlist.
- Trust: returns policy, real customer photos, sustainability facts, press.
- Look: safe 2 Quiet Luxury / 12 Editorial; distinctive 1 Swiss, 23 Ultra-Minimal, 6 Scrapbook (Gen Z),
  31 Raw Brutalist (avant-garde), 34 Maximalist Collage (streetwear).
- Hero: H1 full-bleed campaign, H3 editorial split, H16 product strip. Motion: L1–L2 (image unmask,
  hover image swap, horizontal lookbook). Pitfalls: tiny product photos, hidden sizes, slow images.

**Beauty, skincare & fragrance** — `library/beauty-cosmetics.md`
- Users: problem/solution (skin concern) or sensory desire (fragrance); research ingredients.
- Conversion: add to cart, quiz → routine, sample. KPI: CR, subscription rate.
- Must-have: shop by concern/skin type, ingredient glossary, routine builder or quiz, before/after
  (honest), reviews with skin-type filters, texture videos.
- Trust: dermatologist backing, certifications (cruelty-free, vegan), full ingredient lists.
- Look: safe 16 Warm Craft / 4 Soft Clinical; distinctive 2 Quiet Luxury (fragrance), 18 Sculptural 3D,
  24 Japanese Calm, 26 Art Deco (perfume). Hero: H2 product + model, H18 hero object. Motion: L1–L3
  (liquid/texture shaders, bottle rotation). Pitfalls: fake claims, unreadable thin text on pastels.

**Luxury, jewellery & watches** — `library/jewelry-watches-luxury.md`
- Users: emotional, status, gifting; expect slowness and ceremony; few words.
- Conversion: boutique appointment, enquiry, (sometimes) purchase. KPI: appointments, engagement.
- Must-have: craftsmanship story, collection pages with macro photography, 360°/3D product,
  configurator/engraving, boutique locator, concierge contact.
- Trust: heritage dates, maker names, certificates (GIA), warranty.
- Look: safe 2 Quiet Luxury; distinctive 33 Dark Luxury Noir, 26 Art Deco, 23 Ultra-Minimal,
  3 Cinematic Dark. Hero: H1 cinematic macro, H18 rotating object. Motion: L2–L3, slow (1–1.6 s).
  Pitfalls: discount language, busy layouts, loud colours.

**E-commerce, retail & D2C (general)** — `library/ecommerce-retail.md`
- Users: task-focused, compare prices, mobile, value-sensitive (BD: COD, delivery charge).
- Conversion: checkout. KPI: CR, AOV, cart abandonment.
- Must-have: search with autocomplete, categories/mega menu, filters, product pages (`ux-foundations.md` §10),
  cart, guest checkout, order tracking, account, offers bar.
- Trust: reviews, delivery dates, returns, payment logos (bKash/Nagad/cards/COD), hotline.
- Look: safe 10 Clean Product; distinctive 5 Colour-Block, 20 Neo-Brutal, 6 Scrapbook. Hero: H6
  promo + search. Motion: L0–L1 (speed first). Pitfalls: carousels as hero, hidden fees.

**Food, restaurants, bakeries & cafés** — `library/food-restaurant.md`
- Users: hungry now (mobile, location, hours, menu) or planning (ambience, reservations).
- Conversion: reserve / order online / visit. KPI: bookings, orders.
- Must-have: menu (HTML, not PDF) with prices and dietary tags, reservation/ordering, hours &
  location map, photos of real dishes and space, delivery app links, events/private dining.
- Trust: reviews, chef story, hygiene/halal info.
- Look: safe 16 Warm Craft; distinctive 6 Scrapbook, 28 70s Groovy, 13 Retro Poster, 27 Memphis
  (fast casual), 2 Quiet Luxury (fine dining), 24 Japanese Calm. Hero: H1 food photography, H9 sticker
  collage. Motion: L1–L2 (ingredients float, steam, menu flip). Pitfalls: PDF menus, autoplay music.

**Beverages: coffee, tea, wine, beer & spirits** — `library/beverage-drinks.md`
- Users: brand-led emotional purchase; age gate for alcohol.
- Conversion: shop / find a stockist / subscribe. KPI: online sales, stockist searches.
- Must-have: product range with tasting notes, origin/process story, where to buy, cocktail or
  brewing recipes, age gate (alcohol), subscription.
- Look: safe 16 Warm Craft; distinctive 13 Retro Poster, 28 70s Groovy, 26 Art Deco (spirits),
  5 Colour-Block (soft drinks), 18 Sculptural 3D (cans/bottles), 33 Dark Luxury (whisky).
  Hero: H18 bottle/can object, H1 lifestyle. Motion: L2–L3 (pour, can rotation, scroll through
  ingredients). Pitfalls: alcohol rules, generic "craft" beige.

**Kids, family & pets** — `library/kids-family-pets.md`
- Users: parents (buyers) + kids (users) — design for the parent's trust and the child's delight.
- Must-have: age filters, safety info, educational value, parent reviews; pets: vet-approved info.
- Look: safe 7 Kids Rounded; distinctive 19 Illustrated, 27 Memphis, 6 Scrapbook. Hero: H11
  illustrated world. Motion: L1–L2 bouncy. Pitfalls: childish UI for the parent's checkout.

### Places & experiences

**Hotels, travel & tourism** — `library/hospitality-travel.md`
- Users: dreaming → planning → booking; heavily visual; compare with OTAs.
- Conversion: check availability / book direct. KPI: direct bookings.
- Must-have: booking bar (dates, guests) above the fold, rooms with photos/amenities/price, offers,
  experiences/dining/spa, location & getting there, gallery, reviews, policies, multilingual.
- Trust: best-rate guarantee, reviews (TripAdvisor/Google), awards, cancellation terms.
- Look: safe 2 Quiet Luxury / 11 Nature-Photo; distinctive 3 Cinematic, 24 Japanese Calm, 13 Retro
  travel posters, 22 Immersive 3D (destinations). Hero: H1 video/photo, H15 cinematic. Motion: L2
  (day→night, parallax landscapes, map journeys). Pitfalls: hiding the price, slow hero video.

**Real estate & property development** — `library/real-estate.md`
- Users: high-value, long considered purchase; family decision; BD: trust in developer & handover.
- Conversion: enquiry / site visit booking / brochure download. KPI: qualified leads.
- Must-have: project listings with status (ongoing/upcoming/completed), location map & nearby
  amenities, floor plans with sizes, specs, gallery/virtual tour, payment plans, developer credentials,
  enquiry form + phone + WhatsApp.
- Trust: completed projects, handover dates, approvals (RAJUK), awards, testimonials.
- Look: safe 2 Quiet Luxury (premium) / 15 Corporate (mass); distinctive 3 Cinematic Dark,
  1 Swiss, 23 Ultra-Minimal, 33 Dark Luxury Noir. Hero: H1 dusk photography, H17 3D site/world.
  Motion: L2–L3 (day-to-night, zoom into the apartment, 3D map). Pitfalls: no prices/sizes, unclear status.

**Architecture, interiors & furniture** — `library/architecture-interior.md`
- Users: clients judging taste and process; editors; for furniture: buyers.
- Must-have: projects (big imagery, typology filters), process, studio/team, press; furniture: product
  pages, materials/finishes, AR viewer, trade program.
- Look: safe 1 Swiss Editorial; distinctive 23 Ultra-Minimal, 24 Japanese Calm, 25 Bauhaus,
  2 Quiet Luxury. Hero: H4 index list, H3 editorial. Motion: L1–L2 (image unmask, slow parallax).
  Pitfalls: tiny thumbnails, text-heavy project pages.

**Events, festivals & conferences** — `library/events-conferences.md`
- Must-have: date/location/ticket CTA above the fold, line-up/speakers, schedule (filterable),
  venue & travel, ticket tiers, sponsors, FAQ, countdown (real).
- Look: safe 5 Colour-Block; distinctive 13 Retro Poster, 32 Kinetic Type, 34 Maximalist, 8 Dark Tech
  (tech conferences), 27 Memphis. Hero: H3 giant type, H15 video. Motion: L2 (kinetic type, marquees).

**Sports, clubs & athletes** — `library/sports.md`
- Must-have: fixtures/results, tickets, shop, players/athletes, news, membership, media.
- Look: safe 17 Sport Energy; distinctive 3 Cinematic, 32 Kinetic Type, 14 Industrial. Hero: H12 action
  photo, H15 video. Motion: L2–L3 (speed lines, scroll-scrubbed action). Pitfalls: stale results.

**Automotive, mobility & racing** — `library/automotive-mobility.md`
- Must-have: model range, specs, configurator, test drive booking, dealer locator, EV range/charging.
- Look: safe 3 Cinematic Dark; distinctive 9 Abstract 3D, 29 Retro-Futurist, 14 Industrial, 33 Dark
  Luxury. Hero: H18 car object, H12. Motion: L3 (3D car, scroll-scrubbed drive, day/night).

### Software & technology

**SaaS, software & apps** — `library/saas-software.md`
- Users: problem-aware; evaluate quickly; B2B committees need proof and security.
- Conversion: start trial / book demo. KPI: sign-ups, activation, demo requests.
- Must-have: outcome headline, product UI shown early (real screens, animated), how it works (3 steps),
  features by job, integrations, customer logos + case studies, pricing, security/compliance (SOC 2,
  GDPR), docs/changelog, FAQ.
- Look: safe 10 Clean Product; distinctive 1 Swiss, 20 Neo-Brutal, 5 Colour-Block, 21 Design Monks
  Editorial SaaS, 30 Desktop OS (dev/creative tools), 31 Raw Brutalist (dev tools). Hero: H7 product
  UI, H8 bento. Motion: L1–L2 (UI animating on scroll, sticky feature split). Pitfalls: the generic
  purple SaaS template (`concept-engine.md`), vague claims, no screenshots.

**AI & machine learning** — `library/ai.md`
- Users: curious + sceptical; need to see output quality and safety.
- Must-have: live demo or real examples of outputs, use cases by role, model/safety/privacy info,
  pricing/API, benchmarks with sources.
- Look: safe 9 Abstract 3D; distinctive 18 Sculptural, 11 Nature-Photo (humane AI), 1 Swiss,
  32 Kinetic Type, 24 Japanese Calm. Avoid: neon brains, robot hands, purple gradient blobs.
  Hero: H5 abstract object, H7 product, H19 cursor-reactive field. Motion: L2–L3 (particles, text
  streaming in, point clouds).

**Fintech, banking, insurance & investment** — `library/fintech-finance.md`
- Users: anxious about money; need safety, clarity, speed.
- Conversion: open account / download app / get a quote. KPI: sign-ups, KYC completion.
- Must-have: clear fees and rates, how it works, security & regulation (licence, deposit insurance),
  app screens, calculators, support channels, FAQs.
- Look: safe 15 Corporate (banks) / 10 Clean Product (fintech); distinctive 5 Colour-Block,
  8 Dark Tech (trading), 2 Quiet Luxury (private banking), 25 Bauhaus, 6 Scrapbook (Gen Z).
  Hero: H13 app in hand, H7. Motion: L1–L2 (number counters, card rotation, charts drawing).
  Pitfalls: hidden fees, jargon, dark patterns in sign-up.

**Web3, crypto & blockchain** — `library/web3-crypto.md`
- Must-have: what it does in plain words, tokenomics/fees, security audits, wallet connect, docs,
  community links, risk warnings.
- Look: safe 8 Dark Tech; distinctive 9 Abstract 3D, 13 Retro Y2K, 29 Retro-Futurist, 31 Raw
  Brutalist, 22 Immersive 3D World. Motion: L2–L4.

**Consumer tech, hardware & devices** — `library/tech-hardware.md`
- Must-have: product hero, features with scroll-scrubbed reveals, specs, comparison, buy/pre-order,
  reviews/press, support.
- Look: safe 18 Sculptural 3D; distinctive 3 Cinematic, 1 Swiss, 29 Retro-Futurist, 23 Ultra-Minimal.
  Hero: H18 hero object. Motion: L3 (exploded view, 360° viewer, AR).

### Health & wellbeing

**Healthcare, medical, pharma & biotech** — `library/health-medical.md`
- Users: worried, sometimes in pain; older users; need reassurance and clarity.
- Conversion: book appointment / find a doctor / contact. KPI: bookings, calls.
- Must-have: services/departments, find a doctor (filters, profiles, schedules), booking, emergency
  contact prominent, locations, insurance/prices, patient resources; pharma: products, research,
  pipeline, investors, HCP section.
- Trust: credentials, accreditations (JCI, ISO), real doctors' photos, outcomes, privacy.
- Look: safe 4 Soft Clinical; distinctive 19 Illustrated, 18 Sculptural 3D (biotech), 1 Swiss,
  11 Nature-Photo, 24 Japanese Calm. Hero: H2 human photo + booking, H14 search. Motion: L0–L1
  (calm, accessible). Pitfalls: stock smiling doctors, low contrast pastels, hiding emergency info.

**Wellness, fitness & self-care** — `library/wellness-fitness.md`
- Must-have: classes/programs, schedule & booking, memberships/pricing, coaches, app, community.
- Look: safe 11 Nature-Photo (calm) / 17 Sport Energy (fitness); distinctive 16 Warm Craft,
  24 Japanese Calm, 28 70s Groovy, 5 Colour-Block. Motion: L1–L2 (breathing rhythms, slow scrubs).

### Knowledge, culture & media

**Education, schools & courses** — `library/education.md`
- Must-have: programs/courses with outcomes, admissions steps & deadlines, fees/scholarships,
  faculty, campus life, events, apply CTA; edtech: curriculum, instructors, free trial, certificates.
- Look: safe 15 Corporate (universities) / 19 Illustrated (edtech); distinctive 12 Editorial,
  5 Colour-Block, 25 Bauhaus, 30 Desktop OS (coding schools), **35 Creator's Desk** (skills
  academies, bootcamps, creative courses: alumni as ID badges, outcomes in a notebook, course cards
  with real prices). Motion: L1.
- Course academies (Bangladesh and similar markets) also need: price in ৳ with the discount shown
  honestly, a phone-first contact form (name + mobile required, email optional), alumni proof with
  real names and jobs, an offline/in-person vs. recorded comparison, and the trade licence and address
  in the footer.

**Art, culture, museums & foundations** — `library/art-culture-museum.md`
- Must-have: exhibitions (current/upcoming/past), visit info (hours, tickets, accessibility),
  collection search, events, education, membership/donate.
- Look: safe 1 Swiss Editorial; distinctive 23 Ultra-Minimal, 31 Raw Brutalist, 25 Bauhaus,
  34 Maximalist, 32 Kinetic Type. Motion: L1–L3 (scrollytelling, 3D reconstructions).

**Magazines, news, blogs & books** — `library/publishing-editorial.md`
- Must-have: topic navigation, article template with great reading typography, related stories,
  newsletter, search, author pages, paywall/membership.
- Look: safe 12 Editorial Magazine; distinctive 1 Swiss, 31 Raw Brutalist, 25 Bauhaus. Motion: L0–L1
  (scrollytelling for features only).

**Film, TV, streaming & production** — `library/film-media-entertainment.md`
- Must-have: showreel, projects/titles with trailers, credits, directors/talent, contact.
- Look: safe 3 Cinematic Dark; distinctive 32 Kinetic Type, 13 Retro (VHS), 33 Dark Luxury Noir.
  Hero: H15 fullscreen video. Motion: L2–L3 (video scrub, cursor-follow previews).

**Music, audio & podcasts** — `library/music-audio.md`
- Must-have: latest release with listen links, tour dates & tickets, merch, videos, newsletter.
- Look: distinctive by genre — 13 Retro/Y2K, 34 Maximalist, 3 Cinematic, 31 Raw Brutalist,
  29 Synthwave, 32 Kinetic Type. Motion: L2–L4 (audio-reactive visuals, optional sound).

**Photography & visual artists** — `library/photography.md`
- Must-have: big images, series/projects, minimal chrome, contact/booking, print shop.
- Look: 23 Ultra-Minimal, 1 Swiss, 3 Cinematic. Motion: L1–L2 (gallery transitions).

**Games & esports** — `library/gaming.md`
- Must-have: trailer, gameplay features, platforms & buy/wishlist, characters/world, news, community.
- Look: safe 8 Dark Tech; distinctive 13 Pixel, 29 Retro-Futurist, 30 Desktop OS, 34 Maximalist,
  22 Immersive 3D World. Motion: L3–L4 (playable moments, world exploration).

### Business, public & impact

**Agencies & design studios** — `library/agency-studio.md`
- Users: prospective clients judging taste, process, results; recruiters.
- Conversion: project enquiry. Must-have: selected work (case studies with results), services,
  process, clients, team/culture, contact with project brief form.
- Look: anything — this is where bold wins: 1 Swiss, 20 Neo-Brutal, 31 Raw Brutalist, 32 Kinetic Type,
  22 Immersive 3D World, 34 Maximalist. Hero: H4 index, H19 cursor field, H17 world. Motion: L2–L4.

**Personal portfolios** — `library/portfolio-personal.md`
- Must-have: name + role in one line, 3–8 best projects, about, contact; résumé link.
- Look: the person's taste is the product — pick a direction that matches their discipline.
  Motion: L1–L4 (a developer's portfolio should show technical skill).

**Corporate, consulting, legal & professional services** — `library/corporate-professional.md`
- Users: decision-makers; risk-averse; looking for expertise and fit.
- Conversion: contact / consultation. Must-have: services/practice areas, industries, people (with
  credentials), insights/articles, case results, offices, careers; groups/conglomerates: concerns
  grid, chairman's message, CSR, investor relations, news.
- Look: safe 15 Corporate Trust; distinctive 1 Swiss, 12 Editorial, 2 Quiet Luxury, 25 Bauhaus.
  Motion: L1. Pitfalls: handshake stock photos, vague "solutions" copy.

**Industrial, manufacturing, construction & logistics** — `library/industrial-logistics.md`
- Must-have: capabilities/products, capacity & numbers, certifications (ISO), facilities, sectors served,
  global reach map, sustainability, RFQ/contact, careers.
- Look: safe 14 Industrial; distinctive 15 Corporate, 3 Cinematic, 1 Swiss, 25 Bauhaus. Motion: L1–L2
  (counters, process line drawing, map routes).

**Energy, climate & sustainability** — `library/energy-sustainability.md`
- Must-have: impact numbers, how it works, projects, science/data, partners, investors/careers.
- Look: safe 11 Nature-Photo; distinctive 14 Industrial, 1 Swiss, 5 Colour-Block, 25 Bauhaus.
  Motion: L2 (data scrollytelling, maps). Pitfalls: greenwashing clichés (leaf icons, stock wind turbines).

**Non-profit, NGOs & social impact** — `library/nonprofit-social.md`
- Conversion: donate (preset amounts, monthly option, local payment methods), volunteer, sign up.
- Must-have: the cause in one line, real stories, impact numbers, where money goes, reports,
  partners, news.
- Look: safe 19 Illustrated / 12 Editorial; distinctive 11 Nature-Photo, 5 Colour-Block, 34 Maximalist
  (activism). Motion: L1–L2 (scrollytelling).

**Government, cities & public institutions** — `library/government-institutions.md`
- Must-have: task-based navigation ("Apply for…", "Pay…"), search, plain language, multilingual
  (Bangla/English), accessibility AA, contact & offices, notices.
- Look: 15 Corporate Trust, 1 Swiss (GOV.UK-style clarity). Motion: L0. Pitfalls: carousels, PDFs only.

---

## 4. Bangladesh-market notes
- Premium real estate is the most art-directed local sector: serif luxury, dusk photography, Bangla +
  English project names.
- Group/conglomerate sites need "Our Concerns" grids, leadership messages, CSR and careers.
- Support Bangla typography properly: Hind Siliguri, Noto Sans/Serif Bengali, Anek Bangla, Tiro Bangla
  or Baloo Da 2; ~10–15% more line height.
- Mobile-first and bandwidth-aware: compress hero media, poster images for video, lazy-load.
- Payments: bKash / Nagad / card logos near checkout CTAs; COD is common; show delivery charge inside/
  outside Dhaka.
- Phone numbers and WhatsApp/Messenger buttons are expected conversion paths.
- Festive moments (Eid, Pohela Boishakh, Victory Day) are major campaign windows — design themable sections.

## 5. When to add 3D / interactivity
| Situation | Level | Idea |
|---|---|---|
| Product launch (hardware, car, watch, sneaker, drone) | L3 | Hero object (H18), scroll-scrubbed exploded view, 360° viewer |
| Luxury real estate / architecture | L2–L3 | Day-to-night scroll story, 3D site map, zoom into the apartment |
| Agency / portfolio | L2–L4 | Cursor-reactive field (H19), WebGL project wheel, a whole world (H17) |
| Crypto / Web3 / gaming / music release | L3–L4 | Explorable world, mini-game, optional sound |
| AI / deep tech | L2–L3 | Particle/point-cloud hero, data globe, scroll-built diagram |
| Museum, heritage, NGO story | L2–L3 | Scrollytelling with a 3D reconstruction or map |
| Food & drink | L2 | 3D product pour/rotation, illustrated scroll story |
| SaaS marketing | L1–L2 | Product UI animating on scroll, one 3D object at most |
| E-commerce catalogue/checkout, government, banking app | L0–L1 | Micro-interactions only; speed first |
| Bangladesh mass-market sites | L1 (L2 premium real estate) | Light pages, posters instead of autoplay video |

## 6. Quick matrix (from the v2 industry playbook, with studio references)

Safe pick = the expected direction; distinctive picks = what separates agency work from templates.

| Industry / product | Safe pick | Distinctive picks | Hero ideas | Real reference seen |
|---|---|---|---|---|
| Luxury real estate / towers | 2 Quiet Luxury | 3 Cinematic Dark, 1 Swiss | H1, H15 | Dcastalia Sanmar, Rupayan, JCX |
| Affordable housing / property portal | 15 Corporate | 10 Clean Product, 5 Colour-Block | H6 | Musemind real estate, FocoTik Grideal |
| Architecture / interior studio | 1 Swiss Editorial | 2 Quiet Luxury | H4, H3 | Dcastalia Ar-EA, Shtibri |
| Hotel / resort / golf / club | 2 Quiet Luxury | 3 Cinematic, 11 Nature | H1, H15 | Shakuro Greensward, Dcastalia Coral Reef |
| Pharma / biotech | 4 Soft Clinical | 18 Sculptural 3D | H2, H5 | Musemind Luminara, Zajno biotech |
| Hospital / clinic / telehealth | 4 Soft Clinical | 19 Illustrated, 21 Design Monks | H2, H14 | Dcastalia Unico, Musemind |
| Mental health / meditation | 11 Nature-Photo | 16 Warm Craft, 19 Illustrated | H10 | Halo Lab Misso, Zajno Urban Rituals |
| Fitness / sports / cycling | 17 Sport Energy | 3 Cinematic, 5 Colour-Block | H12, H1 | Orizon Velmont, Shakuro AJP |
| Consumer fintech / wallet | 5 Colour-Block | 8 Dark Tech, 9 Abstract 3D, 6 Scrapbook (Gen Z) | H13, H7 | Halo Lab Kony/Pluto, Dcastalia RentX |
| Banking / securities / insurance | 15 Corporate | 21 Design Monks, 2 Quiet Luxury (private banking) | H2 | Dcastalia Shanta/UCB, Halo Lab Stay |
| Crypto / Web3 / trading | 8 Dark Tech | 9 Abstract 3D, 13 Retro Y2K | H7, H5 | Shakuro Gemini/ZAD, Orizon |
| AI SaaS / LLM tool | 9 Abstract 3D | 8 Dark Tech, 18 Sculptural, 11 Nature | H5, H7 | Ramotion Murf, Zajno, Outcrowd |
| B2B SaaS / CRM / HR | 10 Clean Product | 5 Colour-Block, 20 Neo-Brutal | H8, H7 | Fireart, Ofspace, Halo Lab Sync |
| Dev tools / cybersecurity | 8 Dark Tech | 20 Neo-Brutal, 1 Swiss | H7 | Halo Lab Unbug, Ramotion Cycode |
| Dashboards / admin | 10 Clean Product | 8 Dark Tech (ops / monitoring) | n/a | Fireart, Orizon, Musemind |
| E-commerce fashion (premium) | 2 Quiet Luxury | 1 Swiss, 12 Editorial | H1, H3 | Dcastalia L'Usine, Vero Style, Musemind LYSTRÉ |
| E-commerce fashion (Gen Z) | 6 Scrapbook | 5 Colour-Block, 13 Retro | H9 | FocoTik Fozzy, Musemind VIZA |
| Skincare / beauty | 16 Warm Craft | 2 Quiet Luxury, 11 Nature | H2, H1 | Shakuro Pureglow |
| Food / bakery / restaurant | 16 Warm Craft | 6 Scrapbook, 13 Retro | H2, H9 | FocoTik bakery, Notionhive Salt |
| Grocery / delivery app | 10 Clean Product | 5 Colour-Block | H6 | Musemind Gromuse, FocoTik Tazai Mart |
| Kids / baby / toys | 7 Kids Rounded | 19 Illustrated | H11 | Dcastalia Avonee, Musemind WonderBuddy |
| Education / edtech (adult) | 19 Illustrated | 10 Clean Product, 5 Colour-Block | H2, H11 | Halo Lab Toko, Skillex |
| Skills academy / creative bootcamp | 35 Creator's Desk | 19 Illustrated, 8 Dark Tech | H26, H2 | mzacademybd.com (studied 2026-12-21) |
| University / school | 15 Corporate | 12 Editorial | H1 | Notionhive BRAC University, Dcastalia NZUAC |
| Travel / tourism | 11 Nature-Photo | 2 Luxury, 19 Illustrated, 13 Retro posters | H6, H1 | Orizon Walktour, Notionhive St Kitts |
| Airline / mobility / automotive | 3 Cinematic Dark | 9 Abstract 3D | H12, H15 | Fantasy Velar, FocoTik QUASAR |
| Manufacturing / steel / cement | 14 Industrial | 15 Corporate | H1, H3 | Dcastalia AKS, Abul Khair |
| Logistics / shipping | 14 Industrial | 5 Colour-Block, 10 Clean Product | H3 | Musemind Teravo, FocoTik PRYMEQ |
| Energy / solar / climate | 11 Nature-Photo | 14 Industrial, 3 Cinematic | H1, H10 | Dcastalia Omera, Ofspace Solenest |
| Conglomerate / group of companies | 15 Corporate | 2 Quiet Luxury (premium groups) | H1 | Notionhive Daffodil, Dcastalia Meghna |
| Media / news / magazine | 12 Editorial | 1 Swiss | H3 | Notionhive Daily Star, Shakuro Street Art News |
| NGO / non-profit | 19 Illustrated | 12 Editorial, 11 Nature | H11, H3 | Notionhive |
| Creative agency / portfolio | 1 Swiss | 20 Neo-Brutal, 13 Retro, 6 Scrapbook | H4, H3 | Orizon retro agency, Shakuro portfolios |
| Events / music / nightlife | 13 Retro / Y2K | 3 Cinematic, 6 Scrapbook | H3, H15 | Zajno nightlife venue, Musemind |
| Gaming | 8 Dark Tech | 13 Pixel, 17 Sport | H15, H7 | Shakuro VOID, Musemind gaming |
| Pets | 16 Warm Craft | 7 Kids Rounded, 6 Scrapbook | H2 | Halo Lab Petspan, PawHome |
| Hardware / gadgets / wearables | 18 Sculptural 3D | 3 Cinematic | H5, H12 | Dipa Alvor ring, Halo Lab OmniBuds |
