/**
 * Trinity Studio — Optimisation images : génération AVIF + WebP
 *
 * Objectif : pour chaque PNG/JPG dans public/uploads et public/portfolio,
 * générer une variante .avif (priorité au format) et une .webp (fallback)
 * sans toucher au fichier source. Les composants peuvent ensuite servir
 * via `<picture>` :
 *   <picture>
 *     <source srcset="/uploads/x.avif" type="image/avif" />
 *     <source srcset="/uploads/x.webp" type="image/webp" />
 *     <img src="/uploads/x.png" alt="..." />
 *   </picture>
 *
 * Cloudflare Pages servira l'AVIF aux navigateurs compatibles (~95% des
 * sessions en 2026), réduction attendue : -70 à -85% du poids.
 *
 * Pré-requis : `npm install -D sharp` (déclaré en optionalDevDependency).
 * Le script est tolérant : si sharp est absent il avertit puis exit 0
 * pour ne pas casser le build.
 *
 * Usage : node scripts/optimize-images.mjs [--force]
 */

import { readdirSync, statSync, existsSync } from 'node:fs';
import { join, extname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');

const TARGETS = [
  join(ROOT, 'public/uploads'),
  join(ROOT, 'public/portfolio'),
];
const EXTS = ['.png', '.jpg', '.jpeg'];
const FORCE = process.argv.includes('--force');

let sharp;
try {
  sharp = (await import('sharp')).default;
} catch {
  console.warn(
    '⚠ sharp non installé — `npm install -D sharp` pour activer l\'optimisation images. (skip)',
  );
  process.exit(0);
}

const stats = { processed: 0, skipped: 0, errors: 0, savedBytes: 0 };

async function processFile(file) {
  const ext = extname(file).toLowerCase();
  if (!EXTS.includes(ext)) return;
  const base = file.slice(0, -ext.length);
  const avifPath = `${base}.avif`;
  const webpPath = `${base}.webp`;
  const original = statSync(file).size;

  const tasks = [];
  if (FORCE || !existsSync(avifPath)) {
    tasks.push(
      sharp(file)
        .avif({ quality: 60, effort: 6 })
        .toFile(avifPath)
        .then(() => {
          stats.savedBytes += original - statSync(avifPath).size;
        }),
    );
  }
  if (FORCE || !existsSync(webpPath)) {
    tasks.push(
      sharp(file).webp({ quality: 80, effort: 6 }).toFile(webpPath),
    );
  }
  if (!tasks.length) {
    stats.skipped++;
    return;
  }
  try {
    await Promise.all(tasks);
    stats.processed++;
  } catch (e) {
    stats.errors++;
    console.error(`✗ ${file}: ${e.message}`);
  }
}

async function walk(dir) {
  if (!existsSync(dir)) return;
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const s = statSync(full);
    if (s.isDirectory()) await walk(full);
    else await processFile(full);
  }
}

for (const target of TARGETS) await walk(target);

console.log(
  `✓ Images : ${stats.processed} générées, ${stats.skipped} déjà à jour, ${stats.errors} erreurs.`,
);
if (stats.savedBytes > 0) {
  console.log(`  Économie AVIF: ~${(stats.savedBytes / 1024 / 1024).toFixed(2)} MB`);
}
