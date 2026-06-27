# Paper Airplane Skin Machine

Turn a theme — *"make it look like a pig"*, *"like the Brazil flag"* — into a print-ready,
double-sided sheet that, when folded, paints that picture onto a paper airplane.

The physical sheet is hand-traced and divided into **16 lettered pieces (A–P)**.
Green pieces are on one face of the paper, blue pieces on the other. Almost everything
comes in left↔right mirror pairs.

## How it works (the four layers)

1. **Quadrant Map** ✅ — every piece's face, mirror-twin, role, and shape. → [`quadrant-map.json`](quadrant-map.json)
2. **Assembly / fold map** ⏳ — where each lettered piece lands on the *finished folded plane*,
   and how it's rotated/mirrored. Reverse-engineered from a photo of the folded plane.
3. **Theme planner** ⏳ — decides which piece carries which part of the picture.
4. **Renderer** ⏳ — bakes a finished-plane design back onto the two flat sheets and exports
   two print-ready images (green side + blue side).

The art itself is generated externally (e.g. ChatGPT) from per-piece briefs the machine produces;
the machine is the geometry/planning brain.

## Files

| File | What it is |
|------|------------|
| [`app.html`](app.html) | The app — open in a browser, no install. Renders both halves, all 16 pieces, mirror pairs. |
| [`quadrant-map.json`](quadrant-map.json) | Canonical spec: face, twin, role, schematic geometry per piece. |
| `img20260627_*.pdf` | The original hand-traced scans (nose half + body half). |

## Run it

Double-click `app.html`. That's it — it runs offline in your browser.

## Status

`v0` scaffold. Geometry is a faithful *schematic* of the scans, not exact measurements —
being replaced by a precise vector. The fold map (layer 2) is pending a photo of the folded plane.
