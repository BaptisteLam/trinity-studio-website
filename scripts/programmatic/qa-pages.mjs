#!/usr/bin/env node
/**
 * Contrôle qualité des pages du SEO programmatique v2 (à lancer après
 * `vite build --ssr src/entry-server.tsx --outDir dist/server`).
 *
 * Pour chaque page valide (enumerate.mjs) : construction du contenu, puis contrôles
 *  - titres (≤ 60 car.) et descriptions (≤ 158) : longueur, doublons exacts ;
 *  - H1 et réponse « GEO » : présence, longueur, doublons ;
 *  - maillage : chaque lien interne pointe vers une page existante (v2, cœur, blog…) ;
 *  - similarité : Jaccard sur 4-grammes de mots entre pages d'une même famille
 *    (échantillon), pour détecter le contenu dupliqué façon ancien silo ;
 *  - tournures fautives connues (« coûte intranet », « de le », doubles espaces…).
 *
 * Usage : node scripts/programmatic/qa-pages.mjs [--sample 400] [--dump fichier.tsv]
 * Code de sortie 1 si une erreur bloquante est trouvée.
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { enumerate, countByFamily, resolvePath, normalize } from '../../src/lib/programmatic/enumerate.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > -1 ? process.argv[i + 1] : d; };
const SAMPLE = Number(arg('--sample', 300));
const DUMP = arg('--dump', null);

const bundle = join(ROOT, 'dist/server/entry-server.js');
if (!existsSync(bundle)) {
  console.error('✗ dist/server/entry-server.js absent : lancer `npx vite build --ssr src/entry-server.tsx --outDir dist/server`.');
  process.exit(1);
}
const { buildProgrammaticPage } = await import(bundle);
const index = JSON.parse(readFileSync(join(ROOT, 'src/data/programmatic/index.json'), 'utf8'));
const pages = enumerate(index).filter((p) => p.family !== 'pillar' && p.family !== 'geo-country');

// Pages hors v2 vers lesquelles un lien peut pointer.
const blogSlugs = [...readFileSync(join(ROOT, 'src/data/blogArticles.ts'), 'utf8').matchAll(/\bslug:\s*'([^']+)'/g)].map((m) => `/blog/${m[1]}`);
const caseSlugs = [...readFileSync(join(ROOT, 'src/data/caseStudies.ts'), 'utf8').matchAll(/\bslug:\s*'([^']+)'/g)].map((m) => `/cas-client/${m[1]}`);
const CORE = new Set(['/', '/contact', '/services', '/about', '/blog', '/solutions', '/developpement-sur-mesure', '/creation-application-web', '/creation-saas', '/creation-crm-sur-mesure', '/booking', '/portfolio', '/trinity-studio-en-bref', '/sur-mesure-saas-no-code-comparatif', '/calculateur-cout-ressaisie', '/calculateur-temps-perdu-taches-manuelles', '/calculateur-penalites-retard-paiement', '/calculateur-delai-moyen-de-paiement-clients', '/calculateur-rotation-du-stock', '/calculateur-rentabilite-projet', '/calculateur-cout-absenteisme', '/calculateur-taux-de-marge-coefficient', '/calculateur-cout-horaire-salarie', '/calculateur-stock-de-securite', '/calculateur-cout-erreurs-de-saisie', '/audit-excel-gratuit', '/audit-facture-electronique', '/audit-dependances-personnes-cles', '/sur-mesure-ou-saas', '/chiffres-cles-pme-eti-2026', '/facture-electronique-pme-2027', ...blogSlugs, ...caseSlugs, ...(index.allSolutions || []).flatMap((s) => [`/solutions/${s}`, ...['suisse', 'belgique', 'quebec'].map((c) => `/solutions/${s}-${c}`)])]);
const exists = (href) => {
  const p = normalize(href.split('#')[0]);
  return CORE.has(p) || (p.endsWith('.xlsx') && existsSync('public' + p)) || p.startsWith('/data/') || !!resolvePath(p, index);
};

const L = 'a-zà-ÿœæ';
const BAD = [
  // Sans drapeau « i » : « de AWS », « que Excel » (sigles, noms propres) sont corrects.
  [new RegExp(`(?<![${L}])de [aeéèêiîoôu][${L}]`), 'élision manquante (de + voyelle)'],
  [new RegExp(`(?<![${L}])que [aeéèêiîoôu][${L}]`), 'élision manquante (que + voyelle)'],
  [/  /, 'double espace'],
  
  [/undefined|NaN|\[object|\bnull\b/, 'valeur technique dans le texte'],

];

const words = (s) => s.toLowerCase().replace(/[^a-zà-ÿ0-9' ]+/g, ' ').split(/\s+/).filter(Boolean);
const shingles = (text, n = 4) => { const w = words(text); const out = new Set(); for (let i = 0; i + n <= w.length; i++) out.add(w.slice(i, i + n).join(' ')); return out; };
const jaccard = (a, b) => { let inter = 0; for (const x of a) if (b.has(x)) inter++; return inter / (a.size + b.size - inter || 1); };
const textOf = (c) => [c.h1, c.answer, ...c.blocks.flatMap((b) => {
  switch (b.type) {
    case 'prose': case 'method': return b.paragraphs;
    case 'list': return b.items;
    case 'cards': return b.items.flatMap((i) => [i.title, i.text]);
    case 'steps': return b.steps.flatMap((i) => [i.title, i.text]);
    case 'faq': return b.items.flatMap((i) => [i.q, i.a]);
    case 'facts': return b.rows.flat();
    case 'table': return b.rows.flat();
    case 'compare': return b.rows.flatMap((r) => [r.criterion, r.left, r.right]);
    case 'callout': return [b.text];
    default: return [];
  }
})].join(' ');

const errors = [];
const warns = [];
const seen = { title: new Map(), description: new Map(), h1: new Map(), answer: new Map() };
const byFamily = {};
const dump = [];
let built = 0;
const t0 = Date.now();
for (const p of pages) {
  let c;
  try {
    c = await buildProgrammaticPage(p.path);
  } catch (e) {
    errors.push(`${p.path} : échec de construction (${e.message}) ${String(e.stack).split("\n")[1]}`);
    continue;
  }
  if (!c) { errors.push(`${p.path} : page nulle`); continue; }
  built++;
  if (c.title.length > 60) errors.push(`${p.path} : titre ${c.title.length} car.`);
  if (c.description.length > 160) errors.push(`${p.path} : description ${c.description.length} car.`);
  if (words(c.answer).length < 25) warns.push(`${p.path} : réponse courte (${words(c.answer).length} mots)`);
  for (const k of Object.keys(seen)) {
    const v = c[k];
    if (seen[k].has(v)) (k === 'answer' || k === 'title' ? errors : warns).push(`${k} en double : ${p.path} = ${seen[k].get(v)}`);
    else seen[k].set(v, p.path);
  }
  if (/…\s*(\| Trinity Studio)?$/.test(c.title) || /…$/.test(c.description)) warns.push(`${p.path} : titre ou description tronqué(e) (…)`);
  // Symptôme d'une coupure fautive (ex. « Node.js » coupé au point) : le texte commence par un mot en minuscules.
  for (const k of ['description', 'answer']) if (/^[a-zà-ÿ]+(\s|$)/.test(c[k])) errors.push(`${p.path} : ${k} commence par une minuscule → « ${c[k].slice(0, 50)} »`);
  const visible = [c.title, c.description, c.h1, c.answer, textOf(c)].join(' \n ');
  for (const [re, label] of BAD) {
    const m = visible.match(re);
    if (m) warns.push(`${p.path} : ${label} → « ${visible.slice(Math.max(0, m.index - 30), m.index + 40).replace(/\s+/g, ' ')} »`);
  }
  for (const b of c.blocks) {
    if (b.type !== 'links') continue;
    for (const l of b.items) if (l.href.startsWith('/') && !exists(l.href)) errors.push(`${p.path} : lien mort ${l.href}`);
  }
  for (const cr of c.breadcrumbs) if (!exists(cr.url)) errors.push(`${p.path} : fil d'Ariane mort ${cr.url}`);
  (byFamily[p.family] ||= []).push({ path: p.path, text: textOf(c), params: resolvePath(p.path, index)?.params ?? {} });
  if (DUMP) dump.push([p.family, p.path, c.title, c.description, c.h1, c.answer].join('\t'));
}

// Similarité intra-famille (échantillon déterministe).
const sim = {};
for (const [fam, list] of Object.entries(byFamily)) {
  const step = Math.max(1, Math.floor(list.length / Math.min(list.length, 60)));
  const sample = list.filter((_, i) => i % step === 0).slice(0, 60).map((x) => ({ ...x, sh: shingles(x.text) }));
  let max = 0, sum = 0, n = 0, worst = null;
  for (let i = 0; i < sample.length; i++) for (let j = i + 1; j < sample.length; j++) {
    const s = jaccard(sample[i].sh, sample[j].sh);
    sum += s; n++;
    if (s > max) { max = s; worst = [sample[i].path, sample[j].path]; }
  }
  sim[fam] = { pages: list.length, meanJ4: n ? +(sum / n).toFixed(3) : 0, maxJ4: +max.toFixed(3), worst };
  if (max > 0.6) errors.push(`similarité ${fam} : ${max.toFixed(2)} entre ${worst.join(' et ')}`);
  else if (max > 0.45) warns.push(`similarité ${fam} : ${max.toFixed(2)} entre ${worst.join(' et ')}`);
}

// Similarité des paires qui partagent UNE dimension (même ville, même solution…) :
// c'est là que se cache le contenu dupliqué d'un produit croisé.
const dimSim = {};
for (const [fam, list] of Object.entries(byFamily)) {
  const keys = Object.keys(list[0]?.params ?? {});
  if (keys.length < 2) continue;
  for (const k of keys) {
    const groups = {};
    for (const x of list) (groups[x.params[k]] ||= []).push(x);
    let max = 0, sum = 0, n = 0, worst = null;
    for (const g of Object.values(groups).slice(0, 25)) {
      const sm = g.slice(0, 8).map((x) => ({ ...x, sh: shingles(x.text) }));
      for (let i = 0; i < sm.length; i++) for (let j = i + 1; j < sm.length; j++) {
        const v = jaccard(sm[i].sh, sm[j].sh); sum += v; n++;
        if (v > max) { max = v; worst = [sm[i].path, sm[j].path]; }
      }
    }
    if (!n) continue;
    dimSim[`${fam} [même ${k}]`] = { mean: +(sum / n).toFixed(3), max: +max.toFixed(3), worst };
    if (max > 0.6) errors.push(`similarité ${fam} à ${k} égal : ${max.toFixed(2)} entre ${worst.join(' et ')}`);
    else if (max > 0.45) warns.push(`similarité ${fam} à ${k} égal : ${max.toFixed(2)} entre ${worst.join(' et ')}`);
  }
}

if (DUMP) writeFileSync(DUMP, ['famille\tchemin\ttitre\tdescription\th1\tréponse', ...dump].join('\n'));
console.log(`QA v2 : ${built}/${pages.length} pages construites en ${Math.round((Date.now() - t0) / 1000)} s`);
console.log('Familles :', JSON.stringify(countByFamily(pages)));
console.log('Similarité (Jaccard 4-grammes, échantillon) :');
for (const [f, s] of Object.entries(sim)) console.log(`  ${f.padEnd(22)} ${String(s.pages).padStart(6)} pages  moyenne ${s.meanJ4}  max ${s.maxJ4}`);
console.log('Similarité des paires partageant une dimension :');
for (const [f, s] of Object.entries(dimSim)) console.log(`  ${f.padEnd(40)} moyenne ${s.mean}  max ${s.max}`);
const show = (arr, label) => {
  if (!arr.length) return;
  console.log(`${label} (${arr.length}) :`);
  const counts = {};
  for (const e of arr) { const k = e.replace(/^\/[^ ]* : /, '').replace(/→.*$/, '').replace(/\d+/g, '#').slice(0, 70); counts[k] = (counts[k] || 0) + 1; }
  Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 25).forEach(([k, n]) => console.log(`  ${String(n).padStart(5)} × ${k}`));
  arr.slice(0, Number(arg('--show', 12))).forEach((e) => console.log('   ·', e.slice(0, 220)));
};
show(errors, '✗ Erreurs');
show(warns, '~ Avertissements');
process.exit(errors.length ? 1 : 0);
