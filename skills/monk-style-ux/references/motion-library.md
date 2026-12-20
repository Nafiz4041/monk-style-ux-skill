# Motion library — scroll & interaction effects that replay in both directions

Read this for **any** animated website. It fixes the most common motion bug in AI-built pages:
elements animate once on the first scroll and then sit there dead. On award-winning sites, motion is
**tied to scroll position**: scroll down and it plays, scroll up and it rewinds, scroll down again and
it plays again. 3D/WebGL specifics are in `interactive-3d-motion.md`.

---

## 0. The Motion Contract (rules every build must follow)

1. **Bidirectional by default.** Every scroll animation must respond to scrolling **up as well as down**.
   - Banned: `IntersectionObserver` + `unobserve()` after the first reveal, `{ once: true }`
     (Framer Motion `viewport={{ once: true }}`, AOS `once: true`, Motion One `inView` without a
     leave callback), ScrollTrigger `toggleActions: 'play none none none'`, a class added and never removed,
     CSS `animation-fill-mode: forwards` triggered by a class.
   - Use one of three modes (choose per element in the Direction Card):

| Mode | Behaviour | When |
|---|---|---|
| **Scrub** | Animation progress = scroll position (fully reversible, frame by frame) | Hero transitions, pinned stories, parallax, image zooms, 3D camera, text highlight |
| **Replay** | Plays when entering (from either side), rewinds/animates out when leaving | Section reveals, headings, cards, counters, icons |
| **Enter-reverse** | Plays when scrolling down into view, reverses when scrolled back up above it, plays again next time | Calm/corporate sites where elements shouldn't vanish while being read |

2. **Readable at rest.** Content is fully visible without JavaScript and with
   `prefers-reduced-motion: reduce` (hide-then-reveal styles are applied only when JS has loaded
   and motion is allowed).
3. **Animate only `transform`, `opacity`, `clip-path`, `filter` (sparingly)** — never width/height/top/left.
4. **Purpose.** Each animation does one of: guide attention, explain a change, show hierarchy/order,
   give feedback, express the brand. Decoration-only motion goes.
5. **Refresh after layout changes.** Call `ScrollTrigger.refresh()` after fonts and images load and
   after dynamic content renders; use `invalidateOnRefresh: true` for size-based values.
6. **Clean up** in SPAs (React `useGSAP`, `ctx.revert()`, `ScrollTrigger.killAll()` on route change).
7. **Mobile:** use `gsap.matchMedia()` to simplify (fewer pins, no horizontal hijack, shorter distances).
8. **Never hijack scroll speed** beyond a light smooth-scroll (Lenis `lerp` 0.08–0.12); never
   disable native scrolling; keyboard, trackpad, touch and anchor links must still work.

9. **State changes are not scroll effects.** "Added to cart", "Saved", "Sent", a toast, a consent banner
   or a screen-reader announcement happens once, when the action happens, and never replays on scroll.
   Reading-heavy and shopping pages use **Enter-reverse** (calm) rather than Replay, so text the visitor
   is reading never disappears.
10. **Record each effect:** trigger, properties, range, owner (CSS / IO / GSAP), interrupt behaviour,
   reduced-motion state and cleanup. One controller per property, never two writers.

For scroll-linked 3D and pinned product stories, read `spatial.md` (reversible pose maths, sticky
tracks, controls outside the canvas) and the working example in `starter.md`.

Write motion in the Direction Card as:
`trigger → effect → mode`, e.g. `section enters at 85% → lines rise from mask (stagger .06) → Replay`.

---

## 1. Motion tokens

```css
:root {
  --dur-instant: 100ms;  /* press feedback */
  --dur-fast: 180ms;     /* hover, toggles */
  --dur-base: 280ms;     /* small UI transitions */
  --dur-slow: 480ms;     /* panels, modals */
  --dur-reveal: 900ms;   /* scroll reveals */
  --ease-out: cubic-bezier(.22, 1, .36, 1);       /* "expo-ish" out: most reveals */
  --ease-in-out: cubic-bezier(.65, 0, .35, 1);    /* page/section transitions */
  --ease-spring: linear(0, .5 7%, .9 15%, 1.04 22%, 1.06 27%, 1.01 38%, .99 50%, 1); /* soft overshoot */
  --ease-snappy: cubic-bezier(.2, .9, .1, 1);     /* brutal/tech directions */
}
```
GSAP equivalents: `power3.out` / `expo.out` for reveals, `power2.inOut` for transitions,
`back.out(1.4)` / `elastic.out(1, .5)` for playful brands only.

**Motion personality per direction family:**
| Family | Feel | Typical values |
|---|---|---|
| Luxury, editorial, calm | Slow, smooth, no bounce, long fades and masks | 1.0–1.6 s, expo.out, small distances (20–40 px) |
| Corporate, clinical, SaaS | Quick, precise, functional | 0.4–0.7 s, power2/3.out, 24–48 px |
| Playful, kids, retro pop | Bouncy, overshoot, rotation, squash | 0.5–0.8 s, back/elastic, stickers that wobble |
| Tech, neon, brutal | Snappy, glitch, scramble, hard cuts | 0.2–0.5 s, steps(), scramble text, clip-path wipes |
| Cinematic, 3D, immersive | Scrubbed, camera-like, continuous | scrub 1–1.5, pinned chapters, no per-element pops |

---

## 2. Base reveal system (choose ONE implementation per project)

### 2.1 CSS scroll-driven (no JS, reversible by nature — preferred for L1)
```css
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    [data-reveal] {
      animation: reveal-in linear both, reveal-out linear both;
      animation-timeline: view(), view();
      animation-range: entry 0% cover 35%, exit 10% exit 100%;
    }
    [data-reveal="scale"] { animation-name: reveal-scale, reveal-out; }
  }
}
@keyframes reveal-in   { from { opacity: 0; translate: 0 64px; } }
@keyframes reveal-out  { to   { opacity: 0; translate: 0 -48px; } }
@keyframes reveal-scale { from { opacity: 0; scale: .9; } }
```
It is driven by scroll position, so it plays, rewinds and replays automatically. Browsers without
support simply show the content. Remove `reveal-out` (keep only reveal-in) for the Enter-reverse feel.

### 2.2 Vanilla IntersectionObserver (Replay mode, tiny, works everywhere)
```js
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduce) {
  document.documentElement.classList.add('motion');
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const el = e.target;
      if (e.isIntersecting) {
        el.classList.add('is-in');
      } else {
        el.classList.remove('is-in');
        // remember which side it left from, so it re-enters from the correct direction
        el.dataset.from = e.boundingClientRect.top < 0 ? 'above' : 'below';
      }
    }
  }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el)); // never unobserve
}
```
```css
.motion [data-reveal] {
  opacity: 0; transform: translateY(56px);
  transition: opacity var(--dur-reveal) var(--ease-out), transform var(--dur-reveal) var(--ease-out);
  transition-delay: calc(var(--i, 0) * 70ms);   /* stagger: style="--i:2" */
}
.motion [data-reveal][data-from="above"] { transform: translateY(-56px); }
.motion [data-reveal].is-in { opacity: 1; transform: none; }
```

### 2.3 GSAP ScrollTrigger (L1–L3, most control)
```js
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

const mm = gsap.matchMedia();
mm.add('(prefers-reduced-motion: no-preference)', () => {
  // Replay mode for many elements at once (batched = performant)
  gsap.set('[data-reveal]', { autoAlpha: 0, y: 56 });
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 88%',
    end: 'bottom 12%',
    onEnter:     (b) => gsap.to(b, { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.9, ease: 'expo.out', overwrite: true }),
    onLeave:     (b) => gsap.to(b, { autoAlpha: 0, y: -56, stagger: 0.04, duration: 0.6, overwrite: true }),
    onEnterBack: (b) => gsap.to(b, { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.9, ease: 'expo.out', overwrite: true }),
    onLeaveBack: (b) => gsap.to(b, { autoAlpha: 0, y: 56, stagger: 0.04, duration: 0.6, overwrite: true })
  });

  // Enter-reverse mode for a single element
  gsap.from('.stat', {
    y: 40, autoAlpha: 0, duration: 0.8, ease: 'power3.out',
    scrollTrigger: { trigger: '.stats', start: 'top 80%', toggleActions: 'play none none reverse' }
  });

  // Replay mode (in on both enters, out on both leaves) for a single element
  gsap.from('.quote', {
    scale: 0.92, autoAlpha: 0, duration: 1, ease: 'expo.out',
    scrollTrigger: { trigger: '.quote', start: 'top 85%', end: 'bottom 15%', toggleActions: 'play reverse play reverse' }
  });
});
window.addEventListener('load', () => ScrollTrigger.refresh());
```
`toggleActions` order is **onEnter, onLeave, onEnterBack, onLeaveBack**. `'play none none none'`
is the "only once" bug — never use it for scroll reveals.

GSAP (all plugins, including SplitText, ScrollSmoother, DrawSVG, MorphSVG, Flip) is free for
commercial use since v3.13 (gsap.com/pricing: "GSAP is now 100% free", thanks to Webflow).

### 2.4 Framer Motion / Motion for React
```jsx
<motion.div
  initial={{ opacity: 0, y: 56 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: false, amount: 0.2 }}   // once:false = replays both ways
  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
/>
```
For scrubbed effects: `const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
const y = useTransform(scrollYProgress, [0, 1], [80, -80]);`

---

## 3. Effect library (each one reversible)

Every snippet assumes GSAP + ScrollTrigger are registered and runs inside the reduced-motion
`matchMedia` block above. "Seen on" refers to Awwwards winners in `library/`.

### 3.1 Masked line reveal (headings) — Replay
```js
import { SplitText } from 'gsap/SplitText';
gsap.registerPlugin(SplitText);
document.querySelectorAll('[data-split]').forEach((h) => {
  const split = SplitText.create(h, { type: 'lines', mask: 'lines' });
  gsap.from(split.lines, {
    yPercent: 110, duration: 1, ease: 'expo.out', stagger: 0.08,
    scrollTrigger: { trigger: h, start: 'top 85%', end: 'bottom 10%', toggleActions: 'play reverse play reverse' }
  });
});
```

### 3.2 Words light up as you read (text highlight) — Scrub
```js
const words = SplitText.create('.manifesto', { type: 'words' }).words;
gsap.fromTo(words, { opacity: 0.15 }, {
  opacity: 1, stagger: 0.1, ease: 'none',
  scrollTrigger: { trigger: '.manifesto', start: 'top 75%', end: 'bottom 40%', scrub: true }
});
```

### 3.3 Parallax depth layers — Scrub
```js
gsap.utils.toArray('[data-speed]').forEach((el) => {
  const speed = parseFloat(el.dataset.speed); // e.g. -0.2 slower, 0.3 faster
  gsap.to(el, {
    yPercent: speed * 100, ease: 'none',
    scrollTrigger: { trigger: el.closest('section'), start: 'top bottom', end: 'bottom top', scrub: true }
  });
});
```

### 3.4 Image unmask + zoom-out — Scrub
```js
gsap.utils.toArray('.reveal-img').forEach((wrap) => {
  const img = wrap.querySelector('img');
  gsap.timeline({ scrollTrigger: { trigger: wrap, start: 'top 90%', end: 'top 30%', scrub: 1 } })
    .fromTo(wrap, { clipPath: 'inset(18% 12% 18% 12% round 24px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none' })
    .fromTo(img, { scale: 1.3 }, { scale: 1, ease: 'none' }, 0);
});
```

### 3.5 Hero zoom-through to fullscreen — Scrub + pin
```js
gsap.timeline({ scrollTrigger: { trigger: '.zoom-hero', start: 'top top', end: '+=150%', scrub: 1, pin: true } })
  .to('.zoom-hero .frame', { scale: () => innerWidth / document.querySelector('.zoom-hero .frame').offsetWidth, ease: 'none' })
  .to('.zoom-hero .title', { autoAlpha: 0, y: -80 }, 0);
```

### 3.6 Stacking cards (each card pins and the next slides over) — Scrub
```js
const cards = gsap.utils.toArray('.stack-card');
cards.forEach((card, i) => {
  if (i === cards.length - 1) return;
  gsap.to(card, {
    scale: 0.9, autoAlpha: 0.4, ease: 'none',
    scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top top', scrub: true }
  });
  ScrollTrigger.create({ trigger: card, start: 'top top', endTrigger: cards[cards.length - 1], end: 'top top', pin: true, pinSpacing: false });
});
```
CSS-only alternative: `.stack-card { position: sticky; top: 8vh; }` with increasing `top` per card.

### 3.7 Horizontal chapters — Scrub + pin
See `interactive-3d-motion.md` §3.1. Disable under 768 px (stack vertically).

### 3.8 Section colour change (the page "breathes" between moods) — Replay
```js
gsap.utils.toArray('[data-bg]').forEach((sec) => {
  ScrollTrigger.create({
    trigger: sec, start: 'top 55%', end: 'bottom 55%',
    onToggle: (self) => self.isActive && gsap.to('body', {
      backgroundColor: sec.dataset.bg, color: sec.dataset.ink || 'inherit', duration: 0.6, overwrite: 'auto'
    })
  });
});
```
Works scrolling up and down because `onToggle` fires on both entries.

### 3.9 Counters that count again — Replay
```js
gsap.utils.toArray('[data-count]').forEach((el) => {
  const end = parseFloat(el.dataset.count), obj = { v: 0 };
  const fmt = new Intl.NumberFormat(document.documentElement.lang || 'en');
  gsap.to(obj, {
    v: end, duration: 1.6, ease: 'power2.out',
    onUpdate: () => (el.textContent = fmt.format(Math.round(obj.v))),
    scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'restart none restart reverse' }
  });
});
```
Put the final number in the HTML so it's correct without JS.

### 3.10 SVG line draws itself — Scrub
```js
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
gsap.registerPlugin(DrawSVGPlugin);
gsap.from('.route path', { drawSVG: 0, ease: 'none',
  scrollTrigger: { trigger: '.route', start: 'top 70%', end: 'bottom 40%', scrub: true } });
```
No-plugin version: set `stroke-dasharray` and `stroke-dashoffset` to the path length and scrub the offset to 0.

### 3.11 Video or image-sequence scrub (product turns as you scroll) — Scrub + pin
```js
const video = document.querySelector('.scrub-video'); // encode with keyframes every frame: ffmpeg -g 1
video.pause();
const playhead = { t: 0 };
video.addEventListener('loadedmetadata', () => {
  gsap.to(playhead, {
    t: video.duration, ease: 'none',
    onUpdate: () => { video.currentTime = playhead.t; },
    scrollTrigger: { trigger: '.scrub-wrap', start: 'top top', end: '+=300%', scrub: 0.5, pin: true }
  });
});
```
For the smoothest result, draw an image sequence (WebP/AVIF frames) onto a `<canvas>` with the frame
index driven by scroll progress.

### 3.12 Sticky split (left text swaps as images scroll on the right) — Replay
CSS: `.split-left { position: sticky; top: 15vh; }`. JS: for each right-hand panel,
`ScrollTrigger.create({ trigger: panel, start: 'top center', end: 'bottom center', onToggle: s => s.isActive && setActive(i) })`.
`setActive` crossfades the matching left-hand text, so the text follows the scroll position either way.

### 3.13 Velocity skew / marquee that reacts to scroll speed — Scrub
```js
const skewTo = gsap.quickTo('.skew', 'skewY', { duration: 0.4, ease: 'power3' });
ScrollTrigger.create({ onUpdate: (self) => skewTo(gsap.utils.clamp(-8, 8, self.getVelocity() / -300)) });

const marquee = gsap.to('.marquee-track', { xPercent: -50, repeat: -1, duration: 20, ease: 'none' });
ScrollTrigger.create({ onUpdate: (self) => {
  gsap.to(marquee, { timeScale: self.direction * (1 + Math.abs(self.getVelocity() / 600)), duration: 0.3, overwrite: true });
} });
```
The marquee reverses direction when the user scrolls up — a classic award detail.

### 3.14 Scroll progress indicator — CSS only
```css
.progress { position: fixed; inset: 0 0 auto; height: 3px; background: var(--color-action);
  transform-origin: 0 50%; animation: grow linear both; animation-timeline: scroll(root); }
@keyframes grow { from { transform: scaleX(0); } }
```

### 3.15 Footer reveal (page lifts off a fixed footer) — reversible by layout
```css
main { position: relative; z-index: 1; background: var(--color-bg); margin-bottom: 100vh; }
footer { position: fixed; inset: auto 0 0; height: 100vh; z-index: 0; }
```
(Or `position: sticky; bottom: 0` on the footer inside a wrapper.) Pair with a scrubbed scale/opacity
on the footer content.

### 3.16 Text scramble / decode — Replay (tech, brutal directions)
Use GSAP `ScrambleTextPlugin` (`scrambleText: { text: el.dataset.text, chars: '01!<>-_\\/[]{}—=+*^?#' }`)
inside a ScrollTrigger with `toggleActions: 'restart none restart none'`.

### 3.17 Layout morph on filter (cards rearrange smoothly) — interaction
```js
import { Flip } from 'gsap/Flip';
gsap.registerPlugin(Flip);
function filterTo(category) {
  const state = Flip.getState('.grid-item');
  document.querySelectorAll('.grid-item').forEach((el) => el.hidden = category !== 'all' && el.dataset.cat !== category);
  Flip.from(state, { duration: 0.6, ease: 'power2.inOut', scale: true, absolute: true,
    onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, scale: 0.9 }, { autoAlpha: 1, scale: 1 }),
    onLeave: (els) => gsap.to(els, { autoAlpha: 0, scale: 0.9 }) });
}
```

### 3.18 Page transitions
- Multi-page sites: `@view-transition { navigation: auto; }` plus `view-transition-name` on shared
  elements (project image → case hero). Supported in Chromium and Safari; others just navigate.
- SPA: `document.startViewTransition(() => updateDOM())`, or Barba.js + GSAP for curtain/mask wipes.
- Keep transitions ≤ 800 ms; never block input for longer.

---

## 4. Pointer & hover effects (pair them with keyboard/touch equivalents)

| Effect | How | Notes |
|---|---|---|
| Magnetic button | `gsap.quickTo(btn, 'x'/'y')` toward pointer within the button's bounds; reset on leave | Desktop only (`(hover: hover) and (pointer: fine)`) |
| 3D tilt card | `rotateX/rotateY` ±6–10° from pointer position, `transform-style: preserve-3d`, shine gradient follows pointer | Reset on leave; disable on touch |
| Cursor follower with label | Fixed div moved by `quickTo`; grows and shows "View"/"Drag"/"Play" over targets | Keep the native cursor visible or ensure focus states |
| Hover image preview on list rows | Image follows the cursor over a case/index list, swapping per row | Also show the image inline on mobile |
| Image hover distortion | WebGL plane with a displacement/ripple shader (OGL/Three) or CSS `filter: url(#turbulence)` | Lazy-load; static fallback |
| Variable-font hover | Animate `font-variation-settings` (wght/wdth) by pointer distance | Cheap and striking for type-led directions |
| Spotlight / reveal mask | `mask-image: radial-gradient(circle at var(--x) var(--y), #000 0 120px, transparent 160px)` | Reveal hidden layer under the cursor |
| Physics toys | Matter.js / Rapier for draggable stickers, letters, cards | Provide a "reset" and keyboard alternative |

---

## 5. Smooth scroll setup (Lenis + ScrollTrigger)
```js
import Lenis from 'lenis';
const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);
```
Skip Lenis when `prefers-reduced-motion: reduce`. Anchor links: `lenis.scrollTo('#id')`.

---

## 6. Motion QA checklist
- [ ] Scroll down through the page, then **all the way back up, then down again**: every animation
      rewinds or replays; nothing stays half-hidden or stuck invisible.
- [ ] Fast flick-scroll: no elements left at opacity 0 (use `overwrite: true` / `'auto'`).
- [ ] Resize the window and reload mid-page: pins and triggers are in the right place (refresh works).
- [ ] With reduced motion on: all content visible, no parallax/scrub/hijack, fades ≤ 200 ms at most.
- [ ] JS disabled: page fully readable.
- [ ] 60 fps on a mid-range laptop; no layout thrash (only transform/opacity animate).
- [ ] Mobile: no horizontal scroll hijack, pins shortened, touch scroll native.
- [ ] Every hover effect has a focus/touch equivalent.
