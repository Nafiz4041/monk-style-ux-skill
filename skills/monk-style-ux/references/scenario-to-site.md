# Scenario to finished site

Read this when someone gives a scenario ("a houseboat stay in Bangladesh, make people book it") and
expects a complete, working website, not a hero section or a spec. It works for every kind of site;
3D is one option in it, not the goal, and so is a scroll story. **Pick the kind of site first** (`site-types.md` §3 and §4). The full worked example,
`assets/scroll-world/` (Kuasha), is one kind, for a stay that really does change through a day. Read its `BRIEF.md` to see how each step was filled in, not what your page should look like.

## 0. What "finished" means

- One real journey works from start to end, including a wrong input and the way back.
- Every section has real copy. Every picture belongs to this business.
- It works on a phone, by keyboard, without motion, and when JavaScript or WebGL is missing.
- `scripts/site_qa.mjs` was run and every screenshot was **looked at**. What you couldn't check is listed.
- Invented businesses are labelled fictional on the page. A demo form says that nothing was sent.

## 1. Reality check (before any idea or copy)

Search the scenario's place, trade and rules as they are **today**. Ten minutes here decides the concept.
Look for three things:
1. **A true thing nobody else says.** It usually becomes the big idea. (The haor is a sea for part of the year and farmland for the rest.)
2. **A rule or risk that changes the offer.** Bans, licences, safety, medical or money claims. (Houseboats are barred from the core wetland, so ours stops at the edge and says so.)
3. **A name collision.** Check that the invented name is not a real operator in that trade.

Write each fact with its consequence for the design and its source. No consequence, no need to list it.
If you can't search, say which facts are assumptions and keep them out of the copy.

## 2. Decide what the visitor must be able to do

Name the one action, then make one *working* tool that helps with it. A test site with a beautiful
story and a dead form has failed.

| Scenario | The working part | What motion or 3D may do | Usual level |
|---|---|---|---|
| Stay, travel, restaurant | Pick room/table and dates, see the total before contact details | Move through one day, season or place | L2–L3 |
| Physical product launch | Choose finish and quantity, honest total | Turn, open and separate the real object | L3 |
| Fashion, beauty, food shop | Filter, size or shade help, cart with undo | Material close-ups, a lookbook that scrubs | L1–L2 |
| Real estate, architecture | Choose a unit by floor, size and light, book a visit | Cutaway, sun position by hour | L2–L3 |
| SaaS, developer tool | Try the core task on sample data, pricing | The product itself does the moving | L1 |
| Finance, insurance | A calculator that shows its assumptions | Explain one number at a time | L0–L1 |
| Clinic, hospital, public service | Find the right service, book or call | Almost none; a body or building map as **navigation** is fine | L0–L1 |
| School, academy, course | Compare courses, see the timetable, enrol | Student work as the visual material | L1–L2 |
| Studio, portfolio | Open real case pages, contact | The signature idea itself | L2–L4 |
| Event, festival, museum | Find a session by day, buy or save it | Poster system in motion, spatial programme | L2–L3 |
| Charity, campaign, report | Give or act; see where it goes | Data that builds with the scroll | L1–L2 |
| Dashboard, internal tool | The most repeated job, by keyboard, with 200 rows | State changes only | L0 |

The last column is a **ceiling, not a target**: the most this kind of business usually gains from. Start one level lower and go up only for a reason a customer would notice.

## 3. Concept, card, and a storyboard only for a story

Do the Concept Card and Direction Card as usual (`concept-engine.md`, `SKILL.md` §3), then test the idea:
- **Swap test:** put a competitor's name on it. If it still works, it's a style, not an idea.
- **Four places:** the idea must show in the layout, the motion, the words *and* the working tool. In
  Kuasha: chapters are hours; scroll is the clock; the headline is about the flood; the month slider drains the sea.
- **One peak.** Pick the single moment people would describe to a friend. Spend the most time there.

**For a story site,** storyboard as a table with one row per scroll chapter: what the screen shows, what changes, **and what
that chapter sells or answers**. Delete rows whose last column is empty.
**For every other kind,** write the same table with one row per section or screen: what the visitor wants there, what they can do, what proves it.

## 4. Build in this order

1. **Words and HTML.** The whole page, readable top to bottom, with the working tool.
2. **Logic in its own file with tests** (price, limits, validation, scroll timeline). No DOM needed.
3. **Layout and type** at phone and desktop widths, with still images in every scene slot.
4. **Motion**, following the Motion Contract.
5. **3D** last, replacing the stills when its first frame is ready (`scene-craft.md`).
6. **Stills rendered from your own scene** back into step 3's slots, for the fallback, the cards and the share image.

Look at real screenshots after step 3 and after the **first** 3D render, not at the end. Expect three
or four rounds. List what is wrong before touching code, biggest first.

## 5. Page rules learned from testing

- **No gate.** Two of the winners opened for our study greeted us with a black screen or an "Enter" button. The headline,
  price and action must be there in the first second.
- *(Story sites)* **Anchor the story text.** Chapter text sits in the same place every time and the world changes
  behind it. Moving text *and* a moving scene is two things to follow.
- **Price or cost in the first view on a phone too.** Headers hide it at small widths; put it in the sentence.
- **Text over a moving scene needs its own ground:** a scrim shaped to the text, or a solid block. Judge
  it on measured pixels at several scroll points, not on one nice frame.
- **One choice, one state.** Something picked in the story stays picked in the form, the header and the scene.
- **Let practical sections be flat and opaque.** They give the eye a rest and let the 3D stop rendering.
- *(Story sites)* **End where the story ends.** Return to the scene for the last call to action instead of a link farm.
- *(Story sites)* **Way out:** a link past the story ("See the cabins") in the first view, and chapter links.

## 6. Prove it

```sh
node scripts/site_qa.mjs path/to/index.html --at "#pricing,#form"
```
It opens Chrome or Edge, scrolls down and back up, compares both passes, measures contrast on painted
pixels (also over canvas and photos), checks names, targets, anchors and fonts, then repeats with
reduced motion and with JavaScript off. It never clicks, so also do by hand: the full journey, one
wrong input, keyboard only, the pause control. Then look at each picture and ask:
1. Which one would you be embarrassed to show? Fix that one first.
2. Is anything important hidden behind text or cut off at the edge?
3. Could someone name the business with the logo covered?

## 7. Deliver

The site, how to run it, what was tested (pass / fail / unverified), what is fictional, and the two or
three things a real client must supply before launch: photos, prices, legal text, a form endpoint.
