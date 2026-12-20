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
