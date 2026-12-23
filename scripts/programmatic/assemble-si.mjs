#!/usr/bin/env node
/**
 * Assemble les fichiers de travail d'une solution (<solution>.a.json … .f.json, ignorés par
 * merge-data.mjs) en un fichier final <solution>.json : vérifie que les 22 secteurs sont
 * couverts exactement une fois, puis écrit le fichier trié dans l'ordre des secteurs.
 *
 * Usage : node scripts/programmatic/assemble-si.mjs <solution> [--force]
 *   --force : écrit même si des secteurs manquent (les secteurs absents n'auront aucune page).
 */
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const DIR = join(ROOT, 'src/data/programmatic/parts/solutionIndustry');
const sol = process.argv[2];
if (!sol) { console.error('Usage : assemble-si.mjs <solution> [--force]'); process.exit(2); }
const inds = JSON.parse(readFileSync(join(ROOT, 'src/data/programmatic/_slugs.json'), 'utf8')).industries.map((i) => i.slug ?? i);
const files = readdirSync(DIR).filter((f) => new RegExp(`^${sol}\\.[a-f]\\.json$`).test(f)).sort();
if (!files.length) { console.error(`Aucun fichier de travail pour ${sol}`); process.exit(1); }
const byInd = new Map();
for (const f of files) {
  for (const e of JSON.parse(readFileSync(join(DIR, f), 'utf8'))) {
    if (e.solution !== sol) { console.error(`${f}: solution inattendue ${e.solution}`); process.exit(1); }
    if (byInd.has(e.industry)) { console.error(`${f}: secteur en double ${e.industry}`); process.exit(1); }
    byInd.set(e.industry, e);
  }
}
const missing = inds.filter((i) => !byInd.has(i));
if (missing.length && !process.argv.includes('--force')) { console.error(`${sol} : secteurs manquants (${missing.length}) : ${missing.join(' ')}`); process.exit(1); }
const out = inds.filter((i) => byInd.has(i)).map((i) => byInd.get(i));
writeFileSync(join(DIR, `${sol}.json`), JSON.stringify(out, null, 2) + '\n');
const rel = out.reduce((m, e) => ((m[e.relevance] = (m[e.relevance] || 0) + 1), m), {});
console.log(`✓ ${sol}.json : ${out.length} secteurs (${files.join(', ')}) — pertinence ${JSON.stringify(rel)}${missing.length ? ` — manquants : ${missing.join(' ')}` : ''}`);
