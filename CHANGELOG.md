# Changelog

## 4.0.0 · 21 December 2026

Merges a reviewed v4 draft into v3. Every suggestion in the draft was tested first, as listed in
`skills/monk-style-ux/references/sources.md`.

### Added
- **Task router in SKILL.md.** Requests are sorted into explain/critique, fix, feature, redesign, new
  build and motion/3D, each with its own playbook. Approvals are preserved and mixed feedback is
  handled item by item.
- **New references:**
  - `revision.md`, `direction.md`, `implementation.md`, `build-examples.md`
  - `verification.md`, `evaluations.md`
  - `atlas-2026.md` (24 approaches), `fieldwork-2026.md` (42 links, all checked live)
  - `spatial.md`, `starter.md`
- **Lumen 3D example** (`assets/product-story/`, `demo/Lumen.html`). It includes an original GLB, a
  viewer, a reversible scroll pose, controls, a fallback and tests. `npm test` passes, and the build is
  byte-identical to the shipped demo.
- **Direction #35 Creator's Desk, hero H26, and education/academy notes,** from a live study of
  mzacademybd.com. Tested demo: `demo/creators-desk.html`.
- **`scripts/find_references.mjs`,** an offline library search in Node. The `.py` version is kept for
  ChatGPT's code interpreter.
- **Honesty rules.** No invented slogans, reviews, prices or metrics. Every check is reported as pass,
  fail or unverified, and a self-score never overrides a failed check.
- **Motion Contract rules 9–10.** State changes never replay on scroll. Every effect is recorded, with
  one controller per property.
- `agents/openai.yaml` for Codex-style agents. `CHANGELOG.md`.

### Changed
- Variety rules and the ban list apply to **new** designs. Revisions change only what was asked.
- Brand contrast fixes now try an approved colour pair first, then change lightness only, never hue.
- Section patterns may repeat when that helps comparison.
- The description and manifests are updated, and the build covers the new files and demos.

### Kept from v3 (the draft had changed these)
- Scroll reveals still replay in both directions. The draft allowed them to "settle once".
- The 3D build recipes in `interactive-3d-motion.md`, which the draft had deleted.
- The note that GSAP is free. gsap.com/pricing confirms that it is.
- The skill name `monk-style-ux`, so existing installs update in place. The draft renamed it to `-v4`.
- The PowerShell build (`scripts/build.ps1`). The draft's `build.py` needs Python, which is not on
  every Windows PC.

## 3.0.0 · 20 December 2026
Business-type detector, Brand Lock, a library of 2,794 Awwwards winners and 1,368 studio samples by
industry and style, the bidirectional Motion Contract, 34 directions, 25 heroes, and UX/UI theory.

## 2.1.0
Immersive 3D and interactive web, immersion levels L0–L4.

## 2.0.0
21 style directions from 18 studios.

## 1.0.0
Design Monks direction.
