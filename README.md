# facet-web

Marketing site **Facet** — landing template dengan data dummy lokal, tanpa backend.
Next.js 15 App Router, TypeScript, Tailwind CSS 3, Framer Motion. Port dev **3112**.

Design system: [`DESIGN.md`](./DESIGN.md).

## Route

Semua path berbahasa Inggris; copy dwibahasa (ID/EN) lewat `lib/i18n.ts`.

| Route | Fungsi |
|---|---|
| `/` | Landing 13 section |
| `/features` | Tabel banding 4 tier × 7 kategori |
| `/trial` | Halaman trial + CTA ke dashboard (`NEXT_PUBLIC_CMS_URL`) |
| `/about` | Misi, values, stats |
| `/contact` | Kanal email + jam operasional |
| `/blog` | Index artikel + filter kategori |
| `/blog/[slug]` | Detail artikel + TOC + related |
| `/privacy`, `/terms`, `/security` | Dokumen legal dwibahasa |

Redirect permanen `/fitur` → `/features` (`next.config.ts`).

## Data dummy

- Copy landing + legal: `lib/i18n.ts` (`dict.id` / `dict.en`).
- Artikel blog: `lib/posts.ts` (`POSTS`, helper `getPost`, `getRelatedPosts`, ...).
- Tema situs demo (hero, `ThemeShowcase`): `lib/theme.ts` (`TEMPLATE_STYLE`).

Tidak ada fetch API. Semua data lokal dan bisa diganti langsung di file di atas.

## Bilingual

Context global `components/LangProvider.tsx`, dictionary `lib/i18n.ts`, cookie
`booking.lang`. Default **ID**, toggle ID/EN di `SiteNav` dan halaman lain.

## Env

| Var | Default | Fungsi |
|---|---|---|
| `NEXT_PUBLIC_CMS_URL` | `http://localhost:3111` | Tujuan CTA trial/register |
| `NEXT_PUBLIC_SITE_URL` | `http://localhost:3112` | Origin kanonis (metadata/OG) |

## Dev

```bash
npm install
npm run dev        # :3112
npm run typecheck  # tsc --noEmit
npm run lint       # next lint
```

> Jangan `npm run build` saat dev server aktif — menimpa `.next/`.
