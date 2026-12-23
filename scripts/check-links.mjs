#!/usr/bin/env node
/**
 * Contrôle des liens internes du site prérendu (à lancer après `npm run build`).
 *
 * Parcourt tous les fichiers HTML de dist/, extrait chaque lien interne (`href="/…"`) et vérifie que la
 * cible existe : page prérendue (`dist/<chemin>.html` ou `dist/<chemin>/index.html`), fichier statique,
 * ou page servie par la Pages Function (/_pp/o<N>.json). Un lien vers une URL redirigée (301) ou
 * supprimée (410) gaspille le jus de lien des pages les plus fortes : on les veut à zéro.
 *
 * Usage : node scripts/check-links.mjs [--show 15]
 * Code de sortie 1 s'il existe des liens internes cassés.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { edgeDecision } from '../src/lib/programmatic/edge.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > -1 ? process.argv[i + 1] : d; };
const SHOW = Number(arg('--show', 15));
if (!existsSync(DIST)) { console.error('✗ dist/ absent : lancer `npm run build` d’abord.'); process.exit(1); }

const index = JSON.parse(readFileSync(join(ROOT, 'src/data/programmatic/index.json'), 'utf8'));
// Pages servies par l'application (SPA) et non prérendues : routes volontairement dynamiques.
const SPA_ROUTES = new Set(['/merci', '/unsubscribe', '/admin', '/thank-you']);

function* htmlFiles(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== 'assets' && e.name !== '_pp') yield* htmlFiles(p); }
    else if (e.name.endsWith('.html')) yield p;
  }
}

const exists = new Map();
function ok(path) {
  if (exists.has(path)) return exists.get(path);
  let r = path === '/' || SPA_ROUTES.has(path) || existsSync(join(DIST, `${path}.html`)) || existsSync(join(DIST, path, 'index.html'));
  if (!r) { try { r = statSync(join(DIST, path)).isFile(); } catch { r = false; } }
  exists.set(path, r);
  return r;
}

const broken = new Map(); // cible → { n, from:Set, kind }
let pages = 0;
let links = 0;
for (const file of htmlFiles(DIST)) {
  const src = `/${file.slice(DIST.length + 1).replace(/\.html$/, '').replace(/(^|\/)index$/, '$1')}`.replace(/\/$/, '') || '/';
  if (src === '/404') continue;
  pages++;
  const html = readFileSync(file, 'utf8');
  for (const m of html.matchAll(/<a\s[^>]*?href="(\/[^"#?]*)/g)) {
    const raw = m[1];
    if (raw.startsWith('//')) continue;
    const path = raw.length > 1 ? raw.replace(/\/+$/, '').toLowerCase() : raw;
    links++;
    if (ok(path)) continue;
    const e = broken.get(path) ?? { n: 0, from: new Set() };
    e.n++; if (e.from.size < 3) e.from.add(src);
    broken.set(path, e);
  }
}

const rows = [...broken.entries()].sort((a, b) => b[1].n - a[1].n);
for (const [path, e] of rows) e.edge = edgeDecision(path, index);
const kind = (e) => (e.edge ? `${e.edge.status}${e.edge.to ? ` → ${e.edge.to}` : ''}` : '404');
console.log(`Liens internes : ${links} dans ${pages} pages ; ${rows.length} cible(s) inexistante(s) (${rows.reduce((n, [, e]) => n + e.n, 0)} liens)`);
for (const [path, e] of rows.slice(0, SHOW)) console.log(`  ${String(e.n).padStart(5)} × ${path}  [${kind(e)}]  ← ${[...e.from].join(', ')}`);
if (rows.length > SHOW) console.log(`  … ${rows.length - SHOW} autres`);
process.exit(rows.length ? 1 : 0);
