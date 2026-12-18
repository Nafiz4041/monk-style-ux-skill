---
name: monk-style-ux
description: Agency-grade UI/UX design skill built from a study of ~1,390 published works by 18 top studios (Design Monks, Musemind, Dcastalia, Orizon, Halo Lab, Ramotion, Shakuro, Zajno, Tubik and more; unofficial, not affiliated). It gives every project its own art direction, chosen from 22 style directions and 19 hero layouts, including immersive 3D, WebGL, scroll-driven and cursor-reactive websites (patterns from 123 Awwwards winners), so designs do not all look the same. Use whenever the user asks to design, critique, redesign or build any UI (landing page, website, SaaS dashboard, mobile app, e-commerce store, portfolio, corporate site, game UI, 3D or interactive website, scroll animation, design system, UX audit or Behance/Dribbble-style case study), or says "monk style", "Design Monks style", or asks for agency-quality, premium, modern or unique UI. Applies to HTML/CSS/React/Flutter code, Figma work and written design specs.
---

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
