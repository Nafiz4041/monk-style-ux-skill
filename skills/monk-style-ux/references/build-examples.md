# Three build examples for agents

Use these as exercises in translating a decision into behavior. Replace every sample token, layout assumption and domain rule with the project's verified equivalent. Preserve a user's explicit constraints.

## A. An editorial composition that survives its container

**Brief.** A publisher has long article titles and portrait covers. The first screen should feel quiet. Preserve the whole cover and let the article title lead. A masthead, title, author, cover and reading link are sufficient. Attach the caption to the cover.

**Decision.** Test an image-led cover with compact caption against an article-led page. If readers choose by title, prefer the latter. Set two different widths for the story and the picture. Place the top of the title beside the top of the cover. Balance a short headline, allow ordinary wrapping for long ones. Preserve full height for letterforms in the actual font.

```html
<div class="issue">
  <article class="lead">
    <div class="intro">
      <p>Field notes</p>
      <h2><a href="./article.html">How the river changes after the last ferry</a></h2>
      <p>A walk along the east bank at dusk.</p>
    </div>
    <figure>
      <img src="./cover.webp" width="960" height="1200"
           alt="Two empty boats drawn up beside a landing">
      <figcaption>East bank at low tide</figcaption>
    </figure>
  </article>
</div>
```

```css
.issue { container-type: inline-size }
.lead {
  display:grid;
  gap:clamp(1.25rem,4cqi,5rem);
  padding-block:clamp(2rem,6cqi,6rem);
  border-block-start:1px solid currentColor;
}
.lead > * { min-inline-size:0 }
.lead h2 {
  margin-block:.35em;
  font-size:clamp(2rem,1.1rem + 4cqi,5.75rem);
  line-height:1.08;
  font-weight:500;
  overflow-wrap:anywhere;
  text-wrap:balance;
}
.lead h2:lang(bn) { line-height:1.4; letter-spacing:normal }
.lead a { color:inherit; text-underline-offset:.12em; text-decoration-thickness:.04em }
.lead figure { margin:0 }
.lead img { inline-size:100%; block-size:auto; display:block }
.lead figcaption { margin-block-start:.55rem; font-size:.9375rem }
@container (min-width: 47rem) {
  .lead { grid-template-columns:minmax(0,7fr) minmax(0,5fr); align-items:start }
}
```

**Reject if** a fallback font obscures the caption, the line spacing clips marks, or a long title pushes the reading action outside its cell. The sample paths are illustrative. Supply a real route and asset. Verify keyboard focus and a narrow parent inside a wide page. Decide whether the actual cover carries information that needs a fuller text equivalent.

## B. A print-order quantity flow

**Brief.** A visitor needs several sizes of one design for a team. Price requires a quote. They want to change quantities in place.

**State.** Separate transient text from committed integers. A blank draft during typing is legal. A submitted blank, fractional quantity, negative number or amount above a verified stock or order limit is an error. An error is attached to its input and remains editable. Distinguish screen quantity total from any server-produced price.

```js
// Illustrative zero-based draft picker. One entry per verified line identity.
function updateLines(lines, key, raw, maximum = Number.MAX_SAFE_INTEGER) {
  const text = String(raw).trim();
  const count = Number(text);
  if (!/^\d+$/.test(text) || !Number.isSafeInteger(count) || count > maximum) {
    return { lines, error: "Enter a whole number within the available quantity." };
  }
  const next = new Map(lines);
  if (count === 0) next.delete(key);
  else next.set(key, count);
  return { lines: next, error: null };
}
```

Use a stable composite key such as JSON.stringify([productId, colorId, sizeId, artworkId, revisionId, placementId]). Distinguish duplicate customizations. Give plus and minus buttons accessible names that include the size. On pointer down and blur avoid committing a stale draft twice. Increment from the latest valid state. Do not assume a maximum. Return a useful limit in the error when known. Use an explicit removal path in a saved order.

**Screen.** The catalogue helps people choose products. Place size quantities on product detail or in a variant chooser. Show “5 items” next to “Review quote” and explain that review precedes sending. Provide an edit route back to intact selections. For instant-purchase stores honor the actual cart model.

**Test.** Start empty. Set M to 2 and L to 3. Repeat the L input event. Expect 5. Decrement M twice. Expect 3 and no negative amount. Enter an invalid L value. Preserve the last valid value, show the draft error and block review until corrected. Exercise two different artworks on one size and a service failure. Never issue a live quote during a dry run.

## C. Artwork editor with an optional 3D preview

**Layout.** Put the active side, printable region and zoom close to the canvas. Make selection, layers, undo and redo persistently discoverable. The selection determines the inspector. On a phone retain a visible stage, one tool strip with accessible labels and a dismissible properties sheet. Do not let the keyboard obscure the field or the affected object.

**Model.** Use a document version, unit and print specification. Keep independent front, front chest and back artboards in physical coordinates. Apply any mutually exclusive placement rules from production. A chest print is a front option. Changing sides or preview modes never silently loses layers. Ask before destructive conversion. Each layer has an ID, kind, source or editable path, transform, order, visibility, lock and style. Store the last used fill and stroke colors separately from their enabled states. A zero-width stroke is invisible. Warn about fully invisible artwork and retain selection through the layer list.

**Tools.** Use labeled icons for rectangle, circle, star and polygon. Store radius, point count and inner radius as appropriate. Keep editable text and a signed curvature parameter. For a simple arch use an SVG path from (0,0) to (width,0) with quadratic control point (width/2, −2 × bend). Its midpoint is −bend in SVG coordinates. Zero returns a straight baseline. Center text at path offset 50%, check overflow after font changes and retain Unicode shaping. Load only licensed fonts with required glyph coverage. Preserve editable originals if export requires outlined copies.

**Layers.** Expose move forward, backward, to front and to back separately from history navigation. Support reordering without dragging, item visibility, lock, duplicate and removal. Commit one undo transaction per meaningful edit. A fresh edit after undo clears the redo branch. Restore the selected ID and artboard after undo. Never let a locked layer move.

**Files.** Paginate the complete design library against a known count. Check category and search coverage, empty pages and failed thumbnails. Upload progress, validation, retry and a user-visible error must survive selection changes. Treat uploaded SVG and other files as untrusted. Avoid rendering arbitrary markup. Use vetted file handling and validate on the server for production.

**Proof.** Derive a preview texture from the same artboard and map only the permitted UV area. Keep guide lines, selection handles and mockup folds out of the production output. Convert inches × required DPI to export pixels using the actual printer's settings. Check cut or bleed boundaries, transparency and source resolution. An interactive 3D mockup is secondary to an accurate flat proof. Verify the saved document, reloaded preview and exported file agree for each side.
