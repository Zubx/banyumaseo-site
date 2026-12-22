// Build design token Banyumaseo.
// tokens.json -> src/styles/tokens.css, lalu hitung kontras WCAG semua pasangan warna untuk
// setiap palet dan tulis tabelnya ke DESIGN_SYSTEM.md (di antara penanda KONTRAS:start/end).
// Keluar dengan kode 1 kalau ada pasangan yang tidak lolos, sehingga `npm run build` ikut gagal.
// Dijalankan otomatis oleh `npm run build` dan `npm run dev` (script prebuild/predev).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const tokens = JSON.parse(fs.readFileSync(path.join(dir, 'tokens.json'), 'utf8'));
const P = tokens.$prefix;
const DEFAULT = tokens.$defaultPalette;

function flatten(node, prefix, out) {
  for (const [k, v] of Object.entries(node)) {
    if (k.startsWith('$')) continue;
    const p = prefix.concat(k);
    if (v && typeof v === 'object' && '$value' in v) out[p.join('.')] = v.$value;
    else if (v && typeof v === 'object') flatten(v, p, out);
  }
  return out;
}

const { palettes, ...base } = tokens;
const baseFlat = flatten(base, [], {});
const paletteFlat = Object.fromEntries(Object.entries(palettes).map(([n, p]) => [n, flatten(p, [], {})]));
if (!paletteFlat[DEFAULT]) throw new Error(`$defaultPalette "${DEFAULT}" tidak ada di palettes`);

// color.ink -> --bseo-ink ; color.status.good-bg -> --bseo-status-good-bg ; font.size.h1 -> --bseo-font-size-h1
const varName = key => `--${P}-` + key.replace(/^color\./, '').replace(/\./g, '-');
const decls = (map, indent) => Object.entries(map).map(([k, v]) => `${indent}${varName(k)}: ${v};`).join('\n');

let css = `/* Dihasilkan oleh design-system/build.js dari tokens.json. Jangan diedit manual. */
:root {
${decls(baseFlat, '  ')}
  /* palet default: ${DEFAULT} */
${decls(paletteFlat[DEFAULT], '  ')}
}
`;
for (const [name, map] of Object.entries(paletteFlat)) {
  css += `\n[data-palette="${name}"] {\n${decls(map, '  ')}\n}\n`;
}
const cssPath = path.join(dir, '..', 'src', 'styles', 'tokens.css');
fs.mkdirSync(path.dirname(cssPath), { recursive: true });
fs.writeFileSync(cssPath, css);

// ---------- kontras ----------
function lum(hex) {
  const h = hex.replace('#', '').slice(0, 6);
  const c = [0, 2, 4].map(i => parseInt(h.substr(i, 2), 16) / 255)
    .map(v => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };

// [fg, bg, keterangan, minimum]  (4.5 = teks, 3 = elemen grafis / cincin fokus)
const PAIRS = [
  ['color.ink', 'color.paper', 'Teks utama di halaman', 4.5],
  ['color.ink', 'color.surface', 'Teks utama di seksi netral', 4.5],
  ['color.muted', 'color.paper', 'Teks sekunder di halaman', 4.5],
  ['color.muted', 'color.surface', 'Teks sekunder di seksi netral', 4.5],
  ['primary', 'color.paper', 'Link di halaman', 4.5],
  ['primary', 'color.surface', 'Link di seksi netral', 4.5],
  ['on-primary', 'primary', 'Tombol utama', 4.5],
  ['ink-on-soft', 'primary-soft', 'Teks di seksi berwarna lembut', 4.5],
  ['primary', 'primary-soft', 'Link / judul di seksi lembut', 4.5],
  ['on-accent', 'accent', 'Teks di atas aksen (badge)', 4.5],
  ['primary', 'color.paper', 'Cincin fokus', 3],
  ['color.on-wa', 'color.wa', 'Tombol WhatsApp', 4.5],
  ['color.status.good-fg', 'color.status.good-bg', 'Status baik', 4.5],
  ['color.status.warning-fg', 'color.status.warning-bg', 'Status perhatian', 4.5],
  ['color.status.critical-fg', 'color.status.critical-bg', 'Status kritis', 4.5],
];

let fails = 0;
const names = Object.keys(paletteFlat);
const rows = PAIRS.map(([fg, bg, label, min]) => {
  const cells = names.map(n => {
    const m = Object.assign({ 'ink-on-soft': baseFlat['color.ink'] }, baseFlat, paletteFlat[n]);
    const r = ratio(m[fg], m[bg]);
    const ok = r >= min;
    if (!ok) { fails++; console.error(`GAGAL [${n}] ${label}: ${r.toFixed(2)} < ${min}`); }
    return `${r.toFixed(2)} ${ok ? '✔' : '✖'}`;
  });
  const v = k => (k === 'ink-on-soft' ? varName('color.ink') : varName(k));
  return `| ${label} | \`${v(fg)}\` / \`${v(bg)}\` | ${min}:1 | ${cells.join(' | ')} |`;
});
const header = names.map(n => palettes[n].$label + (n === DEFAULT ? ' (default)' : '')).join(' | ');
const table = [
  `_Dihitung oleh \`build.js\` pada ${new Date().toISOString().slice(0, 10)}. Jangan diedit manual._`,
  '',
  `| Pasangan | Token (teks / latar) | Minimum | ${header} |`,
  `|---|---|---|${names.map(() => '---').join('|')}|`,
  ...rows,
].join('\n');

const mdPath = path.join(dir, 'DESIGN_SYSTEM.md');
if (fs.existsSync(mdPath)) {
  const md = fs.readFileSync(mdPath, 'utf8');
  const re = /(<!-- KONTRAS:start -->)[\s\S]*?(<!-- KONTRAS:end -->)/;
  if (re.test(md)) fs.writeFileSync(mdPath, md.replace(re, `$1\n${table}\n$2`));
  else console.warn('Penanda KONTRAS tidak ditemukan di DESIGN_SYSTEM.md');
}
console.log(`tokens.css ditulis (${Object.keys(baseFlat).length} token dasar, ${names.length} palet, default ${DEFAULT}).`);
console.log(`Kontras: ${PAIRS.length * names.length - fails}/${PAIRS.length * names.length} lolos.`);
if (fails) process.exitCode = 1;
