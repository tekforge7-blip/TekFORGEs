# TEKFORGE — marketing site

Marketing site for **TEKFORGE**, a technology education and applied-engineering institution.
The UI follows the TEKFORGE brand system (tokens, type, spacing, and interaction primitives).

## Stack

| Layer | Choice |
|---|---|
| Framework | Vite + React 19 SPA |
| Routing | React Router (`react-router-dom`) |
| Metadata | React Helmet Async (per-route title/meta/canonical/OG/Twitter) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 via `@tailwindcss/vite` (`@theme` tokens in `src/globals.css`) |
| Fonts | Syne, Plus Jakarta Sans, JetBrains Mono via Fontsource variable packages |

## Project structure

```text
index.html
vite.config.ts
tsconfig.json
public/
  evidence-demo-day.jpg
  robots.txt
  sitemap.xml
src/
  main.tsx                 # app bootstrap: fonts, globals.css, HelmetProvider
  App.tsx                  # router and route table
  globals.css              # Tailwind + brand tokens/utilities
  layouts/RootLayout.tsx   # skip link, header, main outlet, footer
  pages/                   # route pages
  components/              # shared UI and page sections
  lib/
    content.ts             # site copy/content source of truth
    seo.ts                 # SEO defaults/helpers
```

---

## Design tokens

Design tokens are defined in `src/globals.css` under Tailwind v4 `@theme`. Key brand colors include Forge (`#ff3b00`), Obsidian (`#0f172a`), Surface (`#f8fafc`), Line (`#e2e8f0`), and Steel (`#64748b`), with supporting shades/utility classes used throughout the UI.

## Running locally

```bash
npm install
npm run dev      # Vite dev server
npm run lint     # TypeScript check (tsc --noEmit)
npm run build    # Type-check + production build
npm run preview  # Preview production build
```

## Notes

- **SPA SEO**: metadata is injected client-side with React Helmet Async. Crawlers that do not execute JavaScript may not see per-route metadata.
- **Static host deploys**: configure SPA fallback/rewrites to `index.html` so direct loads to routes like `/about` work.
- **Forms**: `ContactForm`/`WaitlistForm` currently validate client-side and show success state; wire them to a real endpoint before production use.
