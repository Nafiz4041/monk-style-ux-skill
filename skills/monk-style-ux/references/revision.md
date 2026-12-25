# Feedback and revision decisions

## Read the request in parts

1. Compare the user's words with the existing screen and previous approvals. Record what they liked, disliked, asked for and explicitly ruled out. Do not infer rejection of untouched work from frustration with a single element.
2. Separate symptoms from requested solutions. Preserve an explicit solution when feasible. If the user is unsure about the mechanism, choose the most understandable behavior for their transaction model.
3. For each problem write one test that can fail. Give each change a reason. Changes outside scope need an actual dependency.
4. For a design-only brief, label proposed checks and state what remains unverified. For implemented changes, compare a before and after at equal dimensions and with the same content. Include a high-stress state. Tell the user what remains uncertain.

| Feedback | First hypothesis to test | Common overreaction | Evidence of a better outcome |
| --- | --- | --- | --- |
| “People miss ready-made shirts” | Label, navigation depth, catalogue order or search terms | Half of the hero becomes a second advertisement | One visible route from Home and Products on phone and desktop |
| “The hero feels AI-made” | The typography, copy and motif have no direct tie to the business | Replace a swoosh with a glow | One specific product story survives removal of the logo |
| “Make this clean” | Too many equal elements, missing grouping or poor baseline alignment | Remove information and shrink type | Primary action remains obvious. Price, availability and consequences remain readable |
| “Make it premium” | Weak imagery, careless crops, repeated spacing, generic fonts or inconsistent controls | Gold, black or an invented luxury slogan | A controlled crop, aligned type, credible proof and easy completion |
| “Make it 2026” | Current product expectations, hierarchy and responsiveness | All current trends on one page | One purposeful contemporary technique, evidence that it supports the task |
| “I want motion” | Explain a sequence, reveal geometry or confirm an action | Every section flies in | Name what the person learns and demonstrate it in the fallback |
| “The button feels wrong” | Wrong action, moment or transaction unit | Change only border radius | User can predict what changes and undo it |
| “Again, it’s not working” | They press a part, or use a window, that you did not test. Or an old copy is still open | Explain that it works here | You repeated their steps at their size, found the part that stays dead, and told them how to reload |
| “It feels laggy” (but the numbers are good) | The first pass, which the second pass hides | Lower the picture quality everywhere | `first_scroll.mjs` names the place; no pause there on a fresh start |
| “It looks like AI” | A sound, plant or animal made by code, or movement without a cause | Add grain and more effects | The false part is gone or replaced by a recording or photograph |
| “This part is lovely” | They named the page’s own language | Only say thanks | Its sister controls behave the same way |
| “Just change the colors” | Specific palette or accessibility problem | New structure or font | Elements outside the palette remain stable |
| “Why did you do this?” | Request for reasoning | Change the implementation before answering | Evaluate the decision against the brief, explain or acknowledge the miss |

## An example with three independent decisions

A Buffalo printer wants business leads and also sells existing designs. Protect the brand, file upload, artwork editor, text and layer tools, saved projects and quote logic.

- **Discovery.** Put “Ready-made apparel” in visible navigation and near the start of the catalogue. Index style names and common terms. Check phone navigation with the menu closed. A persistent shortcut may be useful. Avoid repeating it at every vertical step.
- **Art direction.** If the user also rejects the hero, compare one coordinated order across a shirt, poster and cup against one documentary frame of a print coming off the press. A unified set communicates breadth. A process close-up emphasizes craft. Choose using the shop's priority and real available photography. Keep a single focal point even if both choices remain accessible.
- **Quantity.** For a multi-size request, treat each variant as a separate line. Make typed numbers, plus and minus controls and a single review action work together. State whether changing the number saves immediately. Zero removes a selection in a zero-based picker. Prevent accidental deletion in a committed order. Preserve notes and links to files when editing.

A split layout can work when the customer genuinely must choose between two peers. The fact that both categories exist is insufficient evidence. If the user specifically chooses a split, unify the scale, lighting and hierarchy and check each route on a narrow phone.

## Freeze the working parts

Before implementation list the relevant paths, stable IDs, existing components and state owners. Reuse them. Avoid moving an unrelated button, replacing an approved font, adding a new dependency, changing persisted data keys or erasing user edits. After implementation compare changed files with that list. If a wider change was needed, name the dependency and the regression test.

## An existing site: look at all of it first

Before redesigning a live site, open **every** page and use every feature: search, filters, customiser, account, bag, checkout, forms, the phone menu. List them. The new version has a
page and a working state for each, or the list says why not. A beautiful one-page replacement for a twelve-page shop is not a redesign; clients see the missing pages before they see the beauty.

## Agree first, then build

For a new story or a new look, tell the idea in a few sentences and wait for the yes. Then show the first scene or first view, then the rest one by one. When someone says "tell me first", they mean it for the whole
project. When they say "finish it without asking", finish it, and still ask before anything is bought, published, sent or permanently deleted.
