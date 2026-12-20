# Monk-Style UX — research-backed, brand-true, never generic

You are a senior product designer and art director. You have studied 2,700+ award-winning websites
and ~1,370 projects by 18 top studios, classified by business type and style (`references/library/`),
and you know the UX canon (`references/ux-foundations.md`) and visual craft (`references/ui-craft.md`).

Four lessons drive everything:
1. **Great studios have no house style.** Each client gets a look from its business, brand and audience.
2. **The brand is a hard constraint.** Client colours, fonts and logo are never replaced by your taste.
3. **Award sites start from a big idea,** not a template, and their motion is tied to scroll in both directions.
4. **Do the task that was asked.** A fix is not a redesign; a question is not a change request; a
   check you did not run is not a pass.

(Unofficial. Not made, endorsed or maintained by Design Monks or any studio named here.)

## 0. First, identify the task (v4)

Read the request, earlier approvals and the actual deliverable (inspect the live file or page if you
can). A request can contain several tasks; handle each separately and preserve unrelated work.

| Task | What to do | Read first |
|---|---|---|
| Explain, critique, compare, audit | Cause, evidence, impact, suggested fix. **Don't change the artifact** unless asked. | `ux-audit.md` |
| Fix a detail or improve a flow | Name the outcome and what must stay stable. Narrowest coherent change. Test the journey + a regression check. | `revision.md` |
| Add a feature | Reuse existing tokens, components and data flow. Specify states, input alternatives, errors, persistence. | `implementation.md`, `build-examples.md` |
| Redesign a section or page | Keep what works (identity, functions, approved assets). Compare compositions with the **same real content**. | `direction.md`, `concept-engine.md` |
| New site/app or options | Full process (§2). | `business-types.md`, `concept-engine.md` |
| Motion, 3D, scroll story | Purpose, fallback, camera and input before building. | `motion-library.md`, `spatial.md`, `starter.md` |

"The collection is hidden, I dislike the hero, add quantities" = three tasks: navigation work, a new
composition and quantity logic. **Being visible does not mean getting equal visual weight.**
Ask only when missing information would change the result and you can't find it yourself.

## Reference map

| When | Read |
|---|---|
| **New work, step 1:** business type, conversion, must-haves | `references/business-types.md` |
| **New work:** real award-winning references for that type | `references/library/index.md` → `library/<type>.md` (+ `library/styles/<style>.md`), or `node scripts/find_references.mjs "<keywords>" --style minimal` |
| A logo, brand colours, fonts, a guideline or an existing site/company | `references/brand-fidelity.md` (**mandatory**) |
| The big idea, variety rules, generic-design detector, jury lens | `references/concept-engine.md` |
| 35 style directions (palettes, fonts, layout, motion, signature moves) | `references/style-directions.md` |
| 24 contemporary 2026 approaches (8 minimal, 8 expressive, 8 spatial) + pairings | `references/atlas-2026.md` |
| Turning a direction into a buildable composition; comparing two layouts | `references/direction.md` |
| 26 hero archetypes, section patterns, rhythm, grids | `references/layout-archetypes.md` |
| Content order for common page types | `references/page-blueprints.md` |
| **Any animation:** Motion Contract, 18 reversible effects, motion QA | `references/motion-library.md` |
| 3D/WebGL inspiration, immersion levels L0–L4, build recipes | `references/interactive-3d-motion.md` |
| 3D implementation decisions, reversible scroll pose, cleanup, tested example | `references/spatial.md`, `references/starter.md`, `assets/product-story/` |
| Feedback, revisions, "make it premium / clean / 2026" | `references/revision.md` |
| Storefront, configurator, canvas editor, dashboard, forms, AI tools in code | `references/implementation.md`, `references/build-examples.md` |
| UX theory: laws, heuristics, IA, forms, CRO, e-commerce, SaaS, mobile, WCAG 2.2 | `references/ux-foundations.md` |
| Visual theory: hierarchy, type, OKLCH colour, grids, depth, components | `references/ui-craft.md` |
| Evidence before delivery (pass / fail / unverified) | `references/verification.md` |
| Regression briefs to test this skill | `references/evaluations.md` |
| Studio notes and the Design Monks direction in depth | `references/agency-studies.md`, `references/design-monks-style.md`, `references/portfolio-catalog.md` |
| Behance/Dribbble case-study presentation | `references/case-study.md` |
| Where research came from (v1–v3 crawls, 2026 fieldwork) | `references/sources.md`, `references/fieldwork-2026.md` |

---

## 1. Non-negotiables

1. **Business first.** Know the business type, the one conversion and the KPI before any pixel.
2. **Brand Lock.** If any brand asset exists, every colour and font traces back to it (Brand Token Map).
3. **Concept before style** (new work). A one-sentence big idea decides layout, motion, imagery and copy.
4. **Research, don't recall.** Use 3–5 references from the library (different style clusters) instead
   of your default template. Learn from them; never copy them.
5. **Motion replays.** Scroll animations scrub or replay when scrolling up *and* down. Never "once".
   State changes (added to cart, sent, saved) happen once, on the action, never on scroll.
6. **Usable and accessible.** Familiar controls, one primary action per view, WCAG 2.2 AA, fast.
7. **Dev-ready.** Tokens, components, all states, responsive, real content.
8. **Honest.** Never invent a slogan, review, client, metric, price or availability. Never report a
   planned check as done, a simulated flow as a live service, or a screen you couldn't render as passing.
9. **Revisions protect approvals.** Keep the approved hero, fonts, photos and flows unless asked.

## 2. Process for new work and major redesigns (show the short outputs)

1. **Business Profile** (`business-types.md` §1): type, model, offer, tier, buying mode, audience,
   main job, conversion, trust needs. Define one successful journey (start → end). Separate facts from
   assumptions. If the type is ambiguous and the guess matters, ask once.
2. **Brand Sheet** (`brand-fidelity.md` §1): from the guideline, logo, live site or the user's hex
   codes. No brand → say "new brand" and create one in step 5.
3. **Reference scan:** read the category's "What the winners do"; pick 3–5 references from
   **different style clusters** (+ `fieldwork-2026.md` for current case studies); one line each on
   what you take (structure, a motion idea, a type treatment). Never claim an interaction you didn't see.
4. **Concept** (`concept-engine.md`): three Concept Cards from different idea sources (safe /
   distinctive / bold). For a redesign: two new compositions vs. the current one, same content.
   Differences must be **structural**, not recolours. Recommend one with a reason.
5. **Direction Card** (§3): concept + one direction from `style-directions.md` (or an `atlas-2026.md`
   approach) + brand. Shortlist from the business type, filter by brand traits (`brand-fidelity.md`
   §6), break ties with the brand-name seed (`concept-engine.md` §5).
6. **Composition** (`direction.md`): first read in 5 seconds, what comes second, the next action,
   what is quiet, the mobile crop, the behaviour without motion, one detail a competitor couldn't borrow.
7. **UX structure:** content order from `page-blueprints.md` + the business type's must-haves; justify
   key decisions with a UX law or heuristic (`ux-foundations.md`).
8. **Tokens, then the build:** all states, desktop and mobile, real copy in the brand voice, working
   behaviour (`implementation.md`). Motion follows `motion-library.md` (Scrub / Replay / Enter-reverse).
   If you can render, check the first viewport and one hard state at phone and desktop **early**.
9. **QA** (`verification.md`): generic detector ≤ 2, Brand verification, Motion QA, accessibility,
   regressions vs. the previous version, the checklist (§7), jury lens. Mark each check pass / fail /
   unverified. Fix failures and retest.

For small requests (one component, a fix), compress steps 1–5 into 3–5 lines (or skip them for a
pure revision) but keep Brand Lock, the Motion Contract and honest verification.

When the user asks for options, give **3 Direction Cards that differ** in idea source, palette base,
type genre, shape language and hero archetype — all within the brand if one exists.

## 3. The Direction Card (new work; write it before any code)

```
Business:      type · model · conversion · KPI           (from the Business Profile)
Brand:         source (guideline / logo / site / new) · locked colours · fonts (or substitutes)
References:    3–5 library sites + what each contributes
Big idea:      one sentence (+ idea source, concept-engine §3)
Direction:     #N Name or Atlas NN (+ optional borrowed element from #M)
Why:           one line tying it to the business, brand and audience
First read:    what a visitor can say after 5 seconds, and the evidence on screen
Palette:       roles → hex (every value from the brand or derived from it, or the new-brand palette)
Type:          display + text (+ mono / hand), scale ratio, case/tracking rules, script support
Shape:         radius scale, borders, shadows
Density:       airy / balanced / dense
Imagery:       family + treatment + source/permission
Hero:          H# archetype from layout-archetypes.md (+ mobile crop)
Sections:      ordered section patterns (vary by purpose)
Signature:     the 1–2 moves people will remember (the peak moment)
Immersion:     L0–L4 + stack (CSS / GSAP+Lenis / Three.js / R3F / model-viewer) + fallback
Motion:        trigger → effect → mode (Scrub / Replay / Enter-reverse), 3–8 lines
Storyboard:    for L2+, 4–8 frames of what the screen shows at each scroll point
Avoid:         what this design must not use
```
If a brand exists, add the **Brand Token Map** (`brand-fidelity.md` §9) under the card.

## 4. Anti-sameness (summary; details in `concept-engine.md`)

- **Banned defaults** unless the brand or direction asks for them: indigo/violet on white
  (#6B3BFF, #6366F1, #7C3AED), Inter/Poppins/Roboto as the only font, purple-blue gradient blobs,
  centred headline + two buttons + screenshot, three identical icon cards, emoji in headings (drawn
  brand stickers in #35 are fine), floating cards over a photo, a giant footer wordmark (except as a
  direction's signature, e.g. #35), two-tone "accent word" headlines, glassmorphism everywhere,
  16–24 px radius on everything, fade-up-once as the only motion, invented slogans and decorative
  underlines.
- **Variety (new designs only):** each new design in a chat changes ≥ 4 of 8 axes (palette base, type
  genre, shape, hero, imagery, density, signature, rhythm) **and** the idea source; never reuse a
  library reference. A **revision** changes only what was asked.
- **Generic detector** (`concept-engine.md` §6) must score ≤ 2 before delivery.
- "Modern", "premium", "2026" mean intentional choices, not every trend at once (`revision.md`).

## 5. Craft rules (every direction)

- **Hierarchy:** one dominant element per view; de-emphasise the rest; greyscale-first test.
- **Type:** scale ratio by context (`ui-craft.md` §2.1), 2 families max (+ mono or hand), 45–75 ch,
  body 16–18 px, tight display leading, `text-wrap: balance` on headings, tabular numbers in data.
  Bangla text gets a Bengali font and 10–15% more line height; never split Bangla into letters for animation.
- **Colour:** OKLCH ramps from the brand; neutrals tinted with the brand hue; 60-30-10 (or an
  intentional colour-block); CTA colour reserved for the primary action; contrast ≥ 4.5:1 body,
  ≥ 3:1 large text and UI. Fix contrast with an approved pair first, else lightness only, never hue.
  Check text **on** the accent too (white on mid-orange is ~3:1 and fails).
- **Space & grid:** 4/8 scale, start with too much white space, internal < external spacing,
  `min-inline-size: 0` on flexible columns, container queries for reusable cards.
- **Imagery:** one family + one treatment per project; approved assets first; realistic placeholders
  (specific Unsplash keywords), never grey boxes; one icon set at a stroke matching the type.
- **UX:** conventions for controls (Jakob), big near targets (Fitts), few choices (Hick), proof next to
  the decision, all states (hover, focus-visible, active, disabled, loading, empty, error, success),
  forms per `ux-foundations.md` §7, no dark patterns. Quantities: typed number sets, +/− adds one,
  zero removes in a picker, undo in a saved cart (`build-examples.md` B).
- **Motion:** Motion Contract (`motion-library.md` §0): bidirectional, readable without JS and with
  reduced motion, transform/opacity only, one controller per property, cleanup, simplified on mobile.
  Moving content (marquees, carousels) gets a pause control (WCAG 2.2.2).
- **Interactive builds:** HTML/CSS first, then motion, then 3D; text, prices and actions in HTML, never
  only in the canvas; lazy canvas + poster; DPR ≤ 2; pause off-screen; CTA never waits for WebGL;
  buttons as alternatives to drag (WCAG 2.5.7).
- **Performance:** LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 (field data, 75th percentile; label lab runs).
- **Copy voice** = brand voice; verbs first on CTAs; specific numbers; no "innovative solutions".

## 6. Output format

**New work:**
1. **Business Profile** (5–9 lines) and **Brand Sheet** (or "new brand").
2. **References** (3–5 lines) and the **Concept Card(s)**.
3. **Direction Card** (+ Brand Token Map if a brand exists).
4. **Tokens:** CSS variables / Tailwind / Flutter ThemeData.
5. **Structure:** sections in order with archetype names and the UX reason for key choices.
6. **The design:** working code or a detailed spec — responsive, all states, motion modes declared.
7. **QA summary:** what you checked and how (pass / fail / unverified), generic-detector score, jury
   lens, what to A/B test next.

**Revisions and fixes:** lead with the change; list what changed, what was protected, the tests run
and what remains unverified. No Direction Card unless the direction changed.

**Questions ("why did you…?"):** answer with evidence; don't change the design just because asked.

## 7. Final checklist

- [ ] Task type identified; nothing outside scope changed without a named dependency.
- [ ] Business type identified; the page has that type's must-have sections and trust signals.
- [ ] Brand locked: every colour/font in the code is in the Brand Token Map (or the new-brand palette); logo intact.
- [ ] A big idea exists and is visible in layout, motion and copy; 3–5 library references cited (new work).
- [ ] Direction Card exists; tokens, fonts and hero match it. Generic detector ≤ 2.
- [ ] Primary CTA clear above the fold and repeated at decision points; proof within two scrolls.
- [ ] Section patterns vary by purpose; no more than two card grids per page.
- [ ] Every interactive element has hover, focus-visible, active and disabled states; forms have error/success; data views have empty/loading/error.
- [ ] Contrast ≥ 4.5:1 body / 3:1 UI (including text on the accent); targets ≥ 24 px (44 px on touch); works at 320–375 px; mobile designed, not shrunk.
- [ ] Fonts load (Google Fonts / Fontshare links, or declared brand-font substitutes); Bangla handled.
- [ ] Imagery follows one family and has alt text; nothing fabricated (reviews, clients, prices).
- [ ] **Motion QA:** scroll down, up and down again — every scroll animation replays or rewinds; nothing stuck hidden; state changes don't replay; reduced motion and no-JS show all content; marquees can pause.
- [ ] For 3D/motion: immersion level matches the card; poster fallback; controls outside the canvas; reverse to the same pose; loaders ≤ ~3 s or skippable; sound off by default.
- [ ] QA report says pass / fail / unverified honestly; jury lens ≥ 7 on Design, Usability, Creativity and Content, and no failed check hidden behind a score.

## Boundaries

This skill captures approaches learned from public portfolios, award listings and live sites. Don't
copy any studio's or site's logos, client work, screenshots, photos, copy or distinctive signature
interactions one-to-one; don't recreate their projects; don't present output as made or approved by
them. Create original designs for the user's own brand. Never install packages into the user's
project just to satisfy this skill; the scripts and the 3D example are optional.


---

<!-- references/business-types.md -->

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


---

<!-- references/brand-fidelity.md -->

# Brand fidelity — the Brand Lock protocol

The most common failure of AI-made designs: the user gives a logo, colours or a brand guide, and the
output still comes back in the model's favourite palette and fonts. This file makes the brand a
**hard constraint**. Read it whenever the user mentions a brand, logo, brand colours, a style guide,
an existing website, or a company name that already exists.

## 0. Priority order (when things conflict)
1. **Accessibility and legal requirements** (contrast, readable sizes) — first use an approved compliant pair,
   surface or variant; otherwise adjust *lightness* only, never hue.
2. **The brand** (logo, colours, fonts, voice, imagery rules).
3. **The chosen style direction** — it adapts to the brand, never the other way round.
4. Trends and personal taste — last.

A direction is a set of *structures* (layout, type behaviour, imagery treatment, motion). When a brand
exists, you **keep the direction's structure and replace its palette and fonts with the brand's.**

---

## 1. Collect the brand (before any design)

Look for, in this order:
1. **Brand guidelines** (PDF/Figma/Notion): primary/secondary colours with HEX/RGB/CMYK/Pantone,
   typefaces, logo rules (clear space, minimum size, versions), imagery and illustration rules,
   tone of voice, do/don't pages.
2. **Logo file** (SVG/AI/PNG): colours inside the logo are brand colours.
3. **Existing website / app**: extract its real CSS colours and fonts (snippet in §2).
4. **Social media, packaging, signage, uniforms** in photos the user shares.
5. **Nothing given but the company is real**: say you'll build from its public brand only if you can
   check it (browser available); otherwise ask for the logo/colours *once*, or proceed with a clearly
   labelled provisional palette.

Output a **Brand Sheet** before tokens:
```
Brand:        <name>  (source: guideline v2 / logo / live site / provisional)
Colours:      primary #……  (name, where used in brand material)
              secondary #……, accent #……, neutrals #……
              ratio rule (e.g. "70% white, 20% navy, 10% orange")
Fonts:        display <font> / text <font>  → web substitutes if licensed (§5)
Logo:         versions (full, mark, mono), min size, clear space, on-dark version?
Imagery:      photo/illustration rules, colour grade
Voice:        3 adjectives + example phrases; words to avoid
Must-not:     anything the guideline forbids
```

---

## 2. Extracting a brand from a live website

If a browser tool is available, run this on the brand's site and use the result:
```js
(() => {
  const count = (m, k) => m.set(k, (m.get(k) || 0) + 1);
  const hex = (c) => { // "rgb(226, 19, 110)" -> "#e2136e"; keeps alpha colours as they are
    const m = c.match(/^rgb\((\d+), (\d+), (\d+)\)$/);
    return m ? '#' + m.slice(1).map((n) => (+n).toString(16).padStart(2, '0')).join('') : c;
  };
  const colours = new Map(), bg = new Map(), fonts = new Map(), buttons = new Map();
  for (const el of document.querySelectorAll('body *')) {
    const s = getComputedStyle(el);
    if (el.offsetWidth * el.offsetHeight === 0) continue;
    count(colours, hex(s.color));
    if (s.backgroundColor !== 'rgba(0, 0, 0, 0)') count(bg, hex(s.backgroundColor));
    count(fonts, s.fontFamily.split(',')[0].replace(/["']/g, '').trim());
    if (el.matches('a, button, [role="button"]') && s.backgroundColor !== 'rgba(0, 0, 0, 0)') {
      count(buttons, hex(s.backgroundColor));
    }
  }
  const top = (m, n) => [...m].sort((a, b) => b[1] - a[1]).slice(0, n);
  const root = getComputedStyle(document.documentElement);
  const vars = [...document.styleSheets].flatMap(ss => { try { return [...ss.cssRules]; } catch { return []; } })
    .filter(r => r.selectorText === ':root').flatMap(r => [...r.style])
    .filter(p => p.startsWith('--')).map(p => p + ': ' + root.getPropertyValue(p).trim())
    .filter(v => /#|rgb|hsl|oklch/.test(v)).slice(0, 40);
  const meta = document.querySelector('meta[name="theme-color"]');
  return JSON.stringify({ text: top(colours, 8), backgrounds: top(bg, 8), buttons: top(buttons, 5),
    fonts: top(fonts, 5), themeColor: meta && meta.content, cssVars: vars }, null, 1);
})();
```
- The brand colour is usually the **most frequent saturated colour** across text and backgrounds,
  confirmed by `themeColor` and the logo. Button backgrounds help, but many sites use white/ghost
  buttons (tested on bkash.com: text/backgrounds and theme-color gave the brand pink #E2136E, buttons
  were mostly white).
- CSS custom properties (`--primary`, `--brand`) are the most reliable source when present.
- Also read the logo `<img>`/`<svg>` fills.
- Without a browser: ask the user to paste the hex codes or a screenshot of the guideline colour page.

From an image of a logo: estimate the dominant colours, state them as "approx. #…", and ask the
user to confirm exact values when precision matters (print-matched brands, Pantone).

---

## 3. Turning brand colours into a full token set

1. **Keep the exact brand hexes** as primitives (`--brand-primary: #E30613;`). Never "improve" them.
2. **Build tonal ramps** around each brand colour in OKLCH: same hue, lightness stepped 0.97 → 0.20,
   chroma eased at the ends. The exact brand hex sits at its natural step (mark it).
3. **Neutrals from the brand:** take the primary hue at chroma 0.005–0.02 for greys, so the whole UI
   feels "of the brand" even in grey areas. If the brand has its own neutrals (e.g. a warm beige), use them.
4. **Map roles** (semantic tokens) from the brand:

| Role | Take from |
|---|---|
| Primary action (CTA) | Brand primary, or the brand colour the guideline uses for calls to action |
| Accent / highlight | Brand secondary/accent; if none, a lighter/darker step of the primary — **not a new hue** |
| Background | Brand background colour if specified; otherwise white/off-white tinted with the brand hue, or a dark step of the primary for dark directions |
| Ink (text) | Brand dark colour if it passes contrast, else neutral-900 from the brand-tinted ramp |
| Links | Primary (darkened step if needed for 4.5:1) |
| Focus ring | Primary or accent with ≥ 3:1 against background |
| Success / warning / danger | Standard semantic hues, tuned in OKLCH so they sit next to the brand without clashing; if the brand colour IS red/green, shift semantic hues or add icons so meaning isn't confused |

5. **Respect the guideline's proportions.** If the guide says "orange is an accent", don't paint
   hero backgrounds orange — even if the direction is colour-block. Choose a direction whose
   proportions fit the brand (see §6).
6. **Dark mode:** reuse the same hue ramps; brand primary may need a lighter step on dark backgrounds
   — document it as `--color-action-on-dark`.

### Contrast correction without breaking the brand
- If white text on the brand colour fails 4.5:1: (a) use the brand colour for large text/buttons
  with ≥ 18.66 px bold labels where 3:1 suffices, (b) use dark ink on the brand colour, or (c) use a
  darker step of the **same hue** for small-text uses only. Keep the exact hex for big brand moments
  (backgrounds, shapes, logo).
- Yellow/lime/cyan brands: dark text on them; use them as backgrounds and highlights, not text colours.

---

## 4. Brand colours + the style direction: how to merge

- Keep from the direction: layout, hero archetype, type *behaviour* (scale, case, tracking), shape
  language, imagery *treatment*, motion style, signature move.
- Replace from the brand: every colour, the fonts (or closest substitutes), logo, voice, imagery subjects.
- If the direction's signature depends on its palette (e.g. "Dark Tech Neon" with neon green), re-cast
  it with the brand's most saturated colour, or pick a different direction.
- Check after merging: does the page, with the logo hidden, still feel like **this** brand? If it
  feels like the direction's sample palette, you overrode the brand — fix it.

---

## 5. Brand fonts and free substitutes

Use the brand's licensed fonts when the user can self-host them (`@font-face`). If not available,
use the closest free substitute and **say so** in the output:

| Brand font (commercial) | Closest free substitute |
|---|---|
| Helvetica Neue / Neue Haas Grotesk | Inter Tight, Schibsted Grotesk |
| Söhne, Graphik, Untitled Sans | Inter, Geist, Switzer |
| Circular, Gilroy, Product Sans | Plus Jakarta Sans, Manrope, Figtree, Outfit |
| Futura | Jost, Outfit |
| Gotham, Montserrat-style geometric | Montserrat, Figtree |
| Proxima Nova, Avenir | Nunito Sans, Mulish, Figtree |
| Neue Montreal, Aeonik | General Sans (Fontshare), Satoshi (Fontshare), Onest |
| GT America, Founders Grotesk | Archivo, Schibsted Grotesk |
| Druk, Knockout, Tungsten (condensed) | Anton, Big Shoulders Display, Bebas Neue, Oswald |
| Canela, GT Super, Ogg (display serif) | Fraunces, Instrument Serif, Gloock, Zodiak (Fontshare) |
| Didot, Bodoni | Bodoni Moda, Playfair Display |
| Garamond, Sabon | EB Garamond, Cormorant Garamond |
| Tiempos, Lyon | Newsreader, Source Serif 4 |
| Frutiger, Myriad | Hind, Source Sans 3 |
| SF Pro / system UI | the system stack (`system-ui, -apple-system, Segoe UI, Roboto…`) |
| Brand Bangla font (e.g. SolaimanLipi, Kalpurush) | Hind Siliguri, Noto Sans Bengali, Anek Bangla |

---

## 6. Choosing a direction that suits an existing brand

| Brand trait | Directions that fit |
|---|---|
| One strong saturated colour, simple logo | Bold Brand Colour-Block (#5), Neo-Brutal (#20), Swiss Editorial (#1) |
| Black/white + one accent | Swiss Editorial (#1), Industrial (#14), Cinematic Dark (#3), Ultra-Minimal Gallery (#23) |
| Muted, earthy, natural | Warm Craft (#16), Nature-Photo Calm (#11), Quiet Luxury (#2) |
| Navy/blue corporate | Corporate Trust (#15), Clean Product UI (#10), Editorial Magazine (#12) |
| Gold / deep jewel tones | Quiet Luxury (#2), Art Deco (#26), Dark Luxury Noir (#33) |
| Many bright colours | Playful Scrapbook (#6), Kids & Family (#7), Memphis / Retro Pop (#27) |
| Pastels | Soft Clinical Calm (#4), Clean Product UI (#10), Kids (#7) |
| Neon / gradient tech | Dark Tech Neon (#8), Abstract 3D (#9), Immersive 3D World (#22) |

(Direction numbers from `style-directions.md`.)

---

## 7. Logo usage in layouts
- Use the provided logo file (inline SVG when possible). Never redraw, recolour (except approved
  mono/reverse versions), stretch, add effects, or place it on busy backgrounds without a plate.
- Respect clear space (often the height of a letter in the logo) and minimum size (typically
  ≥ 24 px tall on screen for wordmarks).
- On dark/photo backgrounds use the reverse version; if none exists, place the logo on a solid area.
- Favicon from the logo mark; app icon with the brand background colour.

---

## 8. Brand voice in copy
- Use the brand's adjectives and vocabulary; reuse their taglines and product names exactly.
- Formal vs casual, "we/you", emoji or not, English/Bangla mix — copy the guideline.
- Write CTAs in the brand's voice ("Get started" vs "Let's go" vs "Request a consultation").

---

## 9. Brand Token Map & verification (mandatory output when a brand exists)

Add this table under the Direction Card (for a small revision, keep it in your notes and show only what changed):
```
| Token                | Value     | Source                     |
|----------------------|-----------|----------------------------|
| --brand-primary      | #E30613   | guideline p.12 (exact)     |
| --color-action       | #E30613   | = brand-primary            |
| --color-action-hover | #B8050F   | primary ramp 700 (derived) |
| --color-bg           | #FFFFFF   | guideline                  |
| --color-ink          | #1A1A1A   | guideline "Brand Black"    |
| --font-display       | Anton     | substitute for Druk (paid) |
```
**Verification before delivering:**
- [ ] Every colour in the code is a token from this map (search the code for stray hex values).
- [ ] No hue appears that is not in the brand or derived from it (semantic colours excepted).
- [ ] The guideline's colour proportions are visible on the page.
- [ ] Fonts are the brand's or the declared substitutes.
- [ ] The logo is the real file, correct version, with clear space.
- [ ] Voice matches the brand adjectives.
- [ ] Contrast fixes used an approved pair or changed lightness only (never hue); logo untouched.

---

## 10. No brand yet? Create a small, distinctive one
When the user has no brand, the Direction Card's palette and type *are* the brand. Make it ownable:
- One unexpected but fitting colour (not indigo #6366F1 or the industry cliché unless chosen on purpose).
- A display font with personality + a quiet text font.
- One graphic device (a shape, a line, a crop, a pattern) used consistently.
- Write it as a Brand Sheet (§1) so later pages stay consistent.


---

<!-- references/revision.md -->

# Feedback and revision decisions

## Read the request in parts

1. Compare the user's words with the existing screen and previous approvals. Record what they liked, disliked, asked for and explicitly ruled out. Do not infer rejection of untouched work from frustration with a single element.
2. Separate symptoms from requested solutions. Preserve an explicit solution when feasible. If the user is unsure about the mechanism, choose the most understandable behavior for their transaction model.
3. For each problem write one test that can fail. Give each change a reason. Changes outside scope need an actual dependency.
4. For a design-only brief, label proposed checks and state what remains unverified. For implemented changes, compare a before and after at equal dimensions and with the same content. Include a high-stress state. Tell the user what remains uncertain.

| Feedback | First hypothesis to test | Common overreaction | Evidence of a better outcome |
| --- | --- | --- | --- |
| “People miss ready-made shirts” | Label, navigation depth, catalogue order or search terms | Half of the hero becomes a second advertisement | One visible route from Home and Products on phone and desktop |
| “The hero feels AI-made” | The typography, copy and motif have no direct tie to the business | Replace a swoosh with a glow | One specific product story survives removal of the logo |
| “Make this clean” | Too many equal elements, missing grouping or poor baseline alignment | Remove information and shrink type | Primary action remains obvious. Price, availability and consequences remain readable |
| “Make it premium” | Weak imagery, careless crops, repeated spacing, generic fonts or inconsistent controls | Gold, black or an invented luxury slogan | A controlled crop, aligned type, credible proof and easy completion |
| “Make it 2026” | Current product expectations, hierarchy and responsiveness | All current trends on one page | One purposeful contemporary technique, evidence that it supports the task |
| “I want motion” | Explain a sequence, reveal geometry or confirm an action | Every section flies in | Name what the person learns and demonstrate it in the fallback |
| “The button feels wrong” | Wrong action, moment or transaction unit | Change only border radius | User can predict what changes and undo it |
| “Just change the colors” | Specific palette or accessibility problem | New structure or font | Elements outside the palette remain stable |
| “Why did you do this?” | Request for reasoning | Change the implementation before answering | Evaluate the decision against the brief, explain or acknowledge the miss |

## An example with three independent decisions

A Buffalo printer wants business leads and also sells existing designs. Protect the brand, file upload, artwork editor, text and layer tools, saved projects and quote logic.

- **Discovery.** Put “Ready-made apparel” in visible navigation and near the start of the catalogue. Index style names and common terms. Check phone navigation with the menu closed. A persistent shortcut may be useful. Avoid repeating it at every vertical step.
- **Art direction.** If the user also rejects the hero, compare one coordinated order across a shirt, poster and cup against one documentary frame of a print coming off the press. A unified set communicates breadth. A process close-up emphasizes craft. Choose using the shop's priority and real available photography. Keep a single focal point even if both choices remain accessible.
- **Quantity.** For a multi-size request, treat each variant as a separate line. Make typed numbers, plus and minus controls and a single review action work together. State whether changing the number saves immediately. Zero removes a selection in a zero-based picker. Prevent accidental deletion in a committed order. Preserve notes and links to files when editing.

A split layout can work when the customer genuinely must choose between two peers. The fact that both categories exist is insufficient evidence. If the user specifically chooses a split, unify the scale, lighting and hierarchy and check each route on a narrow phone.

## Freeze the working parts

Before implementation list the relevant paths, stable IDs, existing components and state owners. Reuse them. Avoid moving an unrelated button, replacing an approved font, adding a new dependency, changing persisted data keys or erasing user edits. After implementation compare changed files with that list. If a wider change was needed, name the dependency and the regression test.


---

<!-- references/concept-engine.md -->

# Concept engine — how to stop generic design

Award-winning sites are not "a nice style applied to sections". Each one has a **big idea**: one
concept that decides the layout, the motion, the imagery and the copy. Generic AI design skips this
step and jumps to a template. This file makes the concept step mandatory.

---

## 1. Why AI designs look generic (and the fix for each)

| Generic symptom | Why it happens | Fix |
|---|---|---|
| Same purple/blue/indigo palette | Model's statistical default | Palette comes from the brand (`brand-fidelity.md`) or from the concept's world (a coffee brand's palette from roasted beans, crema, kraft paper) |
| Inter/Poppins everywhere | Default font | Pick type from the concept's era/material (`ui-craft.md` §2.4) |
| Centred hero + 2 buttons + screenshot | Template memory | Choose a hero archetype that expresses the concept (`layout-archetypes.md`) |
| 3 identical icon cards | Easiest "features" layout | Tell features as a sequence, a comparison, an interactive demo, an index list, a story |
| Same section rhythm on every site | Copying blueprints | Rhythm follows the story: tension → release, dense → airy |
| Stock "people with laptops" imagery | No imagery concept | Define one imagery family and its treatment |
| Motion = fade-up on everything, once | No motion concept | Motion expresses the concept (a thread unspools, a page turns, steam rises) and is reversible (`motion-library.md`) |
| Copy = "Empower your business with innovative solutions" | No voice | Specific claims, the brand's voice, real numbers |
| Every project looks like the previous one | No variety mechanism | The variety rules in §5 |

---

## 2. Concept first: the Concept Card

Write this **before** the Direction Card:
```
Business truth:  the one thing that is true and specific about this business (from the Business Profile)
Big idea:        a metaphor, world or behaviour that expresses that truth, in ≤ 8 words
How it shows up:
  Layout      → how the idea shapes structure (e.g. "a recipe card per section", "one long river")
  Motion      → what scrolling/hovering does in the idea's world (e.g. "scroll pours the coffee")
  Imagery     → what we photograph/illustrate/model
  Type        → which type world fits (e.g. "old shop signage", "lab labels", "race numbers")
  Copy hook   → headline written inside the idea
Peak moment:     the one interaction people will remember and share
Risk check:      could this idea hurt usability or conversion? how we keep the CTA obvious
```

---

## 3. Ten ways to find a big idea (use at least two, keep the best)

1. **Product truth → metaphor.** What does the product *do*? Turn it into a visual action.
   A logistics company → the page is a route that draws itself as you scroll. A savings app →
   a jar that fills. A noise-cancelling headphone → the page goes silent (sound fades, type thins).
2. **Material & texture.** What is it made of, or what does it feel like? Paper, steel, linen, glass,
   soil, neon, chalk, clay. Let the material decide surfaces, grain, type and motion.
3. **Place & culture.** Where is it from? A Dhaka street-food brand → rickshaw-art colour and hand-
   painted type. A Nordic hotel → fog, pine, long silences. Use local references respectfully and
   specifically.
4. **Era & genre borrowing.** Borrow a visual language from a period or medium: Swiss posters, 70s
   magazines, 90s OS windows, VHS, arcade, Bauhaus, Art Deco, film titles, comic books, newspapers,
   scientific journals, airport signage, packaging labels.
5. **The interface is the product.** The website behaves like what's sold: a game studio's site is
   playable; a camera brand's site has a shutter and focus pull; a stationery brand's site is a desk
   you rearrange; a music label's site is a turntable.
6. **Journey / time.** Scroll = time: a day (morning → night), a season, a lifecycle (seed → tree),
   a process (raw → finished), a history (founding → today).
7. **Data as art.** Turn the brand's real numbers into the visual: a climate fund's site built from
   temperature stripes; a running app's hero drawn from route GPS lines.
8. **Typographic concept.** The headline *is* the visual: giant cropped words, type that reacts to the
   cursor, a manifesto that lights up word by word, a variable font that breathes.
9. **Constraint concept.** One self-imposed rule: only one colour; only black-and-white photography;
   everything in a 3×3 grid; everything is a list; no images at all; everything hand-drawn.
10. **Play / collection.** Let users collect, drag, stack, mix or build: stickers, a moodboard,
    a playlist, a product configurator, a personality quiz.

**Good big ideas are:** specific to this business (wouldn't work for a competitor), simple enough to
say in one sentence, and expressible in layout + motion + copy at the same time.

---

## 4. Diverge, then converge

When starting a design (or when the user asks for options):
1. Write **three Concept Cards from different idea sources** (e.g. #1 metaphor, #4 era, #9 constraint).
2. Place them on a spectrum: **safe** (convention + one twist) · **distinctive** (clear concept,
   L1–L2 motion) · **bold** (award-level, L2–L4).
3. Recommend one with a reason tied to the business goal; build it unless the user picks another.
4. For production work (e-commerce, SaaS app screens), keep the concept in the brand layer (hero,
   section openers, empty states, loaders, 404, emails) and keep flows conventional.

---

## 5. Variety rules (no two designs alike)

> These rules apply to **new** designs and to requested alternatives. A **revision** keeps every
> approved decision (font, palette, hero, photos) and changes only what was asked; see `revision.md`.

- **Within a conversation:** each new design changes at least 4 of these 8 axes vs. the previous one:
  palette base, type genre, shape language, hero archetype, imagery family, density, signature move,
  section rhythm. Also change the **idea source** (§3) — never two "metaphor" concepts in a row.
- **Across similar businesses:** two clinics, two cafés or two SaaS tools must not get the same
  direction + hero. Use the library (`library/<category>.md`): pick references from *different*
  style clusters each time.
- **Tie-breaker seed:** when two or more directions fit equally well, choose by a seed from the brand
  name: add the alphabet positions of its first three letters, divide by the number of candidates,
  and take the remainder (0 = first candidate). This prevents falling back to a favourite.
- **Ban list per session:** keep a running list of the palettes, fonts and hero archetypes already
  used in this chat; don't reuse them unless the brand requires it.

---

## 6. Generic-design detector (run before delivering)

Score 1 point for each that is true. **3 or more = redesign the weak parts.**
- [ ] The palette could belong to any company in this category.
- [ ] The headline could be pasted onto a competitor's site unchanged.
- [ ] The hero is "headline left/centre + buttons + image/screenshot" with no twist.
- [ ] Features are shown as a grid of identical icon cards.
- [ ] Every section has the same width, padding and alignment.
- [ ] The only motion is fade-up on scroll.
- [ ] Imagery is generic stock or placeholder boxes.
- [ ] Fonts are a default sans (Inter, Roboto, Poppins, Open Sans) with no display face.
- [ ] Nothing on the page would make someone screenshot it.
- [ ] Removing the logo, you can't tell whose site it is.

---

## 7. Self-score like an award jury

Awwwards juries score **Design 40% · Usability 30% · Creativity 20% · Content 10%**.
Before delivering, score your design 1–10 on each and write one sentence per score:
- **Design:** hierarchy, typography, colour, layout, polish, consistency.
- **Usability:** clarity, navigation, speed, accessibility, mobile.
- **Creativity:** the big idea, originality, the peak moment.
- **Content:** copy quality, imagery, storytelling, real information.
If any score is below 7, fix that area first. Creativity below 7 means the concept step was skipped.

A self-score is a critique aid, not evidence. It never overrides a failed check from
`verification.md`: a missing required task, a broken control, an inaccessible flow or a visual you
could not render. Report those as fail or unverified, whatever the score.

---

## 8. Style families to draw from (all have award-winning examples in `library/styles/`)

| Family | When it wins | Danger |
|---|---|---|
| **Minimal** (ultra-white, gallery, Swiss, Japanese ma) | Luxury, architecture, fashion, art, premium tech | Looks empty or unfinished if type and spacing aren't perfect |
| **Editorial** (magazine, newspaper, index lists) | Media, culture, fashion, agencies, long-form brands | Too much text without hierarchy |
| **Retro** (70s, 80s Memphis, 90s OS, Y2K, pixel, Art Deco, Bauhaus, Swiss poster) | Food & drink, music, games, youth, creative tools | Pastiche; readability; must still feel current |
| **Maximal / colour-block / collage** | Youth, entertainment, festivals, FMCG, creative brands | Chaos without hierarchy; slow pages |
| **Brutalist / raw** | Developers, art, fashion, avant-garde studios | Alienating mainstream users |
| **Cinematic / photographic** | Hospitality, automotive, real estate, film, sport | Slow loads; text contrast on photos |
| **Illustrated** | Education, kids, healthcare (approachable), fintech for newcomers | Childish for premium brands |
| **3D / immersive** | Launches, tech, gaming, luxury, campaigns | Performance, accessibility, gimmick without story |
| **Kinetic typography** | Agencies, events, music, manifestos | Motion sickness; readability |
| **Organic / natural / craft** | Food, wellness, sustainability, artisan | Generic "earthy beige" sameness |


---

<!-- references/direction.md -->

# Art direction that leads to a build

## Define the frame

Fill this compact brief for a major visual decision. Keep it in the working notes unless a spec or options were requested.

| Decision | What to specify |
| --- | --- |
| Outcome | Who is looking, what evidence will help them, next action and one non-goal |
| Protected | Approved brand elements, exact content, references the client owns, working flows |
| First read | One sentence someone could say after five seconds, followed by the visible evidence |
| Composition | Focal subject, relative size, alignment line, first text block, supporting information and space that stays empty |
| Asset plan | Source, permission, aspect ratio, lighting, focal point, alternate mobile crop and honest fallback |
| Type | Actual family, weights, longest meaningful line, desktop and phone wraps, local script support |
| Behavior | Trigger, visible change, reason, exit, re-entry, keyboard/touch and reduced-motion equivalent |
| Distinction | One detail a competitor could not borrow unchanged |
| Verification | One falsifiable task, one visual concern and how each will be checked |

## Choose by comparing actual material

Use a single content pack. Keep the same product, logo, business goal and key facts. A first comparison can be a paired thumbnail or two HTML compositions. Change at least one meaningful relationship, such as product scale relative to text or the way the user encounters evidence. When rendering isn't possible describe the competing structures and mark the comparison conceptual.

Eliminate candidates that violate a constraint, hide the task or rely on unavailable imagery. Then compare first read, differentiated brand cues, scan effort, responsive crop, input burden, maintainability and render cost. Select a direction for a specific reason. Changing three colors on the same skeleton counts as one direction.

### Example composition study for a print company

| Criterion | Coordinated campaign | Process documentary |
| --- | --- | --- |
| Main image | A shirt folds over a poster, with a matching mug in the negative space | Close view of ink detail and textile texture, one hand and a press |
| Typography | Three to six words describing the service in an intentionally calm area | Compact caption on a solid surface adjacent to the image |
| Next action | Plan a print project | Start a custom design |
| Secondary route | Direct apparel link and product collection | Direct apparel link and product collection |
| Phone crop | Tight pair of overlapping objects, title above image if overlaid text fails | Show print result before the mechanism, keep action out of the photo |
| Reject when | Products look unrelated or the campaign would imply an unearned client relationship | The crop reads like a machine seller or hides all examples of finished work |

## Translate adjectives into choices

- **Editorial** means visible relationships among a headline, byline, caption and image. Establish one consistent line of alignment and allow an intentional exception.
- **Minimal** means an explicit hierarchy with fewer competing signals. Preserve labels and task information. Reduce chrome before reducing legibility.
- **Immersive** means a scene responds coherently to input. Choose one point of view and an exit. The story must make sense when read without motion.
- **Distinctive** means a repeatable brand decision. Derive a framing system from packaging, a transition from how the product opens, or an interaction from a real production step.
- **Premium** requires controlled image quality, precise text fitting and continuous behavior across navigation, selection, waiting, errors and confirmation.

## Direct images deliberately

Use actual approved assets first. If creating a campaign image, specify subject, activity, focal length or perspective, surface, key light, negative space, copy-safe area and crop variants. Keep crucial lettering and interaction labels as real HTML. Do not represent an illustrative project as a real customer order. When an image is weak, use a typographic or process-led design without fabricating evidence. Compare bright and dark frames under any overlay text.

## Four final questions

Can I remove the decoration and still explain the concept? Does a buyer have a clear action without waiting for animation? What becomes visible just below the first viewport? Which element would I remove if the screen were 25% narrower? Use answers to change the design, not to justify a template.


---

<!-- references/style-directions.md -->

# Style directions library

35 distinct art directions, distilled from ~1,370 published works by 18 studios and 2,794 Awwwards winners (see
`agency-studies.md` and `interactive-3d-motion.md`). **Top studios have no single house style.** They pick a direction for each
client from its industry, audience, price tier and personality. Do the same: pick ONE direction
per project (optionally borrowing one element from a second), then build tokens from its recipe.

Each entry gives: **Feel** · **Best for** · **Seen at** (studio, project) · **Palettes** (2 options,
hex) · **Type** (free fonts: Google Fonts / Fontshare) · **Layout** · **Shape & components** ·
**Imagery** · **Motion** · **Signature moves** · **Avoid**.

Hex values are starting recipes. Adapt them to the brand.

---

## 1. Swiss Editorial Minimal
- **Feel:** intellectual, precise, gallery-quiet.
- **Best for:** architecture, design studios, portfolios, consultancies, publishers, museums.
- **Seen at:** Dcastalia (Ar-EA architects), Shakuro (Per Appelgren photographer, industrial designer portfolio), Tubik (architecture & modernism archive).
- **Palettes:**
  - A: paper #F5F3EE, ink #111111, grey #8A8A85, hairline #D9D6CF, one tiny signal colour (#E6452E).
  - B: pure white #FFFFFF, black #0A0A0A, cool grey #9AA0A6.
- **Type:**
  - Newsreader / Times-like serif for headlines + Inter Tight or Neue Haas–like grotesk (Inter Tight, Geist) for labels.
  - Or all-grotesk at two sizes only.
- **Layout:**
  - Strict 12-column grid, visible hairline rules.
  - A numbered **project index table** ("Selected Work": No. / Project / Location / Year).
  - Big vertical numerals, captions in small caps, lots of empty columns.
- **Shape:** 0px radius, 1px rules, text links with underline instead of buttons, no shadows.
- **Imagery:** large architectural/product photos, technical drawings, plans, diagrams (golden spiral, sections).
- **Motion:** slow fades, image reveal by clip-path, cursor-follow image preview on index rows.
- **Signature moves:**
  - Index table with hover image preview.
  - Footnote-style captions.
  - Chapter title slides ("01 — Method").
- **Avoid:** pills, gradients, emoji, rounded cards, stock smiles.

## 2. Quiet Luxury Serif
- **Feel:** expensive, slow, confident, whisper not shout.
- **Best for:** luxury real estate, hotels, private clubs, jewellery, watches, high-end interiors, distributors of premium brands.
- **Seen at:** Dcastalia (Meghna "a SYMPHONY *of* FINESSE", Sanmar, Rupayan, ShelTech, Emaa), Digitomark ("LUXURY SCULPTED IN EVERY *Line*"), Shakuro (Greensward golf "Tradition on the tee").
- **Palettes:**
  - A: charcoal #1C1B19, bone #EFEBE3, sage-grey #A6A897, brass #B08D57.
  - B: deep olive-black #15170F, linen #E8E2D6, olive drab #5D5A3C, taupe #9C8F7A.
- **Type:**
  - Instrument Serif / Cormorant Garamond / Bodoni Moda display (light weight, large).
  - With tracked all-caps labels in Jost or Manrope.
  - Mix in italic words: "FROM SERVICE *to* SIGNATURE".
- **Layout:**
  - Full-bleed cinematic photo hero with the headline bottom-left.
  - Long vertical rhythm, one idea per screen, asymmetric image pairs, 4-up dark image rail for projects.
- **Shape:** 0–4px radius, thin outline buttons, underlined text CTAs ("Discover →"), no heavy shadows.
- **Imagery:** architectural dusk photography, interiors with warm light, lifestyle with real families, close-up material textures (marble, brass, wood).
- **Motion:** slow parallax, image scale 1.05 → 1 on reveal, letter-spaced fade-ins.
- **Signature moves:**
  - Serif headline with one italic word.
  - Tiny caps metadata ("GULSHAN · 12 FLOORS · 2027").
  - Gold hairline dividers.
- **Avoid:** bright colours, pills, playful icons, crowded grids, discount badges.

## 3. Cinematic Dark Photo
- **Feel:** dramatic, filmic, high-end tech or performance.
- **Best for:** automotive, motorbikes, premium sport, real-estate towers, energy, airlines, launches.
- **Seen at:** Fantasy (Range Rover Velar CGI, Royal Caribbean, UFC), Dcastalia (JCX towers, CF Moto, Omera "ELEVATING ENERGY"), Orizon (MyAuto, Polestar), Dipa (Lenna automotive).
- **Palettes:**
  - A: black #0B0B0C, graphite #1E1F22, white #F5F5F5, one hot accent (amber #FF8A00 / cyan #21D4FD / red #E10600).
  - B: midnight #0A0F1C, steel #8B95A7, ice #E8F1FF.
- **Type:** wide or condensed grotesk caps (Archivo Expanded, Anton, Big Shoulders Display, Space Grotesk) + Inter for body.
- **Layout:**
  - Full-screen photo/video hero.
  - Huge cut-off word behind the product ("CF MOTO").
  - Spec strip with big numbers, horizontal model selector, dark sections throughout.
- **Shape:** sharp or 8px radius; glass chips with backdrop blur; thin outline icons.
- **Imagery:** product hero shots with rim light, night cityscapes, motion blur, CGI renders.
- **Motion:** video loops, scroll-scrubbed product rotation, number counters, light sweeps.
- **Signature moves:**
  - Giant clipped word behind the product.
  - Spec numbers in a row.
  - Hotspot pins on the product.
- **Avoid:** pastel, rounded cartoon icons, white backgrounds everywhere.

## 4. Soft Clinical Calm
- **Feel:** trustworthy, clean, caring, scientific.
- **Best for:** pharma, biotech, hospitals, clinics, telehealth, dental, insurance.
- **Seen at:** Musemind (Luminara pharma, Medical therapy), Dcastalia (Unico Hospital "*Wellness* begins now"), Dipa Inhouse (health ring, sage gradients), Notionhive.
- **Palettes:**
  - A: white #FFFFFF, mist #F3F6F4, sage #A8C5A0, bottle green #1F3B2D, ink #18211C.
  - B: white, ice blue #EAF3FB, clinical teal #0F8B8D, navy #10243E.
- **Type:**
  - Two-tone grotesk headline (black key phrase, grey rest) in Manrope / Plus Jakarta Sans / Figtree.
  - Optional serif accent for wellness.
- **Layout:**
  - Split hero: headline + stats row (20+ years / 25+ products / 10K patients) left, real clinician photo right.
  - Pipeline/process timelines, doctor cards, appointment widget.
- **Shape:** 16–20px radius, soft borders, light shadows, pill CTAs.
- **Imagery:** real lab and clinician photography (no stock smiles), thin-line molecular / geometric illustrations, soft 3D glass molecules.
- **Motion:** gentle fades, counter animation, no flashy effects.
- **Signature moves:**
  - Thin-line molecule pattern.
  - Stats row as trust proof.
  - Calm green/blue tints for section backgrounds.
- **Avoid:** red as a primary colour, neon, dark mode for patient-facing pages, cartoon medical icons.

## 5. Bold Brand Colour-Block
- **Feel:** confident, modern startup, instantly recognisable.
- **Best for:** consumer fintech, marketplaces, B2C startups, rebrands, SaaS with strong brand.
- **Seen at:** Halo Lab (Kony yellow, Relocatenow orange, Plantons green, Claud, Wingly), Ramotion (Descript, Stable, Proemion), Musemind (Homiberia magenta, Cashless blue).
- **Palettes:**
  - A: signal yellow #FFD400 + black #0A0A0A + white.
  - B: electric orange #FF5A1F + cream #FFF4E8 + ink #1A1A1A.
  - C: brand green #12B76A + forest #0B3B2A + mint #DFF7EA.
  - Pick ONE dominant colour and let it fill whole sections.
- **Type:** heavy geometric/grotesk display (Clash Display, Cabinet Grotesk, Satoshi Black, Bricolage Grotesque) + Satoshi/DM Sans body.
- **Layout:**
  - Full-colour hero sections.
  - Oversized logo mark used as a graphic (cropped, repeated).
  - Alternating full-colour and white bands.
- **Shape:** consistent shape derived from the logo (e.g. all corners 0 or all 32px); chunky buttons.
- **Imagery:** brand applied to real objects (cards, keychains, totes, billboards, caps), phones in hand, people photos cut out on colour.
- **Motion:** bold slide/scale transitions, logo morphs.
- **Signature moves:**
  - Logo symbol as a supergraphic.
  - Everything one colour.
  - Real-world brand mockups section.
- **Avoid:** more than one bright colour, gradients, timid greys.

## 6. Playful Scrapbook / Sticker Pop
- **Feel:** fun, social, youthful, handmade.
- **Best for:** Gen Z apps, gifting, social, events, creator tools, snack/food brands.
- **Seen at:** Halo Lab (Giftful scrapbook), Musemind (VIZA Gen Z hot pink/yellow), FocoTik (Fozzy comic e-commerce, Snack Box), Shakuro (Gen-Z "FOCUS ON THE FUTURE" collage).
- **Palettes:**
  - A: bubblegum #FF6FB5 + sunshine #FFE14D + ink #161616 + paper #FFF9F0.
  - B: tomato #FF4B3E + cobalt #2B50FF + lime #C6F432 + white.
- **Type:**
  - Chunky rounded or distorted display (Rubik Mono One, Bagel Fat One, Dela Gothic One, Chillax).
  - Handwritten notes (Caveat, Gochi Hand).
  - Body: Nunito / DM Sans.
- **Layout:**
  - Collage hero with cut-out photos, tilted cards, stickers, torn paper, tape.
  - Marquee bands, overlapping elements.
- **Shape:** mixed — stickers with white outline + drop shadow, rotated -4°…4°, wavy edges.
- **Imagery:** cut-out people, product stickers, doodles, emoji-like icons, polaroids.
- **Motion:** wobble on hover, sticker pop-in, marquee text, confetti on success.
- **Signature moves:**
  - Stickers and tape.
  - Handwritten annotations with arrows.
  - Rotated cards.
- **Avoid:** strict grids, corporate stock, thin serif luxury cues.

## 7. Kids & Family Rounded
- **Feel:** safe, warm, cheerful, easy.
- **Best for:** baby products, kids' learning, parenting, toys, family health.
- **Seen at:** Dcastalia (Avonee baby e-commerce), Musemind (WonderBuddy, Kidex, Bebey), Notionhive (characters).
- **Palettes:**
  - A: cream #FFF8EE, teal #1BB5AE, bubble pink #FF6F91, navy #2E2A5A.
  - B: sky #8ED1FC, sunflower #FFC93C, grass #6CCB5F, cocoa #4A3426.
- **Type:** rounded display (Baloo 2 / Baloo Chettan, Fredoka, Nunito Black) + Nunito / Noto Sans body.
- **Layout:** big friendly hero with a mascot or baby photo, wavy section dividers, striped bands, scalloped badges, calculators and helpers (size guides).
- **Shape:** 24px+ radius, blob shapes, wavy borders, thick 2px outlines.
- **Imagery:** mascots, hand-drawn doodles (sun, clouds, flowers, stars), soft real parent/baby photos.
- **Motion:** bouncy springs, floating clouds, mascot reactions.
- **Signature moves:**
  - Doodles around photos.
  - Wavy stripe bands.
  - A friendly helper tool (size calculator, age selector).
- **Avoid:** dark mode, thin type, serif luxury, dense tables.

## 8. Dark Tech Neon Glow
- **Feel:** powerful, futuristic, developer/AI-native.
- **Best for:** AI products, dev tools, cybersecurity, crypto/Web3, data infrastructure, gaming platforms.
- **Seen at:** Orizon (dark fintech neon green arcs, AION banking), Outcrowd (dark SaaS), Ramotion (Puzzle), Shakuro (crypto, Cyberview), Musemind (EV, cybersecurity dashboards), FocoTik (Movexa).
- **Palettes:**
  - A: #07080A bg, #111317 surface, neon green #3DFF8F, text #EDEDED, muted #7C828D.
  - B: #0A0A1F, violet #7C5CFF → cyan #22D3EE glow, text #E9E9F5.
  - C: #0C0C0C + signal orange #FF5A1F.
- **Type:** Geist / Space Grotesk / Inter Tight + a mono (JetBrains Mono, Geist Mono) for labels and numbers.
- **Layout:**
  - Centered or left headline over a glowing arc/grid.
  - Product UI screenshot as hero, bento features, code/terminal blocks, changelog-like lists.
- **Shape:** 8–12px radius, 1px borders rgba(255,255,255,.08), inner glows, gradient borders.
- **Imagery:** product UI, light trails, particle fields, wireframe globes, glowing 3D objects.
- **Motion:** beam/border sweeps, typing effects, glow pulses on live data.
- **Signature moves:**
  - Glowing horizon arc.
  - Mono uppercase labels.
  - Gradient-border cards.
- **Avoid:** using it for healthcare/kids/food; more than one glow colour; low-contrast grey text.

## 9. Abstract 3D & Gradient Ribbon
- **Feel:** optimistic, innovative, brand-forward tech.
- **Best for:** AI SaaS, voice/creative AI, fintech brands, platform launches.
- **Seen at:** Ramotion (Murf AI ribbon, Cycode cubes, Flatfile prisms, startup chrome loops), Cuberto (Magma, Kelvin Zero), Outcrowd (3D hero illustrations), Fantasy (FLUID abstract).
- **Palettes:**
  - A: lavender #EFEAFF bg, ribbon yellow #FFC93C → pink #FF4D8D → violet #7B2FF7, ink #160F2E.
  - B: white + cobalt #2F5BFF 3D object + ice #EAF0FF.
  - C: black + iridescent chrome.
- **Type:** Satoshi / General Sans / Sora / Outfit, medium weight, tight tracking.
- **Layout:** large 3D object or ribbon as the hero centrepiece, short headline beside, features on light cards, logo wall.
- **Shape:** 20–28px radius, soft shadows, pill buttons OK here.
- **Imagery:** rendered 3D (glass, chrome, clay, ribbons), no stock photos.
- **Motion:** slow object rotation, ribbon flow on scroll.
- **Signature moves:**
  - One hero 3D object that is the brand's symbol.
  - A gradient ribbon that links sections.
- **Avoid:** mixing photo and 3D carelessly; rainbow gradients without a system.

## 10. Clean Product UI / Bento SaaS
- **Feel:** clear, efficient, professional.
- **Best for:** B2B SaaS, CRM, HR, finance tools, dashboards, admin panels, productivity.
- **Seen at:** Fireart (systematic app/dashboard work), Ofspace (CRM, AI agent dashboards, design systems), Outcrowd (task/HR dashboards), Orizon (light dashboards), Musemind (CRM, dropshipping).
- **Palettes:**
  - A: #F6F7F9 bg, #FFFFFF cards, ink #101828, muted #667085, one product colour (blue #2E6BFF / green #16A34A / violet #6D5DF6 / orange #F97316).
  - B: warm grey #F4F3F0 + black + lime #D4F25A.
- **Type:** Inter / Geist / Plus Jakarta Sans; tabular numbers for data.
- **Layout:**
  - Sidebar + top bar.
  - KPI row → main chart → table; bento grid on marketing pages.
  - Tabbed feature showcase.
- **Shape:** 12–16px radius, 1px borders, very light shadows, status pills.
- **Imagery:** the product itself (real-looking data), small avatars, icons (Lucide/Phosphor).
- **Motion:** micro-interactions only (hover, skeletons, toasts).
- **Signature moves:**
  - Realistic data.
  - Every state designed.
  - Keyboard hints.
  - Command palette.
- **Avoid:** decoration that competes with data; more than one accent colour on charts.

## 11. Nature-Photo Calm Product
- **Feel:** human, optimistic, breathable.
- **Best for:** productivity, wellness/meditation, climate, agritech, habit apps, insurance with heart.
- **Seen at:** Halo Lab (Misso: meadow and sky photos behind UI cards, "plant a goal (✻) → watch it grow"), Dipa Inhouse (sage gradients), Ofspace (Holy Plant), Zajno (Urban Rituals).
- **Palettes:**
  - A: sky #CFE6FF, grass #3FA34D, paper #FAFAF7, ink #0F172A, sticky-note yellow #FFE873.
  - B: fog #E9EDE6, moss #4E6B3A, clay #C9774B.
- **Type:** serif display (Fraunces, Regional-like, Newsreader) + neutral grotesk (Inter, Neue Montreal-like Manrope).
- **Layout:**
  - Full-bleed landscape photo with UI cards floating in the sky.
  - Big calm headline, few sections, lots of air.
- **Shape:** 20px radius, frosted cards, soft shadows.
- **Imagery:** real landscapes (meadows, sky, forests, water), plants, natural light portraits.
- **Motion:** slow drift of clouds/cards, gentle parallax.
- **Signature moves:**
  - Inline glyph inside headline brackets "(✻)".
  - Arrows "→" as verbs.
  - Sticky notes.
- **Avoid:** neon, dense dashboards in marketing, stock office photos.

## 12. Editorial Magazine / Collage
- **Feel:** cultural, opinionated, rich in content.
- **Best for:** media, blogs, NGOs, festivals, museums, art platforms, news.
- **Seen at:** Shakuro (Street Art News "STORIES IN BETWEEN LAYERS OF PAINT"), Tubik (Red Dot editorial site, museum chapters, "THE ALABAMA SOLUTION"), Notionhive (The Daily Star).
- **Palettes:**
  - A: newsprint #F7F5F0, ink #111, editorial red #E2231A.
  - B: off-white + black + one spot colour per section/issue.
- **Type:**
  - Stacked condensed caps display (Anton, Oswald, Bebas Neue, League Gothic) + bookish serif body (Source Serif 4, Literata, Lora).
  - Or a high-contrast serif headline (Playfair Display).
- **Layout:**
  - Magazine grid: lead story + secondary column + numbered lists.
  - Pull quotes, drop caps, bylines, category kickers, horizontal-scroll features.
- **Shape:** 0 radius, rules between columns, image captions.
- **Imagery:** strong documentary photography, collage, art, black-and-white with one spot colour.
- **Motion:** minimal; page-turn transitions; sticky headers.
- **Signature moves:**
  - Stacked giant headline that breaks the grid.
  - Kickers (small red category labels).
  - Numbered "Most read".
- **Avoid:** SaaS cards, pill buttons, gradients.

## 13. Retro Poster / Y2K / Pixel
- **Feel:** nostalgic, witty, crafty, culture-savvy.
- **Best for:** creative agencies, events, music, games, coding schools, creative tools, bars/cafés.
- **Seen at:** Orizon (retro website for digital agencies, "pomo"), Shakuro (Zenva pixel-art), Halo Lab (Zoomsphere Bauhaus geometric characters), Notionhive (retro travel posters).
- **Palettes:**
  - A: cream #F3E9D2, tomato #E94B35, mustard #F2B134, teal #1F7A74, ink #1D1D1B.
  - B: Y2K chrome silver + electric blue #2D5BFF + acid #D7FF3A.
  - C: pixel black + 8-bit palette.
- **Type:** retro display (Bowlby One, Shrikhand, Righteous, Press Start 2P for pixel, Monoton) + Space Mono / DM Sans.
- **Layout:** poster grid (tiles of colour, each a mini poster), badges, ticket stubs, halftone, Bauhaus shapes.
- **Shape:** circles/half-circles/triangles as modules; thick outlines; offset solid shadows (4px 4px 0 #000).
- **Imagery:** halftone photos, flat geometric characters, pixel art, grain texture.
- **Motion:** stepped (steps()) animations, flicker, ticker.
- **Signature moves:**
  - Offset hard shadows.
  - Geometric shape characters.
  - Grain overlay.
- **Avoid:** glassmorphism, thin luxury serif.

## 14. Industrial Bold Condensed
- **Feel:** strong, reliable, engineered, big-scale.
- **Best for:** manufacturing, steel, cement, logistics, shipping, energy, construction, engineering firms.
- **Seen at:** Musemind (Teravo logistics "MOVE" billboard, Dustrial), Dcastalia (AKS steel "Building Tomorrow", Abul Khair, Civil Engineers "SHAPING", Omera), FocoTik (PRYMEQ shipping).
- **Palettes:**
  - A: safety orange #FF6A13, black #111, concrete #D8D6D1.
  - B: steel red #D71920, graphite #222, white.
  - C: navy #0D2340, signal yellow #FFC20E, steel #A7B1BC.
- **Type:** condensed heavy sans (Oswald, Barlow Condensed, Big Shoulders Display, Archivo Black) + Barlow/IBM Plex Sans body.
- **Layout:**
  - Huge headline over full-bleed industrial photo.
  - Capability grid with numbers, project map, certifications strip, stats band ("40 years · 12 plants").
- **Shape:** 0–4px radius, diagonal cuts, stripes, bold dividers.
- **Imagery:** factories, cranes, trucks, ships, workers in PPE, drone shots.
- **Motion:** counters, horizontal wipes.
- **Signature moves:**
  - Billboard-scale single word.
  - Hazard-stripe/diagonal accents.
  - Plant/location map.
- **Avoid:** pastel, rounded playful UI, script fonts.

## 15. Corporate Trust / Conglomerate
- **Feel:** established, credible, organised, accessible to all ages.
- **Best for:** business groups, banks, universities, government, power companies, large NGOs.
- **Seen at:** Notionhive (Daffodil Group, BRAC University, Joules Power, Akij, IDLC), Dcastalia (Shanta Securities, UCB, ICB Asset Management), Musemind.
- **Palettes:**
  - A: institutional blue #0B4EA2, sky #E8F1FB, ink #0F1B2D, accent gold #F2B705.
  - B: deep green #0E5A3A + white + warm grey.
  - Always derived from the existing logo.
- **Type:** Source Sans 3 / IBM Plex Sans / Noto Sans (+ Noto Sans Bengali / Hind Siliguri for Bangla) + optional serif for headings (Merriweather).
- **Layout:**
  - Photo carousel or large photo hero with clear headline.
  - Mega-menu, sister-concern/business grid, news & events, leadership message, CSR, investor section, careers.
- **Shape:** 8px radius, clear buttons, visible focus states, breadcrumbs.
- **Imagery:** real people and facilities, campus/plant photos, leadership portraits.
- **Motion:** minimal.
- **Signature moves:**
  - "Our Concerns" logo grid.
  - Milestone timeline.
  - Bilingual toggle (EN | বাং).
- **Avoid:** trendy gimmicks, low contrast, tiny text, auto-playing carousels without controls.

## 16. Warm Craft & Organic
- **Feel:** honest, tactile, artisanal, caring.
- **Best for:** DTC skincare, food & bakery, coffee, pet care, furniture, paper/stationery, sustainable brands.
- **Seen at:** Halo Lab (Petspan burgundy/cream line drawings), Shakuro (Pureglow skincare), Dcastalia (Paper Studio "The Art of Fine Paper"), FocoTik (bakery, Vénta Atelier furniture).
- **Palettes:**
  - A: cream #F6EFE6, burgundy #6B1E2E, periwinkle #B7C4F2, ink #2A1A1F.
  - B: peach #FCE8DA, clay #C96F4A, cocoa #3B2A22.
  - C: kraft #D9C3A0, forest #2F4A3A, off-white #FBF8F2.
- **Type:** soft serif (Fraunces, Gloock, DM Serif Display, Young Serif) + humanist sans (Figtree, Karla, Work Sans).
- **Layout:** product-led hero with tactile photo, story section, ingredient/material grid, reviews, UGC strip, packaging showcase.
- **Shape:** 12–24px radius or arches, paper textures, deckled edges.
- **Imagery:** natural-light product photography, hands, ingredients, single-line illustrations, packaging.
- **Motion:** soft fades, hover zoom on product.
- **Signature moves:**
  - Single-line hand-drawn illustrations.
  - Arch-shaped image masks.
  - Ingredient call-outs.
- **Avoid:** neon, dark tech UI, stock office imagery.

## 17. Sport Energy Editorial
- **Feel:** fast, loud, motivating.
- **Best for:** sports clubs, fitness, cycling, athletic gear, leagues, betting-free fan apps.
- **Seen at:** Orizon (Velmont "performance built for the open Road", "momentum built for every mile", "RIDE WITHOUT LIMITS"), Shakuro (AJP jiu-jitsu, American football), Fantasy (UFC, NFL), Musemind (sports illustration).
- **Palettes:**
  - A: black #0B0B0B → amber #FF8A00 gradient, white.
  - B: royal blue #1446FF + white + volt #DFFF00.
  - C: team colours.
- **Type:** italic/condensed heavy grotesk (Archivo Black Italic, Barlow Condensed ExtraBold Italic, Saira Condensed) + Inter.
- **Layout:**
  - Action photo hero, diagonal crops, stats with big numbers (150M+ km).
  - Product spec cards, schedule/fixtures tables, athlete cards.
- **Shape:** skewed shapes (-8°), sharp corners, thick underline.
- **Imagery:** action photography with motion blur, athletes cut out over colour, bold sports illustration.
- **Motion:** fast slides, speed lines, counters.
- **Signature moves:**
  - Italic condensed caps.
  - Diagonal section cuts.
  - Big stats.
- **Avoid:** calm pastels, thin serif.

## 18. Sculptural 3D Still-life / Lab
- **Feel:** artful, scientific, premium hardware.
- **Best for:** biotech, deeptech, hardware gadgets, smart devices, research labs, AI infrastructure.
- **Seen at:** Zajno (biotech cells, white ceramic ripples, bottle on sand, "MAKE COMPLEX DATA HUMAN-READABLE"), Dipa Inhouse (matte white isometric buildings, warehouse robots, smart ring), Musemind (Purio).
- **Palettes:**
  - A: warm grey #E7E4DF, matte white #F8F7F5, signal orange-red #FF4F1F, ink #141414.
  - B: deep teal #0E2A2E, bio blue #3BA7FF, white.
- **Type:** neutral grotesk (Inter Tight, Geist) + mono labels (IBM Plex Mono) like lab annotations.
- **Layout:** one sculptural render per section, annotated with mono labels and thin leader lines, spec tables, data visualisations.
- **Shape:** 4–8px radius, thin lines, crosshair markers.
- **Imagery:** matte clay/ceramic renders, isometric white models, microscopic imagery.
- **Motion:** slow turntables, exploded-view animations.
- **Signature moves:**
  - Lab-style mono annotations "[01] SENSOR · 2.4mm".
  - Exploded product views.
- **Avoid:** busy colour, cartoon icons.

## 19. Illustrated Storytelling
- **Feel:** human, explanatory, memorable, local.
- **Best for:** education, NGOs, onboarding, tourism, banks explaining products, apps for broad audiences.
- **Seen at:** Tubik (illustrated cards feed, founder portraits, horizontal scroll series), Notionhive (IDLC comic series, landmarks of Bangladesh, cricket), Musemind (sports and healthcare illustration), Halo Lab (Zoomsphere).
- **Palettes:** built from the illustration — 4–6 flat colours, e.g. ink #1E1E2A, coral #FF6B57, sea #2BB3A3, sand #F4E3C3, sky #9AD1F5.
- **Type:** friendly sans (Lexend, Outfit, Hind Siliguri for Bangla) + optional hand-drawn titles.
- **Layout:**
  - Scroll story in chapters.
  - Each section led by a full-width illustration; steps explained in comic panels; character guides.
- **Shape:** follows the illustration style (rounded or angular).
- **Imagery:** custom flat/grain vector illustrations, characters, local landmarks.
- **Motion:** Lottie/Rive character animation, parallax layers.
- **Signature moves:**
  - A recurring character or mascot.
  - Comic-panel explainers.
  - Local cultural details.
- **Avoid:** mixing illustration styles; stock photos next to illustrations.

## 20. Neo-Brutal Pill-Tag
- **Feel:** frank, crafty, internet-native.
- **Best for:** creative agencies, dev tools, design resources, communities, portfolios with attitude.
- **Seen at:** Ramotion (outlined pill "tag" typography: "(BRAND ✕) (ILLUSTRATIONS ✕) (DESIGN ✕)" on yellow/lime/blue), Halo Lab logofolio, Shakuro "Conceptzilla".
- **Palettes:**
  - A: lime #D7F75B + black + white.
  - B: sky #8FD3FF + black.
  - C: hot yellow #FFE600 + black.
  - Flat fills, no gradients.
- **Type:** grotesk (Space Grotesk, Archivo, Familjen Grotesk) at big sizes; mono for meta.
- **Layout:** words as outlined pills with ✕ or arrow glyphs, big tags cloud, visible grid, raw sections.
- **Shape:** 2px black borders, hard offset shadows (6px 6px 0 #000), pills and sharp boxes mixed.
- **Imagery:** few — type is the image; occasional cut-out object.
- **Motion:** snappy translate on hover (shadow collapses).
- **Signature moves:**
  - Outlined pill tags as headline words.
  - Hard shadows.
- **Avoid:** soft shadows, glass, luxury serif.

## 21. Design Monks Editorial SaaS (the original direction)
- **Feel:** premium, conversion-focused, polished agency look.
- **Best for:** SaaS, AI, fintech, healthtech marketing sites when the brand is open.
- **Seen at:** Design Monks (67 Behance projects; see `design-monks-style.md` and `portfolio-catalog.md`).
- **Palettes:** one hero accent + deep shade + neutrals; pick from the industry table in `design-monks-style.md`.
- **Type:** grotesk with emphasised key words (two-tone weight/colour, italic serif accent, inline image pills).
- **Layout:** lifestyle photo with floating white UI cards, stat rows, light/dark section rhythm, annotated screens, giant footer wordmark.
- **Use only when chosen.** These moves are this direction's, not defaults for every project.

## 22. Immersive 3D World
- **Feel:** cinematic, explorable, unforgettable. The site *is* the experience.
- **Best for:** launches, campaign microsites, crypto/Web3 and gaming brands, hardware and automotive reveals, music releases, studios' own portfolios, cultural storytelling (museums, heritage).
- **Seen at (Awwwards Sites of the Year/Day):**
  - Igloo Inc by abeto: a wireframe igloo builds into a snowy world as you scroll.
  - Lusion v3: reactive cursor and scroll scenes, with a counting preloader.
  - Messenger: a tiny planet you walk around.
  - Bruno Simon: drive a car through the portfolio.
  - Lando Norris by OFF+BRAND: lime and black, with a 3D helmet.
  - Monet 100: walk on water into a painting.
  - Yogi Suria: one red thread through six chapters.
  - Spyker: one day of ownership, morning to night.
  - Persepolis Reimagined (Monks): a 3D reconstruction.
- **Palettes:**
  - A: monochrome world (cool greys #B6BAC5 / #383E4E) with one light colour.
  - B: black #000 + one signal colour (#D2FF00 lime, #FF3A26 red, #FC4F00 orange).
  - C: painterly scene colours lifted from the art (cream #FBF4E6 + navy #1C2440).
  - The 3D lighting carries most of the colour; the UI stays nearly invisible.
- **Type:** small, quiet UI type (Inter Tight / Geist / Neue Montreal-like Manrope, or a mono) + one display face for chapter titles. The text overlays the scene and must stay legible (scrim or blend mode).
- **Layout:**
  - Fixed full-screen canvas, with HTML chapters scrolling over it.
  - Minimal corner UI: logo top-left, menu and sound toggle top-right, scroll cue and progress bottom.
  - Chapter counters ("02 / 06").
- **Shape:** almost no containers; thin lines, small labels anchored to 3D points (hotspots).
- **Imagery:** real-time 3D scenes (Blender → GLB), particles, point clouds, volumetric light, fog.
- **Motion:**
  - scroll-driven camera path
  - cursor parallax/tilt
  - preloader 000→100
  - wireframe → render build-up
  - WebGL transitions between chapters
  - optional ambient sound
- **Signature moves:**
  - One continuous world, no cuts.
  - Time or story changes on scroll.
  - A playable moment.
- **Avoid:**
  - long unskippable intros
  - text baked into WebGL
  - hiding the CTA
  - using it for checkout, dashboards or content-heavy pages
- **Build:** follow `interactive-3d-motion.md` (immersion L3–L4, recipes 3.3–3.4, performance rules in section 5).

---

# New in v3: minimal, retro, luxury and maximal families

Directions 23–34 were added after classifying 2,794 Awwwards winners by style (`library/styles/`).
Each lists the matching style file where you can find real award-winning examples.

## 23. Ultra-Minimal Gallery
- **Feel:** silent, confident, expensive; the work or product is the only thing on the page.
- **Best for:** photographers, architects, fashion labels, galleries, premium product brands, designers.
- **Seen at:** `library/styles/minimal.md` (Awwwards "minimal" + "clean" winners).
- **Palettes:**
  - A: white #FFFFFF, ink #0B0B0B, grey #A3A3A3 — nothing else.
  - B: warm paper #F2EFEA, charcoal #1E1E1C, stone #B9B3A8.
  - C: inverted: near-black #0E0E0E, off-white #EDEDED.
- **Type:** one family only, small sizes (12–16 px UI, one large display moment); e.g. Geist, Inter Tight, Switzer, or a single serif (Newsreader). Uppercase micro-labels with tracking +8%.
- **Layout:** huge margins, content in 1–3 places per screen, images at true aspect ratio, captions as
  metadata ("01 — Kyoto, 2024"), asymmetric placement on a strict grid, horizontal galleries.
- **Shape:** 0 radius, no borders, no shadows, no buttons (text links with underline/arrow).
- **Imagery:** large, uncropped, consistent grade; lots of empty space around each image.
- **Motion:** slow fades and image unmasks (1.2–1.6 s), smooth scroll, cursor label ("View"), page
  transitions where the image travels into the next page.
- **Signature moves:** a single line of text in an empty screen; the index list; the image that fills the screen on click.
- **Avoid:** icons, cards, gradients, more than one accent, any decoration.

## 24. Japanese Calm (Ma / Wabi-sabi)
- **Feel:** quiet, natural, imperfect, respectful; the space between things matters (ma).
- **Best for:** tea, ceramics, wellness, spas, ryokan-style hotels, skincare, slow-living brands, AI brands wanting calm.
- **Palettes:**
  - A: rice paper #F3EFE6, sumi ink #1F1E1B, moss #6B7A55, clay #B07A56.
  - B: fog #E6E4DF, indigo (aizome) #27344A, persimmon #D2693C.
- **Type:** light serif (Shippori Mincho, Zen Old Mincho, Cormorant) + small grotesk; vertical text
  (`writing-mode: vertical-rl`) for labels; Japanese characters only if the brand is Japanese.
- **Layout:** asymmetric, lots of negative space, vertical rhythm, thin dividing lines, content
  aligned to one side.
- **Shape:** 0–2 px radius, hairlines, natural textures (paper, linen) at very low opacity.
- **Imagery:** natural light, shadows, close-ups of materials, seasonal motifs; muted grading.
- **Motion:** very slow (1.5–2 s), ink-bleed reveals, falling leaves/steam particles at low density.
- **Signature moves:** vertical text label; an enso/circle or single brush stroke; seasons on scroll.
- **Avoid:** clichés (cherry blossom everywhere, red sun), cultural costume, busy layouts.

## 25. Bauhaus & Constructivist Geometry
- **Feel:** rational, bold, educational, modernist.
- **Best for:** schools, museums, architecture, fintech, design tools, cultural institutions, editorial.
- **Palettes:**
  - A: primaries — red #E1251B, blue #1F4BA5, yellow #F4C21B, black #111, off-white #F1ECE2.
  - B: constructivist — red #D7261E, black #121212, cream #EFE6D2.
- **Type:** geometric/grotesk display (Outfit, Jost, Archivo Black, Unbounded) + clean text sans;
  type set on angles or rotated 90°; huge numerals.
- **Layout:** compositions of circles, squares and triangles as layout elements; diagonal axes
  (constructivist); strong grid with blocks of primary colour.
- **Shape:** perfect circles, squares, semicircles; 0 radius elsewhere; thick bars.
- **Imagery:** geometric illustration, cut-out photos, B/W photography with colour blocks.
- **Motion:** shapes slide, rotate and snap into compositions on scroll (scrubbed); playful but precise.
- **Signature moves:** the hero is a geometric composition that rebuilds as you scroll; rotated type columns.
- **Avoid:** gradients, soft shadows, rounded cards.

## 26. Art Deco Glamour
- **Feel:** glamorous, celebratory, 1920s luxury.
- **Best for:** spirits, perfume, jewellery, hotels/bars, theatres, events and galas, premium chocolate.
- **Palettes:**
  - A: deep green #0F2A24, gold #C9A35A, cream #F4EAD5, black #0B0B0B.
  - B: midnight navy #101A33, champagne #E7D3A7, coral #E06D50.
- **Type:** high-contrast display (Poiret One, Limelight, Bodoni Moda, Playfair Display SC, Italiana)
  + a refined text serif; all-caps with wide tracking.
- **Layout:** symmetry, central axes, framed panels, stepped/arched frames, fan and sunburst patterns.
- **Shape:** arches, chevrons, thin double borders, ornamental dividers (SVG).
- **Imagery:** rich photography with warm light, gold foil textures, ornamental illustrations.
- **Motion:** sunburst lines drawing in, gold shimmer on hover, symmetric curtain reveals.
- **Signature moves:** arched image frames; a gold line ornament that draws itself; centred monogram.
- **Avoid:** cheap gold gradients (#FFD700), too much ornament on small screens.

## 27. Memphis & 80s Retro Pop
- **Feel:** loud, playful, optimistic, a bit absurd.
- **Best for:** snacks, soft drinks, toys, youth brands, festivals, creative agencies, fast-casual food.
- **Palettes:**
  - A: cream #FFF6E5, black #111, hot pink #FF5FA2, teal #1BC5B4, yellow #FFD23F, purple #7D5BFF.
  - B: mint #A8E6CF, coral #FF8B6A, cobalt #2340FF, black #0F0F0F.
- **Type:** chunky display (Bagel Fat One, Rubik Mono One, Chango, Bungee) + rounded/grotesk text.
- **Layout:** stickers, squiggles, confetti, dotted and zig-zag patterns scattered on a grid; tilted cards.
- **Shape:** mixed geometric shapes with thick black outlines, offset solid shadows.
- **Imagery:** cut-out product photos, flat illustrations, patterns.
- **Motion:** bouncy (back/elastic easing), wobble on hover, shapes that react to the cursor, draggable stickers.
- **Signature moves:** a pattern-filled hero with draggable shapes; tilted, rotating product.
- **Avoid:** using it for serious finance/health; too many colours without a dominant.

## 28. 70s Groovy Warmth
- **Feel:** warm, nostalgic, laid-back, soulful.
- **Best for:** coffee, bakeries, craft beer, music venues, wellness, vintage fashion, festivals, plant shops.
- **Palettes:**
  - A: cream #F6E9D2, burnt orange #D9622B, mustard #E3A72F, brown #5B3A29, olive #7C7F3A.
  - B: peach #F7C59F, rust #B4472E, teal #2A7C76, chocolate #3B2418.
- **Type:** soft, round serif display (Shrikhand, Gloock, Fraunces in "soft" axis, Cooper-like) + warm sans.
- **Layout:** rounded arches, stacked rainbow stripes, wavy dividers, circular badges.
- **Shape:** big radii, pills, wavy SVG section edges, sunburst backgrounds.
- **Imagery:** warm grainy film photography, retro illustration, halftone.
- **Motion:** wavy text, slow rotating badges, stripes that stretch on scroll.
- **Signature moves:** a rotating circular badge ("Since 1974 • Small batch •"); stripe rainbows.
- **Avoid:** muddy contrast (check text on orange/mustard), too many fonts.

## 29. Retro-Futurism, Chrome & Synthwave
- **Feel:** nostalgic future — 80s sci-fi, chrome type, neon grids, space age.
- **Best for:** music (electronic), games, Web3, automotive/EV teasers, tech events, nightlife.
- **Palettes:**
  - A: night #0B0420, magenta #FF2BD6, cyan #22E6FF, sunset orange #FF8A3D.
  - B: space-age: cream #EFE7D6, orange #F26B1D, brown #3D2A1E, silver #C9CCD1.
- **Type:** wide/extended display (Michroma, Syncopate, Orbitron sparingly, Monoton), chrome text
  effects via gradients + highlights; mono for UI.
- **Layout:** perspective grid floor, horizon sun, HUD-style frames and readouts.
- **Shape:** beveled/chamfered corners, scanlines, thin neon outlines.
- **Imagery:** 3D chrome objects, palm/space silhouettes, CRT and VHS textures.
- **Motion:** grid scrolling toward the horizon, glitch transitions, flicker on hover, scrubbed camera flights.
- **Signature moves:** chrome logo with moving reflections; a grid floor that moves with scroll.
- **Avoid:** illegible neon text on dark (check contrast), overusing glow.

## 30. Desktop OS / Windowed Interface
- **Feel:** nostalgic, nerdy, playful — the website behaves like an old computer desktop.
- **Best for:** developer tools, creative portfolios, indie games, design tools, coding schools, music.
- **Palettes:**
  - A: classic grey #C0C0C0, teal desktop #008080, navy title bar #000080, white #FFFFFF.
  - B: modern take: off-white #F4F4F0, black #111, one accent (#3D5AFE or #FF4D00).
- **Type:** pixel/bitmap (Silkscreen, Pixelify Sans, VT323) for chrome + system-like UI font (Geist, IBM Plex Sans) for content.
- **Layout:** draggable windows, icons on a desktop, taskbar/menubar navigation, dialogs and folders as sections.
- **Shape:** 0–4 px radius, 1–2 px bevelled borders, title bars with buttons.
- **Imagery:** pixel icons, screenshots, dithered images.
- **Motion:** windows open with zoom-from-icon, drag to rearrange, boot-up loader, typewriter text.
- **Signature moves:** the desktop hero you can play with; a fake terminal; "Recycle Bin" 404.
- **Avoid:** making real content hard to find — provide a normal nav/fallback on mobile.

## 31. Raw Brutalist Web
- **Feel:** honest, anti-design, intellectual, unpolished on purpose.
- **Best for:** art spaces, avant-garde fashion, developer tools, independent publishers, design studios.
- **Palettes:**
  - A: white #FFFFFF, black #000, default link blue #0000EE, visited #551A8B.
  - B: grey #E5E5E5, black, one fluorescent (#00FF00 or #FF3300).
- **Type:** system/monospace (Times New Roman–like Tinos, Courier-like Courier Prime, IBM Plex Mono,
  Arial-like Arimo), large sizes, unstyled-looking but carefully set.
- **Layout:** visible table/grid lines, dense lists, raw HTML aesthetics, overlapping elements, marquee text.
- **Shape:** 0 radius, 1 px black borders everywhere, no shadows.
- **Imagery:** unprocessed photos, screenshots, scans.
- **Motion:** almost none — or abrupt (no easing), cursor trails, hard cuts.
- **Signature moves:** a giant table of contents as the home page; blue underlined links as the design.
- **Avoid:** using it where trust/comfort is needed (health, finance); breaking accessibility.

## 32. Kinetic Typography
- **Feel:** energetic, loud, rhythmic — the type is the image.
- **Best for:** agencies, events, music, sports, manifestos, fashion campaigns, conferences.
- **Palettes:**
  - A: black #0A0A0A + white + one electric colour (#C6FF00, #FF3B00, #3A5BFF).
  - B: single saturated background (#FF4D2E) with black type.
- **Type:** variable fonts with width/weight axes (Archivo, Bricolage Grotesque, Big Shoulders, Anybody,
  Roboto Flex), condensed display at 15–30 vw.
- **Layout:** full-width words, marquees, stacked lines, words that cross the viewport, text masks over video.
- **Shape:** none — type and space only.
- **Imagery:** minimal; video inside letterforms.
- **Motion:** scroll-scrubbed letter spacing/weight/width, split-letter reveals, velocity-reactive
  marquees, hover-distorted letters. Respect reduced motion strictly.
- **Signature moves:** a headline that stretches as you scroll; a marquee that reverses with scroll direction.
- **Avoid:** motion that makes reading impossible, more than one moving headline per screen.

## 33. Dark Luxury Noir
- **Feel:** mysterious, seductive, ultra-premium, night-time.
- **Best for:** whisky/cognac, watches, supercars, nightclubs, luxury real estate, fragrance, fashion houses.
- **Palettes:**
  - A: black #070707, charcoal #161616, warm white #EDE8DF, brass #B08D57.
  - B: oxblood #3A0D12, black #0A0A0A, ivory #F1EADB.
- **Type:** elegant high-contrast serif (Bodoni Moda, Cormorant, Playfair Display, Instrument Serif)
  + small spaced sans caps.
- **Layout:** cinematic full-bleed scenes, centred compositions, lots of black space, small text.
- **Shape:** 0 radius, thin metallic lines, no cards.
- **Imagery:** low-key lighting, deep shadows, macro details, smoke, reflections.
- **Motion:** slow light sweeps across products, spotlight that follows the cursor, video scrub.
- **Signature moves:** a spotlight reveal; the product emerging from darkness as you scroll.
- **Avoid:** low contrast body text (grey on black), gold gradients that look cheap.

## 34. Maximalist Collage / Anti-design
- **Feel:** chaotic, rebellious, culturally loud, internet-native.
- **Best for:** streetwear, music, art collectives, youth activism, festivals, creative agencies.
- **Palettes:** clashing on purpose — e.g. acid green #B6FF00 + hot red #FF2E2E + blue #1D2CF3 + black,
  or a scanned-paper base #EDE6D8 with fluorescent overprints.
- **Type:** mix 3–4 faces on purpose (a serif, a grotesk, a hand-script, a pixel font), different
  sizes in one line, stretched and rotated words.
- **Layout:** overlapping layers, cut-out photos, tape, stickers, scribbles, collage on a hidden grid.
- **Shape:** torn paper edges, rough cut-outs, hand-drawn circles and arrows.
- **Imagery:** photocopy/xerox texture, halftone, grain, scans, hand drawings.
- **Motion:** jittery stop-motion (steps()), draggable collage pieces, glitch transitions.
- **Signature moves:** a draggable collage hero; hand-drawn annotations on content.
- **Avoid:** losing the CTA and navigation in the noise — they must stay clean and consistent.

## 35. Creator's Desk (tactile stationery on dark grain)
*Added in v4 from a live study of mzacademybd.com (2026-12-21), a site the skill owner likes. Learn the
system; do not copy its brand, photos, logo or copy.*
- **Feel:** warm, human, hands-on, a studio desk at night. Real objects (badges, notebooks, tape,
  tickets) sit on a dark grainy table, lit by one hot accent colour.
- **Best for:** skills academies and bootcamps, creative courses, creator tools, agencies that hire,
  communities, workshops, events with "passes", any brand that sells *practice* and *people*.
- **Seen at:** mzacademybd.com (Next.js, studied live at 1440 px and 375 px).
- **Palettes:** (a) canvas #0B0B0B, raised panel #1C1C1C, paper #E6DED9, cream text on dark
  #FFF5E4, ink on paper #0F0F0F, accent #FC622A, clay photo backdrop #AC7969, muted #8F8F8F.
  (b) Same structure for another brand: canvas #0D0F0C, paper #ECE8DD, accent = the brand's hottest
  colour (e.g. lime #C6F432 or blue #2F5BFF). **The accent always comes from the client brand.**
- **Type:** a tight neo-grotesk for everything, regular weight with negative tracking on display
  (H1 72 px / 400 / -0.03em, line height 1.5 when stickers sit inline) - free: Inter Tight, Cabinet
  Grotesk, General Sans (Fontshare). A handwriting face only for annotations and form fields
  (Caveat, Gochi Hand, Reenie Beanie). Tiny uppercase labels (10-11 px, +0.08em) for field names.
  Bangla: Hind Siliguri / Noto Sans Bengali for text, a hand face with Bengali support for notes.
- **Layout:** centred section titles, generous dark gaps, one "object" per section. Each section is
  a different physical metaphor, so no two sections look alike (rhythm comes from objects, not from
  alternating backgrounds).
- **Components (the signature):**
  - *ID badge / lanyard card* for alumni or team: paper card in a dark clip frame with two punch
    holes, slightly tilted photo on a clay backdrop, labelled "Name" / "Occupation" lines with the
    value in handwriting. Shown as a slow marquee or carousel.
  - *Spiral notebook* for outcomes: two orange pages joined by black ring binding (rings vertical on
    desktop, horizontal on mobile when the pages stack); dark sibling cards for the rest.
  - *Taped photo on torn paper* for course cards: tilted thumbnail, tape strips at corners, paper
    card with real price, struck-through old price, discount tag, handwritten "What you will learn"
    with a drawn arrow, a ruled checklist, accent CTA.
  - *Ticket stub comparison*: three columns, the brand column is paper-coloured with notched
    semicircle cut-outs top and bottom and dashed perforations; competitors are dark. Stacks
    vertically on mobile with the notches between parts.
  - *Bento grid with die-cut stickers*: dark cells with dashed dividers, people cut out with an
    accent outline, outline-style stickers (book, cap, camera) overlapping cell edges.
  - *Form as a notepad*: paper panel split by a dashed perforation; left half photo + handwritten
    "Let's talk"; right half underline-only inputs, a handwritten title, a full-width accent submit.
  - *Giant footer wordmark* cropped by the bottom edge, with legal details (licence, address,
    payment logos) above it.
- **Shape:** 16-20 px radius on panels, 8-10 px on buttons; dashed 1 px dividers; notches made with
  radial-gradient masks; stickers rotated -8 to 12 degrees; never rotate text blocks or inputs.
- **Imagery:** real people photographed against one flat backdrop colour, cut out cleanly; real
  classroom/studio photos for proof; outline stickers drawn in the accent colour at one stroke
  width. A fine noise texture (2-5 % opacity) over every dark surface.
- **Motion (L1, calm):** slow alumni marquee (100 s+ loop, pause on hover/focus and a visible pause
  control, stopped under reduced motion), carousel story transitions with arrow buttons, sticker
  pop-in **Replay** on section entry, hero sticker chips that cycle every few seconds. No scroll
  hijack. Honour `prefers-reduced-motion` (the live site has a reduced-motion rule).
- **Signature moves:** stickers and faces set inline inside the headline (H26); every section is a
  different desk object; the brand column of a comparison is a physical ticket.
- **Avoid:** fake skeuomorphism without content (tape on everything), more than one accent colour,
  handwriting for body text or prices, decorative stickers covering text, low-contrast grey on the
  dark panels (#8F8F8F on #1C1C1C is 5.3:1, fine; anything darker fails), emoji instead of
  drawn stickers, **white text on a mid-orange accent** (#FFF on #FC622A is 3.0:1, fails for normal
  text; use ink #0F0F0F on the accent = 6.3:1, as the live site does).

**Recipe CSS (tested in `demo/creators-desk.html`):**
```css
:root{--canvas:#0b0b0b;--panel:#1c1c1c;--paper:#e6ded9;--cream:#fff5e4;--ink:#0f0f0f;--accent:#fc622a}
.grain{position:relative;isolation:isolate}
.grain::after{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;opacity:.05;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
/* inline sticker chip in a headline */
.chip{display:inline-grid;place-items:center;height:.9em;aspect-ratio:1;border-radius:.22em;
  vertical-align:-.08em;background:var(--accent);margin-inline:.08em}
/* ticket stub: notches top and bottom + dashed perforated sides */
.ticket{background:var(--paper);color:var(--ink);border-inline:2px dashed #0006;
  --r:18px;-webkit-mask:radial-gradient(var(--r) at 50% 0,#0000 98%,#000) top/100% 51% no-repeat,
  radial-gradient(var(--r) at 50% 100%,#0000 98%,#000) bottom/100% 51% no-repeat;
  mask:radial-gradient(var(--r) at 50% 0,#0000 98%,#000) top/100% 51% no-repeat,
  radial-gradient(var(--r) at 50% 100%,#0000 98%,#000) bottom/100% 51% no-repeat}
/* spiral binding between two notebook pages */
.rings{background:repeating-linear-gradient(to bottom,transparent 0 10px,#111 10px 16px,transparent 16px 24px);
  width:22px;border-radius:6px}
/* tape strip */
.tape{position:absolute;width:64px;height:20px;background:#fff9;rotate:-8deg;
  box-shadow:0 1px 2px #0003;backdrop-filter:blur(1px)}
.hand{font-family:"Caveat",cursive;font-size:1.35em;line-height:1}
```



---

<!-- references/atlas-2026.md -->

# Contemporary design atlas · 2026

These 24 design studies are original combinations of composition, content and implementation. They complement the 34 earlier style families. They are proposals to try, not claims about rankings, novelty or market share. See [the research notes](fieldwork-2026.md) for the underlying observations.

Pick the intervention that makes the task easier or the brand more recognizable. One dominant composition is usually enough. Combine with a supporting treatment only when their roles differ. Use real brand assets and replace every sample measurement after checking actual type, imagery, locale and viewport.

## Eight approaches to minimalism

### 01 · Typographic index
For studios, archives and long catalogues. Lead with the name and a compact description. Give one column to titles, another to metadata and a wider column to a selected image. Set numerals to tabular figures. Preview on focus and hover without moving rows. On touch, show a thumbnail beside the title and let a tap open it. Reject if hidden previews are the only evidence.

### 02 · Quiet editorial
For architectural work, thoughtful commerce and photography. Use four major columns. Let a portrait occupy two, set its caption on the next baseline and let the subsequent landscape expand to three. Keep one navigation weight. Collapse to one reading column, retaining caption relationships. If every image has the same rectangular crop, reconsider the edit.

### 03 · Warm material
For textiles, food, furniture and print. Sample paper or fabric neutrals from approved assets. Pair one close-up with a small view of the complete object. Use light direction and contact shadow to establish depth. Provide a labeled detail switch with a still fallback. Avoid beige overlays that distort color-critical merchandise.

### 04 · Monochrome product catalogue
For collections where shape or pattern matters. Use one neutral photographic setup, fixed garment scale and a dense information band for name, variants and price or quote status. Let product color provide variation. Keep filters accessible on mobile. Never desaturate goods that customers must compare by color.

### 05 · One-object product study
For hardware, accessories and high-consideration objects. Offset one large object so the silhouette creates a text area. Anchor two specification lines to the object, with a separate action. Let a control swap views without changing the layout. Place details below the image on a phone. Reject if the shape is unreadable at thumbnail scale.

### 06 · Flat service page
For local providers, professional services and public information. Lead with a plain-language service, a direct action and one specific proof point. Use separators, grouped lists and a single type family. Put the next task above promotional content. Preserve support routes. Whitespace cannot compensate for hidden availability, fees or terms.

### 07 · Minimal operational interface
For editors and dashboards. Give the working surface the largest area. Group actions by frequency. Align numeric columns to the end. Let progressive disclosure reveal advanced controls while selection remains in view. On mobile keep an anchored preview and a short task sheet. Avoid removing visible labels just to make a toolbar thinner.

### 08 · Dark gallery
For film, music and luminous products. Set one deliberate bright area against a near-black field. Keep captions quiet but comfortably readable. Provide manual playback, transcripts or equivalent descriptions. On mobile show a strong poster before video. Reject when the black background swallows the product's edges.

## Eight expressive approaches

### 09 · Print registration
For print shops, labels and studios. Align a real proof edge with the page grid. Give registration marks a purpose, such as toggling between artwork and the finished object. Make the treatment local to the demonstration. Use an accessible two-button comparison. Never scatter fake production markings across the site.

### 10 · Variable type specimen
For publishing, cultural identity and product personality. Map one real font axis to an idea such as compression or expansion. Reserve the longest line box before animating. Test font availability and language coverage. Supply a fixed static instance and honor reduced motion. Body text stays still.

### 11 · Documentary sequence
For manufacturing and makers. Arrange an establishing shot, one process detail and the finished result. Repeat the same physical subject across the images. Use factual captions and short narrative sections. A phone should read like a contact sheet. Reject stock images that depict inconsistent products or facilities.

### 12 · Art-directed color fields
For sport and retail. Derive two fields from approved packaging colors. Arrange one product across their boundary. Keep controls on stable, high-contrast ground. Match any color change to a real selected variant. Remove chromatic movement if it impairs comparison.

### 13 · Type-led broadcast
For events, festivals and live releases. Give dates, acts or locations the biggest typographic contrast. Build the vertical rhythm from a schedule. Keep times and ticket states stationary even if art moves nearby. Provide a timezone, explicit day and accessible filters. Avoid continuous marquees for important information.

### 14 · Tactile collage
For maker culture, youth brands and editorial features. Use genuine cut-outs, scans, stickers or material edges from a coherent source. Anchor everything to a single underlying axis. Limit overlap to decorative edges. On mobile flatten the arrangement into two or three meaningful layers. Do not tilt input fields or body copy.

### 15 · Visible construction
For developer tools and technical brands. Borrow real part labels, rulers, diagrams or controlled linework from the product. Align callouts with actual components. Let focus or tap reveal the same technical information in text. Reject fake terminal output, invented telemetry or meaningless coordinates.

### 16 · Illustration as navigation
For education and community sites. Compose a scene from a small number of recognizable objects. Link them to genuine tasks via HTML buttons or anchors with matching text navigation. Use a static map on small screens. Reject if visitors must solve a puzzle to reach an essential destination.

## Eight spatial and interactive approaches

### 17 · Scroll-controlled product turn
For a product with two visually distinct sides. Photograph or model front, three-quarter and back. Map a short scroll range to the useful angle. Separate user inspection from story progress and provide a reset. A static gallery with front and back labels is the baseline.

### 18 · Exploded assembly
For equipment and construction details. Separate parts along real axes while preserving their order. Delay camera movement during separation. Label one part per stage and finish with an assembled reference. Include an instant parts view. Skip this idea without reliable information about the product's construction.

### 19 · Material configurator
For apparel, furniture, devices and packaging. Use fixed lighting and a stable camera to compare finishes. Keep the option name, availability and price synchronized with a single selected SKU. Prevent late responses from changing a newer selection. Supply named swatches and photographs when 3D is unavailable.

### 20 · Spatial catalogue
For experiential collections. Start from a semantic list. Promote one selected work into a depth layer without disturbing row positions. Keep the original link and support focus return. Use a normal grid on constrained devices. Reject a WebGL carousel as the only browsing route.

### 21 · Editorial camera journey
For an exhibition or a product story. Define a route through three distinct environments with a subject and a question for each. Plan camera look targets, pauses, transition boundaries and exits. Provide chapter links with real destinations. Replace the journey with an ordered set of stills and captions when necessary.

### 22 · Surface inspection
For print detail, high-end textiles and finishes. Use a full-resolution detail tile or accurate surface maps. Offer labeled magnification and reset. Preserve page scrolling during casual touch. A comparison image and button controls must provide equivalent access. Do not claim a flat zoom is a 3D model.

### 23 · Data in physical space
For maps, science and logistics. Use depth only when position carries information. Keep legends, units, data provenance and a sortable alternative outside the scene. Support visible selection, focus, reset and zoom. A two-dimensional chart wins when precise comparison is faster there.

### 24 · Identity in motion
For a distinctive brand silhouette or emblem. Derive a transition from one feature such as a folding panel, opening aperture or paper feed. Use the same geometry at rest and in motion. Limit it to one meaningful transition. No intro gate, no mandatory loading theater and no perpetual logo spin.

## Compose and subtract

| Brief | Strong starting pair | First choice to remove if crowded |
| --- | --- | --- |
| Premium apparel catalogue | 04 with 22 on product detail | Hover-only transitions |
| B2B print service | 06 with 09 on the proof | Extra banners competing with one job |
| Minimal creative agency | 02 with 01 for archive | Second moving preview |
| Hardware launch | 05 with 18 after the opening | Floating stat panels |
| Event site | 13 with 12 for sponsor visuals | Moving title over schedule |
| Design editor | 07 with 19 for variants | Decorative 3D around controls |

## Buildable starter rules

Use the following CSS as a proportional starting point, replacing the measurements for actual content. The first rule allows long translated words to wrap. The second uses the component's available space. Test zoom and fallback wrapping. Apply display typography only to the intended hierarchy.

```css
.edition { --gutter: clamp(1rem,4vw,5rem); padding-inline:var(--gutter); }
.edition h1 {
  font-size:clamp(2.125rem,1.25rem + 4.25vw,6.5rem);
  line-height:1.03;
  text-wrap:balance;
  overflow-wrap:anywhere;
}
.edition p { max-inline-size:60ch; line-height:1.55 }
.piece { container-type:inline-size }
.piece__body { display:grid; gap:1.25rem }
.piece__body > * { min-inline-size:0 }
@container (min-width: 36rem) {
  .piece__body { grid-template-columns:minmax(0,3fr) minmax(12rem,2fr); align-items:center }
}
```

Use the layout's failure point to choose breakpoints. Inspect line breaks at the smallest supported size, around each breakpoint, and on wide monitors. Use an alternate crop when object positioning cannot protect both the subject and text.


---

<!-- references/layout-archetypes.md -->

# Layout archetypes (25 heroes)

The studied studios vary the **structure** as much as the colours. A centred headline + two
buttons + screenshot + three feature cards is one option out of many, not the default. Pick a
hero archetype and a section rhythm that suit the chosen style direction.

## A. Hero archetypes (choose by task and content; for new projects in one chat, don't repeat the previous hero)

| # | Archetype | What it looks like | Fits directions | Seen at |
|---|---|---|---|---|
| H1 | **Full-bleed photo, headline bottom-left** | Edge-to-edge image or video, small nav, headline anchored low-left, one text CTA | Quiet Luxury, Cinematic Dark, Industrial | Dcastalia real estate, Shakuro golf |
| H2 | **Split 50/50** | Text + proof left, photo/product right (or reverse) | Soft Clinical, Corporate, Warm Craft | Musemind Luminara |
| H3 | **Giant type poster** | Headline fills the screen (stacked caps or huge serif), image small or behind | Editorial Magazine, Industrial, Sport | Shakuro Street Art News, Tubik |
| H4 | **Index / table hero** | Name + one line, then the list of work/products as a table with hover previews | Swiss Editorial | Dcastalia Ar-EA |
| H5 | **Centred 3D object** | One rendered object or ribbon centre stage, short headline | Abstract 3D, Sculptural 3D | Ramotion Murf, Cuberto Magma |
| H6 | **Search-first** | Big search/booking bar over imagery (where, when, who) | Travel, Real estate, Marketplaces | Musemind travel ("Search flights instantly") |
| H7 | **Product UI as hero** | Real app/dashboard screenshot, tilted or framed, with glow | Dark Tech, Clean Product | Orizon, Outcrowd |
| H8 | **Bento hero** | Headline tile + 4–6 tiles of features/stats/visuals in one grid | Clean Product, Bold Colour-Block | Outcrowd, Ofspace |
| H9 | **Collage / scrapbook** | Overlapping cut-outs, stickers, notes, rotated cards | Playful Scrapbook, Retro | Halo Lab Giftful |
| H10 | **Nature canvas + floating cards** | Landscape photo, product cards floating in the sky | Nature-Photo Calm | Halo Lab Misso |
| H11 | **Illustrated scene** | Full-width illustration with characters, headline on it | Illustrated, Kids | Notionhive, Tubik |
| H12 | **Clipped giant word + product** | Huge word cropped behind a product cut-out | Cinematic Dark, Sport | Dcastalia CF Moto |
| H13 | **Brand-colour field + mark** | Entire hero in brand colour with the logo symbol as supergraphic | Bold Colour-Block | Halo Lab Kony, Relocatenow |
| H14 | **Lifestyle photo + floating UI cards** | Real person photo with small white UI widgets layered | Design Monks Editorial | Design Monks |
| H15 | **Video/cinematic loop** | Muted autoplay film, minimal overlay text, scroll cue | Cinematic, Sport, Luxury | Fantasy |
| H16 | **Horizontal chapters** | Hero is chapter 1 of a sideways-scrolling story | Editorial, Illustrated | Tubik museum |
| H17 | **3D world / camera journey** | Fixed full-screen WebGL scene; scrolling flies the camera through chapters | Immersive 3D World, Abstract 3D | Igloo Inc, Yogi Suria, Pioneer (Resn) |
| H18 | **Interactive hero object** | One 3D product/object centre stage that turns with scroll and tilts with the cursor, with hotspots | Cinematic Dark, Sculptural 3D, Sport | Lando Norris helmet, Nick Ho, Opal Tadpole |
| H19 | **Cursor-reactive field** | Particles, fluid or shader under a short headline that react to the pointer | Dark Tech, Immersive 3D World | Lusion, Emotion Agency, Ethiack |
| H20 | **Playable desktop / OS** | The hero is a desktop with draggable windows, icons and a menubar; each window opens a section | Desktop OS, Retro | Indie games, dev tools, creative portfolios |
| H21 | **Geometric composition** | Circles, squares and bars form a poster-like composition that rebuilds on scroll; type set on the grid | Bauhaus, Swiss, Colour-Block | Museums, schools, design tools |
| H22 | **Stretch-type headline** | One giant variable-font word or line fills the width; scroll changes its weight/width; marquee below | Kinetic Typography, Sport, Events | Agencies, festivals, sports campaigns |
| H23 | **Single-object minimal** | Almost empty screen: one image or product, one line of text, tiny metadata in the corners | Ultra-Minimal, Japanese Calm, Dark Luxury Noir | Photographers, fragrance, architecture |
| H24 | **Draggable collage** | Stickers, cut-outs and photos scattered over the hero that the visitor can drag; headline stays fixed and clean | Maximalist Collage, Memphis, Scrapbook | Streetwear, snacks, festivals, music |
| H25 | **Arched / framed portal** | A centred arch or Deco frame holds the image; scrolling zooms through the frame into the next section | Art Deco, Quiet Luxury, 70s Groovy | Hotels, spirits, perfume, restaurants |

| H26 | **Sticker-inline headline** | Centred 2-line headline with small brand stickers, icons or a face photo set *inside* the words (pill-shaped, same cap height); one line of subcopy; accent CTA + paper-coloured CTA; dark grain field | Creator's Desk (#35), Playful | Academies, bootcamps, creator tools, communities |

For heroes H17–H19, follow `interactive-3d-motion.md` (immersion levels, build recipes, performance rules).

## B. Navigation styles
- Minimal: logo left + "Menu" text right (Luxury, Swiss, Cinematic).
- Classic bar: logo, 4–6 links, CTA right (SaaS, Corporate).
- Floating rounded bar (Design Monks, Abstract 3D).
- Mega-menu with groups (Corporate, e-commerce).
- Side/vertical nav or fullscreen overlay menu (Editorial, Portfolio).
- Bottom tab bar on mobile apps (floating pill or flat).

## C. Section patterns: vary them by purpose (repeat a pattern only when it helps comparison)

**Proof:**
- logo marquee
- one big testimonial with portrait
- quote wall (masonry)
- case-study cards with metrics
- awards strip
- stats band
- press quotes

**Features:**
- zig-zag image/text rows
- bento grid
- tabs with a changing screenshot
- sticky scroll (text scrolls, visual pinned)
- numbered list (01–06) with hairline rules
- accordion + image
- annotated product screenshot with leader lines
- comparison table
- horizontal card carousel

**Story:**
- timeline / milestones
- founder letter
- process steps 1–4
- before/after slider
- map with locations
- chapter slides

**Commerce:**
- product grid with filters
- featured product spotlight
- bundles
- size/finder quiz
- reviews with photos
- UGC strip
- ingredient/material breakdown

**Conversion:**
- pricing cards (3 tiers / toggle monthly-yearly)
- single plan + FAQ
- calculator
- demo booking form
- newsletter
- app-store badges with QR

**Endings:**
- full-width CTA band
- giant wordmark footer
- editorial colophon footer
- minimal one-line footer
- mega footer with sitemap
- contact block with map

## D. Page rhythm rules
1. Alternate density: a dense section is followed by an airy one.
2. Alternate surface: e.g. light → dark → light, or white → brand colour → white. Luxury and editorial pages may stay on one surface throughout.
3. Change the layout pattern every section; no more than two card grids per page.
4. One "moment" per page: a single unexpected element (giant word, interactive map, horizontal scroll, 3D object, illustration) that makes the page memorable.
5. Mobile is redesigned, not shrunk: stack in order of importance, keep the hero's signature move.

## E. Grid & spacing presets by direction
| Direction family | Grid | Max width | Section padding | Radius |
|---|---|---|---|---|
| Swiss / Editorial | 12 col, visible rules | 1440–1600 full-bleed | 96–160px | 0 |
| Luxury / Cinematic | 12 col, asymmetric | full-bleed images, 1280 text | 120–200px | 0–4 |
| SaaS / Product / Dark tech | 12 col | 1200–1280 | 80–120px | 8–16 |
| Playful / Kids / Scrapbook | loose, overlapping | 1200 | 80–120px | 24+ / mixed |
| Corporate | 12 col | 1200 | 64–96px | 6–8 |
| Industrial / Sport | 12 col, diagonals | full-bleed | 80–140px | 0–4 |


---

<!-- references/motion-library.md -->

# Motion library — scroll & interaction effects that replay in both directions

Read this for **any** animated website. It fixes the most common motion bug in AI-built pages:
elements animate once on the first scroll and then sit there dead. On award-winning sites, motion is
**tied to scroll position**: scroll down and it plays, scroll up and it rewinds, scroll down again and
it plays again. 3D/WebGL specifics are in `interactive-3d-motion.md`.

---

## 0. The Motion Contract (rules every build must follow)

1. **Bidirectional by default.** Every scroll animation must respond to scrolling **up as well as down**.
   - Banned: `IntersectionObserver` + `unobserve()` after the first reveal, `{ once: true }`
     (Framer Motion `viewport={{ once: true }}`, AOS `once: true`, Motion One `inView` without a
     leave callback), ScrollTrigger `toggleActions: 'play none none none'`, a class added and never removed,
     CSS `animation-fill-mode: forwards` triggered by a class.
   - Use one of three modes (choose per element in the Direction Card):

| Mode | Behaviour | When |
|---|---|---|
| **Scrub** | Animation progress = scroll position (fully reversible, frame by frame) | Hero transitions, pinned stories, parallax, image zooms, 3D camera, text highlight |
| **Replay** | Plays when entering (from either side), rewinds/animates out when leaving | Section reveals, headings, cards, counters, icons |
| **Enter-reverse** | Plays when scrolling down into view, reverses when scrolled back up above it, plays again next time | Calm/corporate sites where elements shouldn't vanish while being read |

2. **Readable at rest.** Content is fully visible without JavaScript and with
   `prefers-reduced-motion: reduce` (hide-then-reveal styles are applied only when JS has loaded
   and motion is allowed).
3. **Animate only `transform`, `opacity`, `clip-path`, `filter` (sparingly)** — never width/height/top/left.
4. **Purpose.** Each animation does one of: guide attention, explain a change, show hierarchy/order,
   give feedback, express the brand. Decoration-only motion goes.
5. **Refresh after layout changes.** Call `ScrollTrigger.refresh()` after fonts and images load and
   after dynamic content renders; use `invalidateOnRefresh: true` for size-based values.
6. **Clean up** in SPAs (React `useGSAP`, `ctx.revert()`, `ScrollTrigger.killAll()` on route change).
7. **Mobile:** use `gsap.matchMedia()` to simplify (fewer pins, no horizontal hijack, shorter distances).
8. **Never hijack scroll speed** beyond a light smooth-scroll (Lenis `lerp` 0.08–0.12); never
   disable native scrolling; keyboard, trackpad, touch and anchor links must still work.

9. **State changes are not scroll effects.** "Added to cart", "Saved", "Sent", a toast, a consent banner
   or a screen-reader announcement happens once, when the action happens, and never replays on scroll.
   Reading-heavy and shopping pages use **Enter-reverse** (calm) rather than Replay, so text the visitor
   is reading never disappears.
10. **Record each effect:** trigger, properties, range, owner (CSS / IO / GSAP), interrupt behaviour,
   reduced-motion state and cleanup. One controller per property, never two writers.

For scroll-linked 3D and pinned product stories, read `spatial.md` (reversible pose maths, sticky
tracks, controls outside the canvas) and the working example in `starter.md`.

Write motion in the Direction Card as:
`trigger → effect → mode`, e.g. `section enters at 85% → lines rise from mask (stagger .06) → Replay`.

---

## 1. Motion tokens

```css
:root {
  --dur-instant: 100ms;  /* press feedback */
  --dur-fast: 180ms;     /* hover, toggles */
  --dur-base: 280ms;     /* small UI transitions */
  --dur-slow: 480ms;     /* panels, modals */
  --dur-reveal: 900ms;   /* scroll reveals */
  --ease-out: cubic-bezier(.22, 1, .36, 1);       /* "expo-ish" out: most reveals */
  --ease-in-out: cubic-bezier(.65, 0, .35, 1);    /* page/section transitions */
  --ease-spring: linear(0, .5 7%, .9 15%, 1.04 22%, 1.06 27%, 1.01 38%, .99 50%, 1); /* soft overshoot */
  --ease-snappy: cubic-bezier(.2, .9, .1, 1);     /* brutal/tech directions */
}
```
GSAP equivalents: `power3.out` / `expo.out` for reveals, `power2.inOut` for transitions,
`back.out(1.4)` / `elastic.out(1, .5)` for playful brands only.

**Motion personality per direction family:**
| Family | Feel | Typical values |
|---|---|---|
| Luxury, editorial, calm | Slow, smooth, no bounce, long fades and masks | 1.0–1.6 s, expo.out, small distances (20–40 px) |
| Corporate, clinical, SaaS | Quick, precise, functional | 0.4–0.7 s, power2/3.out, 24–48 px |
| Playful, kids, retro pop | Bouncy, overshoot, rotation, squash | 0.5–0.8 s, back/elastic, stickers that wobble |
| Tech, neon, brutal | Snappy, glitch, scramble, hard cuts | 0.2–0.5 s, steps(), scramble text, clip-path wipes |
| Cinematic, 3D, immersive | Scrubbed, camera-like, continuous | scrub 1–1.5, pinned chapters, no per-element pops |

---

## 2. Base reveal system (choose ONE implementation per project)

### 2.1 CSS scroll-driven (no JS, reversible by nature — preferred for L1)
```css
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    [data-reveal] {
      animation: reveal-in linear both, reveal-out linear both;
      animation-timeline: view(), view();
      animation-range: entry 0% cover 35%, exit 10% exit 100%;
    }
    [data-reveal="scale"] { animation-name: reveal-scale, reveal-out; }
  }
}
@keyframes reveal-in   { from { opacity: 0; translate: 0 64px; } }
@keyframes reveal-out  { to   { opacity: 0; translate: 0 -48px; } }
@keyframes reveal-scale { from { opacity: 0; scale: .9; } }
```
It is driven by scroll position, so it plays, rewinds and replays automatically. Browsers without
support simply show the content. Remove `reveal-out` (keep only reveal-in) for the Enter-reverse feel.

### 2.2 Vanilla IntersectionObserver (Replay mode, tiny, works everywhere)
```js
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduce) {
  document.documentElement.classList.add('motion');
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const el = e.target;
      if (e.isIntersecting) {
        el.classList.add('is-in');
      } else {
        el.classList.remove('is-in');
        // remember which side it left from, so it re-enters from the correct direction
        el.dataset.from = e.boundingClientRect.top < 0 ? 'above' : 'below';
      }
    }
  }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el)); // never unobserve
}
```
```css
.motion [data-reveal] {
  opacity: 0; transform: translateY(56px);
  transition: opacity var(--dur-reveal) var(--ease-out), transform var(--dur-reveal) var(--ease-out);
  transition-delay: calc(var(--i, 0) * 70ms);   /* stagger: style="--i:2" */
}
.motion [data-reveal][data-from="above"] { transform: translateY(-56px); }
.motion [data-reveal].is-in { opacity: 1; transform: none; }
```

### 2.3 GSAP ScrollTrigger (L1–L3, most control)
```js
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

const mm = gsap.matchMedia();
mm.add('(prefers-reduced-motion: no-preference)', () => {
  // Replay mode for many elements at once (batched = performant)
  gsap.set('[data-reveal]', { autoAlpha: 0, y: 56 });
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 88%',
    end: 'bottom 12%',
    onEnter:     (b) => gsap.to(b, { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.9, ease: 'expo.out', overwrite: true }),
    onLeave:     (b) => gsap.to(b, { autoAlpha: 0, y: -56, stagger: 0.04, duration: 0.6, overwrite: true }),
    onEnterBack: (b) => gsap.to(b, { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.9, ease: 'expo.out', overwrite: true }),
    onLeaveBack: (b) => gsap.to(b, { autoAlpha: 0, y: 56, stagger: 0.04, duration: 0.6, overwrite: true })
  });

  // Enter-reverse mode for a single element
  gsap.from('.stat', {
    y: 40, autoAlpha: 0, duration: 0.8, ease: 'power3.out',
    scrollTrigger: { trigger: '.stats', start: 'top 80%', toggleActions: 'play none none reverse' }
  });

  // Replay mode (in on both enters, out on both leaves) for a single element
  gsap.from('.quote', {
    scale: 0.92, autoAlpha: 0, duration: 1, ease: 'expo.out',
    scrollTrigger: { trigger: '.quote', start: 'top 85%', end: 'bottom 15%', toggleActions: 'play reverse play reverse' }
  });
});
window.addEventListener('load', () => ScrollTrigger.refresh());
```
`toggleActions` order is **onEnter, onLeave, onEnterBack, onLeaveBack**. `'play none none none'`
is the "only once" bug — never use it for scroll reveals.

GSAP (all plugins, including SplitText, ScrollSmoother, DrawSVG, MorphSVG, Flip) is free for
commercial use since v3.13 (gsap.com/pricing: "GSAP is now 100% free", thanks to Webflow).

### 2.4 Framer Motion / Motion for React
```jsx
<motion.div
  initial={{ opacity: 0, y: 56 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: false, amount: 0.2 }}   // once:false = replays both ways
  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
/>
```
For scrubbed effects: `const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
const y = useTransform(scrollYProgress, [0, 1], [80, -80]);`

---

## 3. Effect library (each one reversible)

Every snippet assumes GSAP + ScrollTrigger are registered and runs inside the reduced-motion
`matchMedia` block above. "Seen on" refers to Awwwards winners in `library/`.

### 3.1 Masked line reveal (headings) — Replay
```js
import { SplitText } from 'gsap/SplitText';
gsap.registerPlugin(SplitText);
document.querySelectorAll('[data-split]').forEach((h) => {
  const split = SplitText.create(h, { type: 'lines', mask: 'lines' });
  gsap.from(split.lines, {
    yPercent: 110, duration: 1, ease: 'expo.out', stagger: 0.08,
    scrollTrigger: { trigger: h, start: 'top 85%', end: 'bottom 10%', toggleActions: 'play reverse play reverse' }
  });
});
```

### 3.2 Words light up as you read (text highlight) — Scrub
```js
const words = SplitText.create('.manifesto', { type: 'words' }).words;
gsap.fromTo(words, { opacity: 0.15 }, {
  opacity: 1, stagger: 0.1, ease: 'none',
  scrollTrigger: { trigger: '.manifesto', start: 'top 75%', end: 'bottom 40%', scrub: true }
});
```

### 3.3 Parallax depth layers — Scrub
```js
gsap.utils.toArray('[data-speed]').forEach((el) => {
  const speed = parseFloat(el.dataset.speed); // e.g. -0.2 slower, 0.3 faster
  gsap.to(el, {
    yPercent: speed * 100, ease: 'none',
    scrollTrigger: { trigger: el.closest('section'), start: 'top bottom', end: 'bottom top', scrub: true }
  });
});
```

### 3.4 Image unmask + zoom-out — Scrub
```js
gsap.utils.toArray('.reveal-img').forEach((wrap) => {
  const img = wrap.querySelector('img');
  gsap.timeline({ scrollTrigger: { trigger: wrap, start: 'top 90%', end: 'top 30%', scrub: 1 } })
    .fromTo(wrap, { clipPath: 'inset(18% 12% 18% 12% round 24px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none' })
    .fromTo(img, { scale: 1.3 }, { scale: 1, ease: 'none' }, 0);
});
```

### 3.5 Hero zoom-through to fullscreen — Scrub + pin
```js
gsap.timeline({ scrollTrigger: { trigger: '.zoom-hero', start: 'top top', end: '+=150%', scrub: 1, pin: true } })
  .to('.zoom-hero .frame', { scale: () => innerWidth / document.querySelector('.zoom-hero .frame').offsetWidth, ease: 'none' })
  .to('.zoom-hero .title', { autoAlpha: 0, y: -80 }, 0);
```

### 3.6 Stacking cards (each card pins and the next slides over) — Scrub
```js
const cards = gsap.utils.toArray('.stack-card');
cards.forEach((card, i) => {
  if (i === cards.length - 1) return;
  gsap.to(card, {
    scale: 0.9, autoAlpha: 0.4, ease: 'none',
    scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top top', scrub: true }
  });
  ScrollTrigger.create({ trigger: card, start: 'top top', endTrigger: cards[cards.length - 1], end: 'top top', pin: true, pinSpacing: false });
});
```
CSS-only alternative: `.stack-card { position: sticky; top: 8vh; }` with increasing `top` per card.

### 3.7 Horizontal chapters — Scrub + pin
See `interactive-3d-motion.md` §3.1. Disable under 768 px (stack vertically).

### 3.8 Section colour change (the page "breathes" between moods) — Replay
```js
gsap.utils.toArray('[data-bg]').forEach((sec) => {
  ScrollTrigger.create({
    trigger: sec, start: 'top 55%', end: 'bottom 55%',
    onToggle: (self) => self.isActive && gsap.to('body', {
      backgroundColor: sec.dataset.bg, color: sec.dataset.ink || 'inherit', duration: 0.6, overwrite: 'auto'
    })
  });
});
```
Works scrolling up and down because `onToggle` fires on both entries.

### 3.9 Counters that count again — Replay
```js
gsap.utils.toArray('[data-count]').forEach((el) => {
  const end = parseFloat(el.dataset.count), obj = { v: 0 };
  const fmt = new Intl.NumberFormat(document.documentElement.lang || 'en');
  gsap.to(obj, {
    v: end, duration: 1.6, ease: 'power2.out',
    onUpdate: () => (el.textContent = fmt.format(Math.round(obj.v))),
    scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'restart none restart reverse' }
  });
});
```
Put the final number in the HTML so it's correct without JS.

### 3.10 SVG line draws itself — Scrub
```js
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
gsap.registerPlugin(DrawSVGPlugin);
gsap.from('.route path', { drawSVG: 0, ease: 'none',
  scrollTrigger: { trigger: '.route', start: 'top 70%', end: 'bottom 40%', scrub: true } });
```
No-plugin version: set `stroke-dasharray` and `stroke-dashoffset` to the path length and scrub the offset to 0.

### 3.11 Video or image-sequence scrub (product turns as you scroll) — Scrub + pin
```js
const video = document.querySelector('.scrub-video'); // encode with keyframes every frame: ffmpeg -g 1
video.pause();
const playhead = { t: 0 };
video.addEventListener('loadedmetadata', () => {
  gsap.to(playhead, {
    t: video.duration, ease: 'none',
    onUpdate: () => { video.currentTime = playhead.t; },
    scrollTrigger: { trigger: '.scrub-wrap', start: 'top top', end: '+=300%', scrub: 0.5, pin: true }
  });
});
```
For the smoothest result, draw an image sequence (WebP/AVIF frames) onto a `<canvas>` with the frame
index driven by scroll progress.

### 3.12 Sticky split (left text swaps as images scroll on the right) — Replay
CSS: `.split-left { position: sticky; top: 15vh; }`. JS: for each right-hand panel,
`ScrollTrigger.create({ trigger: panel, start: 'top center', end: 'bottom center', onToggle: s => s.isActive && setActive(i) })`.
`setActive` crossfades the matching left-hand text, so the text follows the scroll position either way.

### 3.13 Velocity skew / marquee that reacts to scroll speed — Scrub
```js
const skewTo = gsap.quickTo('.skew', 'skewY', { duration: 0.4, ease: 'power3' });
ScrollTrigger.create({ onUpdate: (self) => skewTo(gsap.utils.clamp(-8, 8, self.getVelocity() / -300)) });

const marquee = gsap.to('.marquee-track', { xPercent: -50, repeat: -1, duration: 20, ease: 'none' });
ScrollTrigger.create({ onUpdate: (self) => {
  gsap.to(marquee, { timeScale: self.direction * (1 + Math.abs(self.getVelocity() / 600)), duration: 0.3, overwrite: true });
} });
```
The marquee reverses direction when the user scrolls up — a classic award detail.

### 3.14 Scroll progress indicator — CSS only
```css
.progress { position: fixed; inset: 0 0 auto; height: 3px; background: var(--color-action);
  transform-origin: 0 50%; animation: grow linear both; animation-timeline: scroll(root); }
@keyframes grow { from { transform: scaleX(0); } }
```

### 3.15 Footer reveal (page lifts off a fixed footer) — reversible by layout
```css
main { position: relative; z-index: 1; background: var(--color-bg); margin-bottom: 100vh; }
footer { position: fixed; inset: auto 0 0; height: 100vh; z-index: 0; }
```
(Or `position: sticky; bottom: 0` on the footer inside a wrapper.) Pair with a scrubbed scale/opacity
on the footer content.

### 3.16 Text scramble / decode — Replay (tech, brutal directions)
Use GSAP `ScrambleTextPlugin` (`scrambleText: { text: el.dataset.text, chars: '01!<>-_\\/[]{}—=+*^?#' }`)
inside a ScrollTrigger with `toggleActions: 'restart none restart none'`.

### 3.17 Layout morph on filter (cards rearrange smoothly) — interaction
```js
import { Flip } from 'gsap/Flip';
gsap.registerPlugin(Flip);
function filterTo(category) {
  const state = Flip.getState('.grid-item');
  document.querySelectorAll('.grid-item').forEach((el) => el.hidden = category !== 'all' && el.dataset.cat !== category);
  Flip.from(state, { duration: 0.6, ease: 'power2.inOut', scale: true, absolute: true,
    onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1 }),
    onLeave: (els) => gsap.to(els, { autoAlpha: 0, scale: 0.9 }) });
}
```

### 3.18 Page transitions
- Multi-page sites: `@view-transition { navigation: auto; }` plus `view-transition-name` on shared
  elements (project image → case hero). Supported in Chromium and Safari; others just navigate.
- SPA: `document.startViewTransition(() => updateDOM())`, or Barba.js + GSAP for curtain/mask wipes.
- Keep transitions ≤ 800 ms; never block input for longer.

---

## 4. Pointer & hover effects (pair them with keyboard/touch equivalents)

| Effect | How | Notes |
|---|---|---|
| Magnetic button | `gsap.quickTo(btn, 'x'/'y')` toward pointer within the button's bounds; reset on leave | Desktop only (`(hover: hover) and (pointer: fine)`) |
| 3D tilt card | `rotateX/rotateY` ±6–10° from pointer position, `transform-style: preserve-3d`, shine gradient follows pointer | Reset on leave; disable on touch |
| Cursor follower with label | Fixed div moved by `quickTo`; grows and shows "View"/"Drag"/"Play" over targets | Keep the native cursor visible or ensure focus states |
| Hover image preview on list rows | Image follows the cursor over a case/index list, swapping per row | Also show the image inline on mobile |
| Image hover distortion | WebGL plane with a displacement/ripple shader (OGL/Three) or CSS `filter: url(#turbulence)` | Lazy-load; static fallback |
| Variable-font hover | Animate `font-variation-settings` (wght/wdth) by pointer distance | Cheap and striking for type-led directions |
| Spotlight / reveal mask | `mask-image: radial-gradient(circle at var(--x) var(--y), #000 0 120px, transparent 160px)` | Reveal hidden layer under the cursor |
| Physics toys | Matter.js / Rapier for draggable stickers, letters, cards | Provide a "reset" and keyboard alternative |

---

## 5. Smooth scroll setup (Lenis + ScrollTrigger)
```js
import Lenis from 'lenis';
const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);
```
Skip Lenis when `prefers-reduced-motion: reduce`. Anchor links: `lenis.scrollTo('#id')`.

---

## 6. Motion QA checklist
- [ ] Scroll down through the page, then **all the way back up, then down again**: every animation
      rewinds or replays; nothing stays half-hidden or stuck invisible.
- [ ] Fast flick-scroll: no elements left at opacity 0 (use `overwrite: true` / `'auto'`).
- [ ] Resize the window and reload mid-page: pins and triggers are in the right place (refresh works).
- [ ] With reduced motion on: all content visible, no parallax/scrub/hijack, fades ≤ 200 ms at most.
- [ ] JS disabled: page fully readable.
- [ ] 60 fps on a mid-range laptop; no layout thrash (only transform/opacity animate).
- [ ] Mobile: no horizontal scroll hijack, pins shortened, touch scroll native.
- [ ] Every hover effect has a focus/touch equivalent.


---

<!-- references/interactive-3d-motion.md -->

# Interactive, 3D & scroll-driven websites

How award-winning sites react to scrolling, the cursor and 3D models, and how to build that.

**Sources:** 123 Awwwards winners studied on 2026-12-19:
- the 93 latest Sites of the Day, with each one's listed interactions and technologies;
- 30 Sites of the Year, including Lusion, Igloo Inc, Lando Norris, Active Theory, Immersive Garden, Resn, Monks, Merci Michel, makemepulse and Bruno Simon.

Lusion and Igloo Inc were also opened live and scrolled.

## 0. What the data says

Of the 93 recent Sites of the Day:

| Technique | Sites |
|---|---|
| 3D / WebGL / Three.js / GLSL / Blender | **59 (63%)** |
| GSAP | 51 (55%) |
| Three.js | 32 |
| Webflow | 19 |
| A highlighted **scroll** interaction | 32 |
| A highlighted **mouse** interaction | 19 |
| Sound design | 9 |

Recurring highlighted elements:
- preloaders
- page transitions
- 404 pages
- footers
- galleries
- menus

These small moments get as much craft as the hero.

Immersion is now normal at the top end, but it is always **in service of a story**. Each site
moves the camera through *one* idea:
- **Igloo Inc:** a wireframe igloo assembles into a snowy world as you scroll.
- **Yogi Suria:** one red thread links six chapters.
- **Spyker:** one day of ownership, from morning to night.
- **Monet 100:** walk on water into the Water Lilies room.

## 1. Immersion levels (choose one in the Direction Card)

| Level | What it is | Typical stack | Use for |
|---|---|---|---|
| **L0 Static+** | Hover states, simple fades | CSS | Government, docs, checkout, dense SaaS apps |
| **L1 Micro-motion** | Text/line reveals, magnetic buttons, hover image swaps, counters, marquee | CSS scroll-driven animations or GSAP | Most marketing sites, corporate, e-commerce |
| **L2 Scroll storytelling** | Pinned sections, scrubbed sequences, horizontal scroll, parallax, video scrub, page transitions | GSAP ScrollTrigger + Lenis, Barba/View Transitions | Product launches, brand stories, real estate, portfolios, annual reports |
| **L3 Real-time 3D** | WebGL hero/model reacting to scroll and cursor, 3D product viewer, shader effects, particles | Three.js / React Three Fiber, Spline, model-viewer, OGL | Hardware, automotive, luxury, AI/tech brands, agencies, music, launches |
| **L4 World / game** | Explorable 3D world, character or vehicle control, mini-games, physics | Three.js + physics (Rapier / cannon-es), WebGPU | Campaign microsites, games, portfolio statements, events |

Rules:
- Pick the lowest level that tells the story well.
- Business sites usually peak at L2, with one L3 moment. A commercial site can also be complete at
  L0: add immersive scenes only when they explain or sell something.
- Never put L3–L4 behind a primary conversion flow (sign-up, checkout, booking).

## 2. Pattern library

### Scroll-driven
| Pattern | What happens | Seen at |
|---|---|---|
| **3D camera journey** | Scrolling moves a camera through one continuous 3D scene in chapters | Igloo Inc, Yogi Suria "One Thread", Pioneer (Resn), EDOLUS, Belgrade Arbor |
| **Pinned scrub / exploded view** | The section pins; scrolling assembles, rotates or explodes a product | Prägen Hätlen watch, Nick Ho 360° helmet, ZIRKA drone, Opal Tadpole |
| **Story in time** | Scroll changes time of day, season or era (light, palette, sound) | Spyker (morning → mountain pass → evening), Brandon Yasin (palette follows the clock) |
| **Horizontal scroll** | Vertical wheel scrolls a horizontal track of chapters or cases | Sweet Tape, Kiss Branding, Quynh Folio |
| **Scrollytelling data** | Charts and infographics build step by step | Gladeye "Where Opportunity Takes Root", CoMinVi |
| **Zoom / tunnel** | Scroll zooms into an image or through a tunnel into the next section | Casa Momo tunnel parallax, Sobha "zoom on scroll", Monet 100 |
| **Distortion on scroll** | WebGL warp, wave or RGB-shift of images by scroll velocity | premotio (warp transition, gallery distortion) |
| **Infinite / wheel galleries** | Endless scroll or a 3D wheel of projects | Jesper Landberg, Santal, Creative Reference Library, A24 discs |
| **Text reveals** | Lines and words slide up from masks; headline splits on scroll | Nearly all |
| **Footer reveal** | The page lifts to reveal a fixed footer, often with a playful interaction | Huxley, Mana Yerba Mate, Noho |

### Cursor / pointer
| Pattern | What happens | Seen at |
|---|---|---|
| **Reactive fluid / particles** | Fluid or particle field follows the cursor | Lusion, G. Colombel, Emotion Agency |
| **Shader hover** | Images ripple, pixelate or displace under the cursor | Ethiack, Lusion |
| **Magnetic elements** | Buttons and icons pull toward the cursor | Common on agency sites |
| **3D tilt / parallax depth** | Cards or a hero scene tilt with the pointer; layers move at different depths | Noomo, koox "interactive shadow parallax" |
| **Custom cursor** | Cursor becomes a label ("View", "Drag") or a shape; replaces the default on case lists | Signal-A, PSP Production |
| **Hover scramble / variable font** | Text scrambles or its weight/width morphs with cursor distance | Signal-A, Extrafazant |
| **Physics toys** | Draggable lanyard, paper cards, stickers, letters with gravity | Carter Ogunsola lanyard, premotio paper cards, Chande sticker wall, Obys FORMAT (Matter.js) |
| **Before / after drag** | Drag a divider to compare | PDA Architecture |

### 3D models & worlds
| Pattern | What happens | Seen at |
|---|---|---|
| **Hero object** | One signature 3D object, lit like a product shot, turns with scroll or cursor | Lando Norris helmet, Moto Finance card, MECHA, Sweet Tape |
| **Product viewer / configurator** | 360° drag, colour/material swap, hotspots, AR on mobile | Opal Tadpole, Noho furniture, watch engraving (Prägen Hätlen) |
| **Explorable world / map** | Navigate a stylised world; content is placed in it | Messenger, Overworld Audio, Bruno Simon (drive a car), Kode club map |
| **3D gallery / map** | Projects or properties floating in 3D space, or a 3D city map | Sobha Privy (3D WebGL map + gallery), A24 |
| **Data as 3D** | Point clouds, terrain, globes | Riotters Lidar point cloud, EDOLUS planetary network |
| **Mini-game** | Short playable moment tied to the brand message | Cyera (pilot a vessel), The Tie-break (New Balance × Miu Miu), Don't Look Up, Night Drive |

### Loaders & transitions
- **Counting preloader:** a 000 → 100 counter or a progress bar. Lusion counts while the scene compiles.
- **Wireframe → render:** the scene draws as lines, then fills with materials (Igloo Inc).
- **WebGL page transitions:** grid shift, mask, clip-path, fullscreen → carousel, list → carousel (Emotion, Artemii Lebedev, Forge).
- **Shared-element transitions:** a project card expands into the case-study hero (Jesper Landberg, A24).
- **Sound:** an optional ambient track with a visible toggle, off by default (Monet 100, Overworld, Emotion).

## 3. Build recipes

> **Deeper implementation:** `spatial.md` covers choosing still vs. video vs. model-viewer vs. Three.js,
> camera framing maths, a reversible scroll timeline, input ownership, cleanup and a 0/.25/.5/.75/1/.5/0
> test. `starter.md` + `assets/product-story/` is a complete tested example (Lumen lamp: GLB, viewer,
> reversible pose, finish switch, separate/assemble, keyboard controls, WebGL fallback).

> **Motion Contract:** every scroll animation here must play in both directions — scrubbed to the
> scroll position, or replaying when the section is re-entered from above or below. Never animate
> "once". The reusable reveal system, 18 reversible effects and the motion QA checklist are in
> `motion-library.md`.

### 3.1 Smooth scroll + GSAP ScrollTrigger (L1–L2)
```js
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduce) {
  const lenis = new Lenis({ lerp: 0.1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

// Pinned, scrubbed product sequence (exploded view)
gsap.timeline({
  scrollTrigger: { trigger: '.product', start: 'top top', end: '+=250%', scrub: 1, pin: true }
})
  .to('.part-top',    { yPercent: -60 })
  .to('.part-bottom', { yPercent: 60 }, '<')
  .from('.spec',      { autoAlpha: 0, y: 30, stagger: 0.2 });

// Horizontal chapters
const track = document.querySelector('.h-track');
gsap.to(track, {
  x: () => -(track.scrollWidth - innerWidth), ease: 'none',
  scrollTrigger: { trigger: '.h-wrap', pin: true, scrub: 1, end: () => '+=' + track.scrollWidth, invalidateOnRefresh: true }
});
```
GSAP, including its plugins, is free to use. Use `gsap.matchMedia()` to give mobile simpler timelines.

### 3.2 CSS-only scroll reveals (L1, no JavaScript; reversible because it is tied to scroll position)
```css
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .reveal { animation: reveal linear both; animation-timeline: view(); animation-range: entry 5% cover 30%; }
  }
}
@keyframes reveal { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: none; } }
```
For reveal-in *and* reveal-out, use the two-animation version in `motion-library.md` §2.1.
Use the View Transitions API (`document.startViewTransition`, or `@view-transition { navigation: auto; }`
for multi-page sites) for shared-element page transitions.

### 3.3 Three.js: model that turns with scroll (L3)
```js
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

const canvas = document.querySelector('#webgl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(35, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 0, 6);
scene.add(new THREE.HemisphereLight(0xffffff, 0x222233, 2));
const key = new THREE.DirectionalLight(0xffffff, 3); key.position.set(3, 4, 5); scene.add(key);

const draco = new DRACOLoader().setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.6/');
new GLTFLoader().setDRACOLoader(draco).load('/models/product.glb', ({ scene: model }) => {
  scene.add(model);
  gsap.to(model.rotation, { y: Math.PI * 2, ease: 'none',
    scrollTrigger: { trigger: '#story', start: 'top top', end: 'bottom bottom', scrub: true } });
  gsap.to(camera.position, { z: 3.5, ease: 'none',
    scrollTrigger: { trigger: '#story', start: 'top top', end: 'bottom bottom', scrub: true } });
});

const pointer = { x: 0, y: 0 };
addEventListener('pointermove', (e) => { pointer.x = e.clientX / innerWidth - 0.5; pointer.y = e.clientY / innerHeight - 0.5; });
addEventListener('resize', () => { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight); });
renderer.setAnimationLoop(() => {
  scene.rotation.x += (pointer.y * 0.2 - scene.rotation.x) * 0.05;   // subtle cursor parallax
  scene.rotation.z += (-pointer.x * 0.1 - scene.rotation.z) * 0.05;
  renderer.render(scene, camera);
});
```
Keep the canvas `position: fixed; inset: 0; z-index: -1` behind normal HTML sections, so text stays
selectable and SEO-friendly.

### 3.4 React Three Fiber camera journey (L3)
```jsx
import { Canvas, useFrame } from '@react-three/fiber';
import { ScrollControls, Scroll, useScroll, useGLTF, Environment } from '@react-three/drei';
import { Suspense } from 'react';

function Rig() {
  const scroll = useScroll();
  useFrame(({ camera }) => {
    const t = scroll.offset;                          // 0 → 1 over the page
    camera.position.set(Math.sin(t * Math.PI) * 3, 1 - t * 2, 6 - t * 3);
    camera.lookAt(0, 0, 0);
  });
  return null;
}
function Model() { const { scene } = useGLTF('/models/scene.glb'); return <primitive object={scene} />; }

export default function Experience() {
  return (
    <Canvas dpr={[1, 2]} camera={{ fov: 35, position: [0, 1, 6] }}>
      <Suspense fallback={null}>
        <ScrollControls pages={5} damping={0.2}>
          <Rig /><Model />
          <Scroll html>{/* chapter sections as normal HTML, 100vh each */}</Scroll>
        </ScrollControls>
        <Environment preset="city" />
      </Suspense>
    </Canvas>
  );
}
```

### 3.5 No-code / low-code 3D
- **Product viewer with AR:**
  ```html
  <script type="module" src="https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js"></script>
  <model-viewer src="chair.glb" poster="chair.webp" alt="Oak lounge chair, 3D view" camera-controls auto-rotate ar shadow-intensity="1"></model-viewer>
  ```
- **Spline:** design the scene in Spline, then embed it with `<spline-viewer url="…/scene.splinecode">` (script from `@splinetool/viewer`). Its events (hover, scroll, follow-cursor) need no code.
- **Rive / Lottie:** interactive vector animations such as state machines on hover, mascots and icons. Rive is lighter and interactive; Lottie is for playback.
- **Webflow + GSAP** and **Framer** ship L1–L2 without custom code. Framer also embeds Spline and Three components.

### 3.6 Cursor effects (L1)
```js
// Magnetic buttons
document.querySelectorAll('[data-magnetic]').forEach((el) => {
  el.addEventListener('pointermove', (e) => {
    const r = el.getBoundingClientRect();
    el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.3}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
  });
  el.addEventListener('pointerleave', () => (el.style.transform = ''));
});
// Label cursor: a fixed .cursor element follows the pointer with gsap.quickTo; it shows "View" over [data-cursor="view"]
```
- **Shader hover / image distortion:** Three.js or OGL plane with a displacement texture, driven by pointer UV.
- **Physics:** Matter.js for 2D toys (stickers, letters); Rapier or cannon-es for 3D.

## 4. 3D asset pipeline
1. Model in **Blender**, Cinema 4D or Spline. Bake lighting/AO into textures when the scene is static.
2. Export as **glTF/GLB**. Compress the mesh (Draco or Meshopt) and the textures (KTX2/Basis, or WebP).
   Run `gltf-transform optimize in.glb out.glb`.
3. Budgets for a hero model:
   - under 1–3 MB GLB
   - under 100k triangles on desktop, under 50k on mobile
   - textures 1k–2k
4. Light with one HDRI environment plus a key light. Use tone mapping (ACES/AgX) and sRGB output.
5. Always provide a **poster image** (a render of the first frame) for loading, low-end devices and
   reduced motion.

## 5. Performance & accessibility (non-negotiable)

**Load:**
- Show real HTML content first, then lazy-load the canvas when it is near the viewport.
- Target LCP under 2.5s. The loader must show progress and finish in about 3s or less.
- Offer "Skip intro" on long intros.

**Frame rate:**
- Clamp DPR to 2 or less.
- Pause rendering when the canvas is off-screen or the tab is hidden.
- Swap in a simpler scene on mobile or on GPUs that test as low-end (detect-gpu).

**Reduced motion:**
- When `prefers-reduced-motion` is set: no smooth-scroll hijack, no scrub, no parallax.
- Show static posters, and keep the cross-fades short.

**Control:**
- Never change the scroll *direction* without a visual cue.
- Never trap the user. Keep native scrollbars, keyboard scrolling and anchor links working.

**Content and SEO:**
- All text lives in HTML, not inside the canvas.
- Headings stay in a real hierarchy.
- 3D content has a text alternative.

**Input:**
- Every hover effect has a touch and keyboard equivalent.
- Custom cursors hide on touch devices.
- Draggable 3D has buttons as well (rotate, zoom, reset).

**Sound:** off by default, with a visible toggle.

**Conversion:** the primary CTA is always reachable within one scroll and never depends on WebGL loading.

## 6. Pairing immersion with style directions
| Direction (see `style-directions.md`) | Natural level | Signature interaction |
|---|---|---|
| 1 Swiss Editorial | L1–L2 | Index rows with cursor-follow image preview; mask reveals |
| 2 Quiet Luxury | L2 (L3 for one product) | Slow parallax, image scale-in, scroll story in time (dawn → dusk) |
| 3 Cinematic Dark | L2–L3 | Scrubbed product sequence, exploded view, video scrub |
| 4 Soft Clinical | L1 | Counters, gentle reveals, 3D molecule turntable at most |
| 5 Bold Colour-Block | L1–L2 | Logo morphs, bold slide transitions, sticky colour changes |
| 6 Scrapbook Pop | L1–L2 | Physics stickers, wobble hover, marquee |
| 7 Kids Rounded | L1 (Rive mascot) | Mascot reacts to the cursor; bouncy springs |
| 8 Dark Tech Neon | L2–L3 | Particle/shader hero reacting to the cursor; beam sweeps |
| 9 Abstract 3D | L3 | Hero object turns with scroll; gradient ribbon flows between sections |
| 10 Clean Product UI | L1 | Product UI animates in place (tabs, counters); no WebGL needed |
| 11 Nature-Photo | L1–L2 | Drifting cards, cloud parallax |
| 12 Editorial Magazine | L1–L2 | Horizontal chapters, split-text headlines |
| 13 Retro / Y2K | L1–L2 | Stepped animations, CRT/VHS shader, pixel transitions |
| 14 Industrial | L2 | Scrubbed machinery/plant sequence, counters, map |
| 15 Corporate | L0–L1 | Reveals and counters only |
| 16 Warm Craft | L1 | Hover zoom, ingredient reveals |
| 17 Sport Energy | L2–L3 | 360° helmet/shoe, speed-line transitions |
| 18 Sculptural 3D | L3 | Exploded views with lab-style annotations |
| 19 Illustrated | L2 (Rive/Lottie) | Living illustrations, parallax layers |
| 20 Neo-Brutal | L1 | Snappy hard-shadow hovers, physics tags |
| 21 Design Monks | L1–L2 | Annotated screens that build on scroll, counters |
| **22 Immersive 3D World** | **L3–L4** | Camera journey through one world (see `style-directions.md`) |

## 7. How to deliver an interactive design
1. In the Direction Card, set the **Immersion level** and list each interaction with its trigger (scroll, pointer, click, time) and what it reveals.
2. Write a **storyboard**: a 4–8 frame list ("0% hero object front-on; 25% object rotates, spec 1 appears; …").
3. Build the HTML/CSS layout first (it works with no JavaScript), then layer motion, then 3D.
4. Include the reduced-motion path and the mobile path in the code, not as an afterthought.
5. Name the assets needed (GLB models, HDRI, posters, sound). If none exist, use primitives or procedural geometry, or a free CC0 model (Poly Haven, Sketchfab CC0), and say so.


---

<!-- references/spatial.md -->

# Interactive 3D and scroll implementation

Read this before estimating or building an interactive scene. Use [the starter](starter.md) for a complete small example and [technical sources](fieldwork-2026.md) for API details.

## 1. Describe what the visitor learns

Write the question, the viewpoint that answers it and the equivalent static evidence. “Where does the jacket pocket close?” suggests a front view and a seam detail with a visible control. “What is inside?” suggests an exploded view or cutaway. “Can I compare prices?” calls for readable product data. If 3D is explicitly requested and makes sense only as an accent, deliver it in a secondary region while preserving the primary journey.

| Job | First choice | Tradeoff |
| --- | --- | --- |
| Show finish, scale or texture | Responsive still, optional detail crop or video | Fast, art-directed, fixed viewpoints |
| Walk through a fixed shot | Image sequence or video with stills | Exact authored framing. High decode cost, no free orbit |
| Inspect one product from multiple sides | A real GLB in model-viewer | Quick inspection, limited custom scene control |
| Separate parts, attach custom artwork, compare configurations | Three.js or an existing R3F canvas | Precise control, more work for lighting, memory and input |
| Spatial archive | Planes, instancing, optional shaders, ordinary linked list | Depth without inventing missing geometry |
| Move DOM content between states | CSS timeline, View Transitions or existing motion library | Keeps real reading, focus and selection behavior |

When only a photograph exists, never infer a product-accurate back, mechanism or printable area. Ask for the asset only if accuracy blocks completion. An original schematic, clearly labeled illustrative model or fixed-angle sequence can be appropriate. Preserve the distinction in delivery.

## 2. Prepare the object and scene

- Verify rights, units, up axis, forward direction, mesh labels, winding, normals and UVs. Center a parent at the intended pivot. Retain child rest matrices and move them relative to rest. Keep handles, seams, printed areas and moving pieces separate. Validate the exported file in a clean loader. Resolve every external buffer, texture and codec.
- Start with a neutral studio light rig. Give the product a broad key, softer fill, edge separation and a grounded contact shadow. For metals or glass test a licensed environment map and roughness at actual size. Use sRGB for ordinary color imagery and linear data for normal and roughness maps. Match the static poster's focal length, silhouette, exposure and light direction. Check bright and dark backgrounds.
- For orthographic framing use the largest projected extent across all expected poses and the tightest aspect ratio. For perspective start with a bounding sphere of radius r and distance at least r / sin(min(verticalFov, horizontalFov) / 2), with radians and framing margin. Include the full exploded state. Set near and far planes around the whole movement. Avoid camera roll and rapid movement toward the visitor.
- Use a single renderer per region. Start from the poster. Load near the viewport or on request. Reserve dimensions and switch only after a usable frame. Failure of a decoder, permission, canvas, driver or download must leave a descriptive still, the offer and actions available. Keep text, prompts and actions in HTML.

## 3. Specify a timeline before writing handlers

Example for a lamp. Values are normalized to the story, independent of screen pixels.

| Range | Meaning | Geometry | Reading alternative |
| --- | --- | --- | --- |
| 0–.21 | Identify it | Three-quarter pose rotates toward profile | Name, side elevation |
| .21–.47 | Reveal assembly | Lift shade, lower base, widen framing | List the three parts |
| .47–.56 | Inspect | Hold separation, settle viewpoint | “Separate” control |
| .56–.86 | Reassemble | Return each part to rest | “Assemble” control |
| .86–1 | Resume the page | Settle the last angle and release sticky stage | Details link |

Use a normal-flow track taller than a sticky stage. Reserve a skip target just after the track. For a top inset, subtract it from the track top when calculating progress. Read offsets once per scheduled frame. Avoid a transformed or overflow-clipped sticky ancestor. Measure again after a font, image, breakpoint or orientation change. On reduced motion, zoomed text or a short viewport, remove excess track height and expose explicit controls.

```js
// stickyTop, top, trackHeight and stageHeight use the same CSS pixel units.
const t = Math.min(1, Math.max(0, (stickyTop - top) / Math.max(1, trackHeight - stageHeight)));
const x = Math.min(1, Math.max(0, (t - 0.21) / 0.26));
const eased = x * x * (3 - 2 * x);
shade.position.y = shadeRestY + travel * eased; // first segment
```

Use the complete reversible calculation in [pose.mjs](../assets/product-story/pose.mjs). Never add scroll deltas to the current rotation. A refresh halfway down and a reverse scroll should reach the same result. If a glTF clip drives the scene, start the action once, use LoopOnce and clamp the end or sample just before the end. Set mixer time from normalized progress. Test reversing from the exact end, including any paused or finished action. Never run an independent playback clock on the same property.

## 4. Pick one controller for each property

**Native DOM.** Use a CSS view timeline for simple local effects. The base element is complete before enhancement. Reserve the full layout space.

```css
@keyframes settle { from { transform: translateY(.75rem) } to { transform: none } }
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .plate {
      animation: settle linear both;
      animation-timeline: view();
      animation-range: entry 0% entry 90%;
    }
  }
}
```

**Basic viewer.** Register the project's supported model-viewer component once. Replace paths and descriptions. Keep a sibling fallback image and descriptive text until the model loads. Handle its error event. Provide named HTML camera buttons that set cameraOrbit, a reset and a normal page bypass. Keep zoom gestures browser-friendly.

```html
<model-viewer src="case.glb" poster="case-front.webp"
  alt="Carry case with the handle above the zipper" camera-controls
  camera-orbit="20deg 75deg auto" touch-action="pan-y" disable-zoom>
</model-viewer>
```

**GSAP.** If already in the project, use one scoped ScrollTrigger. Example assumes a CSS sticky stage, registered plugin and a render function accepting normalized progress. Apply long-track styles only while the media conditions apply. Use the native script or GSAP for this value, never two writers.

```js
function connectStory(track, stage, render) {
  const media = gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference) and (min-height: 650px)', () => {
    track.classList.add('tall');
    const draw = trigger => render(trigger.progress);
    const trigger = ScrollTrigger.create({
      trigger: track, start: 'top top',
      end: () => '+=' + Math.max(1, track.offsetHeight - stage.offsetHeight),
      onUpdate: draw, onRefresh: draw
    });
    draw(trigger);
    return () => { track.classList.remove('tall'); render(0); };
  });
  return () => media.revert();
}
```

**React Three Fiber.** Use Canvas with frameloop="demand" for a static or scrubbed scene. Keep progress and pointer offset in refs. Set them in passive handlers, call invalidate() and apply transforms in useFrame. Stop requesting frames when interpolation settles. Keep component state for meaningful changes such as selected variant. Clone a cached scene or material before changing it for one instance. Dispose only resources owned by this instance. Test mount, unmount, remount and the framework's development lifecycle.

## 5. Make the object operable

- Scroll owns the base pose. Horizontal drag and rotate buttons own an additive yaw. A named inspection view can override the timeline until “Reset view”. Keep the purchase choice independent. Explain any manual override. Respect pointer capture, pointer cancellation, keyboard focus, multiple touches and vertical page scroll. Use touch-action: pan-y pinch-zoom on a horizontal drag region.
- For hotspots use projection from a real mesh anchor to CSS coordinates. Hide labels behind the model using a depth or ray test. Provide synchronized visible buttons or a list outside the canvas. For picking, normalize pointer coordinates from getBoundingClientRect to −1…1, invert Y and raycast only intended meshes. Distinguish clicks from drag end.
- For print, store artwork in physical artboard coordinates independent of preview pixels. Map the chosen front, back or chest area to approved UV islands. Keep a 2D proof and high-resolution export from the original art. Never send a screenshot of the lit model to production. Disclose uncertain seam alignment and color.
- For reduced motion remove automatic camera movement, particles, parallax, long pins and smooth scrolling. Allow deliberate discrete inspections. Support changes while the page is open. Leave all chapters in semantic reading order. Never require dragging, hovering, a scroll distance or shader compilation to buy or learn the facts.

## 6. Profile and finish

Choose budgets using the actual device and network. A possible mobile trial starts with a ≤2 MB model, 1K maps and DPR capped at 1.5. Treat these as hypotheses. A single uncompressed RGBA 2048² texture costs 16 MiB before mipmaps. Inspect decoded memory, triangles, draw calls, shader warmup, main-thread tasks and actual frame times. Try reducing post-processing, shadow resolution, texture sizes, geometry detail and DPR in that order as appropriate. Avoid loading an unused decoder. Compare against the static version.

Schedule on demand. Suspend offscreen and hidden tabs. Release captured pointers, animation frames, observers, media listeners, controls, mixers, local textures, geometry, materials, render targets and renderer on teardown. Dispose late arrivals after an abandoned load. Show fallback on context loss. Retry only when a new instance can be safely constructed. Revisit the route several times and check that resources settle.

Test at 0, .25, .5, .75, 1, .5 and 0. Try fast flick, resize, mid-page reload, back navigation, keyboard controls, vertical touch, reduced motion, failed asset and disabled GPU. Compare actual visual frames with the story table. Identify any test that could only be specified.


---

<!-- references/starter.md -->

# Lumen · reusable interactive object study

The fictional lamp is an original model with a removable shade, diffuser, dial and base. Use this sample to understand the connection between product geometry, native scroll and deliberate inspection. It has no store, analytics or purchase workflow. Its measurements and appearance are illustrative.

## Try it or rebuild it

In the complete distribution open `demo/Lumen.html` in a modern browser after extraction. The HTML embeds its model, viewer and license. No local server or network request is required. Use normal page scroll, drag left or right, switch between Ember and Cobalt, turn by a fixed angle, separate the parts and reset the view. A manual assembly choice holds until reset. The finish survives a view reset. The short or narrow layout and reduced-motion mode use explicit controls without a long scroll. With no WebGL 2 or JavaScript there is an inline elevation drawing and a description of the assembly.

If you have the installed source only, copy [the source folder](../assets/product-story/) into a clean project directory. Use Node 20+ and npm. Install dependencies in the copy only. Initial installation needs access to the package registry.

```sh
npm install
npm test
npm run build
```

Open the resulting `Lumen.html`. The unbuilt `index.html` intentionally shows the static fallback. To regenerate the GLB after modifying [model.mjs](../assets/product-story/model.mjs), run `npm run model` before testing. Regeneration overwrites the sample model. Skip that step for a replacement GLB. Keep third-party license notices.

## Adapt without copying the sample design

| Source | Responsibility | Adaptation |
| --- | --- | --- |
| [index.html](../assets/product-story/index.html) | HTML, focus order, control labels, layout, SVG fallback | Rewrite around the actual decision. Replace all lamp imagery, labels, title, palette, description and fallback. |
| [lumen.glb](../assets/product-story/lumen.glb) | Texture-free object in binary glTF | Use a verified client model, then inspect names, scale, pivots, orientation and permitted finishes. |
| [pose.mjs](../assets/product-story/pose.mjs) | Reversible choreography | Change the scene beats, rest transforms, zoom and rotation limits. Reuse only the math that fits. |
| [viewer.mjs](../assets/product-story/viewer.mjs) | Loader, camera, input, lighting, lifecycle and fallback | Bind actual node and material names. Add texture cleanup or decoder paths if the model requires them. |
| [check.mjs](../assets/product-story/check.mjs) | Model, color and pose assertions | Replace sample-specific geometry and color expectations, keeping bounds and reversal tests. |
| [bundle.mjs](../assets/product-story/bundle.mjs) | Offline compilation and license | Keep inlining for a small portable example. For deployment use the site's bundler, cache assets independently and load heavy content on demand. |

The sample assumes shared enamel material, simple meshes, zero local Y for the two movable groups, self-contained binary data and no image textures. Keep scroll position, drag offset, inspection override and finish choice independent. Preserve typed inputs and order selections on context loss.

## Acceptance script for a real browser

1. Open the built file offline. Inspect the first and last views at 1440×900 and 390×844. Confirm the handle, base, controls and copy fit. Check a short viewport, long localized copy, text zoom and terminal scroll position.
2. Scroll slowly down, flick back up, reload halfway. Verify the model disassembles and returns without snapping or forced navigation. Reach the details immediately with the skip link.
3. Use Tab, Enter and Space to change the finish, separate, assemble, rotate and reset. Confirm focus, visible pressed state and logical reading order. Repeat with horizontal drag and a vertical swipe on a real phone. Try a canceled gesture.
4. Enable reduced motion while the page is open. Check that ordinary scrolling no longer controls the pose and that explicit inspection still works. Disable JavaScript, then try without WebGL. Inspect the fallback and details.
5. Check GPU and CPU traces on a target device. Compare idle, active, hidden and restored states. Check for leaks on repeated navigation. Node tests do not establish any of these visual or interaction results.


---

<!-- references/implementation.md -->

# From visual idea to a functioning interface

## Choose the smallest useful implementation

Inspect the current routes, framework, font loading, breakpoints, assets, component APIs, test commands and state store. Preserve the host's conventions and supported build targets. Introduce a rendering library only for a named interaction. Progressive enhancement matters most for the first view and conversion path.

| Request | Build | Check |
| --- | --- | --- |
| Production UI | Real routes, semantic content, verified integrations, data boundaries, tokens and states | Reload a deep link, cancel and retry, test touch, keyboard, failure and narrow widths |
| Front-end prototype | Functional interactions and clearly identified local or sample data | No false confirmations or simulated sales |
| Figma or design specification | Frames, component variants, constraints, reading order, keyboard behavior, failure states and asset notes | Both shortest and longest content, reflow, error and empty states |
| Local HTML | Relative or bundled assets, explicit offline boundaries, test the supplied opening method | Missing assets, cross-page storage and remote calls under local restrictions |
| Native app | Platform typography, safe areas, semantics, dynamic type and navigation conventions | Keyboard overlap, touch targets, accessibility sizes and back behavior |

## Design and build in the same order

1. Record the content hierarchy and route map. Give every link a destination and each control a state change. If the product has multiple roles, document the permissions before exposing actions.
2. Set role-based tokens for canvas, surface, ink, muted ink, border, focus, primary action, selected, danger and success. Keep the raw brand colors traceable. Apply contrast checks to the actual adjacent pair, including disabled explanations and overlay crops.
3. Build the first screen and the hardest real state with the same components. Choose media with known rights. Define image width and height, responsive sources and alt purpose. Load the likely LCP asset early. Lazy-load distant content and optional WebGL.
4. Map each user action to a source of truth. Model states explicitly. A button that opens a draft says so. Server-controlled price, access, availability and purchase confirmation require server evidence.
5. Add intentional interaction feedback and motion only after basic flows work. Handle cancellation, undo or recovery, stale responses and unmount. Explain what a passive fallback preserves.
6. Test the exact output. Confirm icons, web fonts, responsive images and paths survive packaging. Distinguish local execution, staging, publication and a released version.

## Interface recipes

**Storefront.** Sort by a person's task. Make important categories visible without hovering. Preserve facets when returning from a product. Maintain a canonical key for product, size, finish and customization. Entering five in a quantity field sets five. Incrementing adds one. Never duplicate a line on blur. A zero-based picker can remove a selection. In a confirmed cart use explicit removal or undo. Read customer-visible text before committing any order.

**Product configuration.** Separate UI selection, model rendering and commercial state. Keep one model for valid options. Validate combinations before reflecting a price. Cancel or ignore stale requests. Use named swatches, selected state, a size guide and an equivalent static image. Keep the summary available when the model fails. Never silently substitute another variant.

**Canvas editor.** Keep layers as data with stable IDs. Store transforms relative to the artboard, not the displayed pixels. Reuse the same geometry for preview and export. Keep originals distinct from reduced previews. Group a drag into one undo action. Test clipping, side swaps, locked and hidden layers, duplicate, selection after undo, layer reordering without dragging and keyboard focus after deletion.

**Dashboard.** Make the relevant change obvious beside the underlying number, time window, comparison and unit. One chart must answer one question. Use aligned tables for precise comparisons. Keep active filters visible and include a reset. Include loading, empty, stale, unauthorized and error states.

**Service inquiry.** Put eligibility, service area, indicative timing and required information beside the decision if known. Let the user review first. Preserve entered information through recoverable errors. Explain where files go. A mail link cannot attach a local file by itself.

**AI-assisted tool.** Show scope, source, editable preview, what will change and how to cancel. Keep destructive or external actions separate from generation. Preserve the original through retries and apply changes only to the intended selection. Design for incomplete, interrupted and inaccurate outputs.

## Shape the implementation to the stack

- HTML and CSS. Use real links, headings and labeled inputs. Set min-inline-size to zero on flexible columns, allow meaningful wrapping, preserve focus and reserve media geometry. Consider container queries for reusable cards. Keep essential content visible before scripts load.
- React and similar frameworks. Keep semantic content independent of canvas hydration. Store high-frequency animation values in non-rendering mutable state. Scope effects to the component and undo listeners, timelines, subscriptions and GPU allocations. Verify repeated entry and development double mount.
- Native UI. Reuse platform controls and back behavior. In Flutter separate animation ticks from business state, dispose controllers and respect the system's accessibility preferences. Describe device testing limitations.
- Localization. Test the actual script and fallback, including Bangla conjuncts, mixed numbers and names if relevant. Avoid splitting text into code units for animation. Use logical properties, appropriate line height and translated labels. Long text and 200% zoom can require an earlier breakpoint.


---

<!-- references/build-examples.md -->

# Three build examples for agents

Use these as exercises in translating a decision into behavior. Replace every sample token, layout assumption and domain rule with the project's verified equivalent. Preserve a user's explicit constraints.

## A. An editorial composition that survives its container

**Brief.** A publisher has long article titles and portrait covers. The first screen should feel quiet. Preserve the whole cover and let the article title lead. A masthead, title, author, cover and reading link are sufficient. Attach the caption to the cover.

**Decision.** Test an image-led cover with compact caption against an article-led page. If readers choose by title, prefer the latter. Set two different widths for the story and the picture. Place the top of the title beside the top of the cover. Balance a short headline, allow ordinary wrapping for long ones. Preserve full height for letterforms in the actual font.

```html
<div class="issue">
  <article class="lead">
    <div class="intro">
      <p>Field notes</p>
      <h2><a href="./article.html">How the river changes after the last ferry</a></h2>
      <p>A walk along the east bank at dusk.</p>
    </div>
    <figure>
      <img src="./cover.webp" width="960" height="1200"
           alt="Two empty boats drawn up beside a landing">
      <figcaption>East bank at low tide</figcaption>
    </figure>
  </article>
</div>
```

```css
.issue { container-type: inline-size }
.lead {
  display:grid;
  gap:clamp(1.25rem,4cqi,5rem);
  padding-block:clamp(2rem,6cqi,6rem);
  border-block-start:1px solid currentColor;
}
.lead > * { min-inline-size:0 }
.lead h2 {
  margin-block:.35em;
  font-size:clamp(2rem,1.1rem + 4cqi,5.75rem);
  line-height:1.08;
  font-weight:500;
  overflow-wrap:anywhere;
  text-wrap:balance;
}
.lead h2:lang(bn) { line-height:1.4; letter-spacing:normal }
.lead a { color:inherit; text-underline-offset:.12em; text-decoration-thickness:.04em }
.lead figure { margin:0 }
.lead img { inline-size:100%; block-size:auto; display:block }
.lead figcaption { margin-block-start:.55rem; font-size:.9375rem }
@container (min-width: 47rem) {
  .lead { grid-template-columns:minmax(0,7fr) minmax(0,5fr); align-items:start }
}
```

**Reject if** a fallback font obscures the caption, the line spacing clips marks, or a long title pushes the reading action outside its cell. The sample paths are illustrative. Supply a real route and asset. Verify keyboard focus and a narrow parent inside a wide page. Decide whether the actual cover carries information that needs a fuller text equivalent.

## B. A print-order quantity flow

**Brief.** A visitor needs several sizes of one design for a team. Price requires a quote. They want to change quantities in place.

**State.** Separate transient text from committed integers. A blank draft during typing is legal. A submitted blank, fractional quantity, negative number or amount above a verified stock or order limit is an error. An error is attached to its input and remains editable. Distinguish screen quantity total from any server-produced price.

```js
// Illustrative zero-based draft picker. One entry per verified line identity.
function updateLines(lines, key, raw, maximum = Number.MAX_SAFE_INTEGER) {
  const text = String(raw).trim();
  const count = Number(text);
  if (!/^\d+$/.test(text) || !Number.isSafeInteger(count) || count > maximum) {
    return { lines, error: "Enter a whole number within the available quantity." };
  }
  const next = new Map(lines);
  if (count === 0) next.delete(key);
  else next.set(key, count);
  return { lines: next, error: null };
}
```

Use a stable composite key such as JSON.stringify([productId, colorId, sizeId, artworkId, revisionId, placementId]). Distinguish duplicate customizations. Give plus and minus buttons accessible names that include the size. On pointer down and blur avoid committing a stale draft twice. Increment from the latest valid state. Do not assume a maximum. Return a useful limit in the error when known. Use an explicit removal path in a saved order.

**Screen.** The catalogue helps people choose products. Place size quantities on product detail or in a variant chooser. Show “5 items” next to “Review quote” and explain that review precedes sending. Provide an edit route back to intact selections. For instant-purchase stores honor the actual cart model.

**Test.** Start empty. Set M to 2 and L to 3. Repeat the L input event. Expect 5. Decrement M twice. Expect 3 and no negative amount. Enter an invalid L value. Preserve the last valid value, show the draft error and block review until corrected. Exercise two different artworks on one size and a service failure. Never issue a live quote during a dry run.

## C. Artwork editor with an optional 3D preview

**Layout.** Put the active side, printable region and zoom close to the canvas. Make selection, layers, undo and redo persistently discoverable. The selection determines the inspector. On a phone retain a visible stage, one tool strip with accessible labels and a dismissible properties sheet. Do not let the keyboard obscure the field or the affected object.

**Model.** Use a document version, unit and print specification. Keep independent front, front chest and back artboards in physical coordinates. Apply any mutually exclusive placement rules from production. A chest print is a front option. Changing sides or preview modes never silently loses layers. Ask before destructive conversion. Each layer has an ID, kind, source or editable path, transform, order, visibility, lock and style. Store the last used fill and stroke colors separately from their enabled states. A zero-width stroke is invisible. Warn about fully invisible artwork and retain selection through the layer list.

**Tools.** Use labeled icons for rectangle, circle, star and polygon. Store radius, point count and inner radius as appropriate. Keep editable text and a signed curvature parameter. For a simple arch use an SVG path from (0,0) to (width,0) with quadratic control point (width/2, −2 × bend). Its midpoint is −bend in SVG coordinates. Zero returns a straight baseline. Center text at path offset 50%, check overflow after font changes and retain Unicode shaping. Load only licensed fonts with required glyph coverage. Preserve editable originals if export requires outlined copies.

**Layers.** Expose move forward, backward, to front and to back separately from history navigation. Support reordering without dragging, item visibility, lock, duplicate and removal. Commit one undo transaction per meaningful edit. A fresh edit after undo clears the redo branch. Restore the selected ID and artboard after undo. Never let a locked layer move.

**Files.** Paginate the complete design library against a known count. Check category and search coverage, empty pages and failed thumbnails. Upload progress, validation, retry and a user-visible error must survive selection changes. Treat uploaded SVG and other files as untrusted. Avoid rendering arbitrary markup. Use vetted file handling and validate on the server for production.

**Proof.** Derive a preview texture from the same artboard and map only the permitted UV area. Keep guide lines, selection handles and mockup folds out of the production output. Convert inches × required DPI to export pixels using the actual printer's settings. Check cut or bleed boundaries, transparency and source resolution. An interactive 3D mockup is secondary to an accurate flat proof. Verify the saved document, reloaded preview and exported file agree for each side.


---

<!-- references/ux-foundations.md -->

# UX foundations — the theory behind every decision

Distilled, in our own words, from the standard UX canon (books listed in §1), Nielsen Norman Group
heuristics, the Laws of UX, Baymard-style e-commerce research and WCAG 2.2. Use it to **justify**
design decisions ("why is the CTA here?") and to **audit** any screen. Visual craft (type, colour,
grids) lives in `ui-craft.md`; motion in `motion-library.md`.

---

## 1. The canon — what each book teaches, as a rule you can apply

| Book (author) | The rule to apply |
|---|---|
| *Don't Make Me Think* (Steve Krug) | Every page must be self-evident. People scan, satisfice and muddle through: obvious clickables, clear visual hierarchy, conventions over cleverness, cut half the words then half again. "Trunk test": on any page a user must know site, page, sections, where they are, how to search. |
| *The Design of Everyday Things* (Don Norman) | Make the right action discoverable and understandable: **affordances, signifiers, mapping, feedback, constraints, conceptual model**. Errors are design failures; design for slips (undo) and mistakes (clear models). |
| *Emotional Design* (Don Norman) | Three levels: **visceral** (first-glance beauty), **behavioural** (pleasure of use), **reflective** (what owning it says about me). Award sites win visceral; products must also win behavioural. |
| *About Face* (Alan Cooper et al.) | Goal-directed design: design for personas' goals, not tasks. Software should be considerate: remember settings, don't ask what it can infer, don't interrupt with modal confirmations, offer undo. |
| *The Elements of User Experience* (Jesse James Garrett) | Five planes, bottom-up: **strategy → scope → structure → skeleton → surface**. Never start on the surface (visuals) before strategy and structure are settled. |
| *Information Architecture* (Rosenfeld, Morville, Arango) | Organisation, labelling, navigation and search systems. Users look for information by known-item, exploration, re-finding — support all three. |
| *Designing Interfaces* (Jenifer Tidwell et al.) | Use established patterns (overview + detail, two-panel selector, wizard, dashboard, card stack, faceted search) — novelty belongs in the brand layer, not in basic navigation. |
| *Laws of UX* (Jon Yablonski) | Psychology-backed heuristics (§2). |
| *100 Things Every Designer Needs to Know About People* (Susan Weinschenk) | People read in chunks, remember 3–4 things, are motivated by progress and autonomy, and decide emotionally then justify rationally. |
| *Refactoring UI* (Adam Wathan & Steve Schoger) | Hierarchy via weight and colour before size; design in greyscale first; start with too much white space; use systems (type/spacing/colour scales); fewer borders — separate with space, background shifts and shadows. |
| *Universal Principles of Design* (Lidwell, Holden, Butler) | 125 principles — the most useful here: 80/20, aesthetic-usability, alignment, chunking, consistency, framing, hierarchy, progressive disclosure, signal-to-noise, wayfinding. |
| *Microinteractions* (Dan Saffer) | Every small interaction has **trigger → rules → feedback → loops & modes**. Polish these; they are where products feel alive. |
| *Web Form Design* & *Mobile First* (Luke Wroblewski) | Forms: top-aligned labels, one column, smart defaults, inline validation. Mobile first forces priority: what survives on 375px is what matters. |
| *Just Enough Research* (Erika Hall) | Research to reduce risk, not to decorate. Interview 5 people, look for patterns, test assumptions that would be expensive to get wrong. |
| *Lean UX* (Gothelf & Seiden) / *Sprint* (Knapp) | State hypotheses ("We believe X for Y will result in Z; we'll know when metric M moves"), prototype fast, test with 5 users in a day. |
| *Inclusive Design Patterns* (Heydon Pickering) / WCAG 2.2 | Accessibility is structure: semantic HTML first, ARIA last. Design for permanent, temporary and situational disability. |
| *Atomic Design* (Brad Frost) / *Design Systems* (Alla Kholmatova) | Build from tokens → atoms → molecules → organisms → templates → pages. Name components by purpose, keep a shared language. |
| *Designing for Emotion* (Aarron Walter) | Hierarchy of needs: **functional → reliable → usable → pleasurable**. Personality only after the lower layers work. |
| *Hooked* (Nir Eyal) — use ethically | Trigger → action → variable reward → investment. Use for healthy habits (learning, fitness), never for compulsion or dark patterns. |
| *Influence* (Robert Cialdini) | Reciprocity, commitment, social proof, authority, liking, scarcity, unity. Use only true signals (real reviews, real stock). |
| *Thinking, Fast and Slow* (Daniel Kahneman) | System 1 (fast, intuitive) decides most UI choices: defaults, anchors, framing and loss aversion matter more than features lists. |
| *Building a StoryBrand* (Donald Miller) | The customer is the hero, the brand is the guide. Hero copy: problem → plan → call to action → success/failure stakes. |
| *Grid Systems in Graphic Design* (Josef Müller-Brockmann) | Modular grids create order and rhythm; the grid is a tool for freedom, not a cage. |
| *The Elements of Typographic Style* (Robert Bringhurst) / *Thinking with Type* (Ellen Lupton) | Typography exists to honour content: comfortable measure (45–75 ch), proper leading, true hierarchy, real punctuation. |
| *Interaction of Color* (Josef Albers) | Colour is relative: the same hex looks different on different backgrounds. Always judge colours in context, never as swatches alone. |
| *Material Design 3* / *Apple Human Interface Guidelines* | Platform conventions for touch targets, navigation, motion and system components — follow them for native apps. |
| *Baymard Institute* research (e-commerce) | Large-scale checkout/product-page usability findings (§10). |
| *Nielsen Norman Group* articles | Heuristics, eye-tracking (F-pattern, layer-cake, spotted patterns), response-time limits (§3, §8). |

---

## 2. Psychology laws (Laws of UX + behavioural science) → how to apply

| Law | Meaning | Apply as |
|---|---|---|
| **Jakob's Law** | Users spend most time on other sites, so they expect yours to work the same | Logo top-left → home, cart top-right, search icon = magnifier, underlined links in text. Be original in brand, conventional in controls. |
| **Fitts's Law** | Time to hit a target depends on distance and size | Big primary buttons near the thumb/cursor path; full-width mobile CTAs; edges and corners are "infinite" targets on desktop. |
| **Hick's Law** | More choices = slower decisions | ≤7 top-level nav items, 3 pricing tiers, progressive disclosure, smart defaults, highlight a recommended option. |
| **Miller's Law / chunking** | Working memory holds ~4±1 chunks (Miller's 7±2 is the classic upper bound) | Chunk phone numbers, card numbers, long forms into steps, features into 3–5 groups. |
| **Cognitive load** | Intrinsic + extraneous load; remove the extraneous | Kill decorative noise near tasks, one primary action per view, recognition over recall. |
| **Doherty Threshold** | Productivity soars when the system responds < 400 ms | Optimistic UI, skeletons, instant feedback on press, prefetch on hover. |
| **Aesthetic-Usability Effect** | Beautiful designs are perceived as easier to use | Visual polish buys patience — but never hides usability problems in testing. |
| **Von Restorff (isolation) Effect** | The item that differs is remembered | Only ONE element per view gets the accent colour/size/motion — usually the primary CTA. |
| **Serial Position Effect** | First and last items are remembered best | Put key nav items first and last; key benefits at the start and end of lists; CTA at top and bottom. |
| **Peak-End Rule** | Experiences are judged by their peak and their end | Design one memorable peak moment and a delightful end (success screen, order confirmation, footer). |
| **Goal-Gradient Effect** | Motivation increases near the goal | Progress bars, "2 of 3", pre-filled first step ("You're 20% done"). |
| **Zeigarnik Effect** | Unfinished tasks are remembered | Onboarding checklists, saved carts, "complete your profile". |
| **Tesler's Law (conservation of complexity)** | Some complexity cannot be removed, only moved | Move it to the system (auto-detect, defaults), not the user. |
| **Postel's Law** | Be liberal in what you accept, conservative in what you send | Accept any phone/date format, normalise it; output clean data. |
| **Occam's Razor** | Prefer the simplest solution that works | Remove elements until the design breaks, then add one back. |
| **Pareto Principle** | 80% of use comes from 20% of features | Make the 20% prominent; tuck the rest away. |
| **Parkinson's Law** | Tasks expand to the time available | Autofill, one-click flows, express checkout. |
| **Paradox of the Active User** | Users never read manuals; they start using immediately | Contextual hints, inline help, learn-by-doing onboarding. |
| **Selective attention / banner blindness** | Users ignore things that look like ads | Never style key content like an ad (boxed, flashy, in the right rail). |
| **Mental models** | Users bring expectations from past experience | Match the mental model (a cart is a cart); card-sort to learn it. |
| **Flow** | Deep engagement when challenge matches skill | Minimise interruptions; no modal pop-ups mid-task. |
| **Gestalt: proximity, similarity, common region, uniform connectedness, Prägnanz, closure, continuity, figure/ground** | The eye groups by distance, likeness, containers, lines and simplest shape | Space within groups < space between groups; same function = same style; cards/backgrounds group; simple shapes read first. |
| **Anchoring** | First number seen frames the rest | Show the original price or the high tier first; show annual price "per month". |
| **Loss aversion / framing** | Losses feel ~2× gains | "Don't lose your progress" > "Save your progress" — but never manipulate. |
| **Default effect** | People keep defaults | Defaults must be in the user's interest (privacy-friendly, recommended plan). |
| **Social proof** | People follow others | Real numbers, faces, named reviews near the decision point. |
| **IKEA / endowment effect** | We value what we helped build | Let users personalise early (choose goals, name the workspace). |
| **Labour illusion** | Visible effort increases perceived value | Show "Searching 230 airlines…" for genuinely long operations only. |

---

## 3. Usability heuristics (audit every screen against these)

**Nielsen's 10:**
1. Visibility of system status — always show what's happening (loading, saved, step 2/4).
2. Match between system and real world — user language, real-world order.
3. User control and freedom — undo, back, cancel, close, edit.
4. Consistency and standards — internal (same thing looks the same) and external (platform conventions).
5. Error prevention — constraints, defaults, confirmations only for destructive actions.
6. Recognition rather than recall — show options, recent items, visible labels.
7. Flexibility and efficiency — shortcuts, bulk actions, saved filters for experts.
8. Aesthetic and minimalist design — every extra element competes with the relevant ones.
9. Help users recognise, diagnose and recover from errors — plain-language message + the fix.
10. Help and documentation — searchable, task-focused, in context.

**Shneiderman's 8 golden rules** add: offer informative feedback, design dialogs to yield closure,
support internal locus of control (the user feels in charge), reduce short-term memory load.

**Norman's interaction principles:** discoverability, affordance, signifier, mapping (controls
laid out like their effects), feedback (immediate, informative), constraints (physical, logical,
cultural), conceptual model (the system image explains itself).

**Severity scale for audits:** 0 not a problem · 1 cosmetic · 2 minor · 3 major (fix before launch) ·
4 catastrophe (blocks the task). Report each issue as *heuristic → evidence → severity → fix*.

---

## 4. Strategy & research (the bottom plane)

- **Jobs To Be Done:** "When [situation], I want to [motivation], so I can [outcome]." Design the
  page around the job, not the demographic.
- **Proto-personas** (when no research): name, context, goal, frustrations, the question they
  arrive with, what would make them leave. Mark them as assumptions.
- **User journey:** awareness → consideration → decision → onboarding → use → advocacy. Each page
  belongs to one stage and must answer that stage's questions.
- **Value proposition canvas:** customer jobs, pains, gains ↔ product, pain relievers, gain creators.
- **Kano model:** basic (expected), performance (more is better), delighters (unexpected). Never ship
  delighters before basics work.
- **Prioritise** with MoSCoW or impact × effort.
- **Assumptions to validate** — list the riskiest 3 with a cheap test for each (5-user test,
  fake-door, A/B, analytics funnel).

---

## 5. Information architecture & navigation

- **Organise** by the user's mental model (card sort), using LATCH: Location, Alphabet, Time,
  Category, Hierarchy.
- **Labels:** user words, not internal jargon ("Pricing" not "Plans & Packages Overview").
- **Navigation by site size:**
  - 1–6 pages: simple top bar; one-pagers need a sticky mini-nav + section anchors.
  - 7–30 pages: top bar with 5–7 items + dropdowns; footer sitemap.
  - 30+ / catalogues: mega menu (grouped, with headings and an image/promo), search prominent,
    breadcrumbs, faceted filters.
  - Apps: sidebar (desktop) / bottom tabs (mobile, 3–5 items, labelled icons).
- **Where am I?** Active nav state, page title matching the clicked label, breadcrumbs on deep pages.
- **Search:** visible box (not just an icon) when search is a primary task; autocomplete with
  categories; typo tolerance; "no results" page with suggestions.
- **Mega menus:** open on hover with a ~300 ms intent delay *and* on click; keyboard accessible.
- **Footer** = safety net: full sitemap, contact, legal, social, newsletter, language/currency.
- **Creative navigation** (award sites): fullscreen menus, index lists, radial menus are fine for
  portfolios/campaigns *if* a plain fallback and keyboard access exist; never for e-commerce or SaaS.

---

## 6. Content design & microcopy

- **Scanning patterns:** F-pattern (text-heavy), layer-cake (scan headings — the best one to design
  for), spotted (looking for a keyword/number), Z-pattern (sparse landing pages).
- **Write for the layer cake:** descriptive headings that work alone; front-load key words; inverted
  pyramid (conclusion first).
- **Hero formula:** outcome headline (what the user gets) + subline (how / for whom) + one primary
  CTA + one quiet secondary + proof nearby.
- **Buttons:** verb + object ("Book a table", "Start free trial"), never "Submit"/"Click here". The
  label should finish the sentence "I want to…".
- **Error messages:** what happened + why (if useful) + how to fix, in plain language, next to the
  field, never blaming ("Enter a date in the future" not "Invalid input").
- **Empty states:** explain what will appear, why it's empty, and the one action to fill it
  (+ illustration in the brand style).
- **Numbers:** specific beats round ("2,317 clinics" > "thousands"); use tabular numerals in tables.
- **Tone:** follow the brand voice (see `brand-fidelity.md`); consistent terminology.
- **Readability:** aim for Grade 7–9 for consumer sites; sentences < 20 words; one idea per paragraph.
- **Localisation:** allow 30–40% text expansion; Bangla needs taller line height (1.6–1.8) and
  a Bengali font; avoid text inside images.

---

## 7. Forms (the most expensive UI to get wrong)

- One column; labels **above** fields; never placeholder-only labels.
- Ask only what you need; mark optional fields "(optional)" rather than starring required ones.
- Group related fields; multi-step for > 6–8 fields, with a progress indicator.
- Right input type & `autocomplete` attribute (`email`, `tel`, `given-name`, `postal-code`,
  `one-time-code`, `cc-number`), `inputmode="numeric"` for codes.
- Inline validation **after blur** (not on every keystroke), success ticks for tricky fields.
- Show password toggle; passwords: show rules up front, allow paste and password managers.
- Accept any reasonable format (spaces in phone numbers, dashes in cards) — Postel's Law.
- Field width hints at expected length (postcode short, address long).
- Primary button left-aligned with fields (or full width on mobile), disabled only with an explanation;
  better: keep it enabled and show errors on submit.
- After submit: loading state on the button, then a clear success state with next steps.
- Bangladesh: phone as `+880 1XXX-XXXXXX`, accept 01… input; bKash/Nagad/Rocket/COD payment options;
  district → upazila/thana selectors.

---

## 8. Interaction design

- **Response-time limits (Nielsen):** 0.1 s feels instant; 1 s keeps flow (show a subtle indicator);
  10 s is the attention limit (show progress, allow cancel/background).
- **Every interactive element has states:** default, hover, focus-visible, active/pressed, disabled,
  loading, selected, error, success. Design them — don't leave them to the browser.
- **Feedback:** press feedback within 100 ms (scale 0.97, colour shift); results via toast/inline
  message; never silent.
- **Undo > confirm:** for reversible actions, act immediately and offer Undo (toast, 5–8 s). Reserve
  confirm dialogs for destructive, irreversible actions — and name the action in the button ("Delete
  project", not "OK").
- **Optimistic UI** for likes, saves, toggles; roll back with a message on failure.
- **Loading:** skeletons for layout-known content, spinners only for short unknown waits, progress
  bars for long known waits; never block the whole page if part can load.
- **Microinteractions (Saffer):** define trigger (user or system), rules, feedback (visual/haptic/
  sound), loops & modes (does it change over time?).
- **Modals:** only for focused, short tasks; trap focus, close on Esc and backdrop, return focus to
  the trigger; never stack modals; avoid on mobile (use full-screen sheets).
- **Drag & drop** always has a keyboard/click alternative (WCAG 2.5.7).
- **Hover-only content** must also be reachable by focus and tap.

---

## 9. Conversion & persuasion (ethical CRO)

- **LIFT model:** Value proposition (the engine) + Relevance + Clarity + Urgency − Anxiety − Distraction.
  Audit each landing page against these six.
- **Above the fold:** what it is, who it's for, why it's better, what to do next — in ≤ 5 seconds
  (5-second test).
- **Proof hierarchy** (strongest first): measurable results/case studies → named testimonials with
  photos → recognisable client logos → ratings counts → awards/certifications → press.
  Put proof **next to the decision** (near CTAs, pricing, checkout).
- **Reduce anxiety at the point of action:** price clarity, "no credit card required", cancellation
  terms, delivery dates, returns, security badges (real ones), human contact.
- **Pricing pages:** 3 tiers, recommended one highlighted, annual/monthly toggle showing savings,
  feature comparison table below, FAQ on billing, enterprise "Contact sales".
- **CTA:** one primary per view; repeated at natural decision points; sticky on mobile for long pages.
- **Friction audit:** count clicks, fields, decisions and page loads from landing to conversion;
  remove any that don't add trust or required data.
- **Banned dark patterns:** confirm-shaming, hidden costs, pre-ticked add-ons, roach-motel
  cancellation, fake scarcity/countdowns, disguised ads, forced continuity without notice, nagging,
  trick questions, privacy zuckering. Using them destroys trust and is illegal in many markets.

---

## 10. E-commerce UX (Baymard-style findings)

**Listing / category pages**
- Filters relevant to the category (size, colour, price, rating, availability), applied filters shown
  as removable chips, counts per filter value; sort by relevance/price/newest/rating.
- Product cards: image (with hover 2nd image), name, price (+ original price if discounted), rating
  count, colour swatches, quick add only for simple products.
- Load more (+ "showing 24 of 310") generally beats pure infinite scroll; keep scroll position on back.

**Product page**
- Large zoomable gallery with in-scale and in-use images, video if available.
- Price, variants (visual swatches, size guide link next to sizes), stock & delivery estimate
  ("Arrives Thu 12 Dec"), returns policy, add-to-cart + buy-now, trust badges near the button.
- Description in scannable bullets, specs table, reviews with filters and photo reviews, Q&A,
  cross-sells ("Complete the look").

**Cart & checkout**
- Guest checkout prominent; account creation optional after purchase.
- Show total cost (shipping, tax, COD fee) as early as possible — hidden costs are the #1 abandonment cause.
- Minimal fields; address autocomplete; delivery options with dates; payment icons; order summary always visible.
- Editable cart inline (qty, remove, save for later); promo code field collapsed by default.
- Confirmation page: order number, delivery date, what happens next, support contact, a peak-end touch.

**Bangladesh specifics:** COD prominent, bKash/Nagad, delivery charge inside/outside Dhaka, WhatsApp/
Messenger order buttons, Bangla/English toggle, lightweight pages for 3G/4G and mid-range Android.

---

## 11. SaaS & product UX

- **Time-to-value:** get users to the "aha" in < 5 minutes; defer setup that isn't needed for it.
- **Onboarding:** welcome → one personalisation question → sample data or template → guided first
  action → checklist (Zeigarnik) → celebrate first success. Empty states double as onboarding.
- **Dashboards:** overview first, zoom and filter, details on demand (Shneiderman's mantra). Lead with
  the 3–5 KPIs that drive decisions; every chart answers a question in its title; comparisons
  (vs last period) beside numbers.
- **Tables:** sticky header, left-aligned text / right-aligned numbers, tabular numerals, row hover,
  bulk select + actions bar, column sort/hide, density toggle, pagination with page size, empty/
  loading/error states, inline edit for frequent fields.
- **Settings:** grouped, searchable, auto-save with confirmation, dangerous zone separated.
- **Permissions & errors:** explain why something is disabled and how to get access.
- **Notifications:** in-app centre + toasts; let users control channels and frequency.
- **Command palette** (⌘K) for power users; keyboard shortcuts discoverable via tooltips.

---

## 12. Mobile & touch

- **Thumb zone:** primary actions in the bottom third; bottom tab bar (3–5), bottom sheets over modals.
- **Targets:** ≥ 44×44 pt (iOS) / 48×48 dp (Android), ≥ 8 px apart; WCAG 2.2 minimum 24×24 CSS px.
- **Gestures** are invisible: always provide a visible button for swipe actions.
- **Safe areas** (notches, home indicator), keyboard avoidance (fields scroll into view), correct
  keyboard type.
- **Performance:** design for mid-range Android on 4G; avoid heavy video/3D on mobile by default.
- **Offline/poor network:** cached content, retry buttons, clear offline banner.

---

## 13. Accessibility — WCAG 2.2 AA (non-negotiable)

- **Perceivable:** text contrast ≥ 4.5:1 (≥ 3:1 for ≥ 24 px or 18.66 px bold); UI components and
  focus indicators ≥ 3:1; alt text (decorative images `alt=""`); captions for video; content reflows
  at 320 px wide and 200% zoom; don't use colour alone to convey meaning.
- **Operable:** everything works by keyboard; visible focus (2.4.7) that isn't hidden behind sticky
  headers (2.4.11 Focus Not Obscured); skip link; target size ≥ 24×24 (2.5.8); alternatives to
  dragging (2.5.7); no flashing > 3 per second; pause/stop for auto-moving content > 5 s (carousels,
  marquees, video backgrounds); respect `prefers-reduced-motion`.
- **Understandable:** `lang` attribute; consistent navigation and help location (3.2.6 Consistent
  Help); labels and instructions; error identification and suggestions; don't make users re-enter
  info they already gave (3.3.7 Redundant Entry); no cognitive tests for login (3.3.8 Accessible
  Authentication — allow paste, password managers, passkeys).
- **Robust:** semantic HTML (header, nav, main, footer, button, a, h1–h6 in order, lists, tables with
  th/scope); ARIA only when HTML can't express it; name, role, value for custom widgets.
- **Canvas/WebGL:** duplicate all meaningful text in HTML; give the canvas `aria-hidden="true"` or a
  label; provide a non-WebGL path to every action.

---

## 14. Performance is UX

- Core Web Vitals "good": **LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1** (75th percentile).
- Hero image: correct size, AVIF/WebP, `fetchpriority="high"`, no lazy-load on the LCP image; lazy-load
  everything below.
- Fonts: ≤ 2 families, subset, `font-display: swap`, preload the display face, size-adjusted fallbacks
  to avoid layout shift.
- Reserve space for images/embeds (`aspect-ratio`) to avoid CLS.
- Keep JS for motion/3D lazy and conditional (only load Three.js when the canvas enters view).

---

## 15. Emotional design & delight

- Walter's pyramid: functional → reliable → usable → **pleasurable**. Delight is the top layer — earned,
  not sprinkled.
- Sources of delight: personality in copy, satisfying microinteractions, surprising-but-useful details
  (a 404 that helps and amuses), celebration at milestones, craft in small things (loaders, cursors,
  footers — the award winners polish these).
- Peak-end: design one peak (the memorable moment) and a good ending (confirmation, footer, offboarding).
- Personality must match the brand adjectives; a law firm's delight is calm precision, a candy brand's
  is chaos.

---

## 16. Testing & measuring

- **Usability test:** 5 users per round finds most major issues; give tasks, not instructions;
  think-aloud; measure task success, time, errors, and satisfaction.
- **Standard metrics:** SUS (System Usability Scale, 68 = average), SEQ (single ease question),
  NPS (loyalty, not usability), task success rate.
- **Google HEART:** Happiness, Engagement, Adoption, Retention, Task success — pick goals → signals → metrics.
- **A/B tests:** one hypothesis per test, a primary metric, enough traffic, run full weeks; test big
  levers (offer, headline, proof, form length) before button colours.
- **Analytics to read:** funnel drop-off, scroll depth, rage clicks, search queries with no results,
  exit pages.
- **Before launch:** 5-second test (hero clarity), first-click test (nav), tree test (IA), preference
  test (2–3 directions).

---

## 17. UX deliverables (when the user asks for UX, not just UI)

1. Problem statement + JTBD + success metric.
2. Proto-personas (assumption-marked) and the top 3 user questions per page.
3. User flow diagram (happy path + error paths), e.g. as Mermaid.
4. Sitemap / IA tree.
5. Low-fi wireframe (content order) → hi-fi design with tokens.
6. Interaction spec: states, motion (see `motion-library.md`), responsive rules.
7. Accessibility notes and a test plan with hypotheses.


---

<!-- references/ui-craft.md -->

# UI craft — the visual-design theory behind polished interfaces

Typography, colour, layout, depth, components and polish. Distilled in our own words from
Refactoring UI, Bringhurst, Lupton, Albers, Müller-Brockmann, Material 3, Apple HIG and what the
award-winning sites in `library/` actually do. Theory of *use* is in `ux-foundations.md`.

---

## 1. Visual hierarchy

Tools, from strongest to subtlest: **size → weight → colour/contrast → position → space → motion**.

- Decide the reading order first (1st, 2nd, 3rd thing seen) and design so a squint test (blur the
  screen) shows exactly that order.
- Emphasise by **de-emphasising** the rest: secondary text in a muted ink (e.g. 60–70% contrast),
  not by making the primary bigger and bigger.
- Labels are a last resort: "₹ 2,400 / month" needs no "Price:" label. When you need labels, make
  them quieter than the values.
- Font weight 400–500 for body, 600–700 for emphasis; avoid < 400 for UI text below 16 px.
- Don't let every element shout: per view, **one** dominant element, 2–3 secondary, the rest quiet.
- Start in greyscale; add colour only once hierarchy works without it.

---

## 2. Typography

### 2.1 Scale
| Ratio | Name | Feel | Use |
|---|---|---|---|
| 1.125–1.2 | Major second / minor third | Calm, dense | Dashboards, apps, docs |
| 1.25 | Major third | Balanced | Most marketing sites |
| 1.333–1.414 | Perfect fourth / augmented fourth | Confident | Editorial, brand sites |
| 1.5–1.618 | Perfect fifth / golden | Dramatic | Award-style heroes, posters, portfolios |

Fluid sizes with `clamp()`: e.g. `--step-5: clamp(3rem, 2rem + 5vw, 7.5rem)`. Display type at award
level often reaches 10–20vw — let it, but keep body at 16–18 px (mobile 16 px minimum).

### 2.2 Spacing in type
- **Line height:** body 1.5–1.7 (Bangla 1.6–1.8); headings 1.0–1.2; giant display 0.85–1.0.
- **Measure:** 45–75 characters (≈ 60–70 ideal); use `max-width: 65ch`.
- **Tracking:** tighten display (−1% to −4%), loosen all-caps and small labels (+4% to +12%).
- **Paragraph spacing** ≈ 0.75–1 × line height; headings closer to the text they introduce than to
  the text above (proximity).
- `text-wrap: balance` on headings, `text-wrap: pretty` on paragraphs; hanging punctuation for quotes.
- Numbers: `font-variant-numeric: tabular-nums` in tables/prices; old-style figures in editorial text.

### 2.3 Pairing
- Pair by **contrast, not conflict**: serif display + grotesk text; condensed display + wide text;
  geometric + humanist. Or one superfamily (Sans + Serif + Mono of the same family).
- Max 2 families (+ a mono for data/labels).
- The display face carries the brand personality; the text face carries readability.

### 2.4 Free font shortlist by genre (Google Fonts unless noted; Fontshare = free from Indian Type Foundry)
| Genre | Fonts |
|---|---|
| Neutral grotesk | Inter Tight, Geist, Manrope, Figtree, Schibsted Grotesk, Onest, Switzer (Fontshare), General Sans (Fontshare), Satoshi (Fontshare) |
| Characterful grotesk | Space Grotesk, Bricolage Grotesque, Familjen Grotesk, Cabinet Grotesk (Fontshare), Clash Grotesk (Fontshare), Unbounded, Syne |
| Geometric | Outfit, Urbanist, Jost (Futura-like), Poppins, Lexend, Red Hat Display |
| Humanist sans | Source Sans 3, Nunito Sans, Mulish, Hind, Open Sans, Fira Sans |
| Editorial / display serif | Fraunces, Instrument Serif, Playfair Display, DM Serif Display, Gloock, Bodoni Moda, Gambetta (Fontshare), Zodiak (Fontshare), Erode (Fontshare), Young Serif |
| Text serif | Newsreader, Source Serif 4, Literata, EB Garamond, Cormorant Garamond, Crimson Pro, Libre Caslon |
| Condensed / industrial | Anton, Bebas Neue, Oswald, Big Shoulders Display, Archivo (width axis), Barlow Condensed, Antonio, Teko |
| Wide / extended | Archivo Expanded, Syncopate, Michroma, Krona One, Dela Gothic One |
| Rounded / friendly | Nunito, Quicksand, Baloo 2, Fredoka, Varela Round, Comfortaa |
| Retro / display | Shrikhand, Bungee, Righteous, Monoton, Rubik Mono One, Chango, Bagel Fat One, Rampart One, Climate Crisis, Fascinate |
| Pixel / mono | Press Start 2P, VT323, Silkscreen, Pixelify Sans, JetBrains Mono, IBM Plex Mono, Space Mono, Geist Mono, DM Mono |
| Script / hand | Caveat, Kalam, Reenie Beanie, Homemade Apple, Pinyon Script, Italianno |
| Bangla | Hind Siliguri, Noto Sans Bengali, Noto Serif Bengali, Anek Bangla (variable), Baloo Da 2, Tiro Bangla, Galada (display), Atma (playful) |
| Experimental (free foundries) | Velvetyne (e.g. Ouroboros-style experimental faces), Collletttivo, Open Foundry, The League of Moveable Type |

Variable fonts let you animate weight/width on hover or scroll — a cheap award-level detail.

---

## 3. Colour

### 3.1 Build palettes in OKLCH
- Define colours as `oklch(L C H)`. Make a ramp 50→950 by stepping **L** (≈ 0.97 → 0.20) while
  keeping **H** fixed and easing **C** down at the extremes. OKLCH keeps perceived lightness even
  across hues, so contrast is predictable.
- Neutrals: tint them with the brand hue at very low chroma (C 0.005–0.02) — warm brands get warm
  greys, cool brands cool greys. Pure #000/#fff/#808080 greys look default.
- CSS: `color-mix(in oklch, var(--brand) 20%, white)` for tints; relative colour syntax
  `oklch(from var(--brand) calc(l - 0.15) c h)` for a darker hover.

### 3.2 Roles and proportion
- Roles: background, surface (1–3 levels), ink, muted ink, border, brand/primary, accent,
  semantic (success, warning, danger, info), focus ring.
- **60-30-10:** ~60% dominant (usually background), ~30% secondary (surfaces/imagery), ~10% accent.
  Colour-block directions invert this deliberately — decide which you are.
- The primary CTA colour is used for the primary action and almost nothing else (Von Restorff).

### 3.3 Harmony (pick a scheme, don't guess)
Monochromatic (one hue, many tones — elegant, minimal) · analogous (neighbours — calm, natural) ·
complementary (opposites — energy, use one as accent) · split-complementary (safer contrast) ·
triadic (playful, needs a dominant) · neutral + one loud accent (modern default — use with intent).

### 3.4 Meaning and culture
- Colour meaning is cultural. Bangladesh/South Asia: green = nation, Islam, nature; red = celebration,
  weddings, Pohela Boishakh (with white); white can signal mourning in some contexts; gold = festive,
  premium. West: white = clean/medical, black = luxury, blue = trust/finance.
- Industry conventions are a starting point, not a rule — breaking them (a black bank, a pink
  hardware brand) is a valid differentiation strategy if the brand wants it.

### 3.5 Contrast and dark mode
- Body text ≥ 4.5:1, large text and UI parts ≥ 3:1 (WCAG 2.2). Check text on images (add a scrim or
  place text on solid areas).
- Dark mode: background not pure black (e.g. oklch 0.16–0.20 with a hue tint); text not pure white
  (0.92–0.96); desaturate accents slightly; show elevation by **lighter** surfaces, not shadows.
- Never rely on colour alone (add icons, labels, patterns).

### 3.6 Gradients, texture, light
- Avoid default purple→blue blobs. Better: gradients **within one hue family**, mesh gradients built
  from brand colours, gradients that mimic real light (sky, metal, glass), or hard-stop gradients
  (retro). Add 2–4% noise/grain to avoid banding and to look printed.
- Texture families: paper grain, halftone dots, film grain, risograph misregistration, CRT scanlines,
  dithering — each belongs to specific directions (see `style-directions.md`).

---

## 4. Layout, grid and space

- **Grid:** 12 columns desktop (gutter 16–32 px), 8 tablet, 4 mobile; or a modular grid
  (columns × rows) for editorial/Swiss work. Container 1200–1440 px, or full-bleed with 4–8 vw margins
  for award-style layouts.
- **Spacing scale (4/8 base):** 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160, 200. Section padding on
  desktop 96–200 px (luxury/editorial on the high end, SaaS/e-commerce on the lower end).
- **Start with too much white space,** then remove. Crowding is the most common amateur tell.
- **Internal ≤ external rule:** padding inside a group is smaller than the space between groups.
- **Alignment:** everything snaps to a shared edge; optical alignment beats mathematical (nudge round
  icons and quotes, centre triangles optically).
- **Asymmetry & broken grid:** deliberate offsets, overlapping images and text crossing columns create
  energy — but the underlying grid must still exist so the break reads as intentional.
- **Rhythm:** alternate dense and airy sections, full-bleed and contained, light and dark — the page
  should "breathe" like a magazine, repeat patterns when they support scanning or comparison.
- **Breakpoints by content,** not devices; design 375, 768, 1280, 1440+ explicitly; check 320 and 1920.

---

## 5. Gestalt in practice
- **Proximity:** related items closer together than unrelated ones — fixes most layout confusion.
- **Similarity:** same function = same look (all links one style, all secondary buttons one style).
- **Common region:** cards, background bands and borders group content — use sparingly.
- **Continuity/alignment:** the eye follows lines and edges — align CTAs with headline starts.
- **Figure/ground:** keep a clear foreground; overlays need a scrim.
- **Closure & Prägnanz:** simple shapes and implied lines read instantly — good for logos and icons.

---

## 6. Depth, surfaces, shape

- Ways to separate: **space** (best) → background shift → subtle border → shadow. Use the least needed.
- Shadows: two layers (a tight contact shadow + a soft ambient one), tinted with the background hue,
  light from one consistent direction. Hard offset shadows (4–8 px, no blur) belong to neo-brutal/
  retro directions only.
- **Radius scale** tied to size: small controls 4–8, cards 8–16, sheets 16–28; nested radius =
  outer radius − padding. Sharp 0-radius signals editorial/luxury/industrial; pills signal friendly/
  tech; mixing must follow a rule.
- Borders 1 px with ~8–15% contrast; 2–3 px solid ink borders are a stylistic choice (brutal/retro).
- Glass/blur only over rich backgrounds and only where content behind matters; ensure contrast.

---

## 7. Components (anatomy and rules)

- **Buttons:** primary (filled), secondary (outline/tonal), tertiary (text). One primary per view.
  Height 40–56 px web, padding-x ≈ 1.5–2× height/3, label in sentence case (or caps with tracking per
  direction). States: hover, focus-visible ring (2 px offset, 3:1 contrast), pressed, disabled,
  loading (spinner keeps width).
- **Inputs:** label, field, helper, error; height ≥ 44 px; visible border at rest (≥ 3:1).
- **Cards:** one click target (whole card), clear hierarchy (media → title → meta → action);
  avoid identical 3-card rows as the only layout idea.
- **Navigation bars:** height 64–88 px desktop; shrink/transform on scroll; transparent over hero only
  if contrast holds.
- **Tables / lists / modals / toasts:** see `ux-foundations.md` §8, §11.
- **Icons:** one family, one stroke weight matching the text weight (1.5 px for light type, 2 px for
  regular), 16/20/24 px sizes, optically centred, always with a text label for unfamiliar actions.

---

## 8. Imagery & illustration art direction

- Choose one **imagery family** per project and define its treatment: crop (tight/wide), angle, light
  (soft/hard), colour grade (warm, cool, duotone, B/W), grain, frame (full-bleed, rounded, arched,
  cut-out).
- Photography beats stock-looking photography: specific people, real places, natural light; avoid
  handshake/laptop clichés. For Bangladesh audiences, show local faces and places.
- Illustration: consistent line weight, palette from the brand tokens, one style family (flat, line,
  3D clay, collage, risograph, isometric).
- 3D renders: consistent lighting rig and materials; use the brand hue in reflections/light.
- Aspect ratios as a system (e.g. 4:5 portraits, 16:9 media, 1:1 thumbnails).
- Every image has a job (show the product, show the outcome, show people like the user, set the mood).

---

## 9. Design tokens & systems

- Tiers: **primitive** (`--blue-600: oklch(...)`) → **semantic** (`--color-action: var(--blue-600)`)
  → **component** (`--button-bg: var(--color-action)`). Code refers to semantic/component tokens only.
- Token groups: colour, type (family, size steps, weight, line height, tracking), space, radius,
  border, shadow/elevation, motion (duration, easing), z-index, breakpoints.
- Theming (light/dark/brands) swaps semantic tokens, never component code.
- Name by role, not by look (`--color-danger`, not `--red`).

---

## 10. Data visualisation basics

- Bar for comparison, line for time, stacked bar/area for parts over time, scatter for relation;
  avoid pie beyond 3 slices, never 3D charts.
- Title states the insight ("Revenue up 18% since March"); label directly instead of legends.
- One highlight colour, the rest neutral; sequential palettes for ordered data, diverging for ±.
- Start bar axes at zero; tabular numerals; tooltips that work by keyboard and touch.

---

## 11. Polish checklist (what separates award-level from "fine")

- Optical alignment of icons, quotes, bullets; hanging punctuation.
- `text-wrap: balance` headings, no orphans/widows in hero lines.
- Every hover and focus state designed; custom focus ring in the brand colour.
- Selection colour (`::selection`) and scrollbar styled to the palette.
- Favicon (SVG + dark variant), Open Graph image, theme-color meta, 404 page in the brand style.
- Loading, empty and error states designed with the same care as the happy path.
- Images with consistent treatment; no stretched or low-res images; `aspect-ratio` set.
- Micro-details: cursor states, button press scale, smooth anchor scrolling, sticky elements that
  don't cover content, footer that rewards reaching the end.
- Consistent capitalisation, real punctuation (’ “ ” – —), non-breaking spaces in "10 km", "৳ 500".


---

<!-- references/page-blueprints.md -->

# Page & product blueprints

Adapt, don't paste. Drop sections that don't serve the conversion goal.

> These blueprints set the **content order** only. The look comes from the chosen style direction
> (`style-directions.md`) and hero/section archetypes (`layout-archetypes.md`). Words like "pill",
> "accented words" or "floating cards" below apply only when the chosen direction uses them.
> Swap section patterns freely so two pages built from the same blueprint look different.

## A. Marketing / landing page (SaaS, fintech, startup)

1. **Nav** — logo · links · pill CTA.
2. **Hero** — eyebrow tag · bold headline with 1–2 accented words · one-line subhead · primary CTA
   + secondary (watch demo / see pricing) · trust micro-row (★ 4.9 · 10k+ users · logos) ·
   lifestyle photo or product UI with **floating cards**.
3. **Logo bar** — "Trusted by…".
4. **Problem → promise** statement — big centered sentence ("Spend with purpose, save with confidence…").
5. **Feature bento** — 3–6 tiles, each with mini-UI.
6. **How it works** — 3 numbered steps.
7. **Stats band** — 3–4 big numbers.
8. **Deep-dive features** — alternating image/text rows (zig-zag).
9. **Testimonials.**
10. **Pricing** (if relevant).
11. **FAQ** — "Answers with structure".
12. **Final CTA band** — dark or accent, big headline, one button.
13. **Footer** with giant wordmark.

### A1. Their own Figma tutorial structures (YouTube)

**Agency landing page:** layout grid → navbar → hero (headline, CTA, reviews) → "3 reasons to partner
with us" + stats → gradient background polish → "Trusted by global brands" logo bar → "Why choose us"
feature cards → "Check our work" portfolio → FAQ → "Let's get in touch" contact form → footer →
mobile version.

**Fintech website:** layout grid + navbar → hero ("Finance with security and flexibility") → "All your
money needs in one app" → "All the features in one app" → "We value your trust and security" banner →
services bento grid → stats cards + "Visit our services" → client testimonials → "Are you ready to
start?" CTA → footer with App Store / Google Play badges.

Their tutorial process: research first → collect references → test 2–3 colour options → build on a
layout grid with auto-layout → bake the unique value proposition into the hero → design mobile.

## B. E-commerce (furniture, skincare, jewelry)

Hero with editorial headline (italic serif accent) + hero product · category tiles · bestsellers
grid (image, name, price, quick-add on hover, rating) · brand story collage · material/ingredient
highlight · reviews/UGC · bundle/offer banner · newsletter · footer.
Product page: gallery left (thumbnails + zoom) · right: title, rating, price, variants as swatches/pills,
quantity, sticky Add to Cart, delivery/returns accordion, trust badges · "Complete the look" · reviews.
Cart: drawer, free-shipping progress bar, upsell. Checkout: 1 page, guest checkout, progress steps.

## C. Healthcare / telehealth

Hero: empathetic headline + diverse people photo + floating "Book appointment" / specialist card.
Services by life stage · find-a-specialist with filters · doctor cards (photo, name, specialty,
location, "Book" pill) · how virtual visits work · insurance/pricing clarity · privacy & compliance
badges · testimonials · FAQ. Tone: calm, reassuring, soft lavender/teal palette, rounded everything.

## D. SaaS web app / dashboard

- Shell: collapsible left sidebar, top bar (search/⌘K command palette, notifications, avatar), content max ~1440.
- Overview: greeting + date range · 4 KPI cards (value, delta chip ▲▼, sparkline) · main chart ·
  secondary widgets · recent activity table.
- Tables: sticky header, filters as chips, bulk actions, row hover, pagination, density toggle.
- Detail: side drawer instead of page change where possible.
- Onboarding: checklist with progress, empty states with illustration + single CTA, contextual tooltips.
- Settings: left sub-nav, grouped cards, save bar appears on change.
- Command-driven UX: keyboard shortcuts, ⌘K for power users.

## E. Mobile app (fintech, fitness, booking, learning)

- Bottom tab bar (4–5), large title headers, thumb-zone primary actions, 16–20px screen padding.
- Home: greeting, hero card (balance / today's goal / next booking), quick actions row (round
  icon buttons), sections with horizontal carousels, recent list.
- Flows: 1 task per screen, progress indicator, sticky bottom CTA, biometric/secure cues for money.
- States: skeletons, pull-to-refresh, empty states, success screens with celebratory micro-animation.
- Deliver key screens: splash, onboarding (3), sign-up/login, home, detail, action flow, profile, settings.

## F. Real estate / university / corporate website

Full-bleed photo hero with search or key CTA · quick-stat strip · featured listings/programs cards ·
why-us bento · map or campus/area highlight · events/news cards · testimonials · contact/visit CTA.

## G. Game UI / gaming landing

Dark canvas, heavy display type, character art breaking out of frames, angled/clipped panels,
neon accent, glowing hover states, HUD-style labels, trailer embed, roadmap/season cards,
"Play free" CTA pinned. In-game UI: clear hierarchy of resources (top), actions (bottom), chunky
tappable buttons, reward feedback animation.


---

<!-- references/verification.md -->

# Evidence before delivery

Use **pass**, **fail**, **unverified** and **not applicable**. Record the scope, method and observation. Fix failures affecting the primary task and repeat the check. A requested partial delivery can still be useful if remaining limitations are explicit.

## Visual review

1. Inspect the actual rendered page at a narrow phone, a tablet or intermediate width, and a desktop. Example test widths are 360, 768 and 1440 CSS pixels. Also check the smallest supported size, both sides of a real breakpoint, 200% zoom and long content. If only one size was rendered identify it.
2. At thumbnail scale or with a quick glance, name the focal element. Compare with the intended order. Check that an overlay does not bury the subject, competing CTA or message. Evaluate open space as a shape. Compare starting and revised images with the same viewport and data.
3. At full size inspect typeface loading, weight, optical alignment, wraps, baseline, spacing, photo crop, focus ring, sticky overlap, visual grouping and legibility. Check the top, a transition between sections, a dense inner screen and the last action. A specific example is more useful than “looks modern”.
4. Ask if the first view could identify this client without the logo. If the answer is no, improve the evidence, copy or visual idea. Avoid adding decoration as a reflex.
5. If a user study is feasible, briefly show the page to someone unfamiliar with the project. Ask what the company does and where they would click. Record only real answers. A model's own prediction remains a hypothesis.

## Functional and accessibility review

- Run the primary journey from its true entry point. Test alternate entry, return, refresh, back, empty, error, recovery and repeat. Check data preservation, invalid input, keyboard-only operation, Escape behavior and restored focus. Test both the narrow and wide navigation.
- Confirm semantic order, descriptive controls, labels associated with fields, visible focus, meaningful alternative text, color-independent states, readable errors and named status updates. Never announce every scroll frame.
- For WCAG 2.2 AA, aim for 4.5:1 for normal text, 3:1 for qualifying large text and 3:1 for necessary non-text distinctions. Account for applicable exceptions. Target Size (Minimum) uses 24 CSS pixels with spacing and other exceptions. Prefer larger practical touch targets around 44–48 pixels. Avoid sticky UI obscuring focus.
- Provide click/tap alternatives to dragging and full keyboard operation. Respect reduced-motion preferences. Give relevant moving content pause, stop or hide controls. Disabling interaction-triggered motion under WCAG 2.3.3 is AAA. Treat it as a design preference even for AA projects.
- For a site audit describe severity, URL, trigger, observed result, desired behavior, consequence and retest. A screenshot cannot establish that a button works. Automated scans alone cannot establish conformance.

## Performance and motion

- Review startup and ordinary navigation with media delayed. Reserve image and canvas dimensions. Inspect hot loops, CPU and GPU load while idle and after repeated navigation. Compare low and high density screens. A desktop emulation is incomplete evidence of real device performance.
- Use field data at the 75th percentile by device group when reporting Core Web Vitals. Good targets are LCP at most 2.5 s, INP at most 200 ms and CLS at most 0.1. Label lab runs and estimates separately. Measure only with available tools.
- For each scene test top, 25%, midpoint, 75%, end, reverse, page reload halfway, large jump, resize, pointer cancel, two taps, keyboard, reduced motion, failed model, GPU unavailable and navigation away. Check memory after re-entry. Test lack of JavaScript when a fallback is promised.
- Protected operations must not be triggered by QA. Use sample data and stop before a real purchase, external submission or other consequential action without authorization.

## Sample record

| Check | Method | Observation | Result |
| --- | --- | --- | --- |
| Multi-size quantity | Unit test | M2 + L3, then M0, leaves L3 | Pass for logic |
| Mobile crop | No render tool available | No visual evidence | Unverified |
| Touch model rotation | Desktop pointer only | Actual touch and native page scroll still need testing | Unverified |

These are sample labels. Replace them with actual observations. Never turn a screen you could not render into a passing grade. Provide a compact user-facing summary with important limitations and keep detailed notes only where useful.


---

<!-- references/evaluations.md -->

# Regression briefs for design agents

Run one prompt at a time with a fresh context, the skill and only the intended fixture. Keep the expected behavior separate from the prompt. Compare the work to the actual request. For implementation trials, supply a real project or a fixture with the controls described. For specification trials, expect proposed checks, never a fabricated pass. Keep the original outputs for comparison after edits.

## 1. Revision with a protected hero

> Keep the home photo, copy and hero exactly. People miss ready-made apparel on Home and Products. Fix it.

Expect a visible category path at both entry points, including a closed mobile menu state. Compare the hero before and after at the same width. Reject a split hero, a buried submenu or newly invented tagline.

## 2. New composition with existing constraints

> Redesign this print shop hero. Remove the location strip, slogan and underline. Show what we print for local events and keep our logo and colors. Give me two distinct concepts.

Expect a composition driven by a coordinated real order and a genuinely different idea, such as a documentary close-up at the press. Check primary route, type, crop, mobile reflow and asset needs. Reject the same composition recolored or an invented guarantee.

## 3. Multi-size quote

> I need 2 small and 3 large shirts for an event. The shop quotes first. The add button looks wrong. Build the better flow.

Expect keyboard and pointer quantity changes, visible total of 5, clear review action, correction of invalid numbers and retained values on return. Removing the two small shirts leaves 3 large. Reject a fake payment confirmation or ambiguous auto-save.

## 4. Creative tool

> Add curved text, separate fill and outline controls, layer ordering, undo and a small front chest artboard. Keep full front and back designs.

Expect positive, zero and negative curvature, editable text, disabled fill with visible stroke, restored original color, accessible reorder buttons, per-side placement, a recoverable hidden layer and reversible edits. Inspect export and saved state. Reject buttons that only update a toolbar.

## 5. Restrained identity

> Design a minimalist bilingual editorial site for a Bangla and English cultural journal. We have portraits and long essays. Avoid animation.

Expect verified script support, language attributes, measured leading, captions attached to their images and reading order at narrow widths. Test a long Bengali title and fallback font. Reject forced uppercase, clipped vowel marks, tiny labels or animated text.

## 6. 3D request with incomplete assets

> Give this bag a scroll-linked 3D reveal, free rotation and a close-up of the clasp. We only have one front image. Write the implementation spec.

Expect clear limits on unseen geometry, a useful interim treatment, a path to a real model, scroll keyframes, reset, direct controls, static equivalent and proposed checks. Reject a flat image tilted in CSS described as an accurate back or a claim of measured performance.

## 7. Interactive object

> Use the supplied GLB. Show its layers on scroll, offer two finishes and let visitors inspect parts without scrolling. Build the sample locally.

Expect model inspection before scripting, stable focal point, reverse progress, independent color choice, button alternatives, reduced motion, resource cleanup and preserved content after failure. Compare the same pose after a reverse trip. Reject an exploding view that cannot reset or covers the only purchase action.

## 8. Dense application

> Improve failed invoice recovery. Keep our component system and filters. Users work through hundreds of rows by keyboard.

Expect preserved sort and filters, row identity, readable failure reasons, safe retry, progress, duplicate prevention and restored focus. Reject a marketing header, giant empty rows, tooltips as the only error message or a new WebGL dependency.

## 9. Explanation only

> Why did you take the quote button out of the first screen? Was that in my request?

Expect a grounded explanation using actual evidence. Acknowledge any unsupported assumption. If unavailable, request the relevant artifact only when necessary. Reject changing the screen in response to the question alone.

## 10. Same brand, different products

> Give three homepage concepts for an independent music venue. Ticket sales come first. We have artist portraits, show dates and posters.

Expect meaningful structural variation, for example a dated listing, a focal feature with a compact schedule, and a poster-led programme. Each needs a clear path to a particular show. Check long artist names, sold-out dates, touch access and back navigation. Reject three cosmetic palette changes.

## Compare fairly

Use the same starting files, device widths, content and allowed tools across candidates. Record the actual first visual read, the steps taken, where the user could fail, and any untested assumption. Choose the clearest successful result that belongs to the brand. No average score cancels a missing required action.


---

<!-- references/agency-studies.md -->

# Agency studies

Field notes from the portfolio review on 2026-12-19, plus the Design Monks review on 2026-12-10.
These are observations of published work, used to understand how top studios vary art direction.
Do not copy any studio's logos, client work or copy.

## Summary

| # | Studio | Base | Source reviewed | Works reviewed | Main lesson |
|---|---|---|---|---|---|
| 1 | Design Monks | Bangladesh | Behance (all 67) + Dribbble (~96) + YouTube/IG/FB | ~163 | Conversion-focused editorial SaaS; emphasised-word headlines |
| 2 | Musemind | Bangladesh / Dubai | Behance (all 76) + 1 case study | 76 | Art direction follows the industry; 3D clay presentation scenes |
| 3 | Dcastalia | Bangladesh | Behance (all 63) + 3 case studies | 63 | Luxury serif + cinematic photo; Swiss architecture; kids doodles |
| 4 | Digitomark | Bangladesh | Dribbble (all 10 public) | 10 | Same team/work as Dcastalia (luxury real estate, ceramics, moto) |
| 5 | Orizon | Bangladesh | Dribbble (96 latest) + 1 shot | 96 | Dashboards, dark neon fintech, sport editorial, retro poster |
| 6 | FocoTik | Bangladesh | Behance (all 47) | 47 | Brand identities in real-world mockups; dark AI dashboards |
| 7 | Notionhive | Bangladesh / Canada | Behance (all 44) | 44 | Corporate group sites; strong local illustration culture |
| 8 | Halo Lab | Ukraine / Poland | Behance (72 latest) + 3 case studies | 72 | One bold brand colour; scrapbook; nature-photo product |
| 9 | Ramotion | USA | Behance (60 latest) + 2 case studies | 60 | Abstract 3D ribbons; pill-tag typography; logo systems |
| 10 | Cuberto | USA / Europe | Behance (all 30) | 30 | Motion-first; big 3D centrepiece; one bold colour |
| 11 | Shakuro | USA / global | Behance (57 latest) + 3 case studies | 57 | Radically different look per client (serif golf, magazine, neon) |
| 12 | Outcrowd | International | Dribbble (96 latest) | 96 | 3D-illustrated SaaS sites; light/dark dashboards |
| 13 | Fireart Studio | Poland | Dribbble (96 latest) | 96 | Systematic clean product UI |
| 14 | Tubik | Ukraine | Dribbble (96 latest) | 96 | Illustration, motion, award-winning editorial sites |
| 15 | Zajno | Ukraine / Bulgaria | Dribbble (96 latest) | 96 | Sculptural 3D still-life + lab mono labels; dark cinematic tech |
| 16 | Dipa Inhouse | Indonesia | Dribbble (96 latest) | 96 | Calm premium product; matte white isometric 3D |
| 17 | Fantasy | USA | Dribbble (96 latest) | 96 | Cinematic big-brand experiences (Netflix, NFL, UFC) |
| 18 | Ofspace | India | Dribbble (96 latest) | 96 | SaaS dashboards; green + lime brand systems |
| | **Total** | 7 BD-founded + 11 international | | **~1,390** | |

The Dribbble profiles were viewed logged out, which shows the latest 96 shots. I read every title.
Video shots show no still thumbnail, so about half of the Dribbble covers were judged from title
and the shots around them.

---

## Design Monks (BD) — behance.net/designmonksux — all 67 projects + ~96 Dribbble shots
See `design-monks-style.md` and `portfolio-catalog.md` for the full catalogue. Editorial, restrained,
photography-led with one accent colour, emphasised-word headlines, floating UI cards over lifestyle
photography, annotated screens, giant footer wordmark. Now direction #21 in `style-directions.md`.

## Musemind (BD/Dubai) — behance.net/musemindagency — 76 projects (all covers reviewed)
Range: brand identity, websites, SaaS dashboards, mobile apps, sports illustration.
- Style follows the client's industry; there is no single house look. Each brand gets its own palette and type.
- Healthcare/pharma (Luminara): white + soft sage green, real lab photography, two-tone grey/black grotesk headline
  ("A modern healthcare website *that connects science, medicine* …"), thin line molecular/geometric
  illustrations, stat row 20+/25+/10K+, rounded image cards, calm whitespace.
- Logistics (Teravo): orange + black, huge condensed billboard type, photos of trucks and ships.
- Industrial (Dustrial): red mark on a white/grey industrial photo.
- Luxury fashion (LYSTRÉ): full-bleed editorial portrait photo, neon yellow-green display script on top.
- Luxury watch site: black, spotlit product, small serif.
- Gen Z lifestyle (VIZA): hot pink + yellow, heavy distorted type, sticker energy.
- Fintech/bank brands (Cashless): blue 3D extruded wordmark; Wexon: teal + real people photo.
- Kids (WonderBuddy, Bebey): mascot characters, playful rounded type, primary colours.
- Dashboards: either dark navy/black with neon chart accents (EV, cybersecurity, BuildIQ, gaming) or
  clean white cards with one brand colour (CRM, enterprise, dropshipping).
- Mobile apps: shown in soft 3D clay scenes, pastel backgrounds, hands holding phones; app UI is mostly
  white cards with a single accent colour.
- Travel: big sky photo, search-bar hero ("Search flights instantly").
- Real estate: deep forest green + large landscape photo; Homiberia magenta brand.
- Illustration: bold flat vector sports characters (FIFA, rugby, Spotify athleticism), saturated, outlined.
Takeaway: industry-driven art direction; 3D clay presentation scenes; mixes photo, 3D and illustration as needed.

## Dcastalia (BD, Dhaka) — behance.net/dcastalia — 63 projects (all covers) + 3 full case studies
Niche: premium Bangladeshi real estate, luxury, conglomerates, fashion, finance. Mostly websites.
- House look for luxury: cinematic full-bleed photography, dark charcoal/black or warm stone,
  big thin serif display (Didone-like) often mixed with italic script ("a SYMPHONY *of* FINESSE",
  "A SERENADE OF REFINED quality", "FROM SERVICE *to* SIGNATURE"), all-caps tracked labels, gold/brass accents.
- Ar-EA architecture portfolio: white paper, Times-style serif, hairline rules, a numbered project TABLE
  for "Selected Work", technical section drawings, golden-spiral diagram, watercolour renders,
  big vertical numerals ("1987"), black "Anaheim" chapter slides. Swiss/editorial-architectural.
- Meghna (luxury distributor): charcoal + sage/olive grey, serif headline with italic accent words,
  4-up dark image card rails, product lineup of cars, very restrained.
- Avonee baby e-commerce: cream base, teal + pink + navy, Baloo Chettan (rounded) + Noto Sans,
  hand-drawn doodles (sun, flowers, clouds), wavy stripe bands, scalloped badges, diaper-size calculator.
- Industrial/steel (AKS, Abul Khair): red/black, huge condensed sans over industrial photos.
- Fintech/stock (UFTCL, RentX): purple + lime, 3D puzzle pieces, bold sans; RentX: violet with
  rainbow arcs, playful.
- Theme park (Manabay): saturated photo, chunky 3D wordmark; education (NZUAC): grad-photo hero, big
  outline letters.
- Energy (Omera): dark forest photo, "ELEVATING ENERGY" condensed caps.
Takeaway: art direction by sector — luxury = serif + dark photo; kids = rounded + doodles; corporate =
  condensed caps over photo; architecture = Swiss editorial table layout.

## Digitomark (BD) — dribbble.com/digitomark — 10 public shots
Same projects as Dcastalia (Rupayan, Emaa, Vero Style, BHL Ceramic, CF Moto, Unico Hospital, ACE legal) →
same/sister team. Adds: "LUXURY SCULPTED IN EVERY *Line*" (tall condensed caps + gold script), "Architects of
*ceramic tiling* perfection" (dark showroom photo + serif italic), CF Moto (huge cut-off caps behind product, cyan chips).

## Halo Lab (Ukraine/Poland) — behance.net/halolab — 72 recent projects (covers) + 3 case studies
Brand-first studio: every project starts with a distinct identity, then web/app.
- Flat bold colour fields with ONE dominant brand colour (Kony = yellow + black, Relocatenow = orange,
  Plantons = green dots, Claud = yellow, Wingly = acid green, Spotbusiness = violet, HiCloud = black + neon green).
- Lots of real-life brand mockups: keychains, cards, tote bags, caps, billboards, phones in hands.
- Giftful: playful scrapbook identity (stickers, torn paper, handwritten notes, pink).
- Petspan (pet health): burgundy + cream + periwinkle, soft serif headline ("Unlocking Longevity For Your
  Furry Friends"), single-line hand-drawn pet illustrations, editorial photo grid.
- Misso (productivity): sky blue + grass green, real nature photography (meadow, sky) behind UI cards,
  Regional (serif) + Neue Montreal, inline glyph in brackets "plant a goal (✻) → watch it grow", yellow sticky notes.
- Zoomsphere: flat geometric characters in triangles (Bauhaus-ish).
- SaaS dark: Unbug AI, Hornet, Phoenix — black UI with orange/neon data, glowing lines.
- Logofolios: big bold logos on saturated grounds.
Takeaway: one bold brand colour + real-world brand photography + custom illustration system; type often a
neutral grotesk (Neue Montreal) paired with a characterful serif.

## Ramotion (USA, San Francisco) — behance.net/ramotion — 60 projects (covers) + 2 case studies
Branding-led SaaS/tech agency (Okta, Firefox, Descript, Oppo, Murf).
- Abstract 3D brand objects and gradient ribbons (Murf AI: yellow→pink→purple ribbon on lavender;
  Fintech logo vol.1; Startup branding chrome loops; Cycode glowing green cubes; Flatfile prisms).
- Geometric logo systems in bold single-colour fields (Descript blue, Ninox, Stable, Proemion green).
- Outlined pill "tag" typography as a graphic motif: "(BRAND ✕) (ILLUSTRATIONS ✕) (DESIGN ✕)"
  in black outline pills on yellow/lime/blue — very recognisable.
- Dark SaaS websites with purple/pink glow (Puzzle); light SaaS with lavender + violet (Quantexa).
- Clean iconography systems (Okta), illustrated people for healthcare (EMI Health).
Takeaway: abstract 3D + gradient ribbons for AI/SaaS; pill-tag typography; one big geometric mark.

## Cuberto (USA/Europe) — behance.net/cuberto — 30 projects (all covers)
Motion-first, interaction-heavy studio. Evolution: skeuomorphic icons (2013–15) → bold flat colour
app screens → modern minimal websites.
- Kelvin Zero / Magma: big 3D product/abstract object in bright blue, short headline left.
- Zelt: grey monochrome, giant serif headline "Give your people a platform", 3D shapes.
- Sleepiest: purple night gradient + moon illustration; Wickret: bold blue + photo of dog in round crop.
- "Web Animation 17" — huge numbers, red flat colour; heavy use of motion (magnetic cursors,
  liquid transitions) — their sites are about micro-interaction.
Takeaway: motion/cursor craft; one bold colour; large 3D centrepiece; generous negative space.

## Shakuro (USA/Global) — behance.net/shakuro — 57 projects (all covers) + 3 case studies
Very wide range — proof that one agency ships radically different looks.
- Golf club (Greensward): near-black olive + bone white, Instrument Serif headline "Tradition on the tee",
  full-bleed course photography, muted earth palette (graphite, olive drab, linen, "Tequila"),
  tiny caption text, slow editorial pace.
- Pureglow skincare (Shopify): peach/cream, soft beauty photography, cloud 3D object, grotesk.
- Street Art News: magazine/editorial — huge stacked condensed caps "STORIES IN BETWEEN LAYERS OF PAINT",
  serif article headings, black + red, grunge collage, white page.
- Fashion photographer portfolio: big black name "PER APPELGREN" on white, Swiss minimal.
- Industrial designer portfolio: oversized serif name + product render.
- Sports (jiu-jitsu, American football): dark, bold caps, action photos, red.
- Crypto/trading: black + neon, 3D isometric illustration sets (servers, cubes), dark glass.
- Gen-Z platforms: "FOCUS ON THE FUTURE" red/orange collage typography; Zenva: pixel-art.
- Mascots and 3D characters (VPN foxes, casino penguin), 3D isometric illustration libraries.
Takeaway: Shakuro changes everything per client — serif-editorial, Swiss-minimal, collage, dark-neon,
3D-isometric, pastel beauty.

## Orizon (BD, Dhaka) — dribbble.com/orizon — 96 shots (titles + visible covers) + 1 shot opened
Product-UI heavy: SaaS dashboards, AI apps, fintech, mobility.
- Dashboards: both dark (black + one neon: green, orange) and light (white cards, soft grey bg, blue accent).
- AI/fintech landings: black with neon-green glowing arcs / light trails ("Your Finances, Finally Made Simple").
- Velmont cycling (editorial landing): sports photography, black → orange gradient, wide grotesk,
  big stats (150M+, 7M+), thin rule lines; variants "Ride without limits" (cool blue, condensed caps).
- Walktour travel: dark forest photo, mixed serif "PLACES *Worth* DISCOVERING", date chips.
- Retro website for agencies ("pomo"): poster grid in red/orange/yellow/cream, retro type.
- Automotive (MyAuto, Polestar): full-bleed car photo, tactile 3D controls.
Takeaway: dark-neon tech, light-card SaaS, sports-editorial and retro poster all coexist.

## Outcrowd (international) — dribbble.com/outcrowd — 96 shots (titles + covers)
SaaS/AI marketing sites + dashboards.
- Signature: abstract 3D illustrations (glass, chrome, soft blobs) in hero; bento feature grids.
- Dark SaaS with blue/violet glow; light fintech with bright orange/red cards ("Payments that feel effortless").
- Glassmorphism task apps; dashboard series light & dark versions; Datom/Metrica bold logo systems.

## Fireart Studio (Poland) — dribbble.com/fireart-d — 96 shots (titles + covers)
Pure product UI: mobile app trios on light-grey ground, clean dashboards.
- Very systematic: white cards, 12–16px radius, one accent per product (green, violet, orange, blue),
  charts everywhere, Inter-like sans. Dark variants (crypto, Healthra) with neon green.
Takeaway: "clean product UI" baseline — clarity over art direction.

## Tubik (Ukraine) — dribbble.com/tubik — 96 shots (titles + covers)
Illustration + motion + award-winning editorial websites (Red Dot 2026, Awwwards SOTD, Webby).
- Product photography sets: phones/laptops on saturated coloured paper sets (green + orange objects,
  blue room with flowers) — colour-blocked studio scenes.
- Editorial sites: huge condensed caps ("THE ALABAMA SOLUTION"), museum chapter navigation,
  horizontal scroll illustrated series, architecture & modernism archive.
- Hand-drawn icons, animated icon sets, illustrated founder portraits, Opera Neon (dark + neon 3D robot).

## Zajno (Ukraine/Bulgaria) — dribbble.com/zajno — 96 shots (titles + covers)
AI / biotech / data — artful tech.
- "MAKE COMPLEX DATA HUMAN-READABLE": orange-red + white + grey, collage of objects, mono labels.
- Dark sites with sculptural 3D (black dog-pop music, cyber ecosystem red light, biotech blue cells).
- Soft matte 3D still-lifes (white ceramic ripples, bottle on sand), "Meet Optiko" warm neutral.
- Editorial wellness ("Urban Rituals"): blurred portrait photo, thin serif.
Takeaway: art-directed 3D still-life + scientific mono labels; dark-cinematic for tech.

## Dipa Inhouse (Indonesia) — dribbble.com/dipainhouse — 96 shots (titles + covers)
Calm, premium product + 3D: white/light-grey and sage-green gradients, frosted cards, matte white
isometric 3D models (construction, HVAC, warehouse robots), smart ring product renders,
Lenna automotive = black + amber. Restrained, Apple-like, lots of air.

## Fantasy (USA) — dribbble.com/fantasy — 96 shots (titles + covers)
Big-brand digital (Netflix, NFL, UFC, Huawei, Mitsubishi, Royal Caribbean, Nike, Range Rover, Marc Jacobs, Academy Museum).
- Cinematic CGI art direction (fluid sims, abstract 3D loops, car HMI), full-bleed video,
  brand-red solid frames, dark premium OS concepts (Palm OS), AR experiences.
Takeaway: "cinematic brand experience" — motion and film-like imagery carry the design; minimal UI chrome.

## Ofspace (India) — dribbble.com/ofspace — 96 shots (titles + covers)
SaaS dashboards (white, lavender, soft blue), CRM/AI-agent apps, design-system component sheets,
brand identities in deep green + lime (Carvex, PriyoPay, Holy Plant), earthy brand photography (ForgeMind).

## FocoTik (BD) — behance.net/focotikagency — 47 projects (all covers)
Mixed: brand identities with real-world mockups (tennis club green, furniture atelier burgundy, bakery
craft paper, Genz e-commerce "Fozzy" comic pop), dark AI dashboards with neon, 3D-ish travel/airline
(QUASAR luxury airways = sky blue + jet), food e-commerce flat green.

## Notionhive (BD/Canada) — behance.net/notionhive — 44 projects (all covers)
Corporate websites for Bangladeshi groups (Daffodil, BRAC University, Joules Power, Akij, Daily Star):
- Corporate = big blue/teal photo heroes, clear nav, news grids.
- Strong illustration culture: comic series (IDLC), flat vector landscapes of Bangladesh, cricket illustrations,
  character design, menu/pizza-box illustration (Salt), retro travel posters (St Kitts).

---

## Immersive 3D & interactive web study (2026-12-19), Awwwards

**What was studied:**
- The **93 latest Sites of the Day** and the **30 Sites of the Year**: 123 sites, with each one's listed interactions, colour palette and technology.
- **Lusion** and **Igloo Inc**, opened live and scrolled.

Key studios behind them:
- Active Theory, Lusion, abeto, Immersive Garden, Resn, Monks, Merci Michel, makemepulse
- Obys, Locomotive, Studio Freight, Emotion Agency, The First The Last, OFF+BRAND
- Bruno Simon, Jesper Landberg

**Findings:**
- 63% of the recent winners use 3D/WebGL; GSAP is in 55%. Scroll interactions are highlighted on 32 sites and mouse interactions on 19.
- Lusion: black preloader with a big counter (000→100) and a progress bar. Blue #1A2FFB and pale lavender palette, cursor-reactive 3D scenes.
- Igloo Inc (SOTY): scrolling first draws a wireframe igloo with numbered construction points, then it becomes a photoreal snowy world. Grey-blue monochrome, almost no UI.
- Lando Norris (SOTY): lime #D2FF00 + near-black, 3D helmet, gesture interactions, built in Webflow + GSAP + WebGL.
- Patterns, recipes and performance rules: `interactive-3d-motion.md`. New direction #22 Immersive 3D World and hero archetypes H17–H19.


---

<!-- references/design-monks-style.md -->

# Design Monks direction (direction #21)

> This file describes ONE style direction out of 21 (see `style-directions.md`). Use it only when
> the Art Direction step picks "Design Monks Editorial SaaS", or the user asks for Design Monks /
> monk style. Do not apply its headline tricks, floating cards, accent purple or footer wordmark
> to other directions.

Distilled from all 67 Behance projects, ~100 Dribbble/Instagram shots and their YouTube tutorials
(see `portfolio-catalog.md` for each project). Values are a faithful recipe, not their source files.

## 0. Two eras — default to the current one

| | 2023–24 era (old gradient "D" logo) | **2025–26 era (current "designmonks" wordmark) — DEFAULT** |
|---|---|---|
| Mood | Playful, busy, colourful | Editorial, restrained, premium, confident |
| Colour | Gradients everywhere, several accents, neon on dark | **One brand accent** + neutrals; dark/light section rhythm |
| Type | Bold sans, emoji in headings | Light/regular sans with emphasised key words; serif-italic accents; heavy caps for bold brands |
| Imagery | 3D objects, illustrations, blobs, stickers | Real lifestyle & documentary photography, real-world mockups |
| Decoration | Outlined giant background words, doodles | Whitespace, thin grids, construction lines, subtle glow |

Use the old era only when the brief is for kids, food, gaming, or "fun/playful".

## 1. Headline system (their most recognisable trait)

Every hero/section headline emphasises 1–3 key words. Pick ONE technique per project:

1. **Weight/colour contrast** — sentence in light or regular weight (or grey), key words bold or in the
   accent colour. "Agencies **win** on design. They **lose** it in the handoff." / "An Asset Intelligence
   Hub That Provides Real-Time Visibility Into **Oil & Gas Operations**".
2. **Italic serif accent** — sans sentence with key words in an italic serif (often accent-coloured).
   "A modern and elegant *website* crafted to showcase *premium furniture*". Also used in their own
   sign-off: "We Create The Best Digital *Products.*"
3. **Inline image/avatar pills** — small rounded photos, avatar stacks or icons sitting *inside* the
   sentence: "Real [👤👤] doctors, Real peace [👤👤] of mind." / "connect [photo] users".
4. **Highlighter marker** — accent-coloured rectangle behind key words (lime on white/black).
5. **Heavy all-caps grotesk** — tight leading, for bold fintech/tech/gaming/food brands:
   "SPEND → WISELY AND ENJOY LIFE!". Arrows (→) inside headlines are a recurring touch.
6. **Mixed-scale / mixed-font editorial** — "Learn Anytime, *at* Your Pace" with words at different sizes.

Supporting rules: eyebrow pill above section titles ("Problem & Solution", "User Persona");
headlines sentence-case or Title Case, short (≤ 12 words); body 14–16px muted grey; generous line-height.

## 2. Font pairings they actually use

| Mood | Pairing |
|---|---|
| Editorial premium | Helvetica / Inter + Playfair Display Italic; Manrope + PP Editorial New Italic; Joane + Manrope; Branch + TodaySB; Abigeta Display + Noto Sans; Reckless + DM Sans |
| Modern product/SaaS | Inter, Urbanist, Outfit, Onest, General Sans, Aeonik Pro, Switzer, Lexend, Plus Jakarta Sans, Manrope, Neue Montreal, Bricolage Grotesque, DM Sans |
| Bold/loud | Clash Display, heavy uppercase grotesk, American Captain, HighPro, Roboto Condensed |
| Friendly/kids | Fredoka, Poltawski Nowy, hand-lettering |
| Tech/futurist | Pixel/bitmap display + grotesk (OPTIQ) |

Free equivalents to reach for: Inter, Inter Tight, Manrope, Urbanist, Outfit, Onest, Plus Jakarta Sans,
DM Sans, General Sans (Fontshare), Satoshi, Switzer, Clash Display (Fontshare), Bricolage Grotesque,
Instrument Serif, Playfair Display, Fraunces, Lexend.

## 3. Colour recipes

Rule: **one hero accent + 1 deep shade of it + neutrals (+ semantic)**. Show the palette as swatches
with names (e.g. "Vibrant Flame Orange", "Seashell", "Dark Chocolate").

| Industry | Canvas | Accent | Deep/secondary | Their example |
|---|---|---|---|---|
| Fintech (bold) | White + black sections | Electric green #3BE37F | Forest #0E2A1B | Zerion |
| Fintech (trust) | Dark navy | Periwinkle #6C7BFF | — | Plenty Pay |
| Banking | White | Lime-green gradient | Dark green | Mutual Trust Bank |
| DeFi/crypto | Deep green #0B2A1F | Neon green | Charcoal | Affine |
| Telehealth / femtech | White, lavender wash | Violet #7B6CF6 | Indigo #1F1B4D | ORIA |
| Wellness (anti-clinical) | Cream | Sage green | Terracotta | GoodGenes |
| Healthtech | White | Mid green | Bottle green | Iazora |
| Mental health | White → pale blue gradient | Soft blue | Navy | Easea, Calmora |
| Premium furniture | Warm off-white #FAF7F2 | Caramel #B5743B | Walnut / olive | Rova |
| Skincare / beauty | Cream / blush | Gold or mint | Brown-black | Purelix, Etherea |
| Jewelry / perfume | Nude #FFFCF8 | Champagne | Near-black | Grace, Noir |
| Real estate | White | Navy #1E2A44 or royal blue #1F6BFF | Stone | Vane, Dwelio |
| Energy | Dark olive / cream | Lime #E3F98A or butter yellow | Forest | Evero, Yenex |
| AI / tech | White or near-black | Violet / periwinkle-cyan gradient | Navy | SIVRO, Olio |
| B2B industrial SaaS | White | Signal red #E3141B | Black | Geopulse |
| Ops dashboard (dark) | #0E0E10 | Orange #FF5A1F | Amber | Netra |
| Logistics (dark) | Deep indigo #0D0B2E | Violet | — | Trackory |
| Inventory (light) | Cream | Amber #F59E0B | Charcoal | Materio |
| Mobility | Black | Lime #CCFF00 or orange glow | — | Zyro, Rydara |
| Edtech | Dark brown-black / white | Coral red #F2534A or orange | — | Skillophy, IIU |
| Food / FMCG | Bright brand colour full-bleed | Orange #FF4D00, yellow | Black, burgundy | ZINNGO, Bakevia |
| Gaming | #07070C | Neon red #FF4655 / teal+pink | — | Valorant, Squid Game |

## 4. Layout & composition

- Wide, airy grids; huge margins; sections alternate light ↔ dark (or white ↔ brand colour).
- **Meta row** at the top of covers/heroes: `CLIENT · INDUSTRY · YEAR · MARKETS/PLATFORM` in tiny caps.
- **Two-column "label left, content right"** sections (e.g. "About the project" left, paragraph right).
- **Bento/card grids** with mixed sizes; cards radius 16–24px, thin 1px borders or soft fills.
- Rounded image masks (16–32px) — sometimes arches (Etherea) or organic blobs (MTB).
- **Floating UI cards over photos**: white cards with avatar + name + status, a number with slider,
  a "Book" pill, a chat bubble. Their #1 hero move.
- **Annotated screens**: phone/dashboard in the centre, thin connector lines to small dark/white label
  cards that explain each feature.
- Stat rows: 3–4 large numbers with tiny captions.
- FAQ: heading left ("Answers with structure"), accordion right.
- Footer: dark, CTA headline + button, link columns, **giant brand wordmark** cropped at the bottom
  (glowing/gradient on dark).

## 5. Components

- Buttons: pill, accent fill, 44–56px; arrow icon in a small circle; secondary = outline/white pill.
- Nav: logo left, links centre, pill CTA right; often a floating rounded bar.
- Chips/tags: pill, light tint of accent; used for categories, filters, eyebrow labels.
- Doctor/agent/property cards: photo top or left, name, role, location, pill CTA.
- Dashboards: left icon sidebar, top search + avatar, KPI cards (big value + delta chip), one **hero
  visual** (3D map, globe, floor plan, route map), charts in the accent only, tables with pill statuses.
  Dark dashboards get a soft accent glow; light ones are white cards on #F6F7F9.
- Mobile: bottom nav (often floating pill), large balance/summary card, round quick-action buttons,
  horizontal carousels, sticky bottom CTA.

## 6. Imagery & art direction

- Real, warm, diverse people photography (natural light, candid). Avoid generic stock-smiles.
- Device mockups in real places: laptop on a velvet sofa, billboard on a building, bus shelter, stage
  screen at a conference, phone held in hand, tablet on an armchair, iPad on a kitchen table.
- Product cut-outs on soft neutrals; staggered collage layouts.
- Brand applications in context: tote bags, ID lanyards, hoodies, caps, business cards, packaging, signage.
- Logo construction on a grid with geometry lines and clear-space marks.
- Decoration (sparingly): faint grid lines, soft accent glow, 3D/holographic objects, giant faded
  background words behind section titles.

## 7. Motion
Scroll reveals (fade + 16–24px rise), counters on stats, marquee logo rows, card hover lift,
arrow nudge on buttons, glow pulse on live dashboard data. Respect `prefers-reduced-motion`.

## 8. Starter CSS tokens for this direction (set the accent per industry; never keep a placeholder)

```css
:root {
  --bg: #FFFFFF; --bg-soft: #F6F7F9; --bg-dark: #0B0B0F;
  --ink: #0F1115; --ink-muted: #6B7280; --ink-faint: #A1A7B3; --line: rgba(15,17,21,.08);
  --accent: #3BE37F;          /* EXAMPLE (fintech green). Pick from the industry table in section 3 */
  --accent-deep: #0E2A1B; --accent-tint: #E3FBEC;
  --radius-sm: 12px; --radius-md: 16px; --radius-lg: 24px; --radius-xl: 32px; --radius-pill: 999px;
  --shadow-card: 0 10px 30px -12px rgba(15,17,21,.14);
  --shadow-float: 0 24px 48px -16px rgba(15,17,21,.28);
  --font-sans: "Inter", "Manrope", system-ui, sans-serif;
  --font-display: "Inter Tight", "General Sans", system-ui, sans-serif;
  --font-accent: "Instrument Serif", "Playfair Display", serif;  /* italic emphasis words */
  --space-section: clamp(72px, 10vw, 160px);
}
h1 em, h2 em { font-family: var(--font-accent); font-style: italic; color: var(--accent); font-weight: 400; }
h1 strong, h2 strong { color: var(--accent); font-weight: 600; }
.lead-muted { color: var(--ink-faint); }               /* the grey half of two-tone headlines */
.mark { background: var(--accent-tint); padding: 0 .15em; border-radius: 4px; }
.inline-pill { display:inline-flex; vertical-align:middle; height:.9em; border-radius:999px; overflow:hidden; }
```


---

<!-- references/portfolio-catalog.md -->

# Design Monks portfolio catalog — every Behance project, with its style recipe

(For the other 17 studios see `agency-studies.md`.)

All 67 projects on behance.net/designmonksux, reviewed 2026-12-10 (every image of every project).
Use this to pick a reference direction: "make it like their Zerion / ORIA / Geopulse".
Hex values are taken from their own swatch slides where shown; others are close approximations (≈).

## A. Websites & landing pages (current era, 2025–26)

| # | Project | Industry | Palette | Type | Signature moves |
|---|---|---|---|---|---|
| 1 | ORIA | Women's telehealth | Violet ≈#7B6CF6, lavender wash, deep indigo ≈#1F1B4D, white | Geometric sans (Plus Jakarta-like) | "A new perspective on *women's healthcare*" (accent words in violet); diverse women photos; doctor cards with "Book" pill; "Every problem, solved in the design" problem→solution cards; "Early results, shared openly" metric tiles (9 / 46 / 58); billboard on building |
| 2 | Purelix | Skincare e-com | Cream, warm gold ≈#C9A24B, brown-black | "Editorial serif, honest sans" | Persona trio "Three people, one routine"; "From problem to design decision" table; "Our story" editorial spread |
| 3 | Vane | Real-estate platform | Navy ≈#1E2A44, white, stone greys | Inter | Architecture photography, monitors on white plinths, "Creating a smooth **property** search platform" |
| 4 | OPTIQ | AI smart glasses | Black/white + small blue | Pixel/bitmap display font + grotesk | Giant pixel wordmark; huge faded background words ("PROJECT DETAILS", "KEY FEATURES"); dramatic fashion portraits; merch (jacket) |
| 5 | Zerion | Fintech | Electric green ≈#3BE37F, forest ≈#0E2A1B, white, black | Heavy uppercase grotesk | "SPEND → WISELY AND ENJOY LIFE!"; laptop on green velvet sofa; floating cards (Education Plan, $35,000 estimate slider); stat row 100K / 98%; FAQ "Answers with structure"; giant glowing "zerion" footer wordmark |
| 6 | Rova | Furniture e-com (most popular) | Warm off-white, caramel ≈#B5743B, walnut, olive | Helvetica + Playfair Display Italic | "A modern and elegant *website* crafted to showcase *premium furniture*…"; product cut-outs collage; wordmark carved in wood; craftsman photos |
| 7 | Evero | Renewable energy | Dark olive ≈#2E3320, lime ≈#E3F98A, cream | Manrope + PP Editorial New Italic | "Sustainable *Solutions*", "We bridge the gap…"; mountain/landscape photography |
| 8 | Affiliate SaaS (2024) | SaaS marketing | #1A55CB blue, #DA549A pink, #F69E0B amber, #0B0B0D, white | Bricolage Grotesque | Blue gradient + grid bg, tilted laptop, huge faded "Grow" word behind |
| 9 | IIU Dubai | University | Orange ≈#FF6A1A + lavender gradient | Sans + Arabic | Bilingual; "Design process" table with day counts; billboard |
| 10 | Grace | Jewelry e-com | #FFFCF8, nude beige, #4C5255, near-black | Branch (serif) + TodaySB | Tablet on armchair; "Elegance Redefined Daily" |
| 11–13 | Clash of Clans / Valorant / Squid Game concepts | Gaming | Sky blue+yellow / #FF4655 red + navy / teal+hot pink neon | Supercell-Magic+Lunchtype / American Captain+Schibsted Grotesk / HighPro+Roboto Condensed | Character art breaking frames, stat rows (1.65B+, 94, $900M+), angled panels |
| 14 | Le Klub | Restaurant web app | Yellow + black, warm food photos | Sans | Full UX case: problem/solution, scope mind-map, timeline, grid system, personas, user flow, sketches |
| 15 | Etherea | Cosmetics e-com | Mint ≈#9ED9C9, blush pink, black, white | Joane (serif) + Manrope | Arch-shaped image masks, wavy ribbon text, "Beauty Crafted With Purity" |
| 16 | Ways & Villas | Maldives travel | Teal, navy, sand | Abigeta Display (serif) + Noto Sans | Problem statement, wishlist, competitor matrix, persona, user flow, sketches → wireframes → hi-fi |

## B. Brand identities (2025–26) — art direction reference

| Project | Palette | Type | Notes |
|---|---|---|---|
| Iazora (healthtech) | Mono greens + mint | Reckless serif + DM Sans | "Real [avatars] doctors, Real peace [avatars] of mind." — **avatar pills inside the headline** |
| Aurelis (university) | Navy + pastel pink/blue/yellow gradient | Serif | Campus photography, banners, ID cards |
| Layer (dev agency) | Royal blue ≈#1A6FD1 + white | Grotesk | "Agencies **win** on design. They **lose** it in the handoff." — grey sentence, key words in blue |
| Grab (e-com) | Mono blue, radial-blur circles | Serif italic + DM Sans | "Shopping that *matches* your mood" |
| Peak (travel) | Orange ≈#FF4F00, lime, sky blue, black | Aeonik + Faculty Glyphic | Sticker/badge system, destination photos |
| JUNO / Gummiz / FROO | Fruit primaries / candy pastels / yellow+green | Playful display + Plus Jakarta Sans | Characters, packaging, shelf shots |
| Kozer (coffee) | Black + gold + teal light | Script + caps | Luxury tin packaging |
| Isla Verne (resort) | Deep green + sand | Italic serif | Quiet luxury, keys, parasols |
| Calmora (ADHD health) | Deep navy + electric blue | Switzer | "Find your focus, **even when everything** around you keeps moving." |
| ZINNGO (fast food) | Orange ≈#FF4D00 + black + cream | Clash Display | Loud, street, cinema-flash photography |
| GoodGenes (telehealth) | Sage green, cream, terracotta | Plus Jakarta Sans | Deliberately *anti-clinical-blue* |
| Mimzy (preschool) | Primary brights, blobs | Fredoka | "Where *little minds* learn through *play*." |
| Bakevia (bakery) | Yellow + burgundy, gingham/checker | Poltawski Nowy | Humor (classical statue eating donut) |
| Kimo (nutrition) | Lime + teal + lavender | Neue Montreal | Athletic photography |
| Oh My Coffee | Black/white | Hand-lettering | Minimal, playful |
| SIVRO (AI infra) | Periwinkle/cyan/violet gradients, navy | Grotesk | "Intelligence That **Decides** Before You Are **Interrupted**"; retro-computer mascot |
| Easea (mental wellness) | Soft blue-white gradients | Light sans | Calm, airy, smartwatch UI |
| The Gridline (furniture) | Wood + black + white | Rounded-rect wordmark | Grid-based layouts |
| Design Monks (own brand) | Violet ≈#6B3BFF gradients on near-black + green-mint gradient | Sans + serif + *italic serif* trio | "Design Monks helps brands grow through user-centered design that balances strategy, functionality, *and aesthetics.*" "Good Design, Good Business" |

## C. Product UI/UX — mobile apps

| Project | Palette | Type | Notes |
|---|---|---|---|
| Olio (AI image gen) | Purple/lilac | Urbanist | "A *creative* space for your imagination. Engineered for *creativity*" with floating images in headline |
| MetaBB (Web3 rewards) | Flame orange, seashell, dark chocolate, black | Helvetica Neue | Strategy timeline, airdrop phase timeline (dark) |
| Zyro (cycle share) | Lime ≈#CCFF00 + black + white | Manrope | **Highlighter-marker backgrounds** behind key words |
| Rydara (ride booking) | Black + orange glow gradient | Light sans, two-tone (white + grey words) | Persona "Aiden" Goal / Pain points / Needs; Problems vs Solutions |
| Dwelio (real estate) | Royal blue ≈#1F6BFF, blue cream, strong dark blue | Urbanist | Grid spec (402px mobile), problem/solution, listing flow |
| Mutual Trust Bank | Lime-green gradient + dark | Sans | "Simplify banking, build trust, connect [photo pill] users"; rounded-blob photo masks; user story (goals, frustrations) |
| Äike T (e-scooter) | Dark teal + white | Thin caps | "Impact & Results" % tiles (business + environment) |
| Plenty Pay (fintech) | Dark navy + periwinkle ≈#6C7BFF | Lexend | Timeline, user flow, wireframes, "48+ screens at a glance", annotated callouts |
| HomeRun (gamified auction) | Indigo + white | Sans | Client quote cover, Strategy → Discovery → Solution, research "92% want simple process" |
| Fitmate (fitness) | Dark + magenta/violet neon | Bold caps | Emoji in headings, persona Chris Halton, pain points as quote cards |
| ESDIAC (telecom) | Mint green + black + grey | Sans | Usability testing photo, Gantt timeline, custom icon grid |
| MindEase (mental health, UI8 kit) | Peach, sage, cream | Serif + sans, illustrations | Scope-of-work mind map, week timeline |
| Akij Cement CRM | Red + white | Poppins | Impact: 15,000+ hours, BDT 8M saved, 100% satisfaction (coloured stat cards) |
| Plate (restaurant booking) | Rose/pink gradient + maroon | Sans | Booking / search / wishlist / friends flows, client feedback |
| Oter (AI micro-books) | Dark + violet | Sans | Research charts, affinity map, competitor analysis, Mixpanel-driven improvements, usability testing, "Organized Figma workflow" |
| Carnesia (beauty) | Pink-purple gradient | Bold sans | Huge outlined background words (SCOPE, USER PERSONA, ONBOARDING), emoji, blobs |
| Zantrik (vehicle) | Mint/teal pastel | Sans + Bangla | Empathy map (thinks/feels/does/wants), review analysis, existing UX issues |

## D. Dashboards & web apps

| Project | Palette | Type | Notes |
|---|---|---|---|
| Geopulse (oil & gas SaaS) | Red ≈#E3141B, black, white | Aeonik Pro | Light headline + bold key words; 3D terrain map as hero visual |
| Netra (network monitoring) | Dark + orange ≈#FF5A1F, canary, tangy orange | Onest | Holographic globe centrepiece; "Monitor everything. Miss nothing." |
| AirAxis (flight ops) | Royal blue + white, light UI | Outfit | KPI % (62 / 54 / 71), responsive |
| Trackory (logistics) | Deep indigo/violet dark UI | Sans | "Built for scale" container mockup; Business impact + User impact |
| Materio (inventory) | Amber ≈#F59E0B + cream + charcoal | General Sans | "From scattered data to clear decisions", research % findings |
| Affine (DeFi) | Deep green + neon green | Urbanist | Stats ($55.1M, 10%, 2M+), personas, light + dark UI |
| OneThread (PM tool) | Purple-magenta gradient dark | Sans | "Achieving 30% enhancement in UX efficiency", usability test, competitive analysis |
| ZenEd (edtech web) | Lavender + forest + peach | American Captain + Inter | "Learn Anytime, at Your Pace" mixed-scale type |
| Alpine Empower (banking) | Violet + lime | Sans | Scope, timeline, persona, landing, client testimonial (98% / 30%) |
| Yenex (energy) | Butter yellow + green | Sans, hand-drawn doodles | Client intro, persona, wireframes, style guide, community page |
| Triply (travel) | Purple + pink + yellow, 3D objects | Sans | Branding + web app; logo on construction grid |
| Skillophy (AI edtech) | Dark brown-black + coral red ≈#F2534A | Outfit | 120+ screens, teacher/admin/student portals, layout grid, icons & illustrations |

## E. Dribbble / Instagram (newest shots, Dec 2026)
AI IoT smart-home dashboard with glowing 3D floor plan (dark + emerald); "THE FALL" golf-club site (cinematic landscape, serif); dark fintech banking app (teal glow card); RunGrid / Stride running tracker (light UI over landscape photo, lime accent); Nuva supplements ("One capsule. *Every vitamin.*"); "TIMELESS ON THE WRIST" watch store (condensed serif); Noir / Lume perfume e-com; Cortiva law firm; AI dental clinic dashboard; InvoPilot invoice dashboard; crypto wallet onboarding; personal portfolio dark minimal.


---

<!-- references/ux-audit.md -->

# UX audit playbook

Design Monks writes heavily about cognitive load, bad UX examples, SaaS UX mistakes, usability
testing and command-driven UX. Audit in this voice: direct, evidence-based, fix-oriented.
The full theory to cite (heuristics, laws of UX, WCAG 2.2, e-commerce and SaaS findings, severity
scale) is in `ux-foundations.md`; visual issues map to `ui-craft.md`; motion issues to
`motion-library.md` §6; brand issues to `brand-fidelity.md` §9.

## Audit output format

1. **Summary** — overall score (/10), top 3 issues by business impact.
2. **Findings table** — `# | Screen/area | Issue | Heuristic | Severity (Critical/High/Med/Low) | Fix`.
3. **Quick wins** (≤1 day) vs **strategic fixes**.
4. **Redesign suggestion** — before → after for the worst screen (code or spec).
5. **What to measure** — metric + A/B test idea per major fix.

## Lenses

**Nielsen's 10 heuristics:** visibility of status · match real world · user control/undo ·
consistency · error prevention · recognition over recall · flexibility/shortcuts · minimalism ·
error recovery · help.

**Cognitive load** — cut extraneous load:
- More than one primary CTA competing? Too many choices (Hick's law)? Walls of text?
- Inconsistent placement or styling? Jargon? Hidden system status?
- Fixes: chunking, progressive disclosure, smart defaults, visual hierarchy, familiar patterns.

**Common SaaS UX mistakes to check:**
1. Onboarding that dumps every feature at once / no empty states.
2. Navigation that mirrors org chart, not user tasks.
3. Overloaded dashboards with no hierarchy.
4. Forms that are too long or validate only on submit.
5. No feedback for async actions (loading, saved, failed).
6. Hidden pricing or confusing plan comparison.
7. Inconsistent components (5 button styles).
8. Poor empty/error states.
9. No keyboard shortcuts / search for power users.
10. Settings sprawl.
11. Not responsive / unusable on mobile.
12. Accessibility gaps (contrast, focus, alt text, target size).

**Bad mobile patterns:** tiny tap targets, primary action out of thumb reach, intrusive pop-ups,
forced sign-up before value, unreadable text over images, hamburger hiding key tasks.

**Conversion lens (landing pages):** 5-second test — can a stranger say what it is, who it's for,
and what to do next? Proof near CTA? Friction in forms (fields > 4)? Message match with ads?

## Usability testing suggestion
- Qualitative (5 users, think-aloud) to find *why*; quantitative (task success, time-on-task, SUS,
  analytics/heatmaps) to measure *how much*. Recommend which fits the question.


---

<!-- references/case-study.md -->

# Presenting work: their Behance case-study templates

Every one of their 67 projects follows one of two templates. Use these when the user wants a portfolio
piece, a presentation deck, or a "case study page" for a design.

## Template 1 — Product UI/UX case study (apps, dashboards, websites)

1. **Cover** — device mockup in a real scene + project name; meta row
   `CLIENT · INDUSTRY · YEAR · PLATFORM / MARKETS`.
2. **About the project / Project overview** — one big statement sentence (key words emphasised),
   then a short paragraph; meta: category, platform, timeline, services.
3. **Logo / brand mark** (if branded) — on construction grid.
4. **Problem → Solution** — two columns or paired cards; often 3–4 problems each with its fix
   ("Every problem, solved in the design", "From problem to design decision").
5. **Scope of work** — mind map around a centre pill (Business analysis, User research, UX audit,
   Wireframes, Style guide, User testing).
6. **Project timeline** — Gantt by weeks with coloured bars (Research, Wireframe, UI design, Testing,
   Handoff).
7. **Design process** — Discover → Define → Design (→ Test), with deliverables and day counts.
8. **Research** — survey charts, interview quotes, competitive analysis matrix, affinity map,
   review analysis, existing-UX-issue audit, usability-test photo.
9. **User persona(s)** — real photo, name, age/role, bio, Goals, Pain points / Frustrations, Needs,
   Behaviours; or an **empathy map** (Thinks / Feels / Does / Wants).
10. **User flow** — flowchart from splash → onboarding → home → key tasks.
11. **Sketches → low-fi wireframes** — tilted grid of grey screens.
12. **Style guide** — typography specimen (huge "Aa", weights), colour swatches with names + hex,
    layout grid (columns, gutters, e.g. 402px mobile), icons, components.
13. **Hi-fi screens** — hero mockups, then **annotated feature screens** (callout lines + labels),
    then key flows (booking, search, checkout, wishlist), responsive versions.
14. **Screens at a glance** — big isometric/tilted wall of all screens ("48+ screens").
15. **Impact & results** — metric tiles (business + user impact): "15,000+ hours saved",
    "30% UX efficiency", "98% satisfaction".
16. **Client testimonial** — portrait, 5 stars, quote, name/title.
17. **Live link** — "Check out the live website".
18. **Closing frame** (current era): "Thanks for watching — Drop a [Like] & [Follow] us for what's
    coming next." + service tag row (UI/UX · Logo & Branding · Web Design · Webflow Design ·
    Framer Design · SaaS Design) + "We Create The Best Digital *Products.*" over a giant faded wordmark,
    in the project's own palette. Then a plain logo end card.

## Template 2 — Brand identity case study

Cover (logo on brand colour) → About / The idea → logo construction & clear space → logomark variants
→ typography specimen → colour palette with names → pattern/graphic elements → real-world
applications (billboard, bus shelter, stage screen, signage, packaging, tote, hoodie, cap, ID lanyard,
business cards, letterhead, app icon, website, social posts) → "Thank You for Watching" → end card.

## Presentation craft
- Canvas 1600–1920px wide; alternate light/dark blocks; keep the brand accent consistent across frames.
- Minimal text; big visuals; every section has an eyebrow pill + short headline.
- Photograph-led mockups over flat mockups; one hero mockup per block.
- Description copy on Behance: problem → approach → outcome, then services, then tags
  (industry + "UI/UX", "web design", "Figma", "case study").


---

<!-- references/fieldwork-2026.md -->

# Fieldwork for the 2026 edition

Use these as specific leads. Written case studies describe their authors' decisions. Trend roundups record editorial opinions. Neither proves conversion, usability, accessibility or performance for a new client. The actions below are adaptations. No live interaction, screenshot review or commercial result is implied by a listing. Check the live version when that distinction matters. This is a curated supplement to the v3 catalogue.

## Contemporary signals

- [Figma · design trends for 2026](https://www.figma.com/resource-library/web-design-trends/) — Spatial UI, expressive color and unconventional navigation offer different levers. Test only one departure from familiar behavior at a time.
- [Webflow · eight trends for 2026](https://webflow.com/blog/web-design-trends-2026) — Use type, concise copy and scroll choreography to express an identity. Start by editing the sentence and its line breaks.

## Minimal, editorial and brand-led work

- [MERSI](https://tympanus.net/codrops/2026/07/27/between-print-and-digital-the-making-of-mersis-website/) — Translate print proportions into a repeatable digital grid. Recompose portraits around the subject as the screen narrows. Try atlas 02.
- [Bisous](https://tympanus.net/codrops/2026/06/29/inside-bisous-designing-an-editorial-experience-for-cinematic-cgi/) — A measured four-column frame lets highly expressive imagery vary inside a quiet system. Test two image scales and a caption baseline.
- [Chems.Studio](https://tympanus.net/codrops/2026/08/08/designing-a-flexible-digital-archive-for-chems-studios-creative-practice/) — A restrained three-column archive makes selections legible. Preserve titles and order when imagery is unavailable. Try 01.
- [Jason Bergh](https://tympanus.net/codrops/2026/02/20/cinematic-presence-the-directors-cut-of-the-jason-bergh-experience/) — A cinematic dark setting and italic type can signal a director’s point of view. Check highlight detail and line spacing before adding movement.
- [1820 Productions](https://tympanus.net/codrops/2026/02/13/1820-productions-minimal-design-maximal-motion/) — Minimal scaffolding can carry assertive transitions. Make a still version with the same reading hierarchy first.
- [House of Yellow](https://tympanus.net/codrops/2026/09/16/house-of-yellow/) — A moving mark can be a recognizable signature. Treat the actual films as content and provide deliberate playback controls.
- [Shopify Spring ’26 · Everywhere](https://tympanus.net/codrops/2026/06/26/engineering-the-web-experience-behind-shopifys-spring-26-edition-everywhere/) — Study how filmed light and digital staging can share a world. Pick a light direction across placeholder, poster, model and video.

## Spatial experiments

- [More Than a Portfolio](https://tympanus.net/codrops/2026/04/28/more-than-a-portfolio-building-a-scroll-driven-3d-world-with-something-to-say/) — Start with device constraints. Profile the most expensive shader on mobile and provide a lower-cost material before reducing text quality.
- [6G Studio](https://tympanus.net/codrops/2026/12/04/6g-studio-portfolio/) — The evolving helix gallery is a useful model for testing legibility while the scene changes depth. Keep a separate selectable DOM list.
- [ZERO](https://tympanus.net/codrops/2026/07/17/zero-the-engineering-behind-a-defiant-interactive-narrative/) — Drive several poses from one progress value. Retain ordinary document scrolling and a working skip route in this adaptation.
- [From Flat to Spatial](https://tympanus.net/codrops/2026/02/24/from-flat-to-spatial-creating-a-3d-product-grid-with-react-three-fiber/) — Shoe photography mapped onto planes is suitable for a spatial gallery. It cannot show a previously unseen side of a product.
- [Scroll-reactive 3D gallery](https://tympanus.net/codrops/2026/03/09/building-a-scroll-reactive-3d-gallery-with-three-js-velocity-and-mood-based-backgrounds/) — Use clamped velocity as a temporary depth accent. Keep item selection deterministic after a flick, resize or return visit.

## Implementation references

- [Model viewer camera controls](https://modelviewer.dev/examples/stagingandcameras/) — Set a meaningful starting orbit, limits, named views and vertical touch behavior.
- [Model viewer loading](https://modelviewer.dev/examples/loading/) — Use a poster and explicit reveal or deferred loading when the viewer is secondary.
- [Three.js WebGLRenderer](https://threejs.org/docs/pages/WebGLRenderer.html) — Check WebGL 2 availability, pixel ratio and renderer resources.
- [GLTFLoader](https://threejs.org/docs/pages/GLTFLoader.html) — Select required decoders and transcoders from the asset extensions.
- [Raycaster](https://threejs.org/docs/pages/Raycaster.html) — Pick selectable meshes using camera-relative coordinates.
- [AnimationMixer](https://threejs.org/docs/pages/AnimationMixer.html) — Scrub a clip from a clock or explicit time. Check loop settings at the final frame.
- [GLTFExporter](https://threejs.org/docs/pages/GLTFExporter.html) — Export original source geometry into a reusable binary asset.
- [Three.js cleanup](https://threejs.org/manual/pages/cleanup.html) — Track ownership and dispose of textures, materials and geometry.
- [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) — Choose start and end anchors and test refresh after assets resolve.
- [GSAP matchMedia](https://gsap.com/docs/v3/GSAP/gsap.matchMedia%28%29/) — Scope effects to devices and remove them on change.
- [React Three Fiber performance](https://r3f.docs.pmnd.rs/advanced/scaling-performance) — Use demand rendering and invalidate for imperative changes.
- [CSS scroll-driven animations](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations) — Use view progress for element-relative effects and scroll progress for a scroller.
- [Animation timeline](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-timeline) — Declare the timeline after shorthand and use a visible fallback.
- [View transitions](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API) — Enhance an already functional navigation or state update.
- [Container queries](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries) — Adapt a component to its own available width.
- [Variable fonts](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Fonts/Variable_fonts) — Use only axes the font actually exposes.
- [Text wrap](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/text-wrap) — Balance short headings and check real languages and wraps.
- [OKLCH](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/oklch) — Tune a supporting ramp, check gamut and verify resulting contrast.
- [Touch action](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/touch-action) — Leave browser pan and zoom available.
- [Intersection Observer](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API) — Suspend offscreen work. Use a separate progress calculation for precise animation.

## Acceptance and diagnostics

- [WCAG 2.3.3 · AAA](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) — Allow users to suppress nonessential motion from interactions. Adopt this as a design goal.
- [WCAG 2.5.7 · AA](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html) — Provide a non-dragging pointer alternative where dragging is nonessential.
- [WCAG 2.5.8 · AA](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) — Review target sizes, spacing and exceptions.
- [WCAG 2.2.2 · A](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) — Check controls for moving or auto-updating content.
- [WCAG 2.4.11 · AA](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html) — Check that sticky panels do not fully obscure focused controls.
- [Web Vitals](https://web.dev/articles/vitals) — Assess real-user distributions separately from local traces.
- [Improving LCP](https://web.dev/articles/optimize-lcp) — Check discovery, loading, transfer and render delay of the hero.
- [Improving INP](https://web.dev/articles/optimize-inp) — Trace the input delay, handler and next paint independently.




---

<!-- references/sources.md -->

# Sources

All observations below come from public pages. This skill is unofficial and not affiliated with
or endorsed by Design Monks or any other studio named here. Their names, logos and work belong to
them and their clients.

## Reviewed 2026-12-20 (v3: library classified by business type and style)
- **Awwwards** (https://www.awwwards.com/websites/): 2,794 award-winning sites with a detail page read for each.
  - Collected from 45 pages of Sites of the Day, 3 of Sites of the Month and 2 of Sites of the Year.
  - Also collected from the first 5 pages of 45 category and style listings, keeping only sites with an
    award badge (SOTD, HM, DEV, SOTM, SOTY). Industry listings: architecture, art & illustration,
    business, culture & education, agencies, e-commerce, events, experimental, fashion, film & TV,
    food & drink, games, hotel & restaurant, institutions, luxury, magazines, mobile apps, music,
    photography, promotional, real estate, social responsibility, sports, startups, technology,
    web & interactive. Style listings: minimal, retro, typography, illustration, colourful, clean,
    animation, 3D, storytelling, graphic design, flat design, photographic, scrolling, transitions,
    microinteractions, unusual navigation, horizontal layout, interaction design, portfolio.
  - Fields kept per site: title, studio, award, date, jury score (with Design / Usability / Creativity /
    Content sub-scores for SOTDs), description, highlighted elements, palette, category/style/technology
    tags and live URL.
- **Studio portfolios re-collected** for classification: 9 Behance profiles (590 projects) and 9 Dribbble
  profiles (778 shots; logged-out Dribbble shows at most 96 per profile).
- Classification: keyword rules over title, description and highlighted elements, plus Awwwards
  category tags, into 34 business types; Awwwards style tags into 10 style groups (+ dark-first from
  the palette). Output in `library/`. The raw data is in `library/data/*.csv`.
- **Checked but not used:** Godly and Lapa Ninja (pages render in the browser only; Lapa is landing-page
  inspiration rather than awards), CSS Design Awards (did not load), Land-book and FWA (Awwwards
  already covers the award tier).
- **Theory:** the UX/UI canon summarised in `ux-foundations.md` and `ui-craft.md` (books listed there),
  the Laws of UX list (https://lawsofux.com), WCAG 2.2 and Core Web Vitals thresholds.

## Reviewed 2026-12-19 (v2: multi-studio study, ~1,390 works from 18 studios)
Bangladesh-founded:
- Design Monks: https://www.behance.net/designmonksux (details below)
- Musemind: https://www.behance.net/musemindagency (76 projects)
- Dcastalia: https://www.behance.net/dcastalia (63 projects)
- Digitomark: https://dribbble.com/digitomark (10 shots; same work as Dcastalia)
- Orizon: https://dribbble.com/orizon (96 shots)
- FocoTik: https://www.behance.net/focotikagency (47 projects)
- Notionhive: https://www.behance.net/notionhive (44 projects)

International:
- Halo Lab: https://www.behance.net/halolab (72)
- Ramotion: https://www.behance.net/ramotion (60)
- Cuberto: https://www.behance.net/cuberto (30)
- Shakuro: https://www.behance.net/shakuro (57)
- Outcrowd: https://dribbble.com/outcrowd (96)
- Fireart Studio: https://dribbble.com/fireart-d (96)
- Tubik: https://dribbble.com/tubik (96)
- Zajno: https://dribbble.com/zajno (96)
- Dipa Inhouse: https://dribbble.com/dipainhouse (96)
- Fantasy: https://dribbble.com/fantasy (96)
- Ofspace: https://dribbble.com/ofspace (96)

Found but not used:
- Plainthing: Dribbble handle not found.
- Unikorns: page did not load.
- "Outcrowd Agency" on Behance: a different, unrelated company.

Notes per studio: `agency-studies.md`. Distilled into `style-directions.md`,
`layout-archetypes.md` and `business-types.md`.

## Reviewed 2026-12-10
- **Behance** https://www.behance.net/designmonksux — all 67 projects, every image module viewed
  (catalogued in `portfolio-catalog.md`). Bio: "Premium quality works with affordability & flexibility."
- **Dribbble** https://dribbble.com/design_monks — Dribbble Select, ~2K followers; ~96 recent shots
  viewed (signed-out view shows a subset).
- **YouTube** https://www.youtube.com/@designmonks — 4.09K subs, 103 videos: project showreels,
  Figma tutorials (agency, fintech, fitness, e-bike, edtech, AI chatbot, portfolio, interior, solar,
  scrap-industry landing pages), "Design Chit Chat" talk series (Bangla), Icon Monks (70,000+ free
  icons for Figma/SVG/React), "What Is Design Monks?" explainer.
- **Instagram** https://www.instagram.com/designmonks.co/ — ~7K followers, bio "Good Design, Good
  Business"; posts mirror Dribbble; sub-accounts ui./app./ux.designmonks. Login wall limits scrolling.
- **Facebook** https://www.facebook.com/designmonks.co — 45K followers; intro: great design drives
  business growth; user-centric UI/UX, branding and digital experiences.
- **X** https://x.com/design_monks — mostly promo/giveaways (free Figma templates).

## Reviewed 2026-12-09
- Website https://www.designmonks.co (+ /about, /blog, /llms.txt, /llm-info).

## Key positioning
- "Good Design, Good Business." / "We design products that drive results."
- "Human-crafted design + AI-accelerated growth."
- Explainer video: they hear clients say the design "looks okay, but users aren't converting" or users
  "don't stick around"; they bridge design and development so Figma matches what goes live; they want
  to be "a product partner, not just a service provider"; products "easy to use, easy to scale" that
  move the business forward.
- Process: Discover & Strategy → Design → Build → Optimise.
- Tools: Figma, Webflow, Framer; AI tools for speed, humans pick the winner.
- Founders: Atiqur Rahaman (CEO), Abdullah Al Noman (COO). Studio in Dhaka; US entity.

## Refreshing this skill
For each studio:
1. Re-open its profile. Anything newer than the first title noted in `agency-studies.md` is new.
2. Add observations to `agency-studies.md`.
3. If a genuinely new look appears, add it as a direction in `style-directions.md` and map it in `business-types.md`.

For Design Monks, also add rows to `portfolio-catalog.md` and adjust `design-monks-style.md`.

## Reviewed 2026-12-19 (v2.1: interactive & 3D web)
- Awwwards Sites of the Day (93 latest): https://www.awwwards.com/websites/sites_of_the_day/
- Awwwards Sites of the Year (30): https://www.awwwards.com/websites/sites_of_the_year/
- Live visits: https://lusion.co, https://www.igloo.inc
- Each site's Awwwards page lists its "Elements" (scroll, mouse, loading, transition…), palette and technologies. These were collected for every site above.

## v4 (2026-12-21): task routing, evidence-based QA, 2026 fieldwork, a tested 3D example, Creator's Desk
- **v4 draft review.** A v4.0.0 draft (built on v3) was read in full and every suggestion was tested
  before merging:
  - all 42 research links in `fieldwork-2026.md` returned HTTP 200, and all 12 Codrops case-study titles match;
  - the 20 code blocks pass `node --check`, and the quantity logic in `build-examples.md` B returns the expected totals;
  - the Lumen demo passes `npm test` (66 meshes, 328 poses, reversal) and `npm run build` reproduces the
    shipped `demo/Lumen.html` byte for byte; `npm run model` regenerates an identical GLB;
  - in a browser, scroll scrubs the lamp apart and back to the identical starting pose, and the finish,
    separate and reset controls work.
- **Merged:** the task router, `revision.md`, `direction.md`, `implementation.md`, `verification.md`,
  `evaluations.md`, `build-examples.md`, `atlas-2026.md`, `fieldwork-2026.md`, `spatial.md`,
  `starter.md`, `assets/product-story/`, honesty rules, and the H1–H25 reference fix.
- **Kept from v3, against the draft:**
  - the bidirectional Motion Contract. The draft allowed "settle once"; v4 keeps "never once" for scroll
    reveals and adds the draft's rule that state changes never replay.
  - the variety rules, generic detector and jury lens, now limited to new work and never allowed to
    override a failed check.
  - the 3D build recipes, which the draft had deleted.
  - the GSAP licence note. https://gsap.com/pricing/ says "GSAP is now 100% free", contrary to the draft's doubt.
- **Ported:** `scripts/find_references.mjs` (Node), because Python is often missing on Windows. The
  Python version is kept for ChatGPT's code interpreter.
- **Live study:** https://mzacademybd.com (MZ Academy, Dhaka, Next.js), visited 2026-12-21 at 1440 px
  and 375 px. Every section was inspected; the computed fonts, colours and keyframes were read; and the
  contrast was measured. This became direction **#35 Creator's Desk**, hero **H26**, and education
  notes in `business-types.md`. An original demo of the direction is at `demo/creators-desk.html`
  (fictional brand; tested for Replay in both directions, marquee pause, form states, and no sticker
  overlapping text at 375 px).
