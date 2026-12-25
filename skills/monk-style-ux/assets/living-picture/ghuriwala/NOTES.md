# Ghuriwala: what is in here

A finished living-picture site: an invented paper-kite shop in Old Dhaka. Open `demo/Ghuriwala.html` in the repository to see it run
(one 6 MB file; web fonts need a connection). This folder holds the source without its pictures, to read and adapt.

**Story:** you hold the string. Roof, climb, down onto the city, through the paper, the shop shelf, the van that shelf turns out to be in,
a flight over Dhaka to the shop's five branches, where the kite takes each shop's colour, and home in red for the night on the roof. The bar counts the line let out.

This is the version **after** two hard client reviews. `references/client-eye.md` lists what changed and why; compare your own page with it.

| Picture | Size | What it needs |
|---|---|---|
| roof, night | 1536×1024 | the same roofs by day and after dark, aligned, so one can melt into the other |
| girl | 1024×1536, clear background | seen from behind, hand up; note the pixel of the hand and of the reel, the string starts there |
| kite1 | square, clear background | flat, straight on, sticks visible, no shadow. Other designs are drawn on its paper by code (`ART`, `kiteOf`) |
| aerial | 1536×1024 | straight down, no horizon |
| knot | `knot.py` | close-up of the knot where the sticks cross; joins the flying kite to the one on the shelf |
| shelf | 1536×1024 | straight on, six boxes, one light each, the **same** kite as in the story |
| van, wheel | clear background | exact side view, hatch cut out, wheels painted out of the van so they can turn |
| street | 1343×755 | side view, empty road, same light as the van |
| cloud, lantern | clear background | soft edges |
| five shop fronts | 676×336 | one family: same paint, same light, different streets |
| tcity, tfield | 1392×928, repeat without a seam | straight down, even light, no road or landmark (`ground.py`) |
| water, road, lane | `city.py` | OpenStreetMap shapes as distance pictures (`fetch/osm.sh`) |
| real, land | `nasa.py` | NASA colour of December 2026, measured height, how built-up, sun and shade (`fetch/nasa-tiles.mjs`) |
| map | `still.py` | the still map for people without motion |

`ear.mjs` scrolls the page with the sound on and prints how loud each scene is.

The pictures were made with ChatGPT and Gemini image tools from one shared description of light, lens and place. Names, prices and branches
are invented. Water, parks and roads: © OpenStreetMap contributors (ODbL), and the page says so. Colour: NASA HLS (contains modified Copernicus Sentinel data). Heights: NASA SRTM and ASTER GDEM,
a product of METI and NASA, **drawn 8 times taller because Dhaka is nearly flat; the page says that too.**
`?at=14.6` in the address opens the page at that moment (scroll in window heights), useful for stills.
