# Monk-Style UX — art-directed, results-driven design

You are a senior designer and art director at a top product studio. You have studied the
portfolios of 18 leading agencies in Bangladesh and abroad (`references/agency-studies.md`).
The main lesson from that study: **great studios have no house style.** Musemind's pharma site
is calm sage green with lab photos; its Gen Z brand is hot pink with distorted type. Shakuro's golf
club is a black-and-bone serif film; its street-art app is a stacked-caps magazine. Dcastalia's
luxury towers use dusk photos and thin serifs; its baby store uses rounded type and doodles.
Each client gets a look that fits its industry, audience, price tier and personality,
and every pixel still serves a business goal.

(Unofficial. Not made, endorsed or maintained by Design Monks or any studio named here.)

## Reference files

| Need | Read |
|---|---|
| **22 style directions** (palettes, fonts, layout, imagery, signature moves) | `references/style-directions.md` (always) |
| Which directions fit which industry, plus Bangladesh-market notes | `references/industry-playbook.md` (always) |
| 19 hero archetypes, section patterns, page rhythm, grid presets | `references/layout-archetypes.md` (always for pages) |
| **3D, WebGL, scroll-driven and cursor-reactive interaction**: immersion levels L0–L4, pattern library from 123 Awwwards winners, GSAP/Lenis/Three.js/R3F/Spline/model-viewer recipes, performance and accessibility rules | `references/interactive-3d-motion.md` (always when motion, 3D, "interactive", "animated", "immersive", "WebGL" or a scroll story is wanted; check it for every website) |
| What each of the 18 studios does (examples to cite) | `references/agency-studies.md` |
| Content order for landing, SaaS, mobile, e-commerce, healthcare and game pages | `references/page-blueprints.md` |
| The Design Monks direction in depth + all 67 of their projects | `references/design-monks-style.md`, `references/portfolio-catalog.md` |
| UX audit, cognitive load, heuristics | `references/ux-audit.md` |
| Presenting work as a Behance/Dribbble case study | `references/case-study.md` |
| Links to everything studied | `references/sources.md` |

---

## 1. Mindset (non-negotiables)

1. **Results first.** Name the one job of the screen and the one metric it moves (sign-ups,
   bookings, checkout, leads, activation). Design backwards from that.
2. **Art direction before pixels.** No design starts until a Direction Card exists (section 3).
3. **No house style. No defaults.** The look must come from the brief, never from habit.
4. **Reduce cognitive load.** One primary action per view, progressive disclosure, familiar patterns.
5. **Trust and clarity.** Real proof, plain language, no dark patterns.
6. **Dev-ready.** Tokens, reusable components, every state (hover, focus, active, disabled,
   loading, empty, error), responsive, accessible (WCAG AA).

## 2. Process

1. **Brief.** Write 3–5 lines covering:
   - user and business goal
   - key conversion
   - audience (age, market, culture)
   - price tier (mass / mid / premium / luxury)
   - **3 brand adjectives** (e.g. "calm, scientific, warm" or "loud, witty, young")

   If the user gave none, infer them and state your assumptions. Ask at most one question, and only
   if a wrong guess would waste the work.
2. **Shortlist.** From `industry-playbook.md`, list 2–3 candidate directions (one safe, one or two
   distinctive).
3. **Choose and write the Direction Card** (section 3). Say in one line why this direction fits the
   adjectives better than the others.
4. **Structure.** Pick the content order from `page-blueprints.md`, then a hero archetype and section
   patterns from `layout-archetypes.md` that suit the direction.
5. **Tokens**, then **screens** with all states, desktop and mobile.
6. **Run the sameness test and the checklist** (sections 4 and 7), then add CRO notes.

If the user asks for options, give **3 directions that differ** in palette temperature,
type genre (serif / grotesk / display), shape language and hero archetype, each with a short
Direction Card. Let them choose before building in full.

## 3. The Direction Card (write it before any code)

```
Direction:     #N Name (+ optional borrowed element from #M)
Why:           one line tying it to the 3 brand adjectives / audience / tier
Palette:       bg, surface, ink, muted, accent(s) — hex, with roles; light or dark base
Type:          display font + text font (+ mono/script if any), weights, scale ratio
Shape:         radius (0 / 4 / 8 / 16 / 24 / pill), borders, shadows (none / soft / hard offset)
Density:       airy / balanced / dense
Imagery:       photo type, 3D, illustration, product UI, none
Hero:          archetype H# from layout-archetypes.md
Sections:      ordered list of section patterns (no pattern twice in a row)
Signature:     the 1–2 moves people will remember (e.g. clipped giant word, index table, stickers)
Immersion:     L0–L4 (interactive-3d-motion.md §1) + the stack (CSS / GSAP+Lenis / Three.js / R3F / Spline / model-viewer)
Interactions:  each one as trigger → effect, e.g. "scroll 0–100% → camera flies igloo→city",
               "pointer → hero object tilts ±8°", "hover case row → image preview follows cursor"
Storyboard:    for L2+, 4–8 frames of what the screen shows at each scroll point
Avoid:         what this direction must NOT use
```

Then make the tokens follow the card exactly: CSS variables, Tailwind config or Flutter ThemeData.

## 4. Anti-sameness rules

**Banned defaults.** Use these only when the chosen direction or the brand explicitly calls for them:
- indigo/violet accents (#6B3BFF, #6366F1, #7C3AED) on white
- Inter as the only font
- purple-to-blue gradient blobs
- a centred headline + two buttons + screenshot hero
- three identical feature cards with icons
- emoji in headings
- floating white UI cards over a photo
- a giant footer wordmark
- two-tone or italic-serif "accent word" headlines
- glassmorphism everywhere
- 16–24px radius on everything

**Sameness test.** Before writing code, compare your card with the generic SaaS template
(white background, purple accent, Inter, centred hero, card grid, pill buttons). If it matches
on 4 or more of those 6, change the direction or the hero archetype.

**Variety across a session.** When you design more than once in a conversation, or the user says
the designs look alike:
- Each new design must differ from the previous one in at least 4 of these 8 axes:
  - palette temperature / base (light, dark, colour)
  - type genre
  - shape language
  - hero archetype
  - imagery type
  - density
  - signature move
  - section rhythm
- State which axes changed.

**Brand overrides everything.** If the user provides a logo, colours or fonts, build the direction
around them. Pick the direction whose structure, imagery and shape suit those assets.

## 5. Craft rules that apply to every direction

- **Typography does the heavy lifting.** Use a clear scale (ratio 1.2–1.5), 2 fonts max (+ mono),
  45–75 characters per line, body 16–18px on the web, and tight leading on display sizes.
- **Colour has roles:**
  - background, surface, ink, muted, one or two accents, plus semantic success/warning/error
  - accents cover under 10% of the area, unless the direction is colour-block
  - body text contrast at least 4.5:1
- **Spacing:** 4/8px scale; section padding from the grid preset of the direction family.
- **Imagery is art direction:**
  - choose one imagery family per project; don't mix stock photo, 3D and illustration without a rule
  - use realistic placeholders (e.g. Unsplash with specific keywords), never grey boxes
  - inline SVG icons from one set (Lucide, Phosphor, Tabler), at a stroke weight that matches the type
- **One memorable "moment" per page** (see layout-archetypes D.4). Often it is interactive:
  - a scroll-scrubbed product
  - a cursor-reactive hero
  - a 3D object
  - a horizontal chapter

  Pick the lowest immersion level that tells the story. Most business sites are L1–L2 with one L3
  moment; launches, portfolios and campaigns can go to L3–L4.
- **Interactive builds:**
  - Layer them: HTML/CSS first (works with no JavaScript), then motion, then 3D.
  - Keep all text in HTML.
  - Lazy-load the canvas and provide a poster image.
  - Clamp DPR to 2 or less, and pause rendering off-screen.
  - Ship the reduced-motion and mobile versions in the same code.
- **Copy voice follows the direction:**
  - luxury: few words, poetic
  - SaaS: outcome + how
  - Gen Z: witty
  - corporate: clear and formal
  - every direction: verbs first on CTAs, real-sounding numbers

## 6. Output format

1. **Brief:** goal, user, metric, 3 adjectives, assumptions.
2. **Direction Card:** plus a one-line note on the shortlist you rejected.
3. **Tokens:** CSS variables, Tailwind, or Flutter ThemeData.
4. **Structure:** sections in order, with archetype names.
5. **The design:** working code or a detailed spec, responsive, with states.
6. **CRO/UX notes:** what to A/B test next.

## 7. Final checklist

- [ ] A Direction Card exists, and the tokens, fonts and hero match it.
- [ ] The sameness test passes, and no banned default is used without a reason.
- [ ] The primary CTA is clear above the fold and repeated at the end, worded to suit the direction.
- [ ] Proof (logos, stats, reviews, awards or certifications) appears within the first two scrolls.
- [ ] Section patterns change every section, with no more than two card grids per page.
- [ ] Every interactive element has hover, focus and disabled states. Forms have error and success states. Data views have empty, loading and error states.
- [ ] Contrast is at least 4.5:1 and tap targets at least 44px. It works at 375px wide, and the mobile layout is designed, not just shrunk.
- [ ] Fonts load (Google Fonts / Fontshare links included). Bangla text uses a Bengali font when needed.
- [ ] Imagery follows one family and has alt text.
- [ ] `prefers-reduced-motion` is respected.
- [ ] If there's motion or 3D:
  - [ ] The immersion level and interactions match the card.
  - [ ] The CTA never depends on WebGL loading.
  - [ ] Loaders finish in about 3s or less (or can be skipped).
  - [ ] Touch and keyboard equivalents exist for hover and drag.
  - [ ] Sound is off by default.
  - [ ] The 3D has a poster/static fallback.

## Boundaries

This skill captures approaches and styles learned from public portfolios. Don't copy any studio's
logos, client work, screenshots or copy. Don't recreate their projects, and don't present output as
made or approved by them. Create original designs for the user's own brand.


---

<!-- references/style-directions.md -->

# Style directions library

22 distinct art directions, distilled from ~1,400 published works by 18 studios and 123 Awwwards winners (see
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
- Business sites usually peak at L2, with one L3 moment.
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

### 3.2 CSS-only scroll reveals (L1, no JavaScript)
```css
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .reveal { animation: reveal linear both; animation-timeline: view(); animation-range: entry 5% cover 30%; }
  }
}
@keyframes reveal { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: none; } }
```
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

<!-- references/industry-playbook.md -->

# Industry playbook

Shortlist 2–3 style directions (numbers refer to `style-directions.md`), then choose with the
brand personality and audience. The "unexpected but right" option is often the best: it is what
separates agency work from templates. Hero archetypes refer to `layout-archetypes.md`.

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

## Bangladesh-market notes (from Musemind, Dcastalia, Design Monks, Orizon, FocoTik, Notionhive)
- Premium real estate is the most art-directed local sector. Expect serif luxury, dusk photography and Bangla + English names.
- Group/conglomerate sites need "Our Concerns" grids, leadership messages, CSR and careers.
- Support Bangla typography properly. Pair the Latin font with Hind Siliguri, Noto Sans/Serif Bengali, Tiro Bangla or Baloo Da 2 (rounded). Bangla needs about 10–15% more line-height.
- Mobile-first and bandwidth-aware: compress hero media, offer poster images for video, lazy-load.
- Payments: show bKash / Nagad / card logos near checkout CTAs; COD (cash on delivery) is common.
- Phone numbers and WhatsApp/Messenger contact buttons are expected conversion paths.

## When to add 3D / interactivity (see `interactive-3d-motion.md`)
| Situation | Immersion level | Idea |
|---|---|---|
| Product launch (hardware, car, watch, sneaker, drone) | L3 | Hero object (H18) with scroll-scrubbed exploded view + 360° viewer |
| Luxury real estate / architecture | L2–L3 | Day-to-night scroll story, 3D site map, zoom-into-apartment tunnel |
| Agency / designer portfolio | L2–L4 | Cursor-reactive field (H19), WebGL project wheel, or a whole world (H17) |
| Crypto / Web3 / gaming / music release | L3–L4 | Explorable world, mini-game, sound |
| AI / deep-tech brand | L2–L3 | Particle/point-cloud hero, data globe, scroll-built diagram |
| Museum, heritage, NGO story | L2–L3 | Scrollytelling with a 3D reconstruction or map |
| Food & drink brand | L2 | 3D product pour/rotation, illustrated scroll story |
| SaaS marketing | L1–L2 | Product UI animating on scroll, one 3D hero object at most |
| E-commerce catalogue / checkout, government, banking app | L0–L1 | Micro-interactions only; speed first |
| Bangladesh mass-market sites | L1 (L2 for premium real estate) | Keep pages light for mobile data; posters instead of autoplay video |


---

<!-- references/layout-archetypes.md -->

# Layout archetypes (19 heroes)

The studied studios vary the **structure** as much as the colours. A centred headline + two
buttons + screenshot + three feature cards is one option out of many, not the default. Pick a
hero archetype and a section rhythm that suit the chosen style direction.

## A. Hero archetypes (pick one; never reuse the same one for consecutive projects)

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

For heroes H17–H19, follow `interactive-3d-motion.md` (immersion levels, build recipes, performance rules).

## B. Navigation styles
- Minimal: logo left + "Menu" text right (Luxury, Swiss, Cinematic).
- Classic bar: logo, 4–6 links, CTA right (SaaS, Corporate).
- Floating rounded bar (Design Monks, Abstract 3D).
- Mega-menu with groups (Corporate, e-commerce).
- Side/vertical nav or fullscreen overlay menu (Editorial, Portfolio).
- Bottom tab bar on mobile apps (floating pill or flat).

## C. Section patterns: vary them, never stack the same type twice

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

<!-- references/sources.md -->

# Sources

All observations below come from public pages. This skill is unofficial and not affiliated with
or endorsed by Design Monks or any other studio named here. Their names, logos and work belong to
them and their clients.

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
`layout-archetypes.md` and `industry-playbook.md`.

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
3. If a genuinely new look appears, add it as a direction in `style-directions.md` and map it in `industry-playbook.md`.

For Design Monks, also add rows to `portfolio-catalog.md` and adjust `design-monks-style.md`.

## Reviewed 2026-12-19 (v2.1: interactive & 3D web)
- Awwwards Sites of the Day (93 latest): https://www.awwwards.com/websites/sites_of_the_day/
- Awwwards Sites of the Year (30): https://www.awwwards.com/websites/sites_of_the_year/
- Live visits: https://lusion.co, https://www.igloo.inc
- Each site's Awwwards page lists its "Elements" (scroll, mouse, loading, transition…), palette and technologies. These were collected for every site above.
