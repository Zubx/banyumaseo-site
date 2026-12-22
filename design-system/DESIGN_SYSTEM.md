# Design System BanyumaSEO

**Status:** v0.2 (2026-12-22). **Palet: Serayu** (dipilih user 2026-12-22). Pemilik: user.
**Dipakai untuk:** website banyumaseo.id. Bukan untuk dokumen BZone/SAB.
**Versi visual:** halaman `/design-system/` (`npm run dev`, lalu buka `http://localhost:4321/design-system/`). noindex, tidak masuk sitemap.
**Token:** [`tokens.json`](./tokens.json) (sumber utama) → `build.js` → `src/styles/tokens.css` (hasil build, jangan diedit manual).

Mekanisme diambil dari design system Customer Support (token JSON → build → cek kontras otomatis). Warna, huruf, dan komponen baru, sengaja tidak memakai palet atau font BZone/ERP Indonesia.

---

## 1. Prinsip

1. **Satu halaman, satu ajakan.** Ajakan utama selalu chat WhatsApp. Tombol lain hanya untuk berpindah halaman.
2. **Bukti sebelum klaim.** Angka asli (Lighthouse, Search Console) dengan sumbernya. Demo fiktif wajib berlabel "Contoh". Tidak ada testimoni karangan.
3. **Ringan.** Font self-hosted, tanpa framework JS, gambar lewat `astro:assets`. Target: Lighthouse mobile ≥ 95, LCP < 1,5 detik. Situs ini sendiri adalah contoh kerja.
4. **Status tidak pernah hanya warna.** Selalu ikon + label.
5. **Lokal dan jujur.** Bahasa sehari-hari, menyapa "Anda", angka konkret, tanpa "terbaik" atau "dijamin halaman 1".

---

## 2. Warna

### Palet: Serayu (dipilih 2026-12-22)

| Token | Nilai | Pemakaian |
|---|---|---|
| `--bseo-primary` | `#0B5D6B` biru-hijau sungai Serayu | link, tombol utama, judul kecil, blok ajakan |
| `--bseo-on-primary` | `#FFFFFF` | teks di atas primary |
| `--bseo-primary-soft` | `#DDEFEE` | seksi berwarna lembut, kotak angka studi kasus |
| `--bseo-accent` | `#F2A93B` gula kelapa | badge dan sorotan kecil saja, tidak pernah teks |
| `--bseo-on-accent` | `#15171C` | teks di atas aksen |

Dua kandidat lain yang tidak dipilih (dicatat supaya tidak diusulkan ulang): Slamet (hijau hutan `#1E5A3A` + limau `#C9E265`; terlalu dekat dengan hijau tombol WA) dan Mendoan (terakota `#A63D24` + emas `#F0C04A`). Mekanisme `palettes` di `tokens.json` tetap ada kalau suatu saat perlu varian.

### Netral (sama di semua palet)

| Token | Nilai | Pemakaian |
|---|---|---|
| `--bseo-paper` | `#FBFAF7` | latar halaman (putih hangat) |
| `--bseo-surface` | `#F2EFE8` | seksi netral, footer |
| `--bseo-raised` | `#FFFFFF` | kartu |
| `--bseo-ink` | `#15171C` | teks utama, tombol sekunder |
| `--bseo-muted` | `#575B63` | teks sekunder |
| `--bseo-line` | `#E3DFD6` | garis, border kartu |
| `--bseo-wa` | `#0B7A3E` | tombol WhatsApp (hijau gelap supaya teks putih lolos kontras) |

### Status

| Peran | Latar / teks | Ikon | Contoh |
|---|---|---|---|
| good | `#DDF3E4` / `#0E5A2B` | ✓ | Terindeks |
| warning | `#FFF1C7` / `#7A4D00` | ⏸ | Menunggu klien, label "Contoh" |
| critical | `#FDE0E0` / `#A31F1F` | ! | Error di Search Console |

### Kontras

<!-- KONTRAS:start -->
_Dihitung oleh `build.js` pada 2026-12-22. Jangan diedit manual._

| Pasangan | Token (teks / latar) | Minimum | Serayu (default) |
|---|---|---|---|
| Teks utama di halaman | `--bseo-ink` / `--bseo-paper` | 4.5:1 | 17.18 ✔ |
| Teks utama di seksi netral | `--bseo-ink` / `--bseo-surface` | 4.5:1 | 15.61 ✔ |
| Teks sekunder di halaman | `--bseo-muted` / `--bseo-paper` | 4.5:1 | 6.53 ✔ |
| Teks sekunder di seksi netral | `--bseo-muted` / `--bseo-surface` | 4.5:1 | 5.93 ✔ |
| Link di halaman | `--bseo-primary` / `--bseo-paper` | 4.5:1 | 7.21 ✔ |
| Link di seksi netral | `--bseo-primary` / `--bseo-surface` | 4.5:1 | 6.55 ✔ |
| Tombol utama | `--bseo-on-primary` / `--bseo-primary` | 4.5:1 | 7.52 ✔ |
| Teks di seksi berwarna lembut | `--bseo-ink` / `--bseo-primary-soft` | 4.5:1 | 15.07 ✔ |
| Link / judul di seksi lembut | `--bseo-primary` / `--bseo-primary-soft` | 4.5:1 | 6.32 ✔ |
| Teks di atas aksen (badge) | `--bseo-on-accent` / `--bseo-accent` | 4.5:1 | 8.98 ✔ |
| Cincin fokus | `--bseo-primary` / `--bseo-paper` | 3:1 | 7.21 ✔ |
| Tombol WhatsApp | `--bseo-on-wa` / `--bseo-wa` | 4.5:1 | 5.43 ✔ |
| Status baik | `--bseo-status-good-fg` / `--bseo-status-good-bg` | 4.5:1 | 7.16 ✔ |
| Status perhatian | `--bseo-status-warning-fg` / `--bseo-status-warning-bg` | 4.5:1 | 6.46 ✔ |
| Status kritis | `--bseo-status-critical-fg` / `--bseo-status-critical-bg` | 4.5:1 | 6.10 ✔ |
<!-- KONTRAS:end -->

---

## 3. Tipografi

**Font:** Manrope Variable (`@fontsource-variable/manrope`), self-hosted dari domain sendiri. Satu file variable untuk semua bobot.

| Style | Ukuran | Bobot | Pemakaian |
|---|---|---|---|
| h1 | `clamp(36px → 60px)`, line-height 1.15, tracking -0.02em | 800 | satu per halaman |
| h2 | `clamp(28px → 40px)` | 800 | judul seksi |
| h3 | 20px | 700 | judul kartu |
| lead | `clamp(18px → 21px)`, warna muted | 400 | subjudul hero dan seksi |
| body | 17px, line-height 1.6 | 400 | teks biasa |
| small | 14px | 400–700 | keterangan, sumber angka |
| label | 12px kapital, tracking .05em | 800 | badge |

Angka harga dan statistik memakai `.tabular` (`font-variant-numeric: tabular-nums`).

---

## 4. Jarak, sudut, bayangan

| Token | Nilai |
|---|---|
| `--bseo-space-1` … `--bseo-space-9` | 4, 8, 12, 16, 24, 32, 48, 64, 96 px |
| Padding seksi | 64px (HP), 96px (≥ 900px) |
| `--bseo-radius-card` | 16px |
| `--bseo-radius-md` | 10px (tombol, FAQ) |
| `--bseo-radius-pill` | 999px (badge, status) |
| `--bseo-shadow-card` | bayangan lembut, hanya untuk kartu unggulan dan menu |
| `--bseo-shadow-focus` | cincin 2px warna primary dengan jarak 3px |
| `--bseo-layout-max` / `-narrow` | 1120px / 720px |

---

## 5. Komponen (`src/components/`)

| Komponen | Isi | Catatan |
|---|---|---|
| `Header` | logo, nav (desktop), tombol Chat WA, menu `<details>` di HP | sticky, tanpa JS |
| `Footer` | logo, tagline + area, nav jasa, kontak (NAP), kalimat soal peringkat | NAP untuk local SEO |
| `Logo` | wordmark "Banyuma**seo**", bagian "seo" warna primary | |
| `Hero` | eyebrow, H1, lead, CTA WA, tombol sekunder opsional, daftar bukti ✓ | satu per halaman |
| `KartuPaket` | nama, untuk siapa, "mulai" + harga, isi ✓, waktu kerja, tombol | `unggulan` = border primary + badge; harga dari `paket-harga.md` (workspace privat), batas bawah saja |
| `LangkahProses` | daftar bernomor 01–04 dengan garis atas primary | |
| `StudiKasus` | masalah → dikerjakan → angka (+ sumber angka) | `contoh` = label "Contoh, bukan klien nyata" |
| `Faq` | `<details>` tanpa JS | JSON-LD FAQPage dipasang di Fase 4 |
| `CtaBlok` | latar primary, judul, teks, tombol WA | penutup halaman |
| `Breadcrumb` | `<nav>` + `aria-current` | JSON-LD BreadcrumbList di Fase 4 |
| `KartuArtikel` | tanggal, menit baca, judul (seluruh kartu bisa diklik), ringkasan | |
| `WaMengambang` | tombol WA bulat kanan bawah | hanya di HP (< 900px) |
| `IkonChat` | ikon gelembung chat (SVG, `aria-hidden`) | dipakai di semua tombol WA |

Kelas global (`src/styles/global.css`): `.container`, `.narrow`, `.section`, `.section--surface`, `.section--soft`, `.eyebrow`, `.lead`, `.muted`, `.small`, `.btn` + `--primary`/`--secondary`/`--wa`, `.badge`, `.status--good/warning/critical`, `.visually-hidden`, `.skip-link`.

---

## 6. Do & Don't

**Do**
- Satu tombol WA yang menonjol per layar.
- Angka + sumber angka ("Sumber: Search Console, 28 hari").
- Label "Contoh" untuk demo fiktif.
- Harga "mulai" dari batas bawah, dengan satuan (sekali bayar / per bulan).

**Don't**
- Teks di atas warna aksen selain ink; aksen sebagai warna teks.
- Warna primary untuk tombol WA (tombol WA selalu `--bseo-wa`).
- Klaim tanpa bukti: "terbaik", "nomor 1", "dijamin halaman 1".
- Nama, data, atau angka klien BZone/SAB.

---

## 7. Belum diputuskan

- [x] Palet: Serayu (2026-12-22)
- [ ] Logo selain wordmark (ikon untuk favicon dan Google Business Profile)
- [ ] Gaya foto/ilustrasi (foto usaha lokal asli vs ilustrasi)
- [ ] Mode gelap (sekarang tidak ada)

## 8. Struktur file

```
design-system/
├─ DESIGN_SYSTEM.md  ← dokumen ini
├─ tokens.json       ← sumber utama token
└─ build.js          ← tulis src/styles/tokens.css + hitung kontras + isi tabel di atas
src/styles/
├─ tokens.css        ← hasil build (jangan diedit manual)
└─ global.css        ← reset, tipografi, kelas global
src/pages/design-system.astro ← panduan visual
```
