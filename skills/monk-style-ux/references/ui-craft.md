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
