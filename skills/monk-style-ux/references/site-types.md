# Which kind of website suits them? Show it, let them choose

Most people can't say "editorial" or "L3". They can point at a picture. So when someone wants a **new website** and has not
already said what kind, work out the three or four kinds that fit, recommend one, and **show** them. Never list everything
this skill knows: a long menu hands your job back to the client.

Skip this when they named a kind, sent a reference they want followed, asked for a fix or a revision, or said "just build it"
(then pick yourself and say which and why in one line).

## 1. How to do it

1. Read what they gave you. Ask one question only if you can't tell **what they sell and what a visitor should do**.
2. Take 3 or 4 kinds from §3. Check them against §4. Put the best first. One of them must be light to make.
3. Copy `assets/site-types/` next to the project, edit only the `PICK` block at the top of `index.html`: their name, their business,
   a first headline in their voice, and for each kind one sentence that is true **only of them**. "Modern and clean" is not a reason.
4. Show it: open it in the browser or preview, send the single file (`node build.mjs`), or publish it where the tool allows. If nothing
   can show a page, describe each kind in two lines and draw its first screen as a small wireframe.
5. They choose, and the page gives them a sentence to send back ("Build it as The Journey."). They may mix: "The Shop Window, with the
   evening light". Keep one kind as the skeleton and take only one thing from the other.
6. Then go on with the normal process. **The kind decides the skeleton; it is not the design.** Concept, brand, palette and type still come
   from their business (`concept-engine.md`, `brand-fidelity.md`). Two clients who both choose The Journey must not look related.

Tell them plainly that the previews are sketches made with one example shop.

## 2. The twelve kinds

| Kind | In one line | Strong for | Needs | To make | Start from |
|---|---|---|---|---|---|
| **The Journey** `journey` | One thing travels and the page travels with it | A product with a path: made somewhere, flown, poured, driven | 8–15 matching pictures | Heavy | `living-pictures.md`, #36, `assets/living-picture/ghuriwala/` |
| **The Film** `film` | A finished film of the product, played by the thumb | Food, cosmetics, watches, drinks | Rendered or filmed sequence | Heaviest | `scene-craft.md` §0, `spatial.md` |
| **The Living Map** `world` | A real place; fly from stop to stop and act there | Outlets, resorts, property, campuses, tours | Map data, a photo per place | Heavy | `living-pictures.md` §12, #22 |
| **The Shop Window** `window` | Goods and prices on the first screen | Many products, returning customers | One clean photo per product | Light | #10, #23, `build-examples.md` B |
| **The Magazine** `magazine` | Photographs and writing, laid out like an issue | Fashion, food, travel, culture | Photography and a writer | Medium | #12, #1 |
| **The Gallery** `gallery` | One object, much air, few words | Art, jewellery, furniture, high prices | One perfect object photo | Light, unforgiving | #23, #2, #24 |
| **The Poster** `poster` | The words are the picture | Events, sport, music, campaigns, small budgets | One brave sentence | Light | #5, #13, #32 |
| **The Workbench** `workbench` | Use the thing before reading about it | Software, made-to-order, calculators, booking | A working tool, sample data | Medium | #10, `implementation.md` |
| **The Desk** `desk` | Paper, photos and handwriting; one person | Teachers, creators, coaches, small studios | Photos of a real person at work | Medium | #35 |
| **The Guide** `guide` | Calm; the answer is one step away | Clinics, schools, banks, law, public services | Plain writing, staff photos | Light | #4, #15 |
| **The Evening** `evening` | Low light, slow movement, a mood and a table | Restaurants, hotels, perfume, private events | Dark, well-lit photography | Medium | #3, #33 |
| **The Handmade** `handmade` | Local pattern and the maker's hand | Craft, regional food, festivals, family shops | Real patterns, drawn well | Medium | #16, #19 |

## 3. A first shortlist

| Business | Try |
|---|---|
| One hero product | journey, film, gallery, window |
| Shop with many products | window, magazine, handmade |
| Food brand | film, handmade, magazine, window |
| Restaurant, hotel | evening, magazine, world |
| Travel, property, several branches | world, magazine, journey, guide |
| Software, app | workbench, poster, guide |
| Teacher, creator, freelancer | desk, magazine, poster |
| Clinic, school, bank, law, public service | guide, workbench, magazine |
| Event, sport, campaign | poster, journey, world |
| Art, jewellery, furniture, architecture | gallery, magazine, evening |
| Craft, festival, cultural | handmade, journey, desk |

## 4. Check the shortlist

- **What does the visitor come to do?** Buy again quickly, or fall in love first? Repeat shops and worried people never get a long story.
- **What material is there?** No photographs and no permission to make any: drop journey, magazine, gallery, evening.
- **Phone and network.** Mostly cheap phones on mobile data: the light kinds go first, and heavy ones get a still version.
- **Who keeps it up to date?** If nobody can make new pictures each season, don't propose a kind that lives on them.
- **No kind is the default.** The Journey is one of twelve. Offer it only when the thing really has a path. The rows in §3 are candidates: put at most one scroll story (journey, film, world) in the shortlist, unless they asked for one. If you pick alone, without the client, take the lightest kind that does the job well.
- **Do the options really differ?** Three dark cinematic pages are one option. Change the skeleton, not the colour.
- **Say the cost before they choose.** The page shows what each kind needs. Never let someone fall for The Film and hear the price later. If the wish is a pour, a plant or an animal, The Journey with live parts (`live-story-craft.md`) gives it without a render.
