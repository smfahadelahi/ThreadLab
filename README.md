# ThreadLab

A premium, mobile-first 3D-style t-shirt design studio for print-on-demand sellers and streetwear creators.
**Design a sellable t-shirt in 30 seconds.**

## Stack

- React 18 + Vite
- Tailwind CSS
- Framer Motion
- Zustand (state + localStorage persistence)
- Canvas-based export engine (mockups, 300 DPI print files, social sizes)

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build
```

## What's inside

- **Home / Dashboard** — hero mockup, quick actions, trending templates, saved designs grid, search.
- **Design Editor** — realistic garment mockups (photographic cutouts with fabric folds), live blend of your
  artwork into the fabric, drag / pinch / scroll / rotate handles, dashed print-area guide with out-of-bounds
  warning, front/back 3D flip, undo/redo, garment & color switching, upload, local AI-style design composer,
  text (incl. Bangla fonts + curved text), sticker library, one-click placements, print effects
  (puff / embroidery / distressed / washed), studio backdrops and neck labels.
- **Export / Product Pack** — front, back, close-up and 5 colorways; PNG mockup, transparent 300 DPI print
  file, Instagram 1:1, Story 9:16 and Daraz/Shopify white-background downloads; AI product copy
  (name, English + Bangla caption, price suggestion, 15 hashtags); Free vs Pro ($5/mo) watermark logic.

Designs persist in `localStorage` — no account needed.

Garment photography in `public/assets` was generated and keyed to transparent PNGs
(see `scripts/key_garments.py`).
