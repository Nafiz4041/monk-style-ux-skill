# Monk-Style UX

A UI/UX design skill for AI assistants. It makes Claude, ChatGPT or any other AI tool design like a
senior designer and art director at a top product studio. Each project gets its own look,
chosen to fit the brand, and every design is built to convert.

**Version 2** is built from a study of about **1,390 published works by 18 studios**:

- **Bangladesh:** Design Monks, Musemind, Dcastalia, Digitomark, Orizon, FocoTik and Notionhive.
- **International:** Halo Lab, Ramotion, Cuberto, Shakuro, Outcrowd, Fireart, Tubik, Zajno, Dipa Inhouse, Fantasy and Ofspace.

The main lesson from that study: great studios have no house style. A pharma site, a luxury
tower, a Gen Z brand and a baby store each get a completely different look.

> **Unofficial.** This project is not made, endorsed or maintained by Design Monks or any studio
> named here. Their names, logos and work belong to them and their clients. The skill describes
> styles in its own words and tells the AI to create original designs, never copies of their work.

## What's new in v2

Version 1 copied one agency's look, so every design came out the same: purple accent, Inter,
floating cards over a photo, and a giant footer wordmark. Version 2 fixes that:

- **21 style directions**, for example:
  - Swiss Editorial, Quiet Luxury Serif, Cinematic Dark and Soft Clinical
  - Bold Colour-Block, Scrapbook Pop, Kids Rounded and Dark Tech Neon
  - Abstract 3D, Clean Product UI, Nature-Photo, Editorial Magazine and Retro Poster
  - Industrial, Corporate, Warm Craft, Sport and Sculptural 3D
  - Illustrated, Neo-Brutal and the original Design Monks direction

  Each comes with palettes, free fonts, layout, imagery, motion and signature moves.
- **16 hero layouts** and a library of section patterns, so pages don't share one structure.
- **An industry playbook** that maps 36 industries to suitable directions, plus notes for the
  Bangladesh market (Bangla fonts, bKash/Nagad, conglomerate websites).
- **A required Direction Card** that the AI writes before designing anything.
- **Anti-sameness rules:** banned defaults, a "sameness test", and a rule that each new design in the
  same chat must change at least 4 of 8 style axes.

## What it does

When you ask for a landing page, website, dashboard, mobile app, design system, UX audit or case
study, the AI will:

1. **Start from the business goal.** It writes a short brief covering the user, the metric, the price
   tier and 3 brand adjectives.
2. **Shortlist and choose a direction.** It picks 2–3 suitable directions for the industry, chooses
   one and explains why.
3. **Write a Direction Card:** palette, fonts, shapes, imagery, hero layout, sections, signature move,
   and what to avoid.
4. **Define tokens, then build** responsive screens with every state.
5. **Check its work:** it runs the sameness test plus a conversion and accessibility checklist, and
   suggests A/B tests.

## What's inside

```
skills/monk-style-ux/
  SKILL.md                          process, Direction Card, anti-sameness rules, checklist
  references/style-directions.md    21 art directions with palettes, fonts, layout, imagery
  references/industry-playbook.md   36 industries → which directions fit; Bangladesh notes
  references/layout-archetypes.md   16 hero layouts, section patterns, page rhythm, grids
  references/agency-studies.md      notes on all 18 studios (~1,390 works)
  references/page-blueprints.md     content order for pages and apps
  references/design-monks-style.md  the Design Monks direction in depth
  references/portfolio-catalog.md   all 67 Design Monks Behance projects
  references/ux-audit.md            audit format, heuristics, common SaaS / mobile mistakes
  references/case-study.md          Behance-style case-study and brand-identity templates
  references/sources.md             links to every portfolio studied
chatgpt/instructions.md             condensed instructions for a Custom GPT (under 8,000 characters)
dist/monk-style-ux.zip             ready-to-upload Claude skill
dist/monk-style-ux-full.md         everything in one Markdown file, for any other tool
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
3. Under **Knowledge**, upload every `.md` file from
   [`skills/monk-style-ux/references/`](skills/monk-style-ux/references/) (11 files). The most
   important are `style-directions.md`, `industry-playbook.md` and `layout-archetypes.md`.
4. Turn on **Code Interpreter** if you want it to produce downloadable HTML files.

For a **ChatGPT Project** instead, paste `chatgpt/instructions.md` into the project's instructions
and add the same files.

### Gemini, Cursor, Windsurf, Copilot and other tools

Use [`dist/monk-style-ux-full.md`](dist/monk-style-ux-full.md), the whole skill in one file:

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
- "Audit this onboarding flow and redesign the worst screen."
- "Design it in the Design Monks style." (forces direction #21)

## Rebuild the bundles

After editing anything under `skills/`, regenerate `dist/` with:

```powershell
powershell -ExecutionPolicy Bypass -File scripts\build.ps1
```

## License

[MIT](LICENSE) for the text of this skill. It grants no rights to the work, names or trademarks of
Design Monks or any other studio named here.
