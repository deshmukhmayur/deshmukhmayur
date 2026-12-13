# Profile visual direction

The profile uses hand-drawn pictures in the style of a loose sketchbook. Each picture is a static SVG with no animation.

## Pictures

- `art/idea.excalidraw`: the idea canvas under the introduction, showing a weekend project that grows into a sketch with crossed-out estimates. Rendered to `assets/idea-light.svg` and `assets/idea-dark.svg`.
- `art/desk.excalidraw`: the desk under "My corner", followed by a short paragraph. Rendered to `assets/desk-light.svg` and `assets/desk-dark.svg`.

Edit the `.excalidraw` sources in Excalidraw, then run `npm run art` to re-render both pictures in light and dark. Rendering uses Excalidraw's CLI and needs Chrome or Chromium; set `EXCALIDRAW_BROWSER_PATH` if it is not in a default location.

## Style

- One orange accent (`#e8590c`) for the key line or point in each picture.
- A pale orange wash (`#ffd8a8`) for fills, and a muted grey (`#868e96`) for secondary text. Ink is `#1e1e1e`.
- Light and dark versions use the same drawing with a transparent background. The README picks one with `prefers-color-scheme`.
- Keep the drawings rough and asymmetric, with a few crossed-out or unfinished lines. Keep the text short.
