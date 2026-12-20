# Monk-Style UX

A UI/UX design skill for AI assistants. It makes Claude, ChatGPT or any other AI tool design like a
senior designer and art director at a top product studio. Each project gets its own look,
chosen to fit the brand, and every design is built to convert.

**Version 4** adds task routing (a fix stays a fix), honest evidence-based QA, 24 contemporary 2026
approaches, a tested scroll-linked 3D example and a new **Creator's Desk** direction. It is built on a
large study, with everything classified by **business type** and **style**:

- **2,794 award-winning websites** from Awwwards (Sites of the Day, Month and Year, Developer
  Awards and Honorable Mentions, mostly 2023–2026). For each one: business type, style, palette,
  jury score, highlighted interactions, technologies, URL and description.
- **1,368 portfolio projects by 18 studios** on Behance and Dribbble:
  - **Bangladesh:** Design Monks, Musemind, Dcastalia, Digitomark, Orizon, FocoTik and Notionhive.
  - **International:** Halo Lab, Ramotion, Cuberto, Shakuro, Outcrowd, Fireart, Tubik, Zajno, Dipa Inhouse, Fantasy and Ofspace.
- **The UX/UI canon**, summarised in its own words: Krug, Norman, Cooper, Garrett, Refactoring UI,
  Laws of UX, Nielsen heuristics, Bringhurst, Lupton, Albers, Müller-Brockmann, Cialdini, Kahneman,
  Baymard-style e-commerce research, WCAG 2.2 and more.

> **Unofficial.** This project is not made, endorsed or maintained by Design Monks, Awwwards or any
> studio named here. Their names, logos and work belong to them and their clients. The skill describes
> styles in its own words and tells the AI to create original designs, never copies of their work.

## What's new in v4

v4 merges a reviewed v4 draft with v3. Every suggestion in the draft was tested before it went in (see
`references/sources.md`), and a new live site study was added.

- **Task router.** The AI first decides what kind of request it has: explain/critique, small fix, new
  feature, redesign, new build, or motion/3D. Each gets its own playbook, so a small fix no longer
  turns into a full redesign. Approved heroes, fonts and photos stay as they are.
- **Honest QA.** Every check is reported as pass, fail or unverified, and a self-score can never hide a
  broken control. The AI may not invent slogans, reviews, clients, prices or metrics
  (`verification.md`, `evaluations.md` with 10 regression briefs).
- **Feedback playbook** (`revision.md`). It covers what "make it premium / clean / 2026" or "I want
  motion" really ask for, and the common overreactions to avoid.
- **Art direction to build** (`direction.md`). Compare two compositions with the same real content,
  then commit to the first read, the mobile crop and one detail that only this brand could have.
- **24 contemporary approaches** (`atlas-2026.md`): 8 minimal, 8 expressive and 8 spatial, with
  pairings. They come with 42 checked 2026 research links (`fieldwork-2026.md`).
- **Working UI recipes** (`implementation.md`, `build-examples.md`):
  - storefront quantities (typed numbers, +/−, zero removes)
  - product configurators
  - a canvas artwork editor
  - dashboards, forms and AI tools
- **Scroll-linked 3D that really reverses** (`spatial.md`, `starter.md`, `assets/product-story/`).
  Lumen is an original lamp model with a viewer, finish switch, separate/assemble, keyboard controls
  and a WebGL fallback. Its tests pass, and scrolling back returns the lamp to the identical pose. Open
  [`demo/Lumen.html`](demo/Lumen.html) to try it.
- **New direction #35 Creator's Desk + hero H26.** This comes from a live study of mzacademybd.com:
  - tactile stationery on a dark grainy background
  - ID-badge alumni cards, a spiral-notebook outcomes block and taped course cards
  - a ticket-stub comparison, a notepad form, and stickers inside the headline
  - an original demo, [`demo/creators-desk.html`](demo/creators-desk.html), with a fictional brand
- **Local search:** run `node scripts/find_references.mjs "fashion print" --style minimal` from the
  skill folder. It searches the 4,162 references in 0.2 s. A Python version is included too.
- **Kept from v3 on purpose:** scroll animations still replay both ways (the draft had allowed
  "once"), the 3D build recipes stay, and so do the variety rules for new designs.

## What's new in v3

Version 2 still came out too generic, ignored brand colours, and its scroll animations played only
once. Version 3 fixes each of those:

- **Business-type detector.** The AI first works out what kind of business it is designing for:
  34 types, from fashion, beauty and restaurants to SaaS, fintech, hospitals, real estate and
  government. Each type comes with its conversion goal, must-have pages, trust signals, UX priorities
  and the styles that suit it.
- **A reference library sorted by business type and style.** Every site and sample studied is
  classified into 34 business-type files and 11 style files (minimal, retro,
  typographic, illustrated, colourful, 3D, experimental, cinematic, scroll storytelling, motion,
  dark). Each file shows what the winners in that group actually do: style mix, dark vs light,
  technologies, the most-highlighted interactions and frequent colours. The AI must pick 3–5
  references from *different* style clusters, so two clinics or two cafés never get the same look.
- **Brand Lock.** When you give a logo, colours, fonts, a brand guide or an existing website, every
  colour and font in the design must trace back to your brand. Contrast fixes may change lightness
  only, never hue. It includes:
  - a snippet that extracts colours and fonts from a live site
  - OKLCH tonal ramps built from the brand colours
  - free substitutes for paid brand fonts
  - a Brand Token Map and a final verification check
- **Concept engine.** Every design starts from a one-sentence big idea, found through 10 methods:
  product metaphor, material, place, era, interface-as-product and more. It also adds:
  - a variety system
  - a 10-point "generic design" detector
  - a self-score on the Awwwards jury criteria (Design 40%, Usability 30%, Creativity 20%, Content 10%)
- **Motion that replays both ways.** A Motion Contract bans "animate once". Every scroll animation is
  either scrubbed to the scroll position or replays when you scroll back up and down. It comes with:
  - a reusable reveal system (CSS scroll-driven, vanilla JS, GSAP and Framer Motion versions)
  - 18 reversible scroll effects
  - pointer effects
  - motion tokens and a motion QA checklist
- **12 new style directions (34 in total):**
  - Ultra-Minimal Gallery
  - Japanese Calm
  - Bauhaus
  - Art Deco
  - Memphis / 80s Pop
  - 70s Groovy
  - Retro-Futurist Chrome
  - Desktop OS
  - Raw Brutalist Web
  - Kinetic Typography
  - Dark Luxury Noir
  - Maximalist Collage
- **6 new hero layouts** (25 in total).
- **UX & UI theory files:**
  - `ux-foundations.md` covers books, psychology laws, heuristics, IA, content, forms, interaction,
    ethical CRO, e-commerce, SaaS, mobile, WCAG 2.2, performance and testing.
  - `ui-craft.md` covers hierarchy, type scales, a free-font shortlist by genre (including Bangla),
    OKLCH colour, grids, depth, components, imagery, tokens and a polish checklist.

Earlier versions added the 3D/interactive layer (v2.1: immersion levels L0–L4, Three.js/R3F/Spline
recipes) and the multi-studio style directions (v2).

## What it does

When you ask for a website, app, dashboard, design system, UX audit or case study, the AI will:

0. **Identify the task:** critique, fix, feature, redesign, new build or 3D, and follow that playbook.
1. **Profile the business:** its type, model, audience, conversion and trust needs.
2. **Lock the brand:** colours, fonts, logo and voice (or create a distinctive new brand).
3. **Scan the library:** 3–5 award-winning references for that business type, from different styles.
4. **Find the big idea:** three concepts (safe, distinctive, bold), then recommend one.
5. **Write a Direction Card:** style direction, palette from the brand, type, hero, sections,
   signature moment, immersion level, and each motion as trigger → effect → mode.
6. **Build it:** a UX structure justified by UX laws, tokens, responsive screens with every state,
   and reversible motion.
7. **Check it:** generic detector, brand verification, motion QA (scroll down, up, down), accessibility,
   regressions, and an honest pass / fail / unverified report.

## What's inside

```
skills/monk-style-ux/
  SKILL.md                              the process, Direction Card, rules and checklist
  references/business-types.md          business-type detector + 34 business playbooks + BD notes
  references/brand-fidelity.md          Brand Lock protocol, extraction, OKLCH ramps, font substitutes
  references/concept-engine.md          big ideas, variety rules, generic detector, jury self-score
  references/style-directions.md        35 art directions (palettes, fonts, layout, motion, signature)
  references/atlas-2026.md              24 contemporary approaches (minimal, expressive, spatial)
  references/direction.md               turning a direction into a buildable composition
  references/revision.md                feedback and revisions: what users mean, what to protect
  references/layout-archetypes.md       26 hero layouts, section patterns, rhythm, grids
  references/motion-library.md          Motion Contract, reveal system, 18 reversible effects, motion QA
  references/interactive-3d-motion.md   3D / WebGL / immersive levels L0–L4 and recipes
  references/spatial.md                 3D implementation: reversible scroll pose, controls, cleanup
  references/starter.md                 how to run and adapt the Lumen 3D example
  references/implementation.md          storefront, configurator, editor, dashboard, form recipes
  references/build-examples.md          three worked builds with code and tests
  references/verification.md            evidence before delivery (pass / fail / unverified)
  references/evaluations.md             10 regression briefs to test the skill
  references/fieldwork-2026.md          42 checked 2026 case studies and technical links
  references/ux-foundations.md          UX theory: canon, laws, heuristics, forms, CRO, WCAG 2.2…
  references/ui-craft.md                visual theory: type, colour, grid, depth, components, polish
  references/page-blueprints.md         content order for common pages
  references/agency-studies.md          notes on the 18 studios
  references/design-monks-style.md      the Design Monks direction in depth
  references/portfolio-catalog.md       all Design Monks Behance projects
  references/ux-audit.md                audit format
  references/case-study.md              Behance-style case-study templates
  references/sources.md                 where all the research came from
  references/library/index.md           library index
  references/library/<type>.md          34 business-type files of award sites + studio samples
  references/library/styles/<style>.md  11 style files
  references/library/data/*.csv         every site and sample with its classification
  scripts/find_references.mjs (.py)     offline keyword search of the library
  assets/product-story/                 Lumen: GLB, viewer, reversible pose, tests (npm test / build)
  agents/openai.yaml                    display metadata for Codex-style agents
demo/Lumen.html                         built 3D example (works offline)
demo/creators-desk.html                 direction #35 demo (fictional brand)
CHANGELOG.md                            version history
chatgpt/instructions.md                 Custom GPT instructions (under 8,000 characters)
dist/                                   ready-made bundles (see Install)
```

## Install

### Claude Code (plugin, recommended)

Run these inside Claude Code:

```
/plugin marketplace add Nafiz4041/monk-style-ux-skill
/plugin install monk-style-ux@monk-style-ux
```

### Claude Code (manual)

Copy the skill folder into your personal skills folder:

```bash
git clone https://github.com/Nafiz4041/monk-style-ux-skill
cp -r monk-style-ux-skill/skills/monk-style-ux ~/.claude/skills/
```

On Windows PowerShell:

```powershell
git clone https://github.com/Nafiz4041/monk-style-ux-skill
Copy-Item -Recurse monk-style-ux-skill\skills\monk-style-ux $HOME\.claude\skills\
```

To share it with a team through a project, copy it into the project's `.claude/skills/` folder instead.

### Claude.ai and Claude Desktop

1. Download [`dist/monk-style-ux.zip`](dist/monk-style-ux.zip) or take it from the
   [latest release](https://github.com/Nafiz4041/monk-style-ux-skill/releases/latest).
2. Open **Settings → Capabilities → Skills**. Skills must be enabled for your plan or organisation.
3. Choose **Upload skill** and pick the zip.

### ChatGPT (Custom GPT)

1. Go to **Explore GPTs → Create → Configure**.
2. Paste the contents of [`chatgpt/instructions.md`](chatgpt/instructions.md) into **Instructions**.
3. Under **Knowledge**, upload `dist/monk-style-ux-full.md` and `dist/monk-style-ux-library.md`
   (optionally also `dist/awwwards-winners.csv` and `dist/studio-samples.csv`), or take them from the
   [latest release](https://github.com/Nafiz4041/monk-style-ux-skill/releases/latest).
4. Turn on **Code Interpreter** if you want it to produce downloadable HTML files.

For a **ChatGPT Project** instead, paste `chatgpt/instructions.md` into the project's instructions
and add the same files.

### Gemini, Cursor, Windsurf, Copilot and other tools

Use [`dist/monk-style-ux-full.md`](dist/monk-style-ux-full.md), the skill and all theory in one file.
Add [`dist/monk-style-ux-library.md`](dist/monk-style-ux-library.md) as well when the tool accepts
large files (it holds the award-winning references):

| Tool | Where to put it |
|---|---|
| Gemini | Create a **Gem** and paste the file into its instructions, or attach it as a file |
| Cursor | Save it as `.cursor/rules/monk-style-ux.md` in your project |
| Windsurf, Cline and others | Add it as a project rule or to the tool's custom instructions |
| GitHub Copilot | Add it to `.github/copilot-instructions.md` |
| Agents that read `AGENTS.md` | Paste it into that file |
| Any chat AI | Attach the file and say "Follow this skill for the rest of the conversation" |

## Use it

You don't have to name the skill: any design request triggers it in Claude.

- "Design a website for a luxury apartment project in Gulshan."
- "Landing page for a Gen Z snack brand: make it loud."
- "Give me 3 different directions for a pharma company homepage."
- "Build a SaaS dashboard for a logistics company in React + Tailwind."
- "Redesign this, but it must look nothing like the last one."
- "Make an immersive 3D landing page for our new drone: the model should turn as I scroll."
- "Portfolio site with a cursor-reactive hero and horizontal project chapters."
- "Audit this onboarding flow and redesign the worst screen."
- "Here is our logo and brand guide: design our new homepage." (Brand Lock)
- "Café website, retro 70s feel, and make the animations replay when I scroll back up."
- "Minimal portfolio for an architecture firm, award-winning level."
- "Keep our hero exactly. People miss the ready-made shirts on Home and Products. Fix only that."
- "Why did you remove the quote button from the first screen?" (it explains, it doesn't redesign)
- "Course academy site in the Creator's Desk style, with our brand colour."
- "Use this GLB: show its layers on scroll, two finishes, and buttons to inspect parts."
- "What kind of business is this, and what must its website have?" (business profile only)
- "Design it in the Design Monks style." (forces direction #21)

## Rebuild the bundles

After editing anything under `skills/`, regenerate `dist/` with:

```powershell
powershell -ExecutionPolicy Bypass -File scripts\build.ps1
```

## License

[MIT](LICENSE) for the text of this skill. It grants no rights to the work, names or trademarks of
Design Monks, Awwwards or any other studio or site named here. The
library lists public award pages and portfolio titles with links; it contains no images or copied text
from those sites beyond short factual descriptions.
