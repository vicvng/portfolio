// Génère des versions WebP allégées (640, 1280, 2000 px) de chaque image
// déposée dans public/uploads, ainsi qu’un fichier listant leurs dimensions.
// Les GIF, SVG et vidéos sont laissés tels quels.
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SRC = 'public/uploads';
const OUT = 'public/_opt';
const MANIFEST = 'src/generated/images.json';
const WIDTHS = [640, 1280, 2000];
const EXT = new Set(['.jpg', '.jpeg', '.png', '.webp']);

async function walk(dir) {
  let entries = [];
  try { entries = await fs.readdir(dir, { withFileTypes: true }); } catch { return []; }
  const files = await Promise.all(entries.map((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : [p];
  }));
  return files.flat();
}

const manifest = {};
await fs.mkdir(OUT, { recursive: true });

for (const file of await walk(SRC)) {
  if (!EXT.has(path.extname(file).toLowerCase())) continue;
  const rel = path.relative(SRC, file).split(path.sep).join('/');
  const key = `/uploads/${rel}`;
  try {
    const meta = await sharp(file).metadata();
    const swap = (meta.orientation ?? 1) >= 5;
    const width = swap ? meta.height : meta.width;
    const height = swap ? meta.width : meta.height;
    const sizes = [...new Set(WIDTHS.map((w) => Math.min(w, width)))].sort((a, b) => a - b);
    const base = rel.replace(/\.[^.]+$/, '').replace(/[^a-zA-Z0-9/_-]+/g, '-');
    const variants = [];
    for (const w of sizes) {
      const name = `${base}-${w}.webp`;
      const out = path.join(OUT, name);
      await fs.mkdir(path.dirname(out), { recursive: true });
      const [s, o] = await Promise.all([fs.stat(file), fs.stat(out).catch(() => null)]);
      if (!o || o.mtimeMs < s.mtimeMs) {
        await sharp(file).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 82 }).toFile(out);
      }
      variants.push({ w, src: `/_opt/${name}` });
    }
    manifest[key] = { width, height, variants };
  } catch (err) {
    console.warn(`Image ignorée (${rel}) : ${err.message}`);
  }
}

await fs.mkdir(path.dirname(MANIFEST), { recursive: true });
await fs.writeFile(MANIFEST, JSON.stringify(manifest, null, 2));
console.log(`Images optimisées : ${Object.keys(manifest).length}`);
