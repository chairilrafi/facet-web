# Facet Web

Domain-neutral marketing site template crafted with the **Crystal** design system (3-layer CSS tokens, faceted `FacetMark`, calm hairline elevation, bilingual ID/EN).

Built to run **100% locally with dummy data** — no backend server, database, or environment variables required.

## Features

- **Crystal Design System** — Light-only 3-layer tokens (`primitive → semantic → component`) in `app/globals.css`, mapped to Tailwind (`facet-100…900`, `paper`, `surface`, `hairline`, `ink`).
- **Local Dummy Data** — Landing copy, legal docs, and blog articles live in `lib/i18n.ts` and `lib/posts.ts`. Zero API calls.
- **Bilingual (ID / EN)** — Global language context (`components/LangProvider.tsx`) with a dictionary, cookie-persisted (`booking.lang`), default **ID**.
- **Full Marketing Suite** — 13-section landing, pricing comparison, features table, trial page, about, contact, legal pages, and a blog with article detail + TOC.
- **Theme Previews** — Hero and `ThemeShowcase` render sample booking sites from four demo themes (`lib/theme.ts` → `TEMPLATE_STYLE`).
- **Motion with Restraint** — Framer Motion reveals and carousels, respecting `prefers-reduced-motion`.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 15 (App Router) + React 19 + TypeScript |
| Styling | Tailwind CSS v3 + CSS custom properties |
| Fonts | Inter, Plus Jakarta Sans, JetBrains Mono (`next/font`) |
| Motion | Framer Motion |
| Package Manager | pnpm |

## Quick Start

```bash
git clone https://github.com/chairilrafi/facet-web.git
cd facet-web
pnpm install
pnpm dev
```

Open **`http://localhost:3000`**.

## Available Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start Next.js dev server on port `3000` |
| `pnpm typecheck` | Run TypeScript type check (`tsc --noEmit`) |
| `pnpm lint` | Run Next.js lint |
| `pnpm start` | Serve the production build on port `3000` |

> Do not run `pnpm build` while the dev server is active — it overwrites `.next/`.

## Routes Overview

### Marketing

- `/` — 13-section landing (hero, trust, modules, payments, compare, app showcase, themes, multi-site, news, FAQ, pricing, reviews, closing)
- `/features` — Plan comparison table (4 tiers × 7 categories)

### Company

- `/about` — Mission, values, stats
- `/contact` — Email channel + operating hours
- `/trial` — Trial page + CTA to the dashboard

### Content

- `/blog` — Article index with category filter
- `/blog/[slug]` — Article detail with TOC and related posts
- `/privacy`, `/terms`, `/security` — Bilingual legal documents

Route paths are always English. Permanent redirect `/fitur` → `/features` (`next.config.ts`).

## Project Structure

```text
facet-web/
├── app/              # Routes, layout, globals.css, icon
├── components/       # Landing sections, pages, shared UI, states
├── lib/
│   ├── i18n.ts       # Copy dictionary ID/EN (landing, legal, meta)
│   ├── posts.ts      # Dummy blog articles
│   ├── theme.ts      # Demo theme styles for hero/theme showcase
│   ├── lang-server.ts# Server-side language resolution (cookie)
│   └── seo.ts        # Page metadata helpers
└── DESIGN.md         # Visual source of truth
```

## Customization

- **Brand & Colors** — Edit `--facet-100` to `--facet-900` and semantic tokens in `app/globals.css`.
- **Copy & Navigation** — Update `lib/i18n.ts` (both `id` and `en`).
- **Blog Articles** — Edit `POSTS` in `lib/posts.ts`.
- **Demo Themes** — Edit `TEMPLATE_STYLE` in `lib/theme.ts`.
- **Logo / Mark** — `components/FacetMark.tsx` and `app/icon.svg`.

## Environment Variables (optional)

| Variable | Default | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_CMS_URL` | `http://localhost:3111` | Trial/register CTA destination |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3000` | Canonical origin for metadata / OG |

## Design

See [`DESIGN.md`](./DESIGN.md) for the complete visual system.

## License

MIT
