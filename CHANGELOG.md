# Changelog

## 4.3.1 · 25 December 2026

The owner asked: "will every website now be a storyboard?" It should not, and a few lines could have pushed it that way.

### Changed
- New first principle in `SKILL.md`: a scroll story is a choice, never the default.
- `client-eye.md`: rules 3, 14 and 21 are marked *Story sites only*.
- `scenario-to-site.md`: pick the kind of site first; the 3D level is a ceiling, not a target; a storyboard only for a story.
- `site-types.md`: no kind is the default, and at most one scroll story in a shortlist.
- `live-story-craft.md` and `living-pictures.md` say at the top when not to use them.

### Added
- Evaluation brief 19: three ordinary businesses that must come out as three different sites, none of them a story.

## 4.3.0 · 25 December 2026

What two shops and many rounds of client notes taught, written down after the owner approved both.

### Added
- **`live-story-craft.md`:** order of work (idea in words, one scene, then the rest), a liquid that looks like one, wind in a photograph, living things that answer, sound tied to its source, a first pass without
  freezes, a button that plays the story, a shelf with counters, and the pages after the story.
- **`scripts/first_scroll.mjs`:** scrolls a fresh browser through a page twice and back, and names every place where it stops. On an earlier build of a real shop it found a 916 ms freeze that a second pass hides.
- **Threepot** (`assets/story-parts/`, `demo/Threepot.html`): the parts, working, in one file without libraries.
- **`client-eye.md` rules 17 to 22:** touch, quantity, first pass, no bent photographs, the same world after the story, one effect for the whole family.
- `revision.md`: four more kinds of feedback, looking at every page before a redesign, and agreeing before building. `verification.md`: the 1536 × 730 laptop window, the sideways phone, and when to run a failed check again.
- Evaluation briefs 17 and 18.

### Changed
- A pre-rendered film is now the last choice for food and drink, not the first. Photographs with live parts come before it.
- Sound rule: a sound needs its source on the screen, and birds or insects made by code are out.

## 4.2.0 · 24 December 2026

From a close study of *Below* by Design Monks Lab, tested on two original pages before it was written down.

### Added
- **`living-pictures.md`:** realistic pictures moved by light code, as the third way next to live 3D and a rendered film. Covers the
  concept, smoothness, crispness, bending and lighting a cut-out, joining scenes, interface details, costs and build order.
- **Direction #36 Living-Photograph Journey.**
- **`site-types.md` and a visual chooser** (`assets/site-types/`, `demo/Choose.html`): twelve named kinds of website. For a new site the skill picks the three or four
  that fit, shows them as moving previews with the client's own name in them, recommends one and waits for the choice.
- **`client-eye.md`:** sixteen rules for every site, from two real client reviews of a page that had passed all automatic checks.
- **Ghuriwala example** (`assets/living-picture/ghuriwala/`, `demo/Ghuriwala.html`): a kite shop. The kite climbs on its string, the shop shelf turns out to be
  inside a painted van, and the kite flies over a realistic Dhaka to the shop's five branches. Sound, five kite designs, 6 MB, no libraries.
- **`living-pictures.md` §11–§15:** the shop that turns out to be somewhere, a map from NASA measurements, pictures from image tools, faults to check for,
  joining scenes on one shared detail, and sound that follows the scroll.
- **One-picture starter** (`assets/living-picture/index.html`), 32 KB.
- Evaluation briefs 13 to 16 and a live-visit note.

### Fixed
- An early draft said a story must move the way the page scrolls. Wrong: a kite rises. The subject keeps its own truth and the camera follows.
- `site_qa.mjs` reported a loaded font as missing when only its bold weight or only its Bangla letters were used.
- `site_qa.mjs` closes when it is done. An open browser connection could keep it waiting for ever.
- `site_qa.mjs` no longer calls a transparent headline that is painted on a canvas a contrast failure; it asks you to look.

## 4.1.0 · 23 December 2026

The skill was used on a one-line scenario ("a houseboat stay in Bangladesh, make people book it") to
build a complete site. Wherever it gave no help or bad help, it was changed.

### Added
- **`scenario-to-site.md`:** from one sentence to a finished site. Reality check, which part must work and
  how much 3D for 12 kinds of site, build order, proof.
- **`scene-craft.md`:** how to make real-time 3D look designed without models or an artist.
- **`scene-craft.md` §0:** when live 3D is the wrong choice (food, cosmetics, products) and a pre-rendered film
  is right, and why smoothness must be measured in a visible window.
- **`scripts/site_qa.mjs`:** opens a page in Chrome or Edge, scrolls down and back up, finds animations that
  play only once, measures contrast on painted pixels, checks names, targets, anchors and fonts, then repeats with reduced motion and without
  JavaScript. Node 22+, no packages.
- **Kuasha example** (`assets/scroll-world/`, `demo/Kuasha.html`): seven 3D scenes on one scroll, a month
  slider that drains the sea, a booking flow, tests, fallback stills rendered from the scene.
- Evaluation briefs 11 and 12 (12 checks that the skill does *not* reach for 3D). Seven live site visits.

### Fixed
- `page-blueprints.md` still recommended things the skill bans: a label above the headline, floating
  cards, "★ 4.9 · 10k+ users", a giant footer wordmark. It is now a list of visitor questions.
- The Three.js sketch in `interactive-3d-motion.md` now says what it leaves out (fallbacks, reduced motion).
- `site_qa.mjs` no longer reports text inside closed `<details>` or screen-reader-only text as low contrast.
- New bans: "Enter" gates and loading screens before content, dead demo forms, a label above every heading.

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
