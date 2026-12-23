/**
 * Trinity Studio — Sitemaps (v2, septembre 2026).
 *
 * Produit dans /public :
 *   - sitemap.xml                 index
 *   - sitemap-static.xml          pages cœur, études de cas, outils
 *   - sitemap-blog.xml            articles ; sitemap-blog-categories.xml
 *   - sitemap-en.xml              pages anglaises
 *   - sitemap-solutions.xml       /solutions, piliers, hubs pays (CH / BE / QC)
 *   - sitemap-<famille>.xml       SEO programmatique v2 (~30 000 pages), une
 *                                 famille par fichier (lecture claire dans Search
 *                                 Console), découpé par tranches de 45 000 URLs.
 *
 * Source unique des URLs v2 : src/lib/programmatic/enumerate.mjs + index.json
 * (les mêmes que le prérendu et la Pages Function → aucune URL de sitemap en 404).
 * Les anciens sitemaps (familles « site web », ancien silo /solutions/) sont supprimés.
 *
 * Usage : node scripts/generate-sitemap-index.mjs (lancé par `prebuild`).
 */

import { readFileSync, writeFileSync, readdirSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { enumerate, isPathIndexable } from '../src/lib/programmatic/enumerate.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const ORIGIN = 'https://trinitystudio.fr';
const PUBLIC = join(ROOT, 'public');
const TODAY = new Date().toISOString().slice(0, 10);
const MAX_PER_FILE = 45000;
const read = (p) => readFileSync(join(ROOT, p), 'utf-8');

/**
 * Date de mise à jour éditoriale (format.ts → UPDATED), utilisée comme <lastmod> : une date qui change à
 * chaque build, sans changement réel, est ignorée par Google ; on ne la fait donc bouger qu'à la main.
 */
const V2_UPDATED = (read('src/lib/programmatic/format.ts').match(/UPDATED\s*=\s*'(\d{4}-\d{2}-\d{2})'/) || [])[1] || TODAY;

// ─── Pages cœur ──────────────────────────────────────────────────────────
const STATIC_PAGES = [
  ['/', '1.0'], ['/services', '0.9'], ['/portfolio', '0.7'], ['/about', '0.7'], ['/contact', '0.8'], ['/booking', '0.6'],
  ['/blog', '0.8'], ['/developpement-sur-mesure', '0.95'], ['/facture-electronique-pme-2027', '0.85'], ['/trinity-studio-en-bref', '0.8'], ['/audit-excel-gratuit', '0.8'], ['/audit-facture-electronique', '0.8'], ['/calculateur-cout-ressaisie', '0.8'], ['/calculateur-penalites-retard-paiement', '0.8'], ['/calculateur-delai-moyen-de-paiement-clients', '0.8'], ['/calculateur-rotation-du-stock', '0.8'], ['/calculateur-rentabilite-projet', '0.8'], ['/calculateur-cout-absenteisme', '0.8'], ['/calculateur-taux-de-marge-coefficient', '0.8'], ['/calculateur-cout-horaire-salarie', '0.8'], ['/calculateur-stock-de-securite', '0.8'], ['/calculateur-cout-erreurs-de-saisie', '0.8'], ['/calculateur-temps-perdu-taches-manuelles', '0.8'], ['/audit-dependances-personnes-cles', '0.8'], ['/sur-mesure-ou-saas', '0.8'], ['/chiffres-cles-pme-eti-2026', '0.85'], ['/sur-mesure-saas-no-code-comparatif', '0.85'], ['/creation-application-web', '0.9'], ['/creation-saas', '0.9'],
  ['/creation-crm-sur-mesure', '0.9'], ['/politique-de-confidentialite', '0.2'], ['/cgv', '0.2'], ['/mentions-legales', '0.2'],
];
const EN_PAGES = [
  '/en', '/en/services', '/en/about', '/en/blog',
  '/en/blog/how-to-create-professional-website', '/en/blog/how-much-does-website-cost', '/en/blog/how-to-get-first-freelance-clients',
];

const blogSrc = read('src/data/blogArticles.ts');
const blog = [...blogSrc.matchAll(/slug:\s*'([^']+)'[\s\S]*?date:\s*'([^']+)'/g)].map((m) => ({ slug: m[1], date: m[2] }));
const catSlug = (cat) => cat.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[&\s]+/g, '-')
  .replace(/[^\w-]/g, '').replace(/--+/g, '-').replace(/^-|-$/g, '');
const blogCats = [...new Set([...blogSrc.matchAll(/\bcategory:\s*'([^']+)'/g)].map((m) => m[1]))].map(catSlug);
const caseStudies = [...read('src/data/caseStudies.ts').matchAll(/\bslug:\s*'([^']+)'/g)].map((m) => m[1]);
const solBody = (read('src/data/seoEnterpriseSolutions.ts').match(/ENTERPRISE_SOLUTIONS:\s*EnterpriseSolution\[\]\s*=\s*\[([\s\S]*?)\n\];/) || [])[1] || '';
const solutions = solBody.split(/\n  \{\n/).slice(1).map((b) => (b.match(/slug:\s*'([^']+)'/) || [])[1]).filter(Boolean);
if (!blog.length || !caseStudies.length || !solutions.length) throw new Error('Extraction vide (blog / études de cas / solutions)');

// ─── XML ───────────────────────────────────────────────────────────────
const isoDate = (d) => (/^\d{4}-\d{2}-\d{2}/.test(d || '') ? d.slice(0, 10) : TODAY);
const entry = (path, lastmod, priority) =>
  `  <url>\n    <loc>${ORIGIN}${path}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <priority>${priority}</priority>\n  </url>`;
const urlset = (entries) =>
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`;

const files = [];
const counts = {};
function writeSitemap(name, entries) {
  if (!entries.length) return;
  const chunks = [];
  for (let i = 0; i < entries.length; i += MAX_PER_FILE) chunks.push(entries.slice(i, i + MAX_PER_FILE));
  chunks.forEach((c, i) => {
    const file = chunks.length === 1 ? `sitemap-${name}.xml` : `sitemap-${name}-${i + 1}.xml`;
    writeFileSync(join(PUBLIC, file), urlset(c), 'utf-8');
    files.push(file);
  });
  counts[name] = entries.length;
}

// ─── Génération ──────────────────────────────────────────────────────────
writeSitemap('static', [
  ...STATIC_PAGES.map(([p, pr]) => entry(p, V2_UPDATED, pr)),
  ...caseStudies.map((s) => entry(`/cas-client/${s}`, V2_UPDATED, '0.8')),
]);
writeSitemap('blog', blog.map((a) => entry(`/blog/${a.slug}`, isoDate(a.date), '0.7')));
writeSitemap('blog-categories', blogCats.map((c) => entry(`/blog/categorie/${c}`, V2_UPDATED, '0.5')));
writeSitemap('en', EN_PAGES.map((p) => entry(p, V2_UPDATED, '0.4')));
writeSitemap('solutions', [
  entry('/solutions', V2_UPDATED, '0.9'),
  ...solutions.map((s) => entry(`/solutions/${s}`, V2_UPDATED, '0.95')),
  ...solutions.flatMap((s) => ['suisse', 'belgique', 'quebec'].map((m) => entry(`/solutions/${s}-${m}`, V2_UPDATED, '0.5'))),
]);

/** Famille v2 → fichier sitemap. */
const GROUP = {
  'sol-industry': 'solutions-secteurs', 'sol-city': 'solutions-villes', 'sol-industry-city': 'solutions-secteurs-villes',
  'cost-sol': 'cout', 'cost-size': 'cout', 'cost-industry': 'cout', 'cost-industry-size': 'cout', 'cost-city': 'cout',
  'alt-comp': 'alternatives', 'alt-industry': 'alternatives',
  'integration-tool': 'integrations', 'integration-pair': 'integrations', 'integration-solution': 'integrations',
  migration: 'migration', 'migration-solution': 'migration',
  compliance: 'conformite', 'compliance-industry': 'conformite',
  glossary: 'glossaire', benchmark: 'tarifs-developpeur', 'benchmark-region': 'tarifs-developpeur',
  template: 'cahier-des-charges', 'template-industry': 'cahier-des-charges',
  expertise: 'expertise', 'expertise-industry': 'expertise', 'expertise-city': 'expertise',
  process: 'processus', 'process-industry': 'processus',
  industry: 'secteurs', 'industry-city': 'secteurs', city: 'villes',
  offer: 'offres', 'offer-tier': 'offres', 'offer-hub': 'offres', 'offer-finder': 'offres', 'offer-quiz': 'offres', 'offer-roi': 'offres', 'offer-compare': 'offres', 'offer-spec': 'offres', 'offer-checklist': 'offres', 'offer-who': 'offres',
  metier: 'metiers', 'metier-hub': 'metiers', 'metier-tache': 'metiers',
  remplacer: 'remplacer', 'remplacer-hub': 'remplacer',
  automatiser: 'automatiser', 'automatiser-hub': 'automatiser', 'automatiser-pour': 'automatiser',
  pour: 'pour', 'pour-hub': 'pour',
  question: 'questions', 'question-hub': 'questions',
  checklist: 'checklists', 'checklist-hub': 'checklists',
  comparer: 'comparer', 'comparer-hub': 'comparer',
  modele: 'modeles', 'modele-hub': 'modeles',
};
const HUB_GROUP = {
  '/cout': 'cout', '/alternative': 'alternatives', '/integrations': 'integrations', '/migration': 'migration', '/conformite': 'conformite',
  '/glossaire': 'glossaire', '/tarifs-developpeur': 'tarifs-developpeur', '/cahier-des-charges': 'cahier-des-charges',
  '/expertise': 'expertise', '/processus': 'processus', '/secteurs': 'secteurs', '/ville': 'villes',
};
const progIndex = JSON.parse(read('src/data/programmatic/index.json'));
const groups = {};
for (const p of enumerate(progIndex)) {
  if (p.family === 'pillar' || p.family === 'geo-country') continue;
  if (!isPathIndexable(p.path, progIndex)) continue; // ville hors du top : noindex, hors sitemap
  const g = p.family === 'hub' ? HUB_GROUP[p.path] : GROUP[p.family];
  if (!g) throw new Error(`Famille sans sitemap : ${p.family} (${p.path})`);
  (groups[g] ||= []).push(entry(p.path, V2_UPDATED, Math.max(0.3, Math.min(1, p.priority)).toFixed(2)));
}
for (const [g, entries] of Object.entries(groups)) writeSitemap(g, entries);

// Index + suppression des sitemaps obsolètes (anciennes familles).
const keep = new Set(files);
for (const f of readdirSync(PUBLIC)) {
  if (/^sitemap-.*\.xml$/.test(f) && !keep.has(f)) rmSync(join(PUBLIC, f));
}
writeFileSync(
  join(PUBLIC, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${files
    .map((f) => `  <sitemap>\n    <loc>${ORIGIN}/${f}</loc>\n    <lastmod>${V2_UPDATED}</lastmod>\n  </sitemap>`)
    .join('\n')}\n</sitemapindex>\n`,
  'utf-8',
);

const total = Object.values(counts).reduce((a, b) => a + b, 0);
const v2Total = Object.entries(counts).filter(([k]) => !['static', 'blog', 'blog-categories', 'en', 'solutions'].includes(k)).reduce((a, [, v]) => a + v, 0);
console.log(`✓ Sitemaps : ${files.length} fichiers, ${total} URLs dont ${v2Total} pages programmatiques v2\n  ${Object.entries(counts).map(([k, v]) => `${k} ${v}`).join(' · ')}`);
