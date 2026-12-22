"""Gambar unggulan (Open Graph, 1200x630 PNG) untuk semua halaman dan artikel BanyumaSEO.

Gaya terang dipilih user 2026-12-22: latar krem, lingkaran teal muda, logo, chip, judul + subjudul, garis aksen.
Jalankan dari root repo: python -I scripts/buat-gambar.py   (butuh Google Chrome dan node_modules terpasang)
Output: public/og/<slug>.png (slug sama dengan yang dicari src/layouts/Base.astro) + public/og.png (cadangan = beranda).
Halaman baru: tambahkan barisnya di HALAMAN. Artikel blog dibaca otomatis dari src/content/blog/*.md.
Judul dipecah di ": " atau "? " jadi judul besar + subjudul. Jangan tulis harga di gambar (harga bisa berubah).
"""
import html
import pathlib
import re
import shutil
import subprocess
import tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "og"
FONT = (ROOT / "node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2").as_uri()
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"

# slug (dari path URL), judul di gambar, chip
HALAMAN = [
    ("beranda", "Jasa Website dan SEO: Untuk UMKM di Purwokerto dan Banyumas", "Website & SEO"),
    ("jasa-pembuatan-website", "Jasa Pembuatan Website: Landing page dan company profile untuk UMKM", "Jasa Website"),
    ("jasa-seo", "Jasa SEO Bulanan: Google Maps, Search Console, dan artikel untuk usaha lokal", "Jasa SEO"),
    ("proses", "Proses Kerja: Dari chat WhatsApp sampai website jadi", "Proses"),
    ("portofolio", "Portofolio: Hasil kerja yang bisa Anda tes sendiri", "Portofolio"),
    ("tentang", "Tentang BanyumaSEO: Jasa website dan SEO dari Purwokerto", "Tentang"),
    ("kontak", "Hubungi Kami: Konsultasi gratis lewat WhatsApp", "Kontak"),
    ("blog", "Blog BanyumaSEO: Panduan website dan Google untuk pemilik usaha", "Blog"),
]

TEMPLATE = """<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:Manrope;src:url('{font}') format('woff2');font-weight:200 800}}
html,body{{margin:0;width:1200px;height:630px;overflow:hidden}}
.c{{position:relative;box-sizing:border-box;width:1200px;height:630px;padding:60px 72px;font-family:Manrope,sans-serif;display:flex;flex-direction:column;color:#15171C;background:#FBFAF7}}
.c:before{{content:"";position:absolute;right:-120px;top:-120px;width:520px;height:520px;border-radius:50%;background:#DDEFEE}}
.c:after{{content:"";position:absolute;left:0;bottom:0;width:100%;height:14px;background:#0B5D6B}}
.top{{display:flex;align-items:center;justify-content:space-between;position:relative;z-index:1}}
.logo{{font-size:40px;font-weight:800;letter-spacing:-.03em}} .logo span{{color:#0B5D6B}}
.chip{{border-radius:999px;padding:10px 22px;font-size:22px;font-weight:700;letter-spacing:.03em;text-transform:uppercase;background:#0B5D6B;color:#fff}}
.mid{{margin-top:auto;position:relative;z-index:1}}
h1{{margin:0;font-size:{fs}px;line-height:1.1;font-weight:800;letter-spacing:-.02em;max-width:1000px}}
p{{margin:20px 0 0;font-size:30px;line-height:1.35;font-weight:500;color:#575B63;max-width:980px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}}
.bar{{margin-top:32px;display:flex;align-items:center;gap:16px;font-size:22px;font-weight:700;color:#0B5D6B;position:relative;z-index:1}}
.bar i{{display:block;width:64px;height:6px;border-radius:3px;background:#F2A93B}}
</style></head><body><div class="c">
<div class="top"><div class="logo">Banyuma<span>SEO</span></div><div class="chip">{chip}</div></div>
<div class="mid"><h1>{h}</h1>{sub}</div>
<div class="bar"><i></i>{label} · banyumaseo.id</div>
</div></body></html>"""


def split_title(t):
    for sep in (": ", "? "):
        if sep in t:
            a, b = t.split(sep, 1)
            return a + ("?" if sep == "? " else ""), b
    return t, ""


def artikel():
    for md in sorted((ROOT / "src/content/blog").glob("*.md")):
        fm = md.read_text(encoding="utf-8").split("---")[1]
        if re.search(r"^draft:\s*true", fm, re.M):
            continue
        judul = re.search(r'^title:\s*"(.*)"', fm, re.M).group(1)
        yield f"blog-{md.stem}", judul, "Panduan"


def render(slug, judul, chip, label, tmp):
    h, sub = split_title(judul)
    fs = 76 if len(h) <= 30 else 64 if len(h) <= 52 else 54
    page = TEMPLATE.format(font=FONT, fs=fs, chip=html.escape(chip), h=html.escape(h),
                           sub=f"<p>{html.escape(sub)}</p>" if sub else "", label=label)
    src = tmp / f"{slug}.html"
    src.write_text(page, encoding="utf-8")
    png = OUT / f"{slug}.png"
    subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files",
                    "--window-size=1200,630", "--virtual-time-budget=4000", f"--screenshot={png}", src.as_uri()],
                   check=True, capture_output=True)
    print("ok", png.name, png.stat().st_size // 1024, "KB")


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    tmp = pathlib.Path(tempfile.mkdtemp())
    for slug, judul, chip in HALAMAN:
        render(slug, judul, chip, "BanyumaSEO", tmp)
    for slug, judul, chip in artikel():
        render(slug, judul, chip, "Artikel BanyumaSEO", tmp)
    shutil.copyfile(OUT / "beranda.png", ROOT / "public" / "og.png")
    shutil.rmtree(tmp, ignore_errors=True)


if __name__ == "__main__":
    main()
