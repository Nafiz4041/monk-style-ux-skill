# From visual idea to a functioning interface

## Choose the smallest useful implementation

Inspect the current routes, framework, font loading, breakpoints, assets, component APIs, test commands and state store. Preserve the host's conventions and supported build targets. Introduce a rendering library only for a named interaction. Progressive enhancement matters most for the first view and conversion path.

| Request | Build | Check |
| --- | --- | --- |
| Production UI | Real routes, semantic content, verified integrations, data boundaries, tokens and states | Reload a deep link, cancel and retry, test touch, keyboard, failure and narrow widths |
| Front-end prototype | Functional interactions and clearly identified local or sample data | No false confirmations or simulated sales |
| Figma or design specification | Frames, component variants, constraints, reading order, keyboard behavior, failure states and asset notes | Both shortest and longest content, reflow, error and empty states |
| Local HTML | Relative or bundled assets, explicit offline boundaries, test the supplied opening method | Missing assets, cross-page storage and remote calls under local restrictions |
| Native app | Platform typography, safe areas, semantics, dynamic type and navigation conventions | Keyboard overlap, touch targets, accessibility sizes and back behavior |

## Design and build in the same order

1. Record the content hierarchy and route map. Give every link a destination and each control a state change. If the product has multiple roles, document the permissions before exposing actions.
2. Set role-based tokens for canvas, surface, ink, muted ink, border, focus, primary action, selected, danger and success. Keep the raw brand colors traceable. Apply contrast checks to the actual adjacent pair, including disabled explanations and overlay crops.
3. Build the first screen and the hardest real state with the same components. Choose media with known rights. Define image width and height, responsive sources and alt purpose. Load the likely LCP asset early. Lazy-load distant content and optional WebGL.
4. Map each user action to a source of truth. Model states explicitly. A button that opens a draft says so. Server-controlled price, access, availability and purchase confirmation require server evidence.
5. Add intentional interaction feedback and motion only after basic flows work. Handle cancellation, undo or recovery, stale responses and unmount. Explain what a passive fallback preserves.
6. Test the exact output. Confirm icons, web fonts, responsive images and paths survive packaging. Distinguish local execution, staging, publication and a released version.

## Interface recipes

**Storefront.** Sort by a person's task. Make important categories visible without hovering. Preserve facets when returning from a product. Maintain a canonical key for product, size, finish and customization. Entering five in a quantity field sets five. Incrementing adds one. Never duplicate a line on blur. A zero-based picker can remove a selection. In a confirmed cart use explicit removal or undo. Read customer-visible text before committing any order.

**Product configuration.** Separate UI selection, model rendering and commercial state. Keep one model for valid options. Validate combinations before reflecting a price. Cancel or ignore stale requests. Use named swatches, selected state, a size guide and an equivalent static image. Keep the summary available when the model fails. Never silently substitute another variant.

**Canvas editor.** Keep layers as data with stable IDs. Store transforms relative to the artboard, not the displayed pixels. Reuse the same geometry for preview and export. Keep originals distinct from reduced previews. Group a drag into one undo action. Test clipping, side swaps, locked and hidden layers, duplicate, selection after undo, layer reordering without dragging and keyboard focus after deletion.

**Dashboard.** Make the relevant change obvious beside the underlying number, time window, comparison and unit. One chart must answer one question. Use aligned tables for precise comparisons. Keep active filters visible and include a reset. Include loading, empty, stale, unauthorized and error states.

**Service inquiry.** Put eligibility, service area, indicative timing and required information beside the decision if known. Let the user review first. Preserve entered information through recoverable errors. Explain where files go. A mail link cannot attach a local file by itself.

**AI-assisted tool.** Show scope, source, editable preview, what will change and how to cancel. Keep destructive or external actions separate from generation. Preserve the original through retries and apply changes only to the intended selection. Design for incomplete, interrupted and inaccurate outputs.

## Shape the implementation to the stack

- HTML and CSS. Use real links, headings and labeled inputs. Set min-inline-size to zero on flexible columns, allow meaningful wrapping, preserve focus and reserve media geometry. Consider container queries for reusable cards. Keep essential content visible before scripts load.
- React and similar frameworks. Keep semantic content independent of canvas hydration. Store high-frequency animation values in non-rendering mutable state. Scope effects to the component and undo listeners, timelines, subscriptions and GPU allocations. Verify repeated entry and development double mount.
- Native UI. Reuse platform controls and back behavior. In Flutter separate animation ticks from business state, dispose controllers and respect the system's accessibility preferences. Describe device testing limitations.
- Localization. Test the actual script and fallback, including Bangla conjuncts, mixed numbers and names if relevant. Avoid splitting text into code units for animation. Use logical properties, appropriate line height and translated labels. Long text and 200% zoom can require an earlier breakpoint.
