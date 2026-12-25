# Scene craft: making real-time 3D look designed

`spatial.md` explains how to build 3D that works. This file is about making it *beautiful* with no
artist, no downloaded models and no HDRI. Everything here was built and tested in
`assets/scroll-world/` (one boat, water, hills, weather, seven camera scenes, about 600 KB of script).
Copy the methods, not the boat.

## 0. First decide: live 3D or a finished film

Real-time 3D from simple parts looks illustrated. That suits a world, a map or an abstract idea. It does
**not** suit food, drink, cosmetics, jewellery or anything people buy by how it looks. A honey shop built this
way was rejected as "cartoonish" and "laggy", and both were true.

| The visitor must | Use |
|---|---|
| believe the product is real | Photographs first. Frames rendered with traced light only when no photograph can exist |
| scroll through a camera move | An image sequence on a canvas (about 96 frames), plus a short looping video |
| watch something pour, sway, fly or react to the hand | Photographs plus live parts in code: `live-story-craft.md` |
| turn, configure or explore it | Live 3D, with a poster made from the same scene |
| follow something real that swims, floats, falls or sways | One cut-out picture bent and lit by code: `living-pictures.md`. Try it before a long render |

- Put one frame next to a real photograph of the same thing before building the page. If you'd hesitate to
  call it a photo, don't call it realistic.
- **A long render is a decision for the client.** Our honey shop's second version took more than a day to render and was rejected too, because nobody had agreed the idea
  or seen a first scene. Show one scene before you spend a night on ten. The version that was approved is told in `live-story-craft.md`.
- Real glass and liquid need refraction, absorption by depth, one large window light and a shallow focus.
- **Measure smoothness in a visible window on an ordinary laptop.** Headless Chrome said 60 frames a second
  for a page that froze for 1.1 seconds on the client's own screen.

## 1. The page is a pure function

`picture = f(scroll position, choices)`. Keep one table with one row per chapter: camera, look-at,
lens, sky, light, fog, weather, every prop. Each frame, read the scroll, blend two rows, set
everything. Never add to the previous frame. Reversing, reloading halfway and jumping by link then all
work for free, and Node can test it without a browser (`src/timeline.mjs`, `check.mjs`).

- **Hold, then travel.** While a chapter's text is being read, position barely drifts (±0.1). All real
  movement happens in the one viewport in which the next chapter slides in.
- **Smooth the position, not each property:** `now += (goal - now) * (1 - exp(-dt * 8.5))`. One number.
- **A slider that shares a value with scroll should move the page**, so scroll stays the only owner.
- **Blend colours on a perceptual curve,** not in linear light. In our first test, 7% of a bright sunset was
  left in the blend at the start of the night scene and turned the whole sky purple.
- Props that must be shut or open when the text arrives (a roof, a door) need a tighter curve than the camera.
- When an opaque section covers the canvas, **cut** to the next scene behind it. Nobody sees it.

## 2. Light and colour do most of the work

- **Three layers:** hemisphere light (sky colour above, bounced ground colour below), one sun with
  shadows, then small warm lights at night. If shadows look black, raise the ground colour, not the exposure.
- **Take sun direction from the real place.** Which side is north? Dawn and dusk then differ on their
  own, and the camera has a reason to move.
- **Tone mapping is an art choice.** AgX muted our painted colours to grey-brown; Khronos Neutral kept brand
  colours. ACES adds contrast. Compare on the same frame and check brand colours by eye.
- **Sky:** a gradient from horizon to top, a soft glow around the sun, faint cloud noise. With a long
  lens you only see the lowest 15° of sky, so put the whole colour change there or it looks flat.
- **Distance is painted.** Give each ridge or building row a chosen share of the horizon colour.
  Plain fog made our hills *brighter* than the sky, which looks wrong at once.
- Put the horizon colour in the fog, the sky's lower edge and the far water, so no seam shows.
- **Glow without bloom:** a small bright solid plus an additive sprite. It also shows up in reflections.
  Lower it in daylight scenes; it goes green on a peach sky.

## 3. Build things from simple parts

| Need | Method |
|---|---|
| Hull, bottle, shade, car body | Loft: a width curve, a height curve, rows of points placed *on* the paint lines so bands stay crisp |
| Building, furniture, shelves | Many boxes, merged by material (`mergeGeometries`). Texture coordinates in metres so planks keep one size |
| Trees, clouds, rocks | A few spheres pushed around by noise, instanced. Merge vertices first or they come out faceted |
| Fields, floors, city blocks | One plane; draw the pattern in the fragment shader so edges stay sharp at any distance |
| Cloth, flags | A plane with a sag formula; move vertices only when it must flutter |
| Water | A mirrored render of the scene, bent by moving noise, stronger at low angles (`src/water.mjs`) |
| Rain, snow, dust, birds | One buffer moved in the vertex shader from time. No per-particle JavaScript |
| Wood, stripes, labels | Draw on a 2D canvas, near-white, and tint by material colour |

- **Details people read as "real":** thickness on every edge, trims where two materials meet, one
  repeated human-size thing (window, rail, cushion), slight wear, something soft next to something hard.
- **One level of realism.** Smooth boat plus faceted trees looked like two different websites.
- Use a seeded random generator so the composition is the same for every visitor.
- Procedural work suits architecture, vehicles, packaging, landscape, furniture, devices and abstract
  forms. For people, animals, food and an actual client product, use a supplied model, photos or video.
  Never pass off an invented model as the real product.

## 4. Framing: the scene and the words are one layout

- Wide screens: subject right, text bottom left. Phones: subject in the upper half, text below.
- **Slide the image, not the camera:** `camera.setViewOffset(w, h, w * -0.15, 0, w, h)` moves the subject
  aside without bending perspective. On narrow screens step back along the same view line (×1.6) and
  widen the lens a little.
- Long lenses (25–35°) feel expensive. Wide ones feel like a game.
- Change **distance, height and side** between chapters. Seven similar three-quarter views is one view.
- Keep one low shot, one high shot and one from inside or on top. The visitor learns the object's shape.
- Something near the lens (leaves, a rail) gives depth for almost nothing. Not behind the headline.
- Labels on objects: project the 3D point to CSS pixels and place real `<button>`s there. Show them only
  while the object is readable, mark them `inert` otherwise, and repeat them as normal buttons in the text.

## 5. Speed

- Start at DPR ≤ 1.75 (≤ 1.6 on phones) and add a **quality governor**: average 45 frames, over 25 ms
  drops the resolution by a fifth, recovering slowly. Never react to a single frame.
- A mirror renders everything twice. Render it at about 60% size and put rain, mist and birds on a layer it skips.
- Count `renderer.info.render.triangles`. In our scene the leaves cost more than the boat.
- Stop the loop when the canvas is covered or the tab is hidden.
- **Paint first, build second.** Show the still, wait two animation frames, then create the scene and call
  `renderer.compileAsync()` before swapping it in. Ours first built the scene straight away, and on some
  cold starts the page stayed blank for 3–4 seconds. Test with a fresh browser profile, several times.
- Label any frame time as "this computer". A laptop result says nothing about a cheap phone.

## 6. Stills from your own scene

Let the page render one clean frame for `?shot=night`, then:
```sh
node scripts/site_qa.mjs "site.html?shot={}" --shot "posters/{}.webp" --each dawn,night --size 1600x900
```
Use them as the loading picture, the no-WebGL and no-JavaScript version, card images and the share
image. The whole site then has one art direction and no stock photos. In still mode, stop the
page's normal loop; ours kept redrawing and gave twelve identical pictures.

## 7. Moving scenes need manners

- A visible **Pause** button for anything that moves by itself (WCAG 2.2.2). Scrolling still works while paused.
- Reduced motion: no travel, no weather, chapters cut between still poses, sections at normal height.
- `aria-hidden` on the canvas; the words around it carry the meaning. Give stills that inform an alt text.
- On `webglcontextlost`, show the stills. Test it once by blocking WebGL.

## 8. Critique list after the first render

1. Squint: is the subject the first thing you see? Is anything brighter than it by accident?
2. Are far things paler than near things but darker than the sky?
3. Is there one warm and one cool colour in every scene?
4. Any black holes, floating parts, gaps, shimmering shadow lines or textures that look like bricks?
5. Do two neighbouring chapters look different at thumbnail size?
6. Does the text cover the part being talked about?

**Canvas size trap.** A canvas hidden with `display: none` measures 0 × 0, so the scene renders into one pixel and the
page shows a flat colour. Hide it with `visibility: hidden` until the first frame, and look at the live page, not only at `?shot=`.
