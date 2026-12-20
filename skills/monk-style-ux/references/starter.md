# Lumen · reusable interactive object study

The fictional lamp is an original model with a removable shade, diffuser, dial and base. Use this sample to understand the connection between product geometry, native scroll and deliberate inspection. It has no store, analytics or purchase workflow. Its measurements and appearance are illustrative.

## Try it or rebuild it

In the complete distribution open `demo/Lumen.html` in a modern browser after extraction. The HTML embeds its model, viewer and license. No local server or network request is required. Use normal page scroll, drag left or right, switch between Ember and Cobalt, turn by a fixed angle, separate the parts and reset the view. A manual assembly choice holds until reset. The finish survives a view reset. The short or narrow layout and reduced-motion mode use explicit controls without a long scroll. With no WebGL 2 or JavaScript there is an inline elevation drawing and a description of the assembly.

If you have the installed source only, copy [the source folder](../assets/product-story/) into a clean project directory. Use Node 20+ and npm. Install dependencies in the copy only. Initial installation needs access to the package registry.

```sh
npm install
npm test
npm run build
```

Open the resulting `Lumen.html`. The unbuilt `index.html` intentionally shows the static fallback. To regenerate the GLB after modifying [model.mjs](../assets/product-story/model.mjs), run `npm run model` before testing. Regeneration overwrites the sample model. Skip that step for a replacement GLB. Keep third-party license notices.

## Adapt without copying the sample design

| Source | Responsibility | Adaptation |
| --- | --- | --- |
| [index.html](../assets/product-story/index.html) | HTML, focus order, control labels, layout, SVG fallback | Rewrite around the actual decision. Replace all lamp imagery, labels, title, palette, description and fallback. |
| [lumen.glb](../assets/product-story/lumen.glb) | Texture-free object in binary glTF | Use a verified client model, then inspect names, scale, pivots, orientation and permitted finishes. |
| [pose.mjs](../assets/product-story/pose.mjs) | Reversible choreography | Change the scene beats, rest transforms, zoom and rotation limits. Reuse only the math that fits. |
| [viewer.mjs](../assets/product-story/viewer.mjs) | Loader, camera, input, lighting, lifecycle and fallback | Bind actual node and material names. Add texture cleanup or decoder paths if the model requires them. |
| [check.mjs](../assets/product-story/check.mjs) | Model, color and pose assertions | Replace sample-specific geometry and color expectations, keeping bounds and reversal tests. |
| [bundle.mjs](../assets/product-story/bundle.mjs) | Offline compilation and license | Keep inlining for a small portable example. For deployment use the site's bundler, cache assets independently and load heavy content on demand. |

The sample assumes shared enamel material, simple meshes, zero local Y for the two movable groups, self-contained binary data and no image textures. Keep scroll position, drag offset, inspection override and finish choice independent. Preserve typed inputs and order selections on context loss.

## Acceptance script for a real browser

1. Open the built file offline. Inspect the first and last views at 1440×900 and 390×844. Confirm the handle, base, controls and copy fit. Check a short viewport, long localized copy, text zoom and terminal scroll position.
2. Scroll slowly down, flick back up, reload halfway. Verify the model disassembles and returns without snapping or forced navigation. Reach the details immediately with the skip link.
3. Use Tab, Enter and Space to change the finish, separate, assemble, rotate and reset. Confirm focus, visible pressed state and logical reading order. Repeat with horizontal drag and a vertical swipe on a real phone. Try a canceled gesture.
4. Enable reduced motion while the page is open. Check that ordinary scrolling no longer controls the pose and that explicit inspection still works. Disable JavaScript, then try without WebGL. Inspect the fallback and details.
5. Check GPU and CPU traces on a target device. Compare idle, active, hidden and restored states. Check for leaks on repeated navigation. Node tests do not establish any of these visual or interaction results.
