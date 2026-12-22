# banyumaseo-site

Website BanyumaSEO (jasa website + SEO untuk UMKM Banyumas/Purwokerto). Catatan kerja, brand, paket-harga, dan klien ada di workspace privat `D:\Zub-Git\bnyms-claude\banyumaseo\` (baca `AGENTS.md` di sana untuk konteks dan aturan janji).

## Aturan

- Design system: ubah `design-system/tokens.json`, bukan `src/styles/tokens.css`. Detail di `design-system/DESIGN_SYSTEM.md`.
- Klaim di halaman mengikuti `banyumaseo/_shared/aturan-janji.md` di workspace: tanpa janji peringkat, tanpa data BZone/SAB, demo fiktif berlabel "Contoh".
- Data klien, penawaran, dan harga kontrak tidak masuk repo ini.
- Sebelum push: `npm run build` lolos, dan grep `dist/` untuk "BZone"/"bzone.id" = 0 hasil.
- Gambar OG/unggulan: `python -I scripts/buat-gambar.py` (gaya terang, dipilih user 2026-12-22) menulis `public/og/<slug>.png`; `Base.astro` memilih gambar per halaman dari path. Halaman baru: tambah baris di `HALAMAN` di skrip itu. Artikel blog terbaca otomatis. Gaya baru ditanyakan ke user dulu sebelum dijadikan template.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

- [Routing](https://docs.astro.build/en/guides/routing/)
- [Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Content collections](https://docs.astro.build/en/guides/content-collections/)
- [Styling](https://docs.astro.build/en/guides/styling/)
