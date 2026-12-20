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
