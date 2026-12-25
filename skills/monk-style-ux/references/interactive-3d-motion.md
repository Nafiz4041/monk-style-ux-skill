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
- Business sites usually peak at L2, with one L3 moment. A commercial site can also be complete at
  L0: add immersive scenes only when they explain or sell something.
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

> **Making it beautiful:** `scene-craft.md` covers light, colour, building objects from simple parts,
> framing next to text, and stills rendered from your own scene. `assets/scroll-world/` is a complete
> seven-scene site to learn from.
>
> **Deeper implementation:** `spatial.md` covers choosing still vs. video vs. model-viewer vs. Three.js,
> camera framing maths, a reversible scroll timeline, input ownership, cleanup and a 0/.25/.5/.75/1/.5/0
> test. `starter.md` + `assets/product-story/` is a complete tested example (Lumen lamp: GLB, viewer,
> reversible pose, finish switch, separate/assemble, keyboard controls, WebGL fallback).

> **Motion Contract:** every scroll animation here must play in both directions — scrubbed to the
> scroll position, or replaying when the section is re-entered from above or below. Never animate
> "once". The reusable reveal system, 18 reversible effects and the motion QA checklist are in
> `motion-library.md`.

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

### 3.2 CSS-only scroll reveals (L1, no JavaScript; reversible because it is tied to scroll position)
```css
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .reveal { animation: reveal linear both; animation-timeline: view(); animation-range: entry 5% cover 30%; }
  }
}
@keyframes reveal { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: none; } }
```
For reveal-in *and* reveal-out, use the two-animation version in `motion-library.md` §2.1.
Use the View Transitions API (`document.startViewTransition`, or `@view-transition { navigation: auto; }`
for multi-page sites) for shared-element page transitions.

### 3.3 Three.js: model that turns with scroll (L3)
The smallest version, for one supplied model. For several scenes use the state table in
`scene-craft.md` §1. Before shipping, add what this sketch leaves out: a poster until the first frame,
a load-error and context-loss fallback, reduced motion, and stopping the loop when it's off-screen.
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
5. Name the assets needed (GLB models, HDRI, posters, sound). If none exist, build procedurally (`scene-craft.md` §3), or a free CC0 model (Poly Haven, Sketchfab CC0), and say so.
