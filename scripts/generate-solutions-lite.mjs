// Génère src/data/seoEnterpriseSolutionsLite.ts : slug / name / shortName seulement,
// pour que le menu, le pied de page et l'accueil n'embarquent pas les ~100 Ko du fichier complet.
import { readFileSync, writeFileSync } from 'node:fs';
const src = readFileSync('src/data/seoEnterpriseSolutions.ts', 'utf-8');
const body = src.slice(src.indexOf('export const ENTERPRISE_SOLUTIONS'), src.indexOf('export const ENTERPRISE_SOLUTIONS_BY_SLUG'));
const re = /\n  \{\n    slug: '([^']+)',\n    name: ("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'),\n    shortName: ("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'),/g;
const rows = [...body.matchAll(re)];
const total = (body.match(/\n  \{\n    slug: /g) || []).length;
if (!rows.length || rows.length !== total) { console.error(`✗ solutions-lite : ${rows.length}/${total} entrées lues`); process.exit(1); }
const out = `// FICHIER GÉNÉRÉ par scripts/generate-solutions-lite.mjs (prebuild) — ne pas éditer.
export const ENTERPRISE_SOLUTIONS_LITE: { slug: string; name: string; shortName: string }[] = [
${rows.map((m) => `  { slug: '${m[1]}', name: ${m[2]}, shortName: ${m[3]} },`).join('\n')}
];
`;
writeFileSync('src/data/seoEnterpriseSolutionsLite.ts', out);
console.log(`✓ solutions-lite : ${rows.length} solutions`);
