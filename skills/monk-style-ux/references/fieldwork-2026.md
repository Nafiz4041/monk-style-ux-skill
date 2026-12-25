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

## Live visits, 2026-12-23 (desktop Chrome)

- [Below](https://lab.designmonks.co/projects/below/) (studied 2026-12-24, desktop and phone) — One diver swims from the surface to the footer. Realistic cut-out pictures are bent and lit by small shaders, one smoothed scroll number moves words and world together, and depth in metres runs in the bar. Full notes, including its costs, in `living-pictures.md`.
- [Autopilot launch](https://launch.joinautopilot.com/) — One canvas for the whole page. Chapter text stays bottom left while the picture dissolves through a halftone pattern. A step counter and a persistent action keep people oriented.
- [Igloo Inc](https://www.igloo.inc/) — One subject in the middle, deep fog, light inside the seams and very small text in the corners. The place gives the object its scale.
- [Revive Cosmetics](https://revivecosmetics.co.uk/) — A figure with labelled body areas works as navigation, with the same choices as plain buttons below. 3D with a job, on a clinic site.
- [Dwell](https://dwell.au/) — The headline words hold their positions while the landscape behind them changes.
- [The Aviator](https://aviator.yakudoo.games/) and [Yogi Suria](https://ysuriadesign.co/) — After 8–9 seconds we still saw a black screen and a sound gate. Fine for a game or a portfolio; costly for a business.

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


