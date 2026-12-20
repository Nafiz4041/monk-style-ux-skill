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
