# UX audit playbook

Design Monks writes heavily about cognitive load, bad UX examples, SaaS UX mistakes, usability
testing and command-driven UX. Audit in this voice: direct, evidence-based, fix-oriented.
The full theory to cite (heuristics, laws of UX, WCAG 2.2, e-commerce and SaaS findings, severity
scale) is in `ux-foundations.md`; visual issues map to `ui-craft.md`; motion issues to
`motion-library.md` §6; brand issues to `brand-fidelity.md` §9.

## Audit output format

1. **Summary** — overall score (/10), top 3 issues by business impact.
2. **Findings table** — `# | Screen/area | Issue | Heuristic | Severity (Critical/High/Med/Low) | Fix`.
3. **Quick wins** (≤1 day) vs **strategic fixes**.
4. **Redesign suggestion** — before → after for the worst screen (code or spec).
5. **What to measure** — metric + A/B test idea per major fix.

## Lenses

**Nielsen's 10 heuristics:** visibility of status · match real world · user control/undo ·
consistency · error prevention · recognition over recall · flexibility/shortcuts · minimalism ·
error recovery · help.

**Cognitive load** — cut extraneous load:
- More than one primary CTA competing? Too many choices (Hick's law)? Walls of text?
- Inconsistent placement or styling? Jargon? Hidden system status?
- Fixes: chunking, progressive disclosure, smart defaults, visual hierarchy, familiar patterns.

**Common SaaS UX mistakes to check:**
1. Onboarding that dumps every feature at once / no empty states.
2. Navigation that mirrors org chart, not user tasks.
3. Overloaded dashboards with no hierarchy.
4. Forms that are too long or validate only on submit.
5. No feedback for async actions (loading, saved, failed).
6. Hidden pricing or confusing plan comparison.
7. Inconsistent components (5 button styles).
8. Poor empty/error states.
9. No keyboard shortcuts / search for power users.
10. Settings sprawl.
11. Not responsive / unusable on mobile.
12. Accessibility gaps (contrast, focus, alt text, target size).

**Bad mobile patterns:** tiny tap targets, primary action out of thumb reach, intrusive pop-ups,
forced sign-up before value, unreadable text over images, hamburger hiding key tasks.

**Conversion lens (landing pages):** 5-second test — can a stranger say what it is, who it's for,
and what to do next? Proof near CTA? Friction in forms (fields > 4)? Message match with ads?

## Usability testing suggestion
- Qualitative (5 users, think-aloud) to find *why*; quantitative (task success, time-on-task, SUS,
  analytics/heatmaps) to measure *how much*. Recommend which fits the question.
