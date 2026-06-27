# Kevin's Paper Airplanes

The website for **Kevin's Paper Airplanes** — custom-themed paper airplanes that actually fly.
Showcase now; "Order on Amazon" buttons wire up later.

Live at **[kevinpaperairplanes.com](https://kevinpaperairplanes.com)** (GitHub Pages).

## Stack

- **Vite + React + TypeScript**
- **Tailwind CSS v4** (theme tokens in [`src/index.css`](src/index.css))
- **React Router** for pages
- Deploys to **GitHub Pages** via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)

## Develop

```bash
npm install
npm run dev        # local dev server
npm run build      # production build to /dist
npm run preview    # preview the production build
```

## Project layout

| Path | What it is |
|------|------------|
| `src/pages/` | Home, Designs, DesignDetail, HowItWorks, About, Contact, NotFound |
| `src/components/` | Header, Footer, DesignCard, OrderButton, PriceTiers |
| `src/data/designs.ts` | The product catalog — **edit this to add/update planes** |
| `public/photos/` | Plane photos referenced by the catalog |
| `public/lab/app.html` | The original "Skin Machine" geometry tool (kept as a behind-the-scenes page) |
| `design-source/` | Original scans, PDFs, and quadrant map (not deployed) |

## Common edits

- **Add a design:** drop a photo in `public/photos/`, add an entry to `src/data/designs.ts`.
- **Wire up ordering:** set `amazonUrl` on a design in `designs.ts`. The button switches from
  "Coming soon" to "Order on Amazon" automatically.
- **Change prices:** edit the `priceTiers` on each design.

## Deploy

Push to `main` → GitHub Actions builds and publishes to Pages.
One-time setup in the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**,
then point the `kevinpaperairplanes.com` DNS at GitHub Pages (the `public/CNAME` file is already set).
