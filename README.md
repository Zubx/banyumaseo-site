# banyumaseo-site

Website Banyumaseo (jasa pembuatan website + SEO, Banyumas/Purwokerto). Astro, output statis, di-host di Cloudflare Pages.

## Jalankan

```sh
npm install
npm run dev      # http://localhost:4321  (token design system dibangun otomatis)
npm run build    # gagal kalau ada pasangan warna yang tidak lolos kontras
npm run preview
```

## Struktur

- `design-system/`: token (`tokens.json`), `build.js`, dokumentasi `DESIGN_SYSTEM.md`
- `src/components/`, `src/layouts/`, `src/pages/`, `src/styles/`
- `public/_headers`, `public/_redirects`: aturan Cloudflare Pages (noindex untuk `*.pages.dev`, redirect 301)
- `src/config.ts`: nama, URL, nomor WA, email

## Deploy

Cloudflare Pages, integrasi Git: build `npm run build`, output `dist`. Push ke `main` = produksi, branch lain = URL preview.

## Aturan isi

Repo ini hanya berisi situs. Data klien, penawaran, dan harga kontrak tidak pernah masuk ke sini.
