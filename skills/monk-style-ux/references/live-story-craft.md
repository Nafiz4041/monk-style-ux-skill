# Live stories: liquids, plants, animals, touch, sound and no freezes

*Only for a site whose kind is already chosen as a scroll story (`site-types.md`). It is not a recipe for every website. The parts on touch, sound, first-pass freezes and the shelf (§4, §5, §6, §8) are useful on any page that has them.*

Read this when a page has one long scroll story and parts of it are **alive**: something pours, plants stand in the wind, animals
react, the visitor can touch it. It continues `living-pictures.md` (one cut-out moved by code) and uses the same rule: photographs
carry the realism, code carries the movement.

It comes from a honey shop that was built three times. Version one was live 3D from simple parts ("cartoonish, laggy"). Version two was a film rendered for
more than a day ("a total disappointment: the concept, the visuals, everything"). Version three took photographs, Three.js and one idea, a single thread of honey that falls from
the wild comb to the jar, and was approved after four rounds of notes. Those notes are below. The tested parts, rebuilt for an invented
paint shop, are in `assets/story-parts/index.html` (one file, no libraries). Copy the methods, never the honey.

## 1. Order of work: what we would do from the first day

1. **Agree the idea in words first.** One object that carries the whole story, the real places it passes, where it ends (the thing for sale). Two or three
   sentences, no code. Versions one and two were polished for days on an idea nobody had agreed to.
2. **Build one scene, show it, then the next.** The first scene decides whether the look is right. If it is not, only a day is lost.
3. **Real-time first, long renders last.** Try photographs with light code before any film. Render only when nothing else can show it, say how long it
   will take *before* starting, and never let a render run for hours on a client's own computer without a yes.
4. **Never drop the story to gain realism,** or the other way round, without asking. Each was once done silently here, and each was noticed at once.
5. **Passing checks is not a verdict.** 60 frames a second and a clean report were true for both rejected versions.
6. **Feedback that comes back means it was not understood.** When someone says "again, it's not working", open the page at *their* window size, press every part
   *they* might press, and assume the fault is real. Ours was: the dark bees reacted, but the bright wax beside them, the part anyone would press, did nothing.

## 2. A liquid that looks like a liquid

It needs no film. A round body whose outline is worked out from its length, lit by one shader (or drawn as an SVG path for small ones):

- **Four parts:** it wets what it hangs from (a flare of a few pixels), thins to a thread, swells just above the end, and ends in a heavy drop about 2.5 to 3.5 times as wide as the
  thread. `outline()` in the example.
- **The end must be on the screen.** A stream that runs out of the bottom edge is read as a line, not as a stream. Let the drop rest in sight at about three quarters of the height
  while a chapter is read, breathing by half a percent of the height. It lets go only when the next thing comes up to meet it. Check **every** scene, not only the first.
- **It has consequences.** It lands on a flower, coats it from the point of contact outwards, and leaves lower down as a new thread. It fills the jar and the level rises.
- **Colour comes from depth, not from paint:** `light * exp(-absorption * thickness)`. Thin edges glow, the middle is deep. A new colour travels **down** the stream; it never blinks on.
  This was the detail the client loved most, because each colour was true: the palest honey from mustard, the darkest from black cumin.
- **Never cut a stream off at the edge of its section.** At the end the whole pour lets go, or it reaches what it was falling into.
- Glass and liquid on something people will buy still need good photographs of the jar. The shader pours; the photograph sells.

## 3. Wind in a photograph

- **Don't bend the photograph.** Warping a picture of a field looks like a wave under water, and like smearing when the pointer leaves. It was sent back twice.
- **Take it apart.** Cut the flower heads out, paint the greenery behind them whole again, and swing each head as one stiff piece on its own stem: own length, own speed, own small delay.
- Drive all of them with **one slow field of gusts** that crosses the ground in depth, so neighbours agree a little and nothing moves in step.
- The hand pushes *air*: a small grid that moves on, spreads and dies away. It never springs back.
- **Draw a mask of what may move.** People, roads, boxes, trunks, sky and water stay still, and no petals fly from them.

## 4. Living things answer

- Nothing starts by itself where a press would do. A light or a movement that begins on its own is asked about: "why is that?"
- **Everything that looks alive or touchable answers,** including the easy target beside the clever one. Change the pointer over all of it.
- Answer in three ways at once: something moves from the exact point pressed, it spreads and comes home, and it is **heard** (§5).
- Animals leave along their own curves and come back to their own places. Never teleport, never loop.
- Give the same action a real button for keyboards and for people who would not guess ("Wake the bees").

## 5. Sound that belongs to what is seen

- **Source on the screen, or silence.** Work out the level from what is drawn: `level = visible share of the hive`, not from a scroll position somebody guessed. The hum ended when the
  hive left the screen, came back softly with the two or three bees round a flower, and was absent from the map and the shop.
- **Don't make birds, crickets or insects by code.** Listeners hear them as artificial at once ("looks like AI"). Use a licensed recording or leave them out. A swarm of
  bees did work, because it is many slightly different pitches that drift, and because it was only there with bees.
- **Repeating soft noises become "shush, shush, shush".** Water lapping, a page turning, breath: after five seconds they annoy. No loops of separate events in a place where people choose and pay.
- **Thick is not wet.** Short blips that rise in pitch are bubbles. Honey, paint and cream are nearly silent: one low, steady murmur, and it may rise a little as the vessel fills. If that isn't convincing, use silence.
- **Wind stays under everything,** quieter in a wide, calm scene than you think. Ours was cut by 13 dB on the map.
- A press deserves a real swell: about 10 dB over the bed within a tenth of a second, then two seconds to settle.
- Off until asked. Measure levels with an `AnalyserNode` per layer at every stop. That proves silence and balance, not beauty: ask a person to listen, and say that you could not.

## 6. No freeze the first time through

The page ran at 60 frames a second and still stopped for more than a second after the third field. The map's shader was compiled at the moment the map was first
seen. **Every second pass was perfect,** so our own test missed it. What fixed it:

1. **Measure the first pass:** `node scripts/first_scroll.mjs page.html --ready "window.ready"`. It opens a fresh browser each time and compares first, second and backwards.
2. **Compile early, away from the page:** `await renderer.compileAsync(object, camera, scene)` for everything that is not on screen yet.
3. **Then draw each thing once, unseen.** Compiling alone is not always enough. One object per frame:

```js
const tiny = new THREE.WebGLRenderTarget(8, 8, { depthBuffer: false });
async function warm(objects, scene) {
  await Promise.all(objects.map((o) => renderer.compileAsync(o, camera, scene)));
  for (const o of objects) {
    await new Promise((r) => requestAnimationFrame(() => setTimeout(r)));
    const { visible, frustumCulled } = o; o.visible = true; o.frustumCulled = false;
    renderer.setRenderTarget(tiny); renderer.render(o, camera); renderer.setRenderTarget(null);
    Object.assign(o, { visible, frustumCulled });
  }
}
```

4. **Unpack pictures off the page's thread:** `createImageBitmap(blob, { imageOrientation: 'flipY', premultiplyAlpha: 'none', colorSpaceConversion: 'none' })` with `texture.flipY = false`.
   Test once that the browser honours `flipY` and fall back to an ordinary image if not, or the pictures stand on their heads. Upload one per frame with `renderer.initTexture`.
5. **Cut long calculations into slices** of under 10 ms with a `setTimeout` between them, and use `Math.sqrt` instead of `Math.hypot` in loops over pixels.
6. Prepare in the order the visitor meets things, two or three downloads at a time, and start the slowest one first. Show nothing half ready.

## 7. A button that plays the story

"Let it fall", "Follow the thread", "Show me the way": one press and the page travels by itself.

- **It moves within half a second.** The first version eased in so gently that nothing seemed to happen, and took 81 seconds. "Works very slowly."
- **About half a minute in all.** Hurry between the texts (4 to 5 times faster), slow down while there is something to read. Speed is a function of position, see `step()` in the example.
- Any wheel, touch, key or press stops it at once, and the visitor carries on from there.
- The button itself acts out the idea: the bead of honey under it runs down the screen, and the page goes after it.
- **One loved effect, used for its sisters.** The questions already opened with a drop running down; the client asked why the main button did not. Find the best small effect on the site and give it to every control of
  the same family, before somebody asks.

## 8. A shelf people can use

- **Price and number are there from the first second:** `− 1 +` beside every product, not only in the bag. We were asked for this on two sites in a row. The price answers the number ("3 for $78") and so does the button ("Add 3 to bag").
- Minus stops at one on the shelf (zero removes only in the bag), plus stops at the limit and says so. Focus moves to the other button when one switches off.
- After adding, the button says what is in the bag now ("3 in bag"), then turns back.
- Test the longest line on the narrowest phone: twelve of the dearest product. Ours pushed the button off the screen.
- Until orders really go somewhere, the page says so.

## 9. After the story

- The practical pages keep the light and mood of the last scene. A bright standard page after a dark boat felt like another website.
- A reload opens the page at its start, or exactly where it was with everything ready; never halfway in an empty scene.
- **The client's window is not yours.** A laptop at 125% scaling shows about 1536 × 730. Text that was clear at 1440 × 900 lay across a boat there. Ask for their size, or test 1536 × 730 always.
- After a new build, tell them to reload without the cache (Ctrl + F5). An open tab keeps the old one, and "it's still not working" may be that.
- Keep one approved version aside while you change things, and clear out old ones when the client says so.
