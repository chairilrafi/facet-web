# DESIGN.md — Facet Crystal (Main-site)

Sumber kebenaran tunggal untuk identitas visual, token, dan aturan desain main-site `facet-web`.
Agent & developer **wajib** merujuk file ini sebelum menambah warna, font, atau komponen baru.

---

## 1. Brand

**Nama aplikasi adalah `Facet`** — dipakai sebagai wordmark, title metadata, dan credit footer.
Dibuat oleh **Chairil Raffi Purnama** (`chairilraffi@gmail.com`).

### Narrative spine — "Crystal Precision"

| Prinsip | Wujud konkret |
| --- | --- |
| **Facet** | Potongan bersudut (bukan sekadar `border-radius`). Sudut terpotong 45°, siluet octagonal. |
| **Refraction** | Satu pita cahaya prismatik ter-clip — bukan gradient pelangi. |
| **Calibration** | Grid presisi, garis rhythm tipis 1px, tabular numerals. |
| **Isolation** | Tiap facet = satu entitas mandiri (rekening merchant, cabang). Motif berulang karena bermakna. |

**Dilarang**: blob mengambang, orb glow, glassmorphism tanpa alasan, gradient ungu→biru "AI".

### Larangan copy (anti-slop)

Jangan pakai: unleash, elevate, revolutionize, next-gen, seamless, powerful solution, transformative.
Jangan pakai nama brand palsu: Acme, Nexus, Flowbit, Quantumly, NovaCore.

---

## 2. Token Architecture

Tiga lapis: **primitive → semantic → component**, satu file `app/globals.css`.
Komponen tidak boleh memakai hex mentah di `app/` & `components/`.

### 2.1 Primitive

```css
--facet-100: #dbe6ff;
--facet-200: #b9cdff;
--facet-300: #8ab0ff;
--facet-400: #4f7df0;   /* accent */
--facet-500: #2f5fe0;
--facet-600: #1d4ed8;   /* primary interactive */
--facet-700: #183fae;
--facet-800: #12275c;   /* primary anchor */
--facet-900: #0a1533;   /* ink / deep background */
--prism-100: #eaf1ff;   /* highlight refraksi */

--paper: #f8fafc;
--surface: #e2e8f0;
--hairline: #dfe5ee;
```

### 2.2 Semantic

```css
--color-bg: var(--paper);
--color-fg: var(--facet-900);
--color-primary: var(--facet-600);
--color-primary-hover: var(--facet-800);
--color-accent: var(--facet-400);
--color-surface: var(--surface);
--color-hairline: var(--hairline);
--color-inverse-bg: var(--facet-900);
--color-on-dark: #ffffff;
```

Alias `--brand-*` dipetakan ke token di atas untuk komponen state (`StatePage`/`StateViews`).

### 2.3 Component

```css
--card-bg: #ffffff;
--card-border: var(--color-hairline);
--card-radius: 20px;
--control-radius: 12px;
--shadow-device: 0 24px 60px -30px rgb(10 21 51 / 0.45);
```

Tailwind mapping (`tailwind.config.ts`): `facet-100..900` (dengan `color-mix` agar modifier opacity jalan),
`prism`, `paper`, `surface`, `hairline`, `ink`, `primary`; radius `card`/`control`;
font `display`/`body`/`mono`; `max-w-shell` (1200px), `max-w-reading` (720px).

**Light-only** — belum ada mode gelap.

---

## 3. Tipografi

Self-host via `next/font/google` (`app/layout.tsx`). Font tema demo (`Manrope`, `Lora`,
`Playfair Display`) dimuat untuk mock situs di `MarketingHero`/`ThemeShowcase`, bukan untuk main-site.

| Peran | Font | Bobot | Catatan |
| --- | --- | --- | --- |
| Display / headline | **Plus Jakarta Sans** | 500–600 | tracking ketat (`-0.02em`), hindari extra-bold shouting |
| Body / UI | **Inter** | 400–600 | body 16px, caption 12–14px |
| Label teknis / meta | JetBrains Mono | 400–500 | uppercase, tracking lebar, hanya untuk label & meta |

Skala: `display-xl` 3.75rem/1.08 · `display-lg` 2.25rem/1.15 · `display-md` 1.5rem/1.25 ·
`body-lg` 1.125rem/1.6 · `body` 1rem/1.6 · `caption` 0.75rem/1.5 · `micro` 0.6875rem.

Aturan: H1 hero maksimal 2–3 baris, 5–10 kata. Jangan gradient text sebagai "premium".

---

## 4. Radius, Spacing, Elevasi

**Radius**: `control 12px` · `card 20px` · `pill full` · `facet` = potongan sudut, bukan radius.

**Spacing** (basis 4px): `1=4` `2=8` `3=12` `4=16` `6=24` `8=32` `12=48` `16=64` `24=96`.
Section vertikal: `py-24` (96px) desktop, `py-16` mobile. Antar-section dijaga rata & lapang.

**Elevasi**: nyaris datar. Hanya satu shadow lembut di mockup device:
`0 24px 60px -30px rgb(10 21 51 / 0.45)`. Kartu konten tanpa shadow — gunakan hairline.

---

## 5. Bahasa Facet (motif kristal)

| Utility | Bentuk | Dipakai di |
| --- | --- | --- |
| `.facet` | potong sudut kanan-bawah 45° | panel bersudut |
| `.facet-corner` | potong sudut kiri-atas 45° | kartu kecil |
| `.facet-gem` | potong dua sudut berlawanan (siluet permata) | CTA block, panel misi |
| `.facet-band` | pita cahaya prismatik ter-clip | hero / panel gelap (satu momen refraction) |
| `.facet-mesh` | jaring segitiga facet sangat samar | background section penutup |
| `.rhythm-lines` | garis vertikal tipis 1px | background section |

**FacetMark** (`components/FacetMark.tsx`) — glif facet: siluet octagonal, garis facet konvergen,
1–2 facet terisi `--facet-400`. Dipakai di nav, footer, favicon (`app/icon.svg`), artikel, state page.

Aturan: motif facet **harus** punya alasan struktural. Jangan tabur facet sebagai dekorasi acak.

---

## 6. Warna — aturan pakai

| Peran | Token | Frekuensi |
| --- | --- | --- |
| Primary action | `--facet-600` | satu aksi utama per viewport |
| Accent | `--facet-400` | hemat — highlight & label, bukan tombol dominan |
| Ink surface | `--facet-900` | section gelap (trust, payment, closing) |
| Paper | `--paper` | mayoritas section terang |

Gradient diizinkan **hanya** tonal rendah kroma & selaras palette.
Terlarang: rainbow, purple→blue "AI", pink→orange "creator", neon halo.
Kontras teks minimal 4.5:1 untuk body; teks di atas foto wajib overlay tonal.

---

## 7. Komponen

| Komponen | Peran | Catatan |
| --- | --- | --- |
| `SiteNav` | navigasi | varian `overlay` (hero) & `solid`; toggle bahasa ID/EN, CTA ke `/trial` |
| `MarketingHero` | hero | asymmetric split `min-h-svh`, foto crossfade + overlay, proof rail, mini-browser situs demo dari `TEMPLATE_STYLE` |
| `TrustStrip` | bukti | ink, 2×2 hairline grid |
| `ModuleBento` | modul | bento gapless, satu sel CTA |
| `PaymentShowcase` | 3 mode pembayaran | segmented control + hairline steps |
| `PaymentCompare` | tabel banding mode | 3 kartu kolom, satu ter-highlight |
| `AppShowcase` | dashboard preview | tab interaktif, frame produk |
| `ThemeShowcase` | carousel tema | 3 tema situs demo, deck 3D floating, auto-rotate |
| `MultiSite` | multi-cabang | foto full-bleed + kartu cabang |
| `NewsSection` | artikel | featured + 2 compact dari `lib/posts.ts` |
| `MarketingFaq` | FAQ | accordion hairline + diamond bullet |
| `Pricing` | harga | 4 tier (Basic·Pro·Business·Enterprise) |
| `ReviewsShowcase` | review pelanggan | kiri quote, kanan foto, auto-rotate |
| `TestimonialCta` | penutup | mini minimalist, satu CTA dominan |
| `SiteFooter` | footer | kolom link + wordmark raksasa flush ke dasar |
| `FacetMark` | glif | SVG facet, `currentColor` + `--facet-*` |
| `CrystalDivider` | pemisah | transisi antar-section bersudut facet |
| `Reveal` | animasi | primitif scroll-reveal (`Reveal`/`RevealGroup`/`RevealItem`) |
| `FeaturesPage` | halaman `/features` | tabel compare 4 tier × 7 kategori |
| `AboutPage` | halaman `/about` | masthead + panel misi + values + stats |
| `ContactPage` | halaman `/contact` | kanal email + jam operasional |
| `LegalPage` | `/privacy` `/terms` `/security` | render dokumen legal dari `copy.legal` |
| `TrialPage` / `TrialForm` | halaman `/trial` | masthead + rail benefit + CTA ke dashboard |
| `BlogIndex` / `BlogArticle` | `/blog` | index + artikel detail dari `lib/posts.ts` |
| `StatePage` / `StateViews` / `StateIllustration` | state | 404/500/loading/empty |
| `LangProvider` | i18n | context global ID/EN |

Route wajib bahasa Inggris (`/features`, `/about`, `/contact`, `/privacy`, `/terms`,
`/security`, `/trial`, `/blog`).

---

## 8. Animasi

- Framer Motion untuk reveal & carousel; hormati `useReducedMotion()`.
- Hanya menganimasikan `transform`, `opacity`, warna, dan shadow.
- `Reveal` = primitif scroll-reveal; section memakai stagger ringan.
- `.bk-press` untuk feedback tekan tombol state page.

---

## 9. Data dummy

| Data | Sumber |
| --- | --- |
| Copy landing, legal, meta | `lib/i18n.ts` (`dict.id`, `dict.en`) |
| Artikel blog | `lib/posts.ts` (`POSTS`) |
| Tema situs demo | `lib/theme.ts` (`TEMPLATE_STYLE`) |

Tidak ada fetch API/backend. Ganti data langsung di file di atas.

---

## 10. Do / Don't

**Do**

- Pakai token; jangan hex mentah di `app/` & `components/`.
- Jaga ritme section: `py-24`, antar-section rata.
- Satu aksi primer dominan per viewport.
- Uji 320px, 768px, 1280px.

**Don't**

- Shadow tebal, border abu tebal, kartu putih datar di atas putih.
- Tiga kolom statistik palsu, chart data karangan, ticker logo tak terbaca.
- Emoji sebagai ikon.
- Ikon di dalam lingkaran berwarna-warni.

---

## 11. Changelog

- 2026-12-26: rebrand penuh Safir → Facet, main-site only (landing tenant, booking,
  portal pelanggan dihapus), data dummy lokal, token `--facet-*`, light-only.
- 2026-09-17: dokumen awal — brand Safir, token tiga lapis, bahasa facet, komponen, aturan blog.
