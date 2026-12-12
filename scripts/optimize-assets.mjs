#!/usr/bin/env node
/**
 * Mengecilkan semua gambar di public/assets menjadi WebP (transparansi PNG tetap terjaga),
 * memperkecil dimensi yang berlebihan, dan (opsional) memperbarui kode sumber.
 *
 *   node scripts/optimize-assets.mjs                    # hanya membuat file .webp
 *   node scripts/optimize-assets.mjs --write            # + ganti referensi .png/.jpg -> .webp + lazy loading
 *   node scripts/optimize-assets.mjs --write --archive  # + pindahkan file asli ke assets-original/
 *
 * Opsi ukuran: --max-icon=900  --max-photo=1600  --q-icon=82  --q-photo=72
 */
import { readdir, stat, mkdir, rename, readFile, writeFile } from 'node:fs/promises';
import { join, extname, relative, dirname, parse, sep } from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const PUBLIC = join(ROOT, 'public');
const ASSETS = join(PUBLIC, 'assets');
const ARCHIVE = join(ROOT, 'assets-original');

const argv = process.argv.slice(2);
const flag = (name) => argv.includes(`--${name}`);
const num = (name, fallback) => {
  const hit = argv.find((a) => a.startsWith(`--${name}=`));
  return hit ? Number(hit.split('=')[1]) : fallback;
};

const WRITE = flag('write');
const ARCHIVE_ORIGINALS = flag('archive');
if (ARCHIVE_ORIGINALS && !WRITE) {
  console.error('--archive harus dipakai bersama --write (kalau tidak, referensi di kode akan putus).');
  process.exit(1);
}

const PROFILE = {
  '.png': { maxWidth: num('max-icon', 900), quality: num('q-icon', 82) },
  '.jpg': { maxWidth: num('max-photo', 1600), quality: num('q-photo', 72) },
  '.jpeg': { maxWidth: num('max-photo', 1600), quality: num('q-photo', 72) },
};

const kb = (bytes) => `${(bytes / 1024).toFixed(0)} KB`;
const toUrl = (abs) => '/' + relative(PUBLIC, abs).split(sep).join('/');

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else yield full;
  }
}

// ---------- 1) Konversi ----------
const converted = new Map();
let totalBefore = 0;
let totalAfter = 0;
const rows = [];

for await (const file of walk(ASSETS)) {
  const profile = PROFILE[extname(file).toLowerCase()];
  if (!profile) continue;

  const { dir, name } = parse(file);
  const out = join(dir, `${name}.webp`);
  const before = (await stat(file)).size;

  await sharp(file)
    .rotate()
    .resize({ width: profile.maxWidth, withoutEnlargement: true })
    .webp({ quality: profile.quality, alphaQuality: 90, effort: 5 })
    .toFile(out);

  const after = (await stat(out)).size;
  totalBefore += before;
  totalAfter += after;
  converted.set(toUrl(file).toLowerCase(), toUrl(out));
  rows.push({ file: toUrl(file), before, after, original: file });
}

console.log('\nHasil konversi:');
for (const r of rows) {
  const pct = Math.round((1 - r.after / r.before) * 100);
  console.log(`  ${r.file.padEnd(40)} ${kb(r.before).padStart(9)} -> ${kb(r.after).padStart(8)}  (-${pct}%)`);
}
console.log(`\nTotal: ${kb(totalBefore)} -> ${kb(totalAfter)}  (hemat ${Math.round((1 - totalAfter / totalBefore) * 100)}%)`);

// ---------- 2) Perbarui kode sumber ----------
const REF = /(\/assets\/[^"'()]+?\.(?:png|jpe?g))/gi;
const IMG_WITHOUT_LOADING = /<img(?![^>]*\bloading=)/g;
const LAZY = '<img loading="lazy" decoding="async"';
const HERO_END_MARKER = 'styles.container2';

async function* sourceFiles() {
  for await (const f of walk(join(ROOT, 'src'))) if (/\.(tsx?|css|html)$/.test(f)) yield f;
  yield join(ROOT, 'index.html');
}

if (!WRITE) {
  console.log('\nFile .webp sudah dibuat. Kode belum diubah. Jalankan ulang dengan --write untuk memakai .webp dan lazy loading.');
} else {
  let changedFiles = 0;
  for await (const file of sourceFiles()) {
    let text;
    try { text = await readFile(file, 'utf8'); } catch { continue; }
    let next = text.replace(REF, (m) => converted.get(m.toLowerCase()) ?? m);

    if (file.endsWith('.tsx')) {
      const cut = next.indexOf(HERO_END_MARKER);
      const head = cut === -1 ? '' : next.slice(0, cut);
      const tail = cut === -1 ? next : next.slice(cut);
      next = head + tail.replace(IMG_WITHOUT_LOADING, LAZY);
    }
    if (next !== text) {
      await writeFile(file, next);
      changedFiles += 1;
      console.log(`  diperbarui: ${relative(ROOT, file)}`);
    }
  }
  console.log(`\n${changedFiles} file kode diperbarui.`);

  if (ARCHIVE_ORIGINALS) {
    for (const r of rows) {
      const dest = join(ARCHIVE, relative(PUBLIC, r.original));
      await mkdir(dirname(dest), { recursive: true });
      await rename(r.original, dest);
    }
    console.log(`File asli dipindahkan ke ${relative(ROOT, ARCHIVE)}/ (tidak ikut ter-deploy).`);
  }
}