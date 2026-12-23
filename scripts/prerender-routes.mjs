/**
 * Trinity Studio — Prérendu postbuild (v2, septembre 2026).
 *
 * Écrit un fichier HTML statique par page indexable, avec le <head> SEO de la
 * page (title, description, canonical auto-référent, JSON-LD) et, quand c'est
 * possible, le rendu serveur complet (hydraté ensuite par React).
 *
 *  1. Pages « cœur » : statiques, blog, études de cas, piliers /solutions/,
 *     hubs pays, pages EN, outils.
 *  2. SEO programmatique v2 (~30 000 pages, source unique : enumerate.mjs) :
 *     rendues par ordre de priorité tant que le budget de fichiers Cloudflare
 *     Pages le permet (PAGES_FILE_LIMIT, 20 000 par défaut = offre gratuite).
 *     Chaque page embarque son JSON (#__PAGE__) : hydratation sans rechargement.
 *  3. Pages v2 au-delà du budget : <head> + HTML léger (lite-html.mjs) rangés
 *     dans dist/_pp/o<N>.json et servis par la Pages Function
 *     (functions/[[path]].js), qui renvoie aussi les 301 / 410 / 404 réels.
 *
 * Les anciennes familles « site web » (noindex depuis juin 2026) ne sont plus
 * prérendues : la Function répond 410 (ou 301 quand un équivalent existe).
 *
 * Exécution : automatique (postbuild) ou `node scripts/prerender-routes.mjs`.
 * Variables : PAGES_FILE_LIMIT (ex. 100000 sur une offre payante),
 *             PROG_STATIC_MAX (plafond de pages v2 statiques, tests locaux).
 */

import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { enumerate, countByFamily, normalize } from '../src/lib/programmatic/enumerate.mjs';
import { OVERFLOW_SHARDS, overflowShardOf } from '../src/lib/programmatic/edge.mjs';
import { liteBody, liteHead, esc } from './programmatic/lite-html.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const DIST = join(ROOT, 'dist');
const ORIGIN = 'https://trinitystudio.fr';
const FILE_LIMIT = Number(process.env.PAGES_FILE_LIMIT || 20000);
const SAFETY = 250;
const STATIC_MAX = process.env.PROG_STATIC_MAX ? Number(process.env.PROG_STATIC_MAX) : Infinity;

const INDEX = join(DIST, 'index.html');
if (!existsSync(INDEX)) {
  console.error('✗ dist/index.html introuvable — lancer `vite build` avant le prérendu.');
  process.exit(1);
}
const SHELL = readFileSync(INDEX, 'utf-8');
const read = (p) => readFileSync(join(ROOT, p), 'utf-8');

// ─── Données des pages « cœur » (regex sur les sources, comme le sitemap) ──
function extractBlog(src) {
  const slugs = [...src.matchAll(/\bslug:\s*'([^']+)'/g)].map((m) => m[1]);
  const titles = [...src.matchAll(/\btitle:\s*(?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)")/g)]
    .map((m) => (m[1] !== undefined ? m[1] : (m[2] || '')).replace(/\\'/g, "'"));
  const descs = [...src.matchAll(/\bdescription:\s*(?:'((?:[^'\\]|\\.)*)'|"((?:[^"\\]|\\.)*)")/g)]
    .map((m) => (m[1] !== undefined ? m[1] : (m[2] || '')).replace(/\\'/g, "'"));
  const cats = [...src.matchAll(/\bcategory:\s*'([^']+)'/g)].map((m) => m[1]);
  return slugs.map((slug, i) => ({ slug, title: titles[i] || slug, description: descs[i] || '', category: cats[i] || '' }));
}
function categoryToSlug(cat) {
  return cat.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[&\s]+/g, '-')
    .replace(/[^\w-]/g, '').replace(/--+/g, '-').replace(/^-|-$/g, '');
}
const solField = (block, key) => {
  const m = block.match(new RegExp(`${key}:\\s*(?:'((?:[^'\\\\]|\\\\.)*)'|"((?:[^"\\\\]|\\\\.)*)")`));
  if (!m) return '';
  return (m[1] !== undefined ? m[1] : m[2]).replace(/\\(['"])/g, '$1');
};
function extractSolutions(src) {
  const a = src.match(/ENTERPRISE_SOLUTIONS:\s*EnterpriseSolution\[\]\s*=\s*\[([\s\S]*?)\n\];/);
  const body = a ? a[1] : src;
  return body.split(/\n  \{\n/).slice(1).map((b) => ({
    slug: (b.match(/slug:\s*'([^']+)'/) || [])[1],
    shortName: solField(b, 'shortName'),
    h1Base: solField(b, 'h1Base'),
    priceRange: solField(b, 'priceRange'),
    duration: solField(b, 'duration'),
  })).filter((s) => s.slug);
}

const blog = extractBlog(read('src/data/blogArticles.ts'));
const solutions = extractSolutions(read('src/data/seoEnterpriseSolutions.ts'));
if (!blog.length || !solutions.length) throw new Error('Extraction des données « cœur » vide (blog / solutions).');
const GEO_MARKETS = { suisse: 'en Suisse', belgique: 'en Belgique', quebec: 'au Québec' };

// ─── 1. Pages « cœur » ────────────────────────────────────────────────────
const core = [];
const addCore = (path) => core.push(path);
for (const p of [
  '/', '/services', '/portfolio', '/about', '/contact', '/booking', '/blog', '/politique-de-confidentialite', '/cgv', '/mentions-legales',
  '/creation-application-web', '/creation-saas', '/creation-crm-sur-mesure', '/developpement-sur-mesure', '/facture-electronique-pme-2027', '/trinity-studio-en-bref', '/audit-excel-gratuit', '/calculateur-penalites-retard-paiement', '/calculateur-delai-moyen-de-paiement-clients', '/calculateur-rotation-du-stock', '/calculateur-rentabilite-projet', '/calculateur-cout-absenteisme', '/calculateur-taux-de-marge-coefficient', '/calculateur-cout-horaire-salarie', '/calculateur-stock-de-securite', '/calculateur-cout-erreurs-de-saisie', '/calculateur-temps-perdu-taches-manuelles', '/audit-dependances-personnes-cles', '/audit-facture-electronique', '/calculateur-cout-ressaisie', '/sur-mesure-ou-saas', '/chiffres-cles-pme-eti-2026', '/sur-mesure-saas-no-code-comparatif',
  '/en', '/en/services', '/en/about', '/en/blog',
  '/en/blog/how-to-create-professional-website', '/en/blog/how-much-does-website-cost', '/en/blog/how-to-get-first-freelance-clients',
]) addCore(p);
const caseStudiesSrc = read('src/data/caseStudies.ts');
const caseStudySlugs = [...caseStudiesSrc.matchAll(/\bslug:\s*'([^']+)'/g)].map((m) => m[1]);
for (const slug of caseStudySlugs) addCore(`/cas-client/${slug}`);
for (const a of blog) addCore(`/blog/${a.slug}`);
const categories = [...new Set(blog.map((a) => a.category).filter(Boolean))];
const catName = Object.fromEntries(categories.map((c) => [categoryToSlug(c), c]));
for (const c of categories) addCore(`/blog/categorie/${categoryToSlug(c)}`);
addCore('/solutions');
for (const s of solutions) addCore(`/solutions/${s.slug}`);
for (const s of solutions) for (const m of Object.keys(GEO_MARKETS)) addCore(`/solutions/${s.slug}-${m}`);

// Squelettes H1 + description (si le rendu serveur échoue).
const STATIC_CONTENT = {
  '/services': { h1: 'Services — Développement d’applications web sur-mesure pour PME et ETI', desc: 'Applications métier, SaaS B2B, CRM, intranet, portails B2B et automatisation IA sur-mesure pour PME et ETI. Code source livré, hébergement France.' },
  '/portfolio': { h1: 'Réalisations — projets d’application web sur-mesure', desc: 'Projets de développement sur-mesure : applications métier, SaaS, CRM, intranets et portails B2B.' },
  '/about': { h1: 'À propos de Trinity Studio', desc: 'Trinity Studio est un studio français de développement d’applications web sur-mesure pour PME et ETI : applications métier, SaaS B2B, CRM et outils d\'entreprise.' },
  '/contact': { h1: 'Contactez Trinity Studio', desc: 'Décrivez votre projet d’application web (application métier, SaaS, CRM, intranet) et recevez une estimation sous 24 h ouvrées.' },
  '/blog': { h1: 'Blog — outils sur-mesure, SaaS et transformation numérique', desc: 'Guides, coûts et méthodes pour réussir un projet d’application web sur-mesure en PME et ETI.' },
  '/booking': { h1: 'Réserver un appel — Trinity Studio', desc: 'Planifiez un échange de 30 minutes pour cadrer votre projet d’application web.' },
  '/politique-de-confidentialite': { h1: 'Politique de confidentialité', desc: 'Politique de confidentialité de Trinity Studio — utilisation des données personnelles.' },
  '/cgv': { h1: 'Conditions générales de vente', desc: 'Conditions générales de vente de Trinity Studio.' },
  '/creation-application-web': { h1: "Création d'application web sur-mesure", desc: "Développement d'applications web métier sur-mesure pour PME et ETI : cadrage, développement, code source livré." },
  '/creation-saas': { h1: 'Création de SaaS B2B', desc: 'Création de SaaS B2B sur-mesure : MVP, architecture multi-tenant, abonnements, hébergement en France.' },
  '/creation-crm-sur-mesure': { h1: 'CRM sur-mesure pour PME et ETI', desc: 'CRM sur-mesure : pipeline adapté à votre métier, intégrations ERP, application mobile. Alternative aux CRM génériques.' },
  '/facture-electronique-pme-2027': { h1: 'Facture électronique PME : prêt pour 2027', desc: 'Réception obligatoire dès le 1er septembre 2026, émission pour les PME au 1er septembre 2027. Adaptez votre application de gestion, cadrage gratuit.' },
  '/trinity-studio-en-bref': { h1: 'Trinity Studio en bref', desc: 'Trinity Studio en réponses courtes : ce que fait le studio, ses prix de 5 000 à 20 000 €, ses garanties, ses délais et comment démarrer.' },
  '/audit-excel-gratuit': { h1: 'Audit gratuit de vos tableurs Excel', desc: '8 questions pour savoir si vos fichiers Excel freinent votre entreprise et s’il est temps de passer à une application web.' },
  '/audit-facture-electronique': { h1: 'Prêt pour la facture électronique ?', desc: '8 questions pour vérifier si votre facturation est prête : plateforme, format, statuts, archivage. Résultat immédiat, gratuit.' },
  '/calculateur-taux-de-marge-coefficient': { h1: 'Calculateur de taux de marge et coefficient', desc: 'Calculez un prix de vente à partir du coût et de la marge visée : taux de marge, taux de marque, coefficient multiplicateur.' },
  '/calculateur-cout-horaire-salarie': { h1: 'Calculateur du coût horaire chargé d’un salarié', desc: 'Calculez le coût horaire réel d’un salarié pour chiffrer le coût de vos tâches manuelles.' },
  '/calculateur-stock-de-securite': { h1: 'Calculateur de stock de sécurité et point de commande', desc: 'Calculez votre stock de sécurité et votre point de commande à partir de la consommation et des délais.' },
  '/calculateur-cout-erreurs-de-saisie': { h1: 'Calculateur du coût des erreurs de saisie', desc: 'Estimez ce que coûtent chaque année les erreurs de saisie : volume, taux d’erreur, correction et coût direct.' },
  '/calculateur-delai-moyen-de-paiement-clients': { h1: 'Calculateur du délai moyen de paiement des clients', desc: 'Calculez votre délai moyen de paiement clients (DSO) et la trésorerie immobilisée par les retards.' },
  '/calculateur-rotation-du-stock': { h1: 'Calculateur de rotation et de couverture du stock', desc: 'Calculez la rotation de votre stock, sa couverture en jours et la valeur du stock dormant.' },
  '/calculateur-rentabilite-projet': { h1: 'Calculateur de rentabilité d’un projet ou d’un chantier', desc: 'Calculez la marge, le taux de marge et le taux horaire réel d’un projet.' },
  '/calculateur-cout-absenteisme': { h1: 'Calculateur du taux et du coût de l’absentéisme', desc: 'Calculez votre taux d’absentéisme et le coût annuel des absences.' },
  '/calculateur-penalites-retard-paiement': { h1: 'Calculateur de pénalités de retard de paiement', desc: 'Calculez les pénalités de retard et l’indemnité forfaitaire de 40 € d’une facture impayée entre professionnels.' },
  '/calculateur-temps-perdu-taches-manuelles': { h1: 'Calculateur : coût des tâches manuelles', desc: 'Listez vos tâches manuelles répétitives et chiffrez ce qu’elles coûtent chaque année.' },
  '/audit-dependances-personnes-cles': { h1: 'Dépendez-vous d’une personne clé ?', desc: '8 questions pour repérer les processus qui reposent sur une seule personne ou un seul fichier.' },
  '/calculateur-cout-ressaisie': { h1: 'Calculateur : coût de la ressaisie', desc: 'Chiffrez ce que coûte chaque année la ressaisie de données entre fichiers et outils, et en combien de mois une application web se rembourse.' },
  '/sur-mesure-ou-saas': { h1: 'Sur-mesure ou SaaS : le calculateur', desc: 'Comparez le coût total sur 3 à 5 ans d’un SaaS par abonnement et d’une application web sur-mesure.' },
  '/chiffres-cles-pme-eti-2026': { h1: 'Chiffres clés PME-ETI 2026', desc: 'Les chiffres sourcés sur le numérique des PME et ETI en 2026 : budgets, préférence pour un prestataire français, sur-mesure ou SaaS, facture électronique.' },
  '/sur-mesure-saas-no-code-comparatif': { h1: 'Sur-mesure, SaaS, no-code : comparatif', desc: 'Comparatif entre SaaS, no-code, ERP du marché et application sur-mesure : coût, adaptation, propriété du code, délai, dépendance.' },
  '/developpement-sur-mesure': { h1: 'Développement d’applications web sur-mesure pour PME et ETI', desc: 'Applications métier, SaaS B2B, CRM et outils sur-mesure. Code source livré, hébergement France.' },
};
const CASE_TITLES = Object.fromEntries(
  [...caseStudiesSrc.matchAll(/\bslug:\s*'([^']+)'[\s\S]*?\btitle:\s*'((?:[^'\\]|\\.)*)'/g)].map((m) => [m[1], m[2].replace(/\\'/g, "'")]),
);
const blogMap = Object.fromEntries(blog.map((a) => [a.slug, a]));
const solMap = Object.fromEntries(solutions.map((s) => [s.slug, s]));

function skeletonFor(path) {
  if (STATIC_CONTENT[path]) return STATIC_CONTENT[path];
  if (path.startsWith('/cas-client/')) {
    const slug = path.slice(12);
    return { h1: CASE_TITLES[slug] || 'Étude de cas — développement sur-mesure', desc: "Étude de cas d'un projet d’application web sur-mesure : contexte, architecture, déroulé et résultats." };
  }
  if (path.startsWith('/blog/categorie/')) {
    const n = catName[path.slice(16)];
    return n ? { h1: `${n} — Blog Trinity Studio`, desc: `Articles et guides sur le thème « ${n} ».` } : null;
  }
  if (path.startsWith('/blog/')) {
    const a = blogMap[path.slice(6)];
    return a ? { h1: a.title, desc: a.description } : null;
  }
  if (path === '/solutions') return { h1: "Solutions d’application web d'entreprise sur-mesure", desc: 'Intranet, CRM B2B, portail client, BI, application métier, logistique, RH, SaaS et IA : outils sur-mesure pour PME et ETI.' };
  const m = path.match(/^\/solutions\/([a-z0-9-]+)$/);
  if (m) {
    if (solMap[m[1]]) { const s = solMap[m[1]]; return { h1: s.h1Base, desc: `${s.h1Base} : ${s.priceRange}, livraison ${s.duration}. Hébergement France, code source livré.` }; }
    for (const s of solutions) {
      const loc = GEO_MARKETS[m[1].slice(s.slug.length + 1)];
      if (m[1].startsWith(`${s.slug}-`) && loc) return { h1: `${s.h1Base} ${loc}`, desc: `${s.h1Base} ${loc} : ${s.priceRange}, livraison ${s.duration}.` };
    }
  }
  return null;
}

// ─── 2. Pages programmatiques v2 ──────────────────────────────────────────
const progIndex = JSON.parse(read('src/data/programmatic/index.json'));
const v2 = enumerate(progIndex)
  .filter((p) => p.family !== 'pillar' && p.family !== 'geo-country')
  .map((p, k) => ({ ...p, k }))
  .sort((a, b) => b.priority - a.priority || a.k - b.k);

// ─── Budget de fichiers (Cloudflare Pages) ─────────────────────────────────
function countFiles(dir, skip) {
  let n = 0;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const f = join(dir, e.name);
    if (skip.has(f)) continue;
    n += e.isDirectory() ? countFiles(f, skip) : 1;
  }
  return n;
}
const SERVER_DIR = join(DIST, 'server');
const existing = countFiles(DIST, new Set([SERVER_DIR]));
const fixed = core.length + 3 /* 404.html, _pp/shell.txt, _routes.json */ + OVERFLOW_SHARDS;
const capacity = Math.max(0, Math.min(STATIC_MAX, FILE_LIMIT - SAFETY - existing - fixed));
const staticV2 = v2.slice(0, capacity);
const overflowV2 = v2.slice(capacity);

// ─── HTML : helpers ───────────────────────────────────────────────────────
const ROOT_RE = /<div id="root"><\/div>/;
const CANON_RE = /<link rel="canonical" href="[^"]*" \/>/;
const OGURL_RE = /<meta property="og:url" content="[^"]*" \/>/;
const GRAPH_RE = /<script type="application\/ld\+json">\s*\{\s*"@context":[\s\S]*?"@graph"[\s\S]*?<\/script>/;

const buildSkeleton = ({ h1, desc }) =>
  `<div id="root"><div style="font-family:Inter,system-ui,sans-serif;padding:1.5rem 2rem;max-width:900px;margin:0 auto"><h1 style="font-size:1.75rem;font-weight:700;color:#0f172a;margin:0 0 0.75rem">${esc(h1)}</h1>${desc ? `<p style="font-size:1rem;color:#475569;line-height:1.7;margin:0">${esc(desc)}</p>` : ''}</div></div>`;
const buildSSRRoot = (inner) => `<div id="root" data-ssr="true">${inner}</div>`;

/** Retire du shell les balises SEO de la home (title, description, robots, OG, Twitter, canonical). */
function stripShellSeoTags(html) {
  return html
    .replace(/<title>[\s\S]*?<\/title>/i, '')
    .replace(/<meta\s+name="description"[^>]*>/gi, '')
    .replace(/<meta\s+name="keywords"[^>]*>/gi, '')
    .replace(/<meta\s+name="robots"[^>]*>/gi, '')
    .replace(/<meta\s+name="googlebot(?:-news)?"[^>]*>/gi, '')
    .replace(/<meta\s+property="og:[^"]*"[^>]*>/gi, '')
    .replace(/<meta\s+name="twitter:[^"]*"[^>]*>/gi, '')
    .replace(/<link\s+rel="canonical"[^>]*>/gi, '');
}
/** Shell d'une page ≠ home : canonical/og:url auto-référents, sans le @graph de la home. */
function pageShell(path) {
  const url = `${ORIGIN}${path}`;
  return SHELL.replace(CANON_RE, `<link rel="canonical" href="${url}" />`)
    .replace(OGURL_RE, `<meta property="og:url" content="${url}" />`)
    .replace(GRAPH_RE, '');
}
function injectHelmetHead(html, head, url) {
  let out = stripShellSeoTags(html).replace('</head>', `${head}</head>`);
  if (!/<link[^>]*\brel="canonical"/i.test(out)) out = out.replace('</head>', `<link rel="canonical" href="${url}" />\n  </head>`);
  return out;
}
function injectSkeletonHead(html, content) {
  const title = content.h1.includes('Trinity Studio') ? content.h1 : `${content.h1} | Trinity Studio`;
  let out = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${esc(title)}</title>`);
  if (content.desc) out = out.replace(/<meta\s+name="description"[^>]*>/i, `<meta name="description" content="${esc(content.desc)}">`);
  return out;
}
const pageJson = (page) => `<script id="__PAGE__" type="application/json">${JSON.stringify(page).replace(/</g, '\\u003c')}</script>`;
/**
 * Écrit dist/<chemin>.html (et non dist/<chemin>/index.html) : Cloudflare Pages sert
 * alors /chemin en 200 et redirige /chemin/ vers /chemin. Avec index.html dans un
 * dossier, c'est l'inverse (308 vers la version avec slash), ce qui contredisait le
 * canonical sans slash final de tout le site.
 */
function writePage(path, html) {
  const file = join(DIST, path === '/' ? 'index.html' : `${path.replace(/^\//, '')}.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html, 'utf-8');
}

// ─── Bundle SSR ───────────────────────────────────────────────────────────
const SSR_BUNDLE = join(SERVER_DIR, 'entry-server.js');
let ssr = null;
if (existsSync(SSR_BUNDLE)) {
  try {
    ssr = await import(SSR_BUNDLE);
  } catch (e) {
    console.warn('⚠ bundle SSR illisible :', e.message);
  }
} else {
  console.warn('⚠ dist/server/entry-server.js absent — rendu serveur désactivé.');
}

// ─── Écriture : pages « cœur » ─────────────────────────────────────────────
const stats = { core: 0, coreSSR: 0, coreSkeleton: 0, v2Static: 0, v2Overflow: 0, v2Failed: 0 };
for (const path of core) {
  let html = pageShell(path);
  let done = false;
  if (ssr?.render) {
    try {
      const r = await ssr.render(path);
      if (r?.html) {
        html = html.replace(ROOT_RE, buildSSRRoot(r.html));
        if (r.head) html = injectHelmetHead(html, r.head, `${ORIGIN}${path}`);
        stats.coreSSR++;
        done = true;
      }
    } catch (e) {
      process.stderr.write(`[SSR] ${path}: ${String(e.message).slice(0, 140)}\n`);
    }
  }
  if (!done) {
    const sk = skeletonFor(path);
    if (sk) {
      html = injectSkeletonHead(html.replace(ROOT_RE, buildSkeleton(sk)), sk);
      stats.coreSkeleton++;
    }
  }
  writePage(path, html);
  stats.core++;
}

// ─── Écriture : pages v2 statiques (rendu serveur complet + JSON d'hydratation) ──
const t0 = Date.now();
const failed = [];
for (const { path } of staticV2) {
  try {
    const r = ssr?.render ? await ssr.render(path) : null;
    if (!r?.html || !r.page) throw new Error('rendu vide');
    let html = pageShell(path).replace(ROOT_RE, `${buildSSRRoot(r.html)}${pageJson(r.page)}`);
    html = injectHelmetHead(html, r.head || '', `${ORIGIN}${path}`);
    writePage(path, html);
    stats.v2Static++;
  } catch (e) {
    failed.push(path);
    stats.v2Failed++;
    if (failed.length <= 10) process.stderr.write(`[SSR v2] ${path}: ${String(e.message).slice(0, 160)}\n`);
  }
  if (stats.v2Static && stats.v2Static % 2000 === 0) console.log(`  … ${stats.v2Static} pages v2 rendues (${Math.round((Date.now() - t0) / 1000)} s)`);
}

// ─── Écriture : pages v2 hors budget → shards servis par la Pages Function ──
const shards = Array.from({ length: OVERFLOW_SHARDS }, () => ({}));
for (const { path } of [...overflowV2, ...failed.map((path) => ({ path }))]) {
  try {
    const page = ssr?.buildProgrammaticPage ? await ssr.buildProgrammaticPage(path) : null;
    if (!page) throw new Error('page absente');
    shards[overflowShardOf(path)][normalize(path)] = { h: liteHead(page), b: liteBody(page) };
    stats.v2Overflow++;
  } catch (e) {
    process.stderr.write(`[overflow] ${path}: ${String(e.message).slice(0, 160)}\n`);
  }
}
mkdirSync(join(DIST, '_pp'), { recursive: true });
shards.forEach((s, i) => writeFileSync(join(DIST, '_pp', `o${i}.json`), JSON.stringify(s)));
// Coquille des pages servies par la Function : sans balises SEO de la home ni @graph.
writeFileSync(join(DIST, '_pp', 'shell.txt'), stripShellSeoTags(SHELL).replace(GRAPH_RE, ''), 'utf-8');

// ─── 404.html (réponse des URLs inconnues, via la Function) ────────────────
{
  const links = [
    ['/solutions', 'Solutions d’application web sur-mesure'], ['/cout', 'Prix des outils sur-mesure'],
    ['/alternative', 'Alternatives aux outils SaaS'], ['/integrations', 'Intégrations ERP, CRM, paie'],
    ['/secteurs', 'Outils par secteur'], ['/ville', 'Développement sur-mesure par ville'], ['/contact', 'Nous contacter'],
  ];
  const body = `<article style="max-width:760px;margin:0 auto;padding:48px 16px;font-family:Inter,system-ui,sans-serif;color:#0f172a;line-height:1.65"><h1>Page introuvable</h1><p>Cette adresse n'existe pas ou plus. Les pages suivantes peuvent vous aider :</p><ul>${links.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul></article>`;
  const html = stripShellSeoTags(SHELL).replace(GRAPH_RE, '')
    .replace('</head>', '<title>Page introuvable | Trinity Studio</title><meta name="robots" content="noindex, follow"></head>')
    .replace(ROOT_RE, `<div id="root">${body}</div>`);
  writeFileSync(join(DIST, '404.html'), html, 'utf-8');
}

// ─── Fichiers pour les assistants IA et jeu de données ouvert (même source que les pages) ──
if (ssr?.buildLlmsTxt) {
  mkdirSync(join(DIST, 'data'), { recursive: true });
  writeFileSync(join(DIST, 'llms.txt'), ssr.buildLlmsTxt(), 'utf-8');
  writeFileSync(join(DIST, 'llms-full.txt'), await ssr.buildLlmsFull(), 'utf-8');
  writeFileSync(join(DIST, 'data', 'cout-application-web-sur-mesure-2026.json'), `${JSON.stringify(ssr.buildCostDataset(), null, 2)}\n`, 'utf-8');
  writeFileSync(join(DIST, 'data', 'cout-application-web-sur-mesure-2026.csv'), ssr.buildCostCsv(), 'utf-8');
} else {
  console.warn('⚠ llms.txt / jeu de données non générés (bundle SSR absent).');
}

// ─── _routes.json : la Function ne s'exécute que pour les pages (pas les assets) ──
function hasHtml(dir) {
  return readdirSync(dir, { withFileTypes: true }).some((e) => (e.isDirectory() ? hasHtml(join(dir, e.name)) : e.name.endsWith('.html')));
}
{
  const exclude = ['/', '/assets/*', '/_pp/*'];
  for (const e of readdirSync(DIST, { withFileTypes: true })) {
    if (e.name === 'server' || e.name === 'assets' || e.name === '_pp' || e.name.startsWith('_')) continue;
    if (e.isDirectory()) {
      // Dossiers d'images (pas de page HTML dedans) : exclus en bloc.
      if (!existsSync(join(DIST, `${e.name}.html`)) && !hasHtml(join(DIST, e.name))) exclude.push(`/${e.name}/*`);
    } else if (!e.name.endsWith('.html') || e.name.startsWith('google')) exclude.push(`/${e.name}`);
  }
  if (exclude.length > 100) console.warn(`⚠ _routes.json : ${exclude.length} règles (> 100), liste tronquée.`);
  writeFileSync(join(DIST, '_routes.json'), JSON.stringify({ version: 1, include: ['/*'], exclude: exclude.slice(0, 99) }, null, 1));
}

// Le bundle serveur n'a pas à être déployé (il compterait dans la limite de fichiers).
rmSync(SERVER_DIR, { recursive: true, force: true });

// ─── Rapport ──────────────────────────────────────────────────────────────
if (!GRAPH_RE.test(SHELL) || !CANON_RE.test(SHELL)) console.warn('⚠ index.html ne contient pas les marqueurs attendus (canonical / @graph).');
const total = countFiles(DIST, new Set());
const fam = countByFamily(v2);
console.log(
  `✓ Prérendu : ${stats.core} pages cœur (${stats.coreSSR} SSR, ${stats.coreSkeleton} squelettes)\n` +
    `  SEO programmatique v2 : ${v2.length} pages valides — ${stats.v2Static} statiques + ${stats.v2Overflow} servies par la Function` +
    (stats.v2Failed ? ` (${stats.v2Failed} rendus SSR échoués, basculés en Function)` : '') +
    `\n  Rendu v2 : ${Math.round((Date.now() - t0) / 1000)} s — fichiers dans dist : ${total} / limite ${FILE_LIMIT}\n` +
    `  Familles : ${Object.entries(fam).map(([k, v]) => `${k} ${v}`).join(', ')}`,
);
if (total > FILE_LIMIT) {
  console.error(`✗ ${total} fichiers > limite Cloudflare Pages (${FILE_LIMIT}).`);
  process.exit(1);
}
