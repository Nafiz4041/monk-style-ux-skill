# The client's eye: twenty-two rules picky customers taught us

A finished, tested site passed every automatic check. Then a client looked at it for ten minutes and found rules 1 to 16. A second shop, a different
trade and four more rounds of notes gave 17 to 22. Nothing here is about kites or honey; it holds for hotels and hospitals.
Both shops were scroll stories, so rules 3, 14 and 21 are marked *Story sites only*: on any other kind of site skip them, and never build a story in order to satisfy them. **Read it before building, and again before showing anything.**

| # | Rule | Ask | The mistake it came from |
|---|---|---|---|
| 1 | **Built as in life.** Parts join, hang, fold and fasten the way the real thing does. Study photographs of the real object first. | Could the maker of this object find a fault? | The string ended in the air instead of on the bamboo; the tail was a shape no kite has |
| 2 | **Physics chooses the effects.** No shadow, glow, blur or size that could not happen at that distance. | Would a camera there record this? | A crisp kite shadow on roofs 160 m below |
| 3 | *Story sites only.* **The hero never disappears.** One size, one path. It never shrinks on the way in: check the size at every tenth of a screen, it may only hold or grow. | Can I follow it with my finger from top to end? | The kite shrank to a dot, then jumped to full size; later it still dipped a little before the close-up |
| 4 | **Materials have weight.** Rope twists and sags, paper lets light through, cloth folds. A coloured line is not a rope. | What is this made of, seen at 200%? | The line on the map looked drawn |
| 5 | **The product in the pictures is the product on the shelf.** Same shape, parts and proportions, and the colour chosen stays chosen. | Put both pictures side by side | Shop kites had other proportions than the hero |
| 6 | **A shop is read at one glance.** Every item shows its price at once, and **every** item has its real options. | Can I compare all prices without tapping? | Prices appeared one by one; reels and line had no colours |
| 7 | **Every section earns its place in this business.** It must help the customer decide, find, buy or come back. | "Why is this in this shop?" | A beautiful map of foreign festivals. The customer needed the shop's own branches |
| 8 | **Land looks like land.** A map or landscape needs relief, greenery, water and light. Blocks on a flat sheet look like a cheap 3D model. | Would I believe this from an aeroplane window? | A paper city of small boxes |
| 9 | **The type belongs to the culture and the brand.** Choose a face with roots in the place or trade, in every script used. | Could this font sit on any other site? | A sturdy default sans, set bold in every box |
| 10 | **No boxes by reflex.** Coloured blocks behind text, pill buttons and floating cards are heavy. Let words sit on the picture with a soft shade, and draw controls with one idea from the brand. | Remove the box. Is anything lost? | Cream cards, navy labels, thick red buttons |
| 11 | **Small panels get the hero's care.** Bag, menu, form, empty state, icons, pause and sound buttons. Pictures there are large and always show. | Would I show a screenshot of the bag? | A plain bag with a tiny, sometimes missing picture |
| 12 | **Sound belongs to the picture.** Started by the visitor. One mild bed that rises with the scroll and settles to a breath, never cut dead; quiet where people choose. **Few sounds:** each place has at most one of its own, and it is complete or it is left out. | Can I name what makes each sound, and **see it on the screen now**? | Bees heard where there were none, birds made by code ("looks like AI"), lapping water that went "shush, shush" while people chose; before that, loud wind on a clock; then clicks on a counter, crackle that sounded like water, three lonely drum beats for a festival, and festival music from the wrong part of Asia |
| 13 | **A real place is shown as it is.** Real satellite colour, real rivers, real heights. Put nothing on it but the client's own points. | Would someone who lives there recognise it? | Invented hills and woods around Dhaka |
| 14 | *Story sites only.* **The subject answers the place.** Something about it changes at every stop and comes home at the end, so the journey has a reason. | Could I tell the stop from the subject alone? | The same red kite over five shops with five colours |
| 15 | **Don't borrow an ending.** A device from a site you admire must follow from *this* story. If it needs explaining, take it out. | "What is this for?" from someone who has not seen the reference | A diver returns to the surface; "Reel it in" pulled a kite shop's whole page backwards for no reason |
| 16 | **Dark scenes are still bright.** Night has colour and light on the faces. Text gets its own quiet place, never a dark sheet over the person. | Squint: do I still see the person first? | The girl and the lanterns lay dim behind the form |
| 17 | **What looks alive answers the hand.** Every part that seems pressable moves *and* is heard, the obvious target first. Nothing starts by itself where a press would do. | Press everything a child would press | Dark bees flew up, but the bright wax beside them, which everyone presses, did nothing: "it's not working" |
| 18 | **People choose how many, where the price is.** `− 1 +` beside every product from the first second; price and button follow ("3 for $78", "Add 3 to bag"). | Can I take three without opening the bag? | Asked for on two shops in a row |
| 19 | **The first time through is the only one that counts.** No scene may stop to prepare itself. | `scripts/first_scroll.mjs`, in a fresh browser | A page at 60 frames a second froze for a second before the map, on the first visit only |
| 20 | **A photograph is never bent to fake life.** Cut the moving parts out and move each one whole. | Does it look like wind, or like water? | A field that swayed like a wave, and smeared behind the pointer |
| 21 | *Story sites only.* **After the story it is still the same world.** Shop, questions, form and footer keep the light and mood of the last scene. | Cover the logo: one website or two? | A bright standard page after a dark river boat |
| 22 | **The best small effect belongs to its whole family.** When one control has a lovely behaviour, its sisters get it. | Which control would people show a friend? Which ones look plain beside it? | Questions opened with a running drop; the main button beside them did nothing |

## Making one idea run through every control (rules 9–11)

1. Name **one** thing the culture or trade does by hand: a running stitch, a potter's ring, a ledger line, a ticket punch.
2. Use it everywhere a default would be: underline of the active link, button edge, chosen option, progress, divider. In the example the
   running stitch of a *nakshi kantha* quilt became the button edge and every underline, the kite's diamond became the radio mark and map
   pin, and the bag icon is a cloth *jhola*.
3. One display face and one quiet text face, two weights. If the page looks bulky, take out weight and boxes before you change colour.
4. Icons are drawn for this brand in one line weight. Don't mix a drawn icon with words in pills.
5. Keep names for assistive technology, targets of 44 px on touch, and contrast measured after the boxes are gone.

## Before you show it

Open the page at the size **they** will use, scroll at an ordinary pace, sound on, and go down the table asking the middle column. Fix what
you would have to explain. Ask for their screen: a laptop at 125% scaling shows only about 1536 × 730, and text that was clear on yours may lie across the picture there.
"Again, it's not working" is a fault you have not found yet, or an old copy in an open tab (Ctrl + F5). Check both before you answer. If a client then finds something new, add it to the project's notes as a general rule, not only as a fix.
