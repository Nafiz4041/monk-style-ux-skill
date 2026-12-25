# Living pictures: photographic realism, moved by light code

*For sites where a scroll story was chosen or clearly fits (`site-types.md`). Most websites need none of this.*

The third way to build a scroll world, next to live 3D (`scene-craft.md`) and a pre-rendered film
(`motion-library.md` §3.11). **The picture carries the realism. The code only carries the movement.** One good
cut-out picture is placed on a soft grid, bent the way that thing really moves, and lit by the scene around it.

Learned from a close study of *Below* (lab.designmonks.co, 2026-12-24: the whole page, desktop and phone, and how it
is built), then tested on two original pages: a small starter (`assets/living-picture/index.html`, one drawn kite) and a full
site with a shop and a flying map (`assets/living-picture/ghuriwala/`, runs in `demo/Ghuriwala.html`). §11–§14 come from the second.
Learn the method. Never reuse Below's diver, line down the page, waterline headline, copy or code.

## 1. Which way to build it

| The page needs | Use | Cost |
|---|---|---|
| One or a few subjects that swim, float, fall, flap, sway, drift | **Living pictures** | Hours. Light files, sharp at any size |
| A liquid that pours, plants in the wind, animals that react, things people touch | Photographs plus a few live parts in code: `live-story-craft.md` | Days. No rendering |
| The subject turned right round, a camera inside a room | Pre-rendered film, **last choice** | Hours to days of rendering, tens of MB. Say so and get a yes first |
| The visitor turns, configures or explores it | Live 3D | Modelling. Looks illustrated without good models |
| Belief in a real product | Photographs, with small living details (light, steam, dust) | A shoot |

- Try this way **before** starting a long render. It fails when we must see a side the picture doesn't show.
- No library is needed. Below uses about 20 small scripts, plain WebGL and 2D canvas, no Three.js and no GSAP.
  Three.js or GSAP are fine too; they are not what makes it look good.
- **Where pictures come from:** the client's photos, a shoot, licensed stock with a clean edge, one rendered still, or
  a generated image. Say which. A generated or drawn picture never stands in for the real product, place, staff or customers.
- All pictures of one page share light direction, lens feel and colour. If a picture doesn't match, relight it or drop it.

## 2. The concept: one body, one axis, one breath

1. **One subject makes one journey** from the first screen to the form. It is the same diver, kite, letter or parcel all
   the way, and it does something in each section (shows, carries, points a light at the open question).
2. **The journey keeps the truth of the thing.** A diver goes down, a kite goes up on a line held from below. Rising works while you scroll
   down if the camera rises: everything, words included, sinks out of the frame together. We once turned a kite story round to "match the scroll"; the
   client saw at once that kites don't fall. Never bend the subject to suit the technique.
3. **One real measure counts it:** metres, minutes, degrees, kilometres. Show it large in the text and small in the bar. It turns
   scrolling into progress and gives every chapter a fact.
4. **Colour tells you where you are.** Bright at the start, one long change of light, dark and quiet near the end, and
   a warm or bright object where you act. A visitor should be able to say from one thumbnail how far they are.
5. **The business sits inside the world.** Dates are pins on the globe, products stand on a shelf in the boat, the
   booking is a pass. Each is still an ordinary list, button and form.
6. **The action colour belongs to an object in the first picture** (the buoy, the moon on the kite). Then use it for
   actions and nothing else.
7. **Vary the energy:** a loud scene, then a nearly empty one. One word, one number and darkness is a scene.
8. **Few words.** A number, a heading of 3–6 words and one sentence per stop. Facts must be true and sourced.

## 3. Smoothness: what it is made of

- **One smoothed number drives everything:** `u += (goal - u) * (1 - exp(-dt * 9))`, with `goal = scrollY / H`. Never smooth
  each object separately.
- **The words must use the same number as the picture.** Native scrolling is instant and the picture lags a little, so words slide
  against the scene. Cancel it with one line, and layout, links, focus and no-JavaScript all stay normal:
  `main.style.transform = `translate3d(0, ${scrollY - u * H}px, 0)``.
- **A frame is `f(u, time)`.** `u` gives place, pose and light. `time` only adds small idle movement (±5 px, a slow sway).
  Up and down are then the same film. Never add to the last frame.
- **Subject on a path:** put points beside each text block, on the side opposite the words, and curve through them. Measure the blocks from
  the real page after fonts load, so the subject never crosses the words at any width.
- **The body follows the path.** Head and tail read the path at different distances (`P(s)`, `P(s - length)`), so the body
  bends through turns by itself. A trail of thread, bubbles or dust reads further back on the same path.
- **Settle, don't stop.** Curves that start and end gently, and poses that cross-fade in the last part of the move.
- **Even beats high.** A steady 30 frames looks calmer than 60 with holes. Compare the median with the 95th percentile, in a visible window.

## 4. Crispness: where to spend pixels

- **Two canvases.** Air (sky, fog, water, glow) has no edges: draw it at about 0.5–0.6 of a pixel. Things with edges (subject,
  type, skyline) get full resolution up to 2×. In our test this kept sharp edges and a steady 16.7 ms per frame.
- Cut-outs: 1.5–2× the largest size shown, premultiplied alpha, power-of-two copy with mipmaps. Without mipmaps a big
  picture shimmers when small. Without premultiplied alpha it gets a dark or white rim.
- **Depth blur is free:** `texture2D(map, uv, 2.4)` reads a softer mipmap. Use it for one very near and the farthest copies.
- Add ±½ of one colour step of noise to dark gradients to stop banding. Visible grain is a different choice; many clients read it as poor quality.
- Text stays HTML. Only the one headline that takes part in the scene is painted, from the same box, and the real `<h1>` stays in place.
- **Resolution governor:** if 60 frames average over 24 ms, drop once to 0.7. **If that didn't help, go back up:** the browser or another program is
  the limit, and blur would buy nothing.

## 5. Bend the picture like the real thing

*This is for one thing cut out of its background. Never bend a whole photograph of a place to fake wind: it looks like water. See `live-story-craft.md` §3.*

Grid of about 24 × 24 (or a strip of 72 pairs for long bodies). Move the points, not the pixels:

| Thing | Movement |
|---|---|
| Fish, diver, snake, ribbon | Wave from head to tail, growing towards the tail: `kick * s^1.5 * sin(phase - s * 4.4)` |
| Ray, bird, butterfly | Wings: `pow(abs(x), 1.8) * sin(t - abs(x) * 1.5)`, body still |
| Paper, leaf, cloth, card | Curve it (`z = b * x²`), small flutter near the edges, then turn in 3D with mild perspective |
| Plant, coral, hair | Fixed at the root, a few pixels at the tip |
| Person or product at rest | Breathing only, under 1%. More looks like rubber |

Then **put it into the scene's light.** This step separates a cut-out from a sticker:
- mix the picture towards the surrounding colour with distance or depth (`mix(c, ambient * alpha, murk)`);
- let the scene's light play over it (ripples under water, light through paper seen edge-on, a rim near a lamp);
- darken it when the scene darkens; let near things pass in front and far copies be small, pale and slightly soft;
- give it consequences: a trail, a thread, a ripple where it enters, a shadow where it lands.

## 6. Joining scenes without a cut

- **Paint the light in page coordinates.** One vertical gradient belongs to the page, not to the screen. Each word then always sits on the same
  colour, so contrast is decided once, and dark text turns to light text at a place (a fog bank, a waterline), never halfway through a sentence.
  Use the same gradient as the CSS background: the no-JavaScript page gets the same light, and the script can read its colours back.
- **Change scenes at something real:** a waterline, fog, a doorway, looking through a mask, a ball of photos that turns into the globe.
- **Match cut:** the last shape of one scene is the first shape of the next, in the same place and size.
- Section colours meet exactly: a scene starts in the very colour the last one ended in.

## 7. Interface details worth taking

- **A bar that knows where you are.** Going down it folds to *where, how far, act*. Going up, on hover and on keyboard focus it opens to the links. Width animates; the action never moves away.
- **Hover previews** under navigation links: one picture, one line, the real next date or price.
- **Step dots** with a name on the current one, as real buttons.
- **Buttons with a small cut-out arrow square,** one shape for the whole site. Mono capitals only on buttons.
- **Two heading sizes** for the whole page (one for sections, one inside them), plus very large numbers. One display face at medium weight with tight tracking, one text face.
- **The choice shows in the world.** Pick a colour in the form and the falling kite changes. Pick a product and it changes on the shelf.
- Sound, if any, is off until asked, and made from scroll state (depth, speed). See §15.
- The reward after the form is physical: the pass goes into a pouch, the tag is yours. Once, on the action.

## 8. What we would do differently from Below

Measured or read on 2026-12-24, on one busy laptop. A great page still has costs:
- About 8.5 MB of files in a full visit and 38 screens on desktop. Keep a business page nearer 3–4 MB and 8–14 screens, unless the story *is* the product.
- After four seconds on a first visit, our screen showed sea and navigation but not yet the headline or the diver. Paint the HTML headline first and swap it when the canvas is ready.
- No page-wide pause button and no `<noscript>` copy found. Moving scenes need a pause (WCAG 2.2.2), and the first chapters should exist as plain HTML.
- Text meets busy pictures in places. Measure contrast on painted pixels at every stop.

## 9. Build order

1. Write the journey in one line, the measure, and 4–6 stops with true facts.
2. HTML first: headline, stops, working form, page-long gradient. It must already be a decent page.
3. Find or make **one** picture. Put it on the grid in one scene and move it. Show this to the client before anything else.
   If it looks like a sticker, fix light and murk (§5). If it still does, choose another way (§1).
4. Path from measured text blocks, then the smoothed number, then the trail.
5. Air, near and far layers, one signature moment. Stop there.
6. Pause, reduced motion (jumps, no idle movement), context loss (`live` class off shows the HTML page), phone framing: subject in the upper half, words below.
7. `scripts/site_qa.mjs`, then a real visible window. A bar that opens on the way up will be listed as "layout differs": that is intended, anything else isn't.

## 10. Critique list (use §11–§14 with it)

- Cover the subject with your thumb. Does the page still work? It should. Is it now dull? It should be.
- Freeze any frame. Would it pass as a poster?
- Can you tell the direction of the light in each picture, and does it agree?
- Does anything move that has no reason to?
- Is the subject ever on top of a word, a price or a button?
- Say the story in one sentence without naming the technique. If you can't, there is no story yet.

- Does every subject behave as it does in life: which way it moves, who holds it, what it hangs from?

## 11. The shop that turns out to be somewhere

The strongest shop scene is one unbroken pull-back: product close-up → shelf → window → the vehicle or building → the place.
- Three flat pictures at three depths, **one camera**: `scale = F / (D + depth)` for shelf, vehicle and street, with only `D` moving. Ease `D`
  by ratio (`D0 * (D1 / D0)^t`), not by difference, or the last part races.
- Pause on the shelf. There it is an ordinary shop: one real button per product placed over the picture, name, one line, price, colours, add to bag.
- Recolour by hue in the shader (`dye`), keep the paper's own light and folds, and let the chosen colour follow the subject into **every** later scene.
- Then the vehicle leaves and takes the scene with it: wheels turn by distance ÷ radius. That is the cut.

## 12. A map worth travelling

**First: why is it in this business?** A map earns its place when it takes people to something they need: branches, rooms, stops, delivery areas. Our first
map showed foreign kite festivals. It was handsome, and the client asked at once what it was doing in a kite shop. It now flies to five branches, and each
stop has a photo, hours and one action ("Collect my order here", which changes the delivery price in the bag).

**Then: does it look like land?** A paper model with 28,000 little houses ran perfectly and was rejected as "cheap 3D models". The next one had handsome
hills and woods, and was rejected too: **they were invented, and the client lives there.** Start from measurements. What worked:
- **Shape from real data.** Rivers, lakes, parks and roads from OpenStreetMap, stored as distance pictures (grey = metres to the edge) and cut in the shader, so
  every bank stays sharp at any height. About 13 MB raw, 0.4 MB on the page. Ask before downloading, credit OpenStreetMap on the page.
- **Colour and height from NASA, free and without an account.** GIBS serves map squares: `HLS_S30_Nadir_BRDF_Adjusted_Reflectance` for true colour (about 30 m; take five clear
  dates and keep the middle value, so cloud and haze vanish), `SRTM_Color_Index` and `ASTER_GDEM_Color_Index` for height. `fetch/nasa-tiles.mjs` and `nasa.py` in the example do it:
  11 MB raw, 0.7 MB on the page. Ask before downloading, credit it on the page, delete the raw squares when the picture is final.
- **Flat land:** real relief of a flat city is invisible. Draw it taller and **say how many times** (ours: 8). At 20 times it looked like mountains again, which is the old mistake with real data.
- **Close up, 30 m is a blur.** Let the satellite colour rule, and lay a photograph of roofs over it only for grain. Say on the page that the near roofs are an illustration.
- **Ground from photographs.** Two pictures from straight above (roofs among trees; fields with tree clumps), made seamless (`ground.py`), laid by a mask of how built-up
  each place is. Never lay a tile the same way twice: jump to a random offset by slow noise and blend. Use a second, larger scale when the camera is high, or the detail turns to grit.
- **Lift** a 240 × 306 grid by the measured heights and bake the sun and thrown shadows into the same picture. For an invented place, drawn hills are fine; for a real one they are not.
- **Life.** Slow cloud shadows, sun on the water (fade the glitter with distance or it becomes noise), haze towards the horizon, real cloud lying over the edge of the land so nobody sees a slab.
- One tilted camera follows the subject: low at a stop, high in between, turned a little differently each time. The rope has to climb over the hills too: sample the ground along it.
- Only the client's own points are named. Districts, parks and landmarks are clutter here. Names are HTML with a soft shade behind them, not plates. Stops are ordinary buttons on a drawn string.
- 60 frames a second at 1440 × 900 on a laptop with built-in graphics.

## 13. Pictures from image tools

- Write one paragraph for light, time of day, lens, place and wear. Start every request with it. Then ask for one thing per picture.
- Ask for the view the code needs: exact side view, straight on, straight down. Perspective in a cut-out can't be taken out later.
- Clean transparency: capture the same cut-out over black and over white; alpha is `1 - (white - black)`.
- Pairs that must melt into each other (day and night) are made from the first picture, never from two separate requests.
- Look for extra fingers, false lettering, impossible joints. Check captions and alt text against what the picture really shows.
- Say on the page that pictures are generated. Never use them for a real client's product, place, staff or customers.

## 14. Faults this build had, so check for them

- For a moment the string showed without its kite. Draw nothing until every part of the subject has loaded, and hide the canvas until then (it is black).
- After a long jump the picture was still travelling. Never let it lag more than about 1.5 screens behind the scroll.
- White words straight on the map failed contrast at every stop, after the page had "passed" at 0, 50 and 100%. **Give `site_qa.mjs --stops` one stop in every scene.**
- Words that drift with the scene can be reported wrongly, because the page is photographed twice. Look at the picture, then judge.
- The phone had lost its navigation. A story page still needs a menu, on every width.
- Panels filled by script caused a layout jump although they were invisible. Use `visibility: hidden`, not only `opacity: 0`.
- Then put the page beside the site you admire, same window, same kinds of scenes, and list what it does better. Here that gave four fixes in one go.
- The client's own list, after all of this had passed, is in `client-eye.md`: construction, physics, continuity, rope, shop, map, type, boxes, small panels, sound. Read it with this one.
- **Rope and ties:** draw rope as a lit, twisted strip with thickness and sag. Tie it where it is tied in life: a kite hangs from a bridle, two legs knotted to the spine, meeting in front of the paper.
- **Continuity:** the subject keeps one size through a scene. Let the camera and the world change around it.
- When a drawing routine is replaced, open every scene again. Ours removed a helper that the first scene still used, and only the first scene went blank.
- **A smooth curve through points overshoots.** The kite dipped smaller just before a close-up because of a Catmull-Rom spline. Use a curve that cannot turn back (monotone, on the logarithm of the size), and test it: count the steps where it gets smaller.
- **A picture that arrives late looks like a design fault.** The night was black with blurred orange spots until its photo had loaded. Load the pictures nearest to the visitor's position first, draw a proper sky meanwhile, and test by jumping straight to the last scene on a busy computer.
- **Don't dim the picture to make room for the form.** Let the scene scroll away with the page, still bright, and put the form on plain colour under it.

## 15. Joining on one detail, and sound that follows the hand

**The match cut.** To go from one object to another without a fade, find a detail both have. Ours is the cotton knot where two sticks cross. The camera falls into the knot of the flying kite, a sharp
close-up of the same knot takes over at the same place and size, and the camera pulls back out of the knot of the kite on the shelf.
1. Measure where the detail sits in all three pictures, and how large, in pixels.
2. Place each picture by that point, so it never moves on screen while the pictures change.
3. Bring the close-up in as soon as it is sharper than what is there, with a feathered edge and the same colour and light. Speed is continuous in log size; nothing stops in the middle.

**Sound rules**, after two rounds with a client:
- **One mild bed that lives with the scroll.** It swells with speed and settles to about 40% when scrolling stops. Dead silence at every stop feels broken; constant loudness feels loud.
- **Few sounds.** Write a table: scene, source seen on screen, sound, and *quiet*. The shop is quiet. At the van there is only its bell. If nobody would miss a sound, delete it: our counter clicks and
  paper crackle were both unwanted, however well they were timed.
- **Small ringing grains sound like water.** Thousands of short decaying tones are how bubbles are made, so crackle built that way is heard as liquid. Test every made sound without the picture: what is it?
- **A festival is a whole band or nothing.** A few drum hits read as a mistake. Ours is a sixteen-bar loop, first muffled and distant, then around you, and **silent once the next
  section is on screen**; it returns when you scroll back. It is the one sound that runs on its own clock, because a band does.
- **Music has a home address.** Our first festival was well timed and wrong: a five-note flute tune, big echoing drums and a ringing gong sounded Chinese or Japanese to a Bengali client. Look up what is really
  played there, then get four things right: the *scale* (all seven notes, with the half steps and the flat seventh), the *rhythm* (a lilting six-beat), the *instruments and how they are held* (dhol with a rising
  bass, dhak sticks, a damped brass kanshi, mandira, dotara, khamak, harmonium) and the *room* (an open roof is dry). Add the one shout everyone there knows. The same care is due for any culture.
- Prepare it off the main thread (`OfflineAudioContext`) and start early. Add repeated hits into one strip per instrument by hand; a node for each hit took over 20 seconds, this takes about 6 on a busy laptop.
- Levels that worked: bed about -40 dB on average, bell and band 12 to 15 dB above it. Check the balance too, or small speakers lose a bass-heavy mix.
- Measure with `ear.mjs` (level of every scene, or the band as a sound file). Numbers prove silence, timing and balance. **They can't tell you whether it sounds good; ask a person to listen, and say that you could not.**
  If made sound is not convincing, offer real recordings with a clear licence.
