# Evidence before delivery

Use **pass**, **fail**, **unverified** and **not applicable**. Record the scope, method and observation. Fix failures affecting the primary task and repeat the check. A requested partial delivery can still be useful if remaining limitations are explicit.

## Run the tool first

```sh
node scripts/site_qa.mjs <file.html or URL> --out qa --at "#pricing,#form"
```
Needs Node 22+ and Chrome, Edge or Chromium; no packages. It saves screenshots at three widths and reports:
same layout scrolling down and up, scroll animations that play only once, contrast on painted pixels (photos and canvas included), sideways
scrolling, names, targets, anchors, images, fonts, console errors, reduced motion and no JavaScript.
It doesn't click, doesn't judge beauty and doesn't replace a screen reader or a real phone. If it can't
run, mark those checks **unverified**. Text that is mid-fade is skipped, so add stops with `--at`
where each block is at rest. On a slow or busy computer raise `--settle`.
If a 3D scene starts after the first paint, pass `--ready` with an expression that is true once it's live,
or you will test the still instead of the scene.

**The first pass, separately.** `site_qa.mjs` measures a page that is already warm. For anything with a canvas, many large pictures or sound:

```sh
node scripts/first_scroll.mjs <file.html or URL> --ready "window.ready"      # 1536x730 at 125%, under a minute
```
It scrolls a fresh browser through the page twice and back, and lists every pause with the heading that was on the screen. A freeze on the first pass only
means that something is prepared when it is first seen; the cure is in `live-story-craft.md` §6. Run it alone: a busy computer also makes pauses.

**When a check fails once,** run that size again by itself before changing the page. Several browsers at once can leave the first stop still loading. If it fails again, it is real.

## Visual review

1. Inspect the actual rendered page at a narrow phone, a tablet or intermediate width, and a desktop. Example test widths are 360, 768 and 1440 CSS pixels, plus **1536 × 730** (an ordinary laptop at 125% scaling: wide and low) and a phone held sideways (844 × 390), where floating buttons like to cover the last real one. Also check the smallest supported size, both sides of a real breakpoint, 200% zoom and long content. If only one size was rendered identify it.
2. At thumbnail scale or with a quick glance, name the focal element. Compare with the intended order. Check that an overlay does not bury the subject, competing CTA or message. Evaluate open space as a shape. Compare starting and revised images with the same viewport and data.
3. At full size inspect typeface loading, weight, optical alignment, wraps, baseline, spacing, photo crop, focus ring, sticky overlap, visual grouping and legibility. Check the top, a transition between sections, a dense inner screen and the last action. A specific example is more useful than “looks modern”.
4. Ask if the first view could identify this client without the logo. If the answer is no, improve the evidence, copy or visual idea. Avoid adding decoration as a reflex.
5. If a user study is feasible, briefly show the page to someone unfamiliar with the project. Ask what the company does and where they would click. Record only real answers. A model's own prediction remains a hypothesis.

## Functional and accessibility review

- Press everything that looks pressable, with real clicks and taps, at the client's window size. Try the largest order on the narrowest phone.
- Run the primary journey from its true entry point. Test alternate entry, return, refresh, back, empty, error, recovery and repeat. Check data preservation, invalid input, keyboard-only operation, Escape behavior and restored focus. Test both the narrow and wide navigation.
- Confirm semantic order, descriptive controls, labels associated with fields, visible focus, meaningful alternative text, color-independent states, readable errors and named status updates. Never announce every scroll frame.
- For WCAG 2.2 AA, aim for 4.5:1 for normal text, 3:1 for qualifying large text and 3:1 for necessary non-text distinctions. Account for applicable exceptions. Target Size (Minimum) uses 24 CSS pixels with spacing and other exceptions. Prefer larger practical touch targets around 44–48 pixels. Avoid sticky UI obscuring focus.
- Provide click/tap alternatives to dragging and full keyboard operation. Respect reduced-motion preferences. Give relevant moving content pause, stop or hide controls. Disabling interaction-triggered motion under WCAG 2.3.3 is AAA. Treat it as a design preference even for AA projects.
- For a site audit describe severity, URL, trigger, observed result, desired behavior, consequence and retest. A screenshot cannot establish that a button works. Automated scans alone cannot establish conformance.

## Performance and motion

- Review startup and ordinary navigation with media delayed. Reserve image and canvas dimensions. Inspect hot loops, CPU and GPU load while idle and after repeated navigation. Compare low and high density screens. A desktop emulation is incomplete evidence of real device performance.
- Use field data at the 75th percentile by device group when reporting Core Web Vitals. Good targets are LCP at most 2.5 s, INP at most 200 ms and CLS at most 0.1. Label lab runs and estimates separately. Measure only with available tools.
- For each scene test top, 25%, midpoint, 75%, end, reverse, page reload halfway, large jump, resize, pointer cancel, two taps, keyboard, reduced motion, failed model, GPU unavailable and navigation away. Check memory after re-entry. Test lack of JavaScript when a fallback is promised.
- Protected operations must not be triggered by QA. Use sample data and stop before a real purchase, external submission or other consequential action without authorization.

## Sample record

| Check | Method | Observation | Result |
| --- | --- | --- | --- |
| Multi-size quantity | Unit test | M2 + L3, then M0, leaves L3 | Pass for logic |
| Mobile crop | No render tool available | No visual evidence | Unverified |
| Touch model rotation | Desktop pointer only | Actual touch and native page scroll still need testing | Unverified |

These are sample labels. Replace them with actual observations. Never turn a screen you could not render into a passing grade. Provide a compact user-facing summary with important limitations and keep detailed notes only where useful.

## The last look is the client's

A page can pass every check above and still be sent back. After the script, open the page at the client's window size and go through the table in
`client-eye.md`. Record it as "looked at by me", never as "approved".
