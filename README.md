# Monk-Style UX

A UI/UX design skill for AI assistants. It makes Claude, ChatGPT or any other AI tool design like a
senior designer at a results-driven product studio: editorial, premium, built to convert.

The style is studied from the public portfolio of the agency **Design Monks**: all 67 Behance
projects, their recent Dribbble shots and their YouTube tutorials.

> **Unofficial.** This project is not made, endorsed or maintained by Design Monks. Their name, logos
> and work belong to them and their clients. The skill describes a style in its own words and tells
> the AI to create original designs, never copies of their work.

## What it does

When you ask for a landing page, website, dashboard, mobile app, design system, UX audit or case
study, the AI will:

- **Start from the business goal.** It writes a short brief: who the user is, what the screen must
  achieve, and what metric it should move.
- **Pick a reference direction.** It chooses one of 67 catalogued projects with a matching industry,
  palette and font pairing.
- **Use the signature look:**
  - headlines with 1–3 emphasised words
  - one accent colour
  - real photography with floating UI cards
  - big stat rows
  - a giant footer wordmark
- **Define tokens first.** Colours, type, radius and spacing come before any screens. It then builds
  responsive screens with every state.
- **Finish with a checklist.** It runs a conversion and accessibility checklist and suggests A/B tests.

## What's inside

```
skills/monk-style-ux/
  SKILL.md                         the persona, process, style summary, output format, checklist
  references/visual-language.md    headline techniques, font pairings, 22 colour recipes, tokens
  references/portfolio-catalog.md  67 reference projects: palette, fonts, signature moves
  references/page-blueprints.md    section-by-section page and app structures
  references/ux-audit.md           audit format, heuristics, common SaaS / mobile mistakes
  references/case-study.md         Behance-style case-study and brand-identity templates
  references/sources.md            where every observation came from
chatgpt/instructions.md            condensed instructions for a Custom GPT (under 8,000 characters)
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
3. Under **Knowledge**, upload the five files from
   [`skills/monk-style-ux/references/`](skills/monk-style-ux/references/): `visual-language.md`,
   `portfolio-catalog.md`, `page-blueprints.md`, `ux-audit.md` and `case-study.md`.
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

You don't have to name the skill: any design request triggers it in Claude. To be explicit, say
"in monk style":

- "Design a landing page for a telehealth startup for women, monk style."
- "Build a dark SaaS dashboard for a logistics company in React + Tailwind."
- "Audit this onboarding flow and redesign the worst screen."
- "Turn this app into a Behance-style case study."

## Rebuild the bundles

After editing anything under `skills/`, regenerate `dist/` with:

```powershell
powershell -ExecutionPolicy Bypass -File scripts\build.ps1
```

## License

[MIT](LICENSE) for the text of this skill. It grants no rights to Design Monks' work, names or
trademarks.
