# UX foundations — the theory behind every decision

Distilled, in our own words, from the standard UX canon (books listed in §1), Nielsen Norman Group
heuristics, the Laws of UX, Baymard-style e-commerce research and WCAG 2.2. Use it to **justify**
design decisions ("why is the CTA here?") and to **audit** any screen. Visual craft (type, colour,
grids) lives in `ui-craft.md`; motion in `motion-library.md`.

---

## 1. The canon — what each book teaches, as a rule you can apply

| Book (author) | The rule to apply |
|---|---|
| *Don't Make Me Think* (Steve Krug) | Every page must be self-evident. People scan, satisfice and muddle through: obvious clickables, clear visual hierarchy, conventions over cleverness, cut half the words then half again. "Trunk test": on any page a user must know site, page, sections, where they are, how to search. |
| *The Design of Everyday Things* (Don Norman) | Make the right action discoverable and understandable: **affordances, signifiers, mapping, feedback, constraints, conceptual model**. Errors are design failures; design for slips (undo) and mistakes (clear models). |
| *Emotional Design* (Don Norman) | Three levels: **visceral** (first-glance beauty), **behavioural** (pleasure of use), **reflective** (what owning it says about me). Award sites win visceral; products must also win behavioural. |
| *About Face* (Alan Cooper et al.) | Goal-directed design: design for personas' goals, not tasks. Software should be considerate: remember settings, don't ask what it can infer, don't interrupt with modal confirmations, offer undo. |
| *The Elements of User Experience* (Jesse James Garrett) | Five planes, bottom-up: **strategy → scope → structure → skeleton → surface**. Never start on the surface (visuals) before strategy and structure are settled. |
| *Information Architecture* (Rosenfeld, Morville, Arango) | Organisation, labelling, navigation and search systems. Users look for information by known-item, exploration, re-finding — support all three. |
| *Designing Interfaces* (Jenifer Tidwell et al.) | Use established patterns (overview + detail, two-panel selector, wizard, dashboard, card stack, faceted search) — novelty belongs in the brand layer, not in basic navigation. |
| *Laws of UX* (Jon Yablonski) | Psychology-backed heuristics (§2). |
| *100 Things Every Designer Needs to Know About People* (Susan Weinschenk) | People read in chunks, remember 3–4 things, are motivated by progress and autonomy, and decide emotionally then justify rationally. |
| *Refactoring UI* (Adam Wathan & Steve Schoger) | Hierarchy via weight and colour before size; design in greyscale first; start with too much white space; use systems (type/spacing/colour scales); fewer borders — separate with space, background shifts and shadows. |
| *Universal Principles of Design* (Lidwell, Holden, Butler) | 125 principles — the most useful here: 80/20, aesthetic-usability, alignment, chunking, consistency, framing, hierarchy, progressive disclosure, signal-to-noise, wayfinding. |
| *Microinteractions* (Dan Saffer) | Every small interaction has **trigger → rules → feedback → loops & modes**. Polish these; they are where products feel alive. |
| *Web Form Design* & *Mobile First* (Luke Wroblewski) | Forms: top-aligned labels, one column, smart defaults, inline validation. Mobile first forces priority: what survives on 375px is what matters. |
| *Just Enough Research* (Erika Hall) | Research to reduce risk, not to decorate. Interview 5 people, look for patterns, test assumptions that would be expensive to get wrong. |
| *Lean UX* (Gothelf & Seiden) / *Sprint* (Knapp) | State hypotheses ("We believe X for Y will result in Z; we'll know when metric M moves"), prototype fast, test with 5 users in a day. |
| *Inclusive Design Patterns* (Heydon Pickering) / WCAG 2.2 | Accessibility is structure: semantic HTML first, ARIA last. Design for permanent, temporary and situational disability. |
| *Atomic Design* (Brad Frost) / *Design Systems* (Alla Kholmatova) | Build from tokens → atoms → molecules → organisms → templates → pages. Name components by purpose, keep a shared language. |
| *Designing for Emotion* (Aarron Walter) | Hierarchy of needs: **functional → reliable → usable → pleasurable**. Personality only after the lower layers work. |
| *Hooked* (Nir Eyal) — use ethically | Trigger → action → variable reward → investment. Use for healthy habits (learning, fitness), never for compulsion or dark patterns. |
| *Influence* (Robert Cialdini) | Reciprocity, commitment, social proof, authority, liking, scarcity, unity. Use only true signals (real reviews, real stock). |
| *Thinking, Fast and Slow* (Daniel Kahneman) | System 1 (fast, intuitive) decides most UI choices: defaults, anchors, framing and loss aversion matter more than features lists. |
| *Building a StoryBrand* (Donald Miller) | The customer is the hero, the brand is the guide. Hero copy: problem → plan → call to action → success/failure stakes. |
| *Grid Systems in Graphic Design* (Josef Müller-Brockmann) | Modular grids create order and rhythm; the grid is a tool for freedom, not a cage. |
| *The Elements of Typographic Style* (Robert Bringhurst) / *Thinking with Type* (Ellen Lupton) | Typography exists to honour content: comfortable measure (45–75 ch), proper leading, true hierarchy, real punctuation. |
| *Interaction of Color* (Josef Albers) | Colour is relative: the same hex looks different on different backgrounds. Always judge colours in context, never as swatches alone. |
| *Material Design 3* / *Apple Human Interface Guidelines* | Platform conventions for touch targets, navigation, motion and system components — follow them for native apps. |
| *Baymard Institute* research (e-commerce) | Large-scale checkout/product-page usability findings (§10). |
| *Nielsen Norman Group* articles | Heuristics, eye-tracking (F-pattern, layer-cake, spotted patterns), response-time limits (§3, §8). |

---

## 2. Psychology laws (Laws of UX + behavioural science) → how to apply

| Law | Meaning | Apply as |
|---|---|---|
| **Jakob's Law** | Users spend most time on other sites, so they expect yours to work the same | Logo top-left → home, cart top-right, search icon = magnifier, underlined links in text. Be original in brand, conventional in controls. |
| **Fitts's Law** | Time to hit a target depends on distance and size | Big primary buttons near the thumb/cursor path; full-width mobile CTAs; edges and corners are "infinite" targets on desktop. |
| **Hick's Law** | More choices = slower decisions | ≤7 top-level nav items, 3 pricing tiers, progressive disclosure, smart defaults, highlight a recommended option. |
| **Miller's Law / chunking** | Working memory holds ~4±1 chunks (Miller's 7±2 is the classic upper bound) | Chunk phone numbers, card numbers, long forms into steps, features into 3–5 groups. |
| **Cognitive load** | Intrinsic + extraneous load; remove the extraneous | Kill decorative noise near tasks, one primary action per view, recognition over recall. |
| **Doherty Threshold** | Productivity soars when the system responds < 400 ms | Optimistic UI, skeletons, instant feedback on press, prefetch on hover. |
| **Aesthetic-Usability Effect** | Beautiful designs are perceived as easier to use | Visual polish buys patience — but never hides usability problems in testing. |
| **Von Restorff (isolation) Effect** | The item that differs is remembered | Only ONE element per view gets the accent colour/size/motion — usually the primary CTA. |
| **Serial Position Effect** | First and last items are remembered best | Put key nav items first and last; key benefits at the start and end of lists; CTA at top and bottom. |
| **Peak-End Rule** | Experiences are judged by their peak and their end | Design one memorable peak moment and a delightful end (success screen, order confirmation, footer). |
| **Goal-Gradient Effect** | Motivation increases near the goal | Progress bars, "2 of 3", pre-filled first step ("You're 20% done"). |
| **Zeigarnik Effect** | Unfinished tasks are remembered | Onboarding checklists, saved carts, "complete your profile". |
| **Tesler's Law (conservation of complexity)** | Some complexity cannot be removed, only moved | Move it to the system (auto-detect, defaults), not the user. |
| **Postel's Law** | Be liberal in what you accept, conservative in what you send | Accept any phone/date format, normalise it; output clean data. |
| **Occam's Razor** | Prefer the simplest solution that works | Remove elements until the design breaks, then add one back. |
| **Pareto Principle** | 80% of use comes from 20% of features | Make the 20% prominent; tuck the rest away. |
| **Parkinson's Law** | Tasks expand to the time available | Autofill, one-click flows, express checkout. |
| **Paradox of the Active User** | Users never read manuals; they start using immediately | Contextual hints, inline help, learn-by-doing onboarding. |
| **Selective attention / banner blindness** | Users ignore things that look like ads | Never style key content like an ad (boxed, flashy, in the right rail). |
| **Mental models** | Users bring expectations from past experience | Match the mental model (a cart is a cart); card-sort to learn it. |
| **Flow** | Deep engagement when challenge matches skill | Minimise interruptions; no modal pop-ups mid-task. |
| **Gestalt: proximity, similarity, common region, uniform connectedness, Prägnanz, closure, continuity, figure/ground** | The eye groups by distance, likeness, containers, lines and simplest shape | Space within groups < space between groups; same function = same style; cards/backgrounds group; simple shapes read first. |
| **Anchoring** | First number seen frames the rest | Show the original price or the high tier first; show annual price "per month". |
| **Loss aversion / framing** | Losses feel ~2× gains | "Don't lose your progress" > "Save your progress" — but never manipulate. |
| **Default effect** | People keep defaults | Defaults must be in the user's interest (privacy-friendly, recommended plan). |
| **Social proof** | People follow others | Real numbers, faces, named reviews near the decision point. |
| **IKEA / endowment effect** | We value what we helped build | Let users personalise early (choose goals, name the workspace). |
| **Labour illusion** | Visible effort increases perceived value | Show "Searching 230 airlines…" for genuinely long operations only. |

---

## 3. Usability heuristics (audit every screen against these)

**Nielsen's 10:**
1. Visibility of system status — always show what's happening (loading, saved, step 2/4).
2. Match between system and real world — user language, real-world order.
3. User control and freedom — undo, back, cancel, close, edit.
4. Consistency and standards — internal (same thing looks the same) and external (platform conventions).
5. Error prevention — constraints, defaults, confirmations only for destructive actions.
6. Recognition rather than recall — show options, recent items, visible labels.
7. Flexibility and efficiency — shortcuts, bulk actions, saved filters for experts.
8. Aesthetic and minimalist design — every extra element competes with the relevant ones.
9. Help users recognise, diagnose and recover from errors — plain-language message + the fix.
10. Help and documentation — searchable, task-focused, in context.

**Shneiderman's 8 golden rules** add: offer informative feedback, design dialogs to yield closure,
support internal locus of control (the user feels in charge), reduce short-term memory load.

**Norman's interaction principles:** discoverability, affordance, signifier, mapping (controls
laid out like their effects), feedback (immediate, informative), constraints (physical, logical,
cultural), conceptual model (the system image explains itself).

**Severity scale for audits:** 0 not a problem · 1 cosmetic · 2 minor · 3 major (fix before launch) ·
4 catastrophe (blocks the task). Report each issue as *heuristic → evidence → severity → fix*.

---

## 4. Strategy & research (the bottom plane)

- **Jobs To Be Done:** "When [situation], I want to [motivation], so I can [outcome]." Design the
  page around the job, not the demographic.
- **Proto-personas** (when no research): name, context, goal, frustrations, the question they
  arrive with, what would make them leave. Mark them as assumptions.
- **User journey:** awareness → consideration → decision → onboarding → use → advocacy. Each page
  belongs to one stage and must answer that stage's questions.
- **Value proposition canvas:** customer jobs, pains, gains ↔ product, pain relievers, gain creators.
- **Kano model:** basic (expected), performance (more is better), delighters (unexpected). Never ship
  delighters before basics work.
- **Prioritise** with MoSCoW or impact × effort.
- **Assumptions to validate** — list the riskiest 3 with a cheap test for each (5-user test,
  fake-door, A/B, analytics funnel).

---

## 5. Information architecture & navigation

- **Organise** by the user's mental model (card sort), using LATCH: Location, Alphabet, Time,
  Category, Hierarchy.
- **Labels:** user words, not internal jargon ("Pricing" not "Plans & Packages Overview").
- **Navigation by site size:**
  - 1–6 pages: simple top bar; one-pagers need a sticky mini-nav + section anchors.
  - 7–30 pages: top bar with 5–7 items + dropdowns; footer sitemap.
  - 30+ / catalogues: mega menu (grouped, with headings and an image/promo), search prominent,
    breadcrumbs, faceted filters.
  - Apps: sidebar (desktop) / bottom tabs (mobile, 3–5 items, labelled icons).
- **Where am I?** Active nav state, page title matching the clicked label, breadcrumbs on deep pages.
- **Search:** visible box (not just an icon) when search is a primary task; autocomplete with
  categories; typo tolerance; "no results" page with suggestions.
- **Mega menus:** open on hover with a ~300 ms intent delay *and* on click; keyboard accessible.
- **Footer** = safety net: full sitemap, contact, legal, social, newsletter, language/currency.
- **Creative navigation** (award sites): fullscreen menus, index lists, radial menus are fine for
  portfolios/campaigns *if* a plain fallback and keyboard access exist; never for e-commerce or SaaS.

---

## 6. Content design & microcopy

- **Scanning patterns:** F-pattern (text-heavy), layer-cake (scan headings — the best one to design
  for), spotted (looking for a keyword/number), Z-pattern (sparse landing pages).
- **Write for the layer cake:** descriptive headings that work alone; front-load key words; inverted
  pyramid (conclusion first).
- **Hero formula:** outcome headline (what the user gets) + subline (how / for whom) + one primary
  CTA + one quiet secondary + proof nearby.
- **Buttons:** verb + object ("Book a table", "Start free trial"), never "Submit"/"Click here". The
  label should finish the sentence "I want to…".
- **Error messages:** what happened + why (if useful) + how to fix, in plain language, next to the
  field, never blaming ("Enter a date in the future" not "Invalid input").
- **Empty states:** explain what will appear, why it's empty, and the one action to fill it
  (+ illustration in the brand style).
- **Numbers:** specific beats round ("2,317 clinics" > "thousands"); use tabular numerals in tables.
- **Tone:** follow the brand voice (see `brand-fidelity.md`); consistent terminology.
- **Readability:** aim for Grade 7–9 for consumer sites; sentences < 20 words; one idea per paragraph.
- **Localisation:** allow 30–40% text expansion; Bangla needs taller line height (1.6–1.8) and
  a Bengali font; avoid text inside images.

---

## 7. Forms (the most expensive UI to get wrong)

- One column; labels **above** fields; never placeholder-only labels.
- Ask only what you need; mark optional fields "(optional)" rather than starring required ones.
- Group related fields; multi-step for > 6–8 fields, with a progress indicator.
- Right input type & `autocomplete` attribute (`email`, `tel`, `given-name`, `postal-code`,
  `one-time-code`, `cc-number`), `inputmode="numeric"` for codes.
- Inline validation **after blur** (not on every keystroke), success ticks for tricky fields.
- Show password toggle; passwords: show rules up front, allow paste and password managers.
- Accept any reasonable format (spaces in phone numbers, dashes in cards) — Postel's Law.
- Field width hints at expected length (postcode short, address long).
- Primary button left-aligned with fields (or full width on mobile), disabled only with an explanation;
  better: keep it enabled and show errors on submit.
- After submit: loading state on the button, then a clear success state with next steps.
- Bangladesh: phone as `+880 1XXX-XXXXXX`, accept 01… input; bKash/Nagad/Rocket/COD payment options;
  district → upazila/thana selectors.

---

## 8. Interaction design

- **Response-time limits (Nielsen):** 0.1 s feels instant; 1 s keeps flow (show a subtle indicator);
  10 s is the attention limit (show progress, allow cancel/background).
- **Every interactive element has states:** default, hover, focus-visible, active/pressed, disabled,
  loading, selected, error, success. Design them — don't leave them to the browser.
- **Feedback:** press feedback within 100 ms (scale 0.97, colour shift); results via toast/inline
  message; never silent.
- **Undo > confirm:** for reversible actions, act immediately and offer Undo (toast, 5–8 s). Reserve
  confirm dialogs for destructive, irreversible actions — and name the action in the button ("Delete
  project", not "OK").
- **Optimistic UI** for likes, saves, toggles; roll back with a message on failure.
- **Loading:** skeletons for layout-known content, spinners only for short unknown waits, progress
  bars for long known waits; never block the whole page if part can load.
- **Microinteractions (Saffer):** define trigger (user or system), rules, feedback (visual/haptic/
  sound), loops & modes (does it change over time?).
- **Modals:** only for focused, short tasks; trap focus, close on Esc and backdrop, return focus to
  the trigger; never stack modals; avoid on mobile (use full-screen sheets).
- **Drag & drop** always has a keyboard/click alternative (WCAG 2.5.7).
- **Hover-only content** must also be reachable by focus and tap.

---

## 9. Conversion & persuasion (ethical CRO)

- **LIFT model:** Value proposition (the engine) + Relevance + Clarity + Urgency − Anxiety − Distraction.
  Audit each landing page against these six.
- **Above the fold:** what it is, who it's for, why it's better, what to do next — in ≤ 5 seconds
  (5-second test).
- **Proof hierarchy** (strongest first): measurable results/case studies → named testimonials with
  photos → recognisable client logos → ratings counts → awards/certifications → press.
  Put proof **next to the decision** (near CTAs, pricing, checkout).
- **Reduce anxiety at the point of action:** price clarity, "no credit card required", cancellation
  terms, delivery dates, returns, security badges (real ones), human contact.
- **Pricing pages:** 3 tiers, recommended one highlighted, annual/monthly toggle showing savings,
  feature comparison table below, FAQ on billing, enterprise "Contact sales".
- **CTA:** one primary per view; repeated at natural decision points; sticky on mobile for long pages.
- **Friction audit:** count clicks, fields, decisions and page loads from landing to conversion;
  remove any that don't add trust or required data.
- **Banned dark patterns:** confirm-shaming, hidden costs, pre-ticked add-ons, roach-motel
  cancellation, fake scarcity/countdowns, disguised ads, forced continuity without notice, nagging,
  trick questions, privacy zuckering. Using them destroys trust and is illegal in many markets.

---

## 10. E-commerce UX (Baymard-style findings)

**Listing / category pages**
- Filters relevant to the category (size, colour, price, rating, availability), applied filters shown
  as removable chips, counts per filter value; sort by relevance/price/newest/rating.
- Product cards: image (with hover 2nd image), name, price (+ original price if discounted), rating
  count, colour swatches, quick add only for simple products.
- Load more (+ "showing 24 of 310") generally beats pure infinite scroll; keep scroll position on back.

**Product page**
- Large zoomable gallery with in-scale and in-use images, video if available.
- Price, variants (visual swatches, size guide link next to sizes), stock & delivery estimate
  ("Arrives Thu 12 Dec"), returns policy, add-to-cart + buy-now, trust badges near the button.
- Description in scannable bullets, specs table, reviews with filters and photo reviews, Q&A,
  cross-sells ("Complete the look").

**Cart & checkout**
- Guest checkout prominent; account creation optional after purchase.
- Show total cost (shipping, tax, COD fee) as early as possible — hidden costs are the #1 abandonment cause.
- Minimal fields; address autocomplete; delivery options with dates; payment icons; order summary always visible.
- Editable cart inline (qty, remove, save for later); promo code field collapsed by default.
- Confirmation page: order number, delivery date, what happens next, support contact, a peak-end touch.

**Bangladesh specifics:** COD prominent, bKash/Nagad, delivery charge inside/outside Dhaka, WhatsApp/
Messenger order buttons, Bangla/English toggle, lightweight pages for 3G/4G and mid-range Android.

---

## 11. SaaS & product UX

- **Time-to-value:** get users to the "aha" in < 5 minutes; defer setup that isn't needed for it.
- **Onboarding:** welcome → one personalisation question → sample data or template → guided first
  action → checklist (Zeigarnik) → celebrate first success. Empty states double as onboarding.
- **Dashboards:** overview first, zoom and filter, details on demand (Shneiderman's mantra). Lead with
  the 3–5 KPIs that drive decisions; every chart answers a question in its title; comparisons
  (vs last period) beside numbers.
- **Tables:** sticky header, left-aligned text / right-aligned numbers, tabular numerals, row hover,
  bulk select + actions bar, column sort/hide, density toggle, pagination with page size, empty/
  loading/error states, inline edit for frequent fields.
- **Settings:** grouped, searchable, auto-save with confirmation, dangerous zone separated.
- **Permissions & errors:** explain why something is disabled and how to get access.
- **Notifications:** in-app centre + toasts; let users control channels and frequency.
- **Command palette** (⌘K) for power users; keyboard shortcuts discoverable via tooltips.

---

## 12. Mobile & touch

- **Thumb zone:** primary actions in the bottom third; bottom tab bar (3–5), bottom sheets over modals.
- **Targets:** ≥ 44×44 pt (iOS) / 48×48 dp (Android), ≥ 8 px apart; WCAG 2.2 minimum 24×24 CSS px.
- **Gestures** are invisible: always provide a visible button for swipe actions.
- **Safe areas** (notches, home indicator), keyboard avoidance (fields scroll into view), correct
  keyboard type.
- **Performance:** design for mid-range Android on 4G; avoid heavy video/3D on mobile by default.
- **Offline/poor network:** cached content, retry buttons, clear offline banner.

---

## 13. Accessibility — WCAG 2.2 AA (non-negotiable)

- **Perceivable:** text contrast ≥ 4.5:1 (≥ 3:1 for ≥ 24 px or 18.66 px bold); UI components and
  focus indicators ≥ 3:1; alt text (decorative images `alt=""`); captions for video; content reflows
  at 320 px wide and 200% zoom; don't use colour alone to convey meaning.
- **Operable:** everything works by keyboard; visible focus (2.4.7) that isn't hidden behind sticky
  headers (2.4.11 Focus Not Obscured); skip link; target size ≥ 24×24 (2.5.8); alternatives to
  dragging (2.5.7); no flashing > 3 per second; pause/stop for auto-moving content > 5 s (carousels,
  marquees, video backgrounds); respect `prefers-reduced-motion`.
- **Understandable:** `lang` attribute; consistent navigation and help location (3.2.6 Consistent
  Help); labels and instructions; error identification and suggestions; don't make users re-enter
  info they already gave (3.3.7 Redundant Entry); no cognitive tests for login (3.3.8 Accessible
  Authentication — allow paste, password managers, passkeys).
- **Robust:** semantic HTML (header, nav, main, footer, button, a, h1–h6 in order, lists, tables with
  th/scope); ARIA only when HTML can't express it; name, role, value for custom widgets.
- **Canvas/WebGL:** duplicate all meaningful text in HTML; give the canvas `aria-hidden="true"` or a
  label; provide a non-WebGL path to every action.

---

## 14. Performance is UX

- Core Web Vitals "good": **LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1** (75th percentile).
- Hero image: correct size, AVIF/WebP, `fetchpriority="high"`, no lazy-load on the LCP image; lazy-load
  everything below.
- Fonts: ≤ 2 families, subset, `font-display: swap`, preload the display face, size-adjusted fallbacks
  to avoid layout shift.
- Reserve space for images/embeds (`aspect-ratio`) to avoid CLS.
- Keep JS for motion/3D lazy and conditional (only load Three.js when the canvas enters view).

---

## 15. Emotional design & delight

- Walter's pyramid: functional → reliable → usable → **pleasurable**. Delight is the top layer — earned,
  not sprinkled.
- Sources of delight: personality in copy, satisfying microinteractions, surprising-but-useful details
  (a 404 that helps and amuses), celebration at milestones, craft in small things (loaders, cursors,
  footers — the award winners polish these).
- Peak-end: design one peak (the memorable moment) and a good ending (confirmation, footer, offboarding).
- Personality must match the brand adjectives; a law firm's delight is calm precision, a candy brand's
  is chaos.

---

## 16. Testing & measuring

- **Usability test:** 5 users per round finds most major issues; give tasks, not instructions;
  think-aloud; measure task success, time, errors, and satisfaction.
- **Standard metrics:** SUS (System Usability Scale, 68 = average), SEQ (single ease question),
  NPS (loyalty, not usability), task success rate.
- **Google HEART:** Happiness, Engagement, Adoption, Retention, Task success — pick goals → signals → metrics.
- **A/B tests:** one hypothesis per test, a primary metric, enough traffic, run full weeks; test big
  levers (offer, headline, proof, form length) before button colours.
- **Analytics to read:** funnel drop-off, scroll depth, rage clicks, search queries with no results,
  exit pages.
- **Before launch:** 5-second test (hero clarity), first-click test (nav), tree test (IA), preference
  test (2–3 directions).

---

## 17. UX deliverables (when the user asks for UX, not just UI)

1. Problem statement + JTBD + success metric.
2. Proto-personas (assumption-marked) and the top 3 user questions per page.
3. User flow diagram (happy path + error paths), e.g. as Mermaid.
4. Sitemap / IA tree.
5. Low-fi wireframe (content order) → hi-fi design with tokens.
6. Interaction spec: states, motion (see `motion-library.md`), responsive rules.
7. Accessibility notes and a test plan with hypotheses.
