#!/usr/bin/env node
/**
 * Génère src/lib/programmatic/data/solutionResources.ts : pour chaque solution pilier, les pages
 * (questions, checklists, comparatifs) qui y renvoient déjà, afin d'ajouter le lien retour depuis
 * la page solution (maillage interne). À relancer quand ces familles évoluent.
 */
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { QUESTIONS_LIST } from '../../src/lib/programmatic/questions.mjs';
import { CHECKLISTS_LIST } from '../../src/lib/programmatic/checklists.mjs';
import { COMPARER_LIST } from '../../src/lib/programmatic/comparer.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const DATA = join(ROOT, 'src/lib/programmatic/data');
const FAMILIES = [
  ['questions', QUESTIONS_LIST],
  ['checklists', CHECKLISTS_LIST],
  ['comparer', COMPARER_LIST],
];
const files = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith('.ts')) files.push(p);
  }
})(DATA);

const bySolution = {};
for (const file of files) {
  const src = readFileSync(file, 'utf8');
  const parts = src.split(/^  '([a-z0-9-]+)': \{$/m);
  for (let i = 1; i < parts.length; i += 2) {
    const slug = parts[i];
    const body = parts[i + 1];
    const fam = FAMILIES.find(([, list]) => list.some((x) => x.slug === slug));
    if (!fam) continue;
    const item = fam[1].find((x) => x.slug === slug);
    const sols = new Set([...body.matchAll(/'\/solutions\/([a-z0-9-]+)'/g)].map((m) => m[1]));
    for (const s of sols) {
      (bySolution[s] ??= []).push({ family: fam[0], label: item.name, href: `/${fam[0]}/${slug}` });
    }
  }
}
// 4 liens par solution, en alternant les familles pour varier les ancres.
const out = {};
for (const [s, arr] of Object.entries(bySolution).sort()) {
  const queues = FAMILIES.map(([f]) => arr.filter((x) => x.family === f));
  const picked = [];
  for (let k = 0; picked.length < 4 && k < 4; k++) for (const q of queues) if (q[k] && picked.length < 4) picked.push({ label: q[k].label, href: q[k].href });
  out[s] = picked;
}
const body = `/** Fichier généré par scripts/programmatic/solution-resources.mjs — ne pas éditer à la main. */\nexport const SOLUTION_RESOURCES: Record<string, { label: string; href: string }[]> = ${JSON.stringify(out, null, 2)};\n`;
writeFileSync(join(DATA, 'solutionResources.ts'), body);
console.log('solutions couvertes :', Object.keys(out).length);
