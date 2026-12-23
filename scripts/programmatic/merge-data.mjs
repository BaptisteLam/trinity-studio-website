#!/usr/bin/env node
/**
 * Fusionne les fichiers rédigés (src/data/programmatic/parts/<kind>/*.json) en :
 *   - src/data/programmatic/index.json        (index léger : slugs, matrices, liens)
 *   - src/data/programmatic/{solutionInsight,industryInsight,regions}.json (petits agrégats)
 *   - src/data/programmatic/shards/<kind>/<seau>.json (entités lourdes regroupées en
 *     quelques seaux par hachage du slug, cf. src/lib/programmatic/buckets.mjs ;
 *     les blocs solution × secteur sont groupés par solution)
 * Vérifie les références croisées (un slug inconnu = erreur) et l'absence de collision
 * entre espaces de slugs (secteurs / villes / tailles) qui partagent une position d'URL.
 *
 * Usage : node scripts/programmatic/merge-data.mjs [--allow-partial]
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { bucketFile } from '../../src/lib/programmatic/buckets.mjs';
import { HUB_DATA } from '../../src/lib/programmatic/enumerate.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const DIR = join(ROOT, 'src/data/programmatic');
const PARTS = join(DIR, 'parts');
const REF = JSON.parse(readFileSync(join(DIR, '_reference.json'), 'utf8'));
const partial = process.argv.includes('--allow-partial');

const problems = [];
const warn = [];
const P = (m) => problems.push(m);
const W = (m) => warn.push(m);

function load(kind) {
  const d = join(PARTS, kind);
  if (!existsSync(d)) return [];
  const out = [];
  for (const f of readdirSync(d).filter((x) => x.endsWith('.json') && !/\.[a-f]\.json$/.test(x)).sort()) {
    try {
      const arr = JSON.parse(readFileSync(join(d, f), 'utf8'));
      if (!Array.isArray(arr)) { P(`${kind}/${f}: tableau attendu`); continue; }
      out.push(...arr);
    } catch (e) { P(`${kind}/${f}: JSON invalide (${e.message})`); }
  }
  return out;
}
function unique(arr, keyOf, label) {
  const seen = new Map();
  for (const e of arr) {
    const k = keyOf(e);
    if (seen.has(k)) { W(`${label}: doublon « ${k} » (première occurrence conservée)`); continue; }
    seen.set(k, e);
  }
  return [...seen.values()];
}

const solSlugs = new Set(REF.solutions.map((s) => s.slug));
const indSlugs = new Set(REF.industries.map((s) => s.slug));
const refCity = new Map(REF.cities.map((c) => [c.slug, c]));
const refExp = new Map(REF.expertises.map((e) => [e.slug, e]));
const refTool = new Map(REF.tools.map((t) => [t.slug, t]));
const refComp = new Map(REF.competitors.map((c) => [c.slug, c]));
const refReg = new Map(REF.regulations.map((r) => [r.slug, r]));
const refRegion = new Map(REF.regions.map((r) => [r.slug, r]));
const chk = (slug, set, where) => { if (!set.has(slug)) P(`${where}: slug inconnu « ${slug} »`); };

/* ─────────── chargement ─────────── */
const solutionInsight = unique(load('solutionInsight'), (e) => e.slug, 'solutionInsight');
const industryInsight = unique(load('industryInsight'), (e) => e.slug, 'industryInsight');
const siBlocks = unique(load('solutionIndustry'), (e) => `${e.solution}__${e.industry}`, 'solutionIndustry');
const cityMarket = unique(load('city'), (e) => e.slug, 'city');
const expertise = unique(load('expertise'), (e) => e.slug, 'expertise');
const tools = unique(load('tool'), (e) => e.slug, 'tool');
const toolFlows = unique(load('toolFlow'), (e) => `${e.a}__${e.b}`, 'toolFlow');
const competitors = unique(load('competitor'), (e) => e.slug, 'competitor');
const legacy = unique(load('legacy'), (e) => e.slug, 'legacy');
const processes = unique(load('process'), (e) => e.slug, 'process');
const regulations = unique(load('regulation'), (e) => e.slug, 'regulation');
const regInd = unique(load('regulationIndustry'), (e) => `${e.regulation}__${e.industry}`, 'regulationIndustry');
const regions = unique(load('region'), (e) => e.slug, 'region');
const glossary = unique(load('glossary'), (e) => e.slug, 'glossary');

const counts = { solutionInsight: solutionInsight.length, industryInsight: industryInsight.length, siBlocks: siBlocks.length, cityMarket: cityMarket.length, expertise: expertise.length, tools: tools.length, toolFlows: toolFlows.length, competitors: competitors.length, legacy: legacy.length, processes: processes.length, regulations: regulations.length, regInd: regInd.length, regions: regions.length, glossary: glossary.length };

/* ─────────── références croisées ─────────── */
solutionInsight.forEach((e) => chk(e.slug, solSlugs, `solutionInsight[${e.slug}]`));
industryInsight.forEach((e) => chk(e.slug, indSlugs, `industryInsight[${e.slug}]`));
siBlocks.forEach((e) => { chk(e.solution, solSlugs, 'SI.solution'); chk(e.industry, indSlugs, 'SI.industry'); });
cityMarket.forEach((e) => { chk(e.slug, new Set(refCity.keys()), 'city'); (e.industries || []).forEach((h) => chk(h.industry, indSlugs, `city[${e.slug}].industries`)); });
expertise.forEach((e) => { chk(e.slug, new Set(refExp.keys()), 'expertise'); (e.industryFit || []).forEach((f) => chk(f.industry, indSlugs, `expertise[${e.slug}].industryFit`)); (e.relatedSolutions || []).forEach((s) => chk(s, solSlugs, `expertise[${e.slug}].relatedSolutions`)); });
tools.forEach((e) => { chk(e.slug, new Set(refTool.keys()), 'tool'); (e.relatedSolutions || []).forEach((s) => chk(s, solSlugs, `tool[${e.slug}].relatedSolutions`)); });
competitors.forEach((e) => { chk(e.slug, new Set(refComp.keys()), 'competitor'); (e.solutions || []).forEach((s) => chk(s, solSlugs, `competitor[${e.slug}].solutions`)); });
legacy.forEach((e) => (e.relatedSolutions || []).forEach((s) => chk(s, solSlugs, `legacy[${e.slug}].relatedSolutions`)));
processes.forEach((e) => { chk(e.solution, solSlugs, `process[${e.slug}].solution`); (e.industries || []).forEach((x) => chk(x.industry, indSlugs, `process[${e.slug}].industries`)); });
regulations.forEach((e) => chk(e.slug, new Set(refReg.keys()), 'regulation'));
regInd.forEach((e) => { chk(e.regulation, new Set(refReg.keys()), 'regInd.regulation'); chk(e.industry, indSlugs, 'regInd.industry'); });
regions.forEach((e) => chk(e.slug, new Set(refRegion.keys()), 'region'));

/* ─────────── index ─────────── */
const cityRows = cityMarket.map((m) => refCity.get(m.slug)).filter(Boolean)
  .sort((a, b) => b.population - a.population);
const cityIndustry = {};
for (const m of cityMarket) {
  const o = {};
  for (const h of m.industries || []) o[h.industry] = h.strength;
  cityIndustry[m.slug] = o;
}
const siRelevance = {};
for (const b of siBlocks) (siRelevance[b.solution] ||= {})[b.industry] = b.relevance;
const regulationIndustry = {};
for (const r of regInd) (regulationIndustry[r.regulation] ||= {})[r.industry] = r.applicability;
const toolCats = new Set(tools.map((t) => t.category));
/** Forme grammaticale de chaque solution dans une phrase : [article indéfini, nom sans « sur-mesure »]. */
const SOL_GRAMMAR = {
  'intranet-entreprise': ['un', "intranet d'entreprise"],
  'portail-client-b2b': ['un', 'portail client B2B'],
  'extranet-partenaires': ['un', 'extranet partenaires'],
  'crm-b2b-sur-mesure': ['un', 'CRM B2B'],
  'outil-automatisation-metier': ['un', "outil d'automatisation des process"],
  'dashboard-bi': ['un', 'dashboard BI'],
  'application-metier': ['une', 'application métier'],
  'application-logistique': ['un', 'outil logistique'],
  'application-gestion-metier': ['un', 'outil de gestion métier'],
  'plateforme-rh': ['une', 'plateforme RH'],
  'plateforme-saas-abonnement': ['une', 'plateforme SaaS par abonnement'],
  'chatbot-ia-entreprise': ['un', "chatbot IA d'entreprise"],
  'saas-startup': ['un', 'MVP SaaS'],
  'plateforme-elearning': ['une', 'plateforme e-learning'],
  'gestion-documentaire-ged': ['une', 'GED'],
  'marketplace-sur-mesure': ['une', 'marketplace'],
  'plateforme-reservation': ['une', 'plateforme de réservation'],
  'application-mobile-metier': ['une', 'application mobile métier'],
  'application-sav-ticketing': ['un', 'outil SAV et ticketing'],
  'application-gestion-projet': ['un', 'outil de gestion de projet'],
  'configurateur-cpq': ['un', 'configurateur CPQ'],
  'portail-patient-sante': ['un', 'portail patient'],
  'application-facturation': ['un', 'outil de facturation'],
  'application-gestion-commerciale': ['un', 'outil de gestion commerciale'],
  'erp-sur-mesure': ['un', 'ERP'],
  'micro-crm-sur-mesure': ['un', 'micro-CRM'],
  'application-chantier-btp': ['un', 'outil de gestion de chantier'],
};
for (const s of REF.solutions) if (!SOL_GRAMMAR[s.slug]) P(`SOL_GRAMMAR : solution sans forme grammaticale « ${s.slug} »`);
/** Libellés très courts pour les titres SERP longs (garantissent un titre unique ≤ 60 caractères). */
const SOL_TINY = {
  'intranet-entreprise': 'Intranet', 'portail-client-b2b': 'Portail client', 'extranet-partenaires': 'Extranet',
  'crm-b2b-sur-mesure': 'CRM', 'outil-automatisation-metier': 'Automatisation', 'dashboard-bi': 'BI',
  'application-metier': 'Appli métier', 'application-logistique': 'Outil logistique', 'application-gestion-metier': 'ERP léger',
  'plateforme-rh': 'SIRH', 'plateforme-saas-abonnement': 'SaaS', 'chatbot-ia-entreprise': 'Chatbot IA', 'saas-startup': 'MVP SaaS',
  'plateforme-elearning': 'LMS', 'gestion-documentaire-ged': 'GED', 'marketplace-sur-mesure': 'Marketplace',
  'plateforme-reservation': 'Réservation', 'application-mobile-metier': 'Appli mobile', 'application-sav-ticketing': 'Outil SAV',
  'application-gestion-projet': 'Gestion de projet', 'configurateur-cpq': 'CPQ', 'portail-patient-sante': 'Portail patient',
};
const IND_SHORT = {
  'industrie-manufacturing': 'Industrie', 'logistique-transport': 'Transport', 'distribution-negoce': 'Négoce',
  'btp-construction': 'BTP', immobilier: 'Immobilier', 'sante-cliniques': 'Santé', 'finance-assurance': 'Assurance',
  'conseil-services': 'Conseil', 'retail-commerce': 'Retail', 'energie-environnement': 'Énergie', agroalimentaire: 'Agroalimentaire',
  'automobile-mobilite': 'Automobile', 'secteur-public': 'Secteur public', 'education-formation': 'Formation', juridique: 'Juridique',
  'rh-recrutement': 'Recrutement', 'editeurs-logiciel': 'Éditeurs', telecom: 'Télécom', 'pharma-biotech': 'Pharma',
  'hotellerie-tourisme': 'Hôtellerie', 'associations-federations': 'Associations', 'media-edition': 'Médias',
};
const index = {
  asOf: REF.asOf,
  geoCountries: ['suisse', 'belgique', 'quebec'],
  allSolutions: REF.solutions.map((s) => s.slug),
  allIndustries: REF.industries.map((i) => i.slug),
  solutions: REF.solutions.filter((s) => solutionInsight.some((x) => x.slug === s.slug)).map((s) => ({ slug: s.slug, name: s.name, shortName: s.shortName, category: s.category, art: SOL_GRAMMAR[s.slug]?.[0] ?? 'un', noun: SOL_GRAMMAR[s.slug]?.[1] ?? s.shortName.toLowerCase(), tiny: SOL_TINY[s.slug] ?? s.shortName })),
  industries: REF.industries.filter((i) => industryInsight.some((x) => x.slug === i.slug)).map((i) => ({ slug: i.slug, name: i.name, nameLong: i.nameLong, short: IND_SHORT[i.slug] ?? i.name })),
  cities: cityRows.map((c) => ({ slug: c.slug, name: c.name, prep: c.prep, regionSlug: c.regionSlug || 'outre-mer', region: c.region, population: c.population })),
  cityIndustry,
  siRelevance,
  sizes: REF.sizes,
  expertises: expertise.map((e) => ({ slug: e.slug, name: e.name, category: e.category, industries: (e.industryFit || []).map((f) => f.industry), solutions: e.relatedSolutions || [] })),
  tools: tools.map((t) => ({ slug: t.slug, name: t.name, category: t.category, solutions: t.relatedSolutions || [], ...(t.noPairs ? { noPairs: true } : {}) })),
  // Pages paires d'outils uniquement pour les couples de catégories dont le flux est rédigé (évite le contenu à l'échelle).
  toolCategoryPairs: REF.toolCategoryPairs.filter(([a, b]) => toolCats.has(a) && toolCats.has(b) && toolFlows.some((f) => f.a === a && f.b === b)),
  competitors: competitors.map((c) => ({ slug: c.slug, name: c.name, solutions: c.solutions || [] })),
  legacy: legacy.map((l) => ({ slug: l.slug, name: l.name, solutions: l.relatedSolutions || [] })),
  processes: processes.map((p) => ({ slug: p.slug, name: p.name, solution: p.solution, industries: (p.industries || []).map((x) => x.industry) })),
  regulations: regulations.map((r) => ({ slug: r.slug, name: r.name })),
  regulationIndustry,
  glossary: glossary.map((g) => ({ slug: g.slug, term: g.term, category: g.category })),
  regions: regions.map((r) => ({ slug: r.slug, name: r.name })),
  costCities: cityRows.slice(0, 60).map((c) => c.slug),
};

// Espaces de slugs partageant une position d'URL : ils doivent être disjoints.
const spaces = { industries: index.industries.map((x) => x.slug), cities: index.cities.map((x) => x.slug), sizes: index.sizes.map((x) => x.slug), solutions: index.solutions.map((x) => x.slug) };
const seenSlug = new Map();
for (const [k, list] of Object.entries(spaces)) for (const s of list) { if (seenSlug.has(s)) P(`collision de slug « ${s} » entre ${seenSlug.get(s)} et ${k}`); else seenSlug.set(s, k); }

/* ─────────── écriture ─────────── */
if (problems.length && !partial) {
  console.error(`✗ ${problems.length} problème(s) — aucune sortie écrite :`);
  problems.slice(0, 60).forEach((m) => console.error('  -', m));
  console.error('(relancer avec --allow-partial pour écrire malgré tout)');
  process.exit(1);
}
const shardDir = join(DIR, 'shards');
rmSync(shardDir, { recursive: true, force: true });
const put = (rel, data) => { const f = join(DIR, rel); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, JSON.stringify(data)); };
const agg = (arr, keyOf) => Object.fromEntries(arr.map((e) => [keyOf(e), e]));

put('index.json', index);
put('solutionInsight.json', agg(solutionInsight, (e) => e.slug));
put('industryInsight.json', agg(industryInsight, (e) => e.slug));
put('regions.json', agg(regions, (e) => e.slug));

// Petits fichiers pour les composants hors SEO programmatique (sans charger l'index complet) :
//  - hubs : pages d'index de familles qui existent (le pied de page ne lie que celles-là, jamais un 404) ;
//  - pillarData : pages filles valides à lier depuis chaque pilier /solutions/<slug>, et indicateurs de succès
//    (objectifs de pilotage) affichés à la place de résultats clients.
put('hubs.json', Object.fromEntries(Object.entries(HUB_DATA).map(([h, k]) => [h, (index[k] || []).length > 0])));
const topCities = [...index.cities].sort((a, b) => b.population - a.population).slice(0, 3);
put('pillarData.json', Object.fromEntries(index.solutions.map((s) => [s.slug, {
  successMetrics: (solutionInsight.find((x) => x.slug === s.slug)?.successMetrics ?? []),
  sectors: index.industries.map((i) => [i, siRelevance[s.slug]?.[i.slug] ?? 0]).filter(([, r]) => r >= 2).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([i]) => ({ slug: i.slug, name: i.name })),
  cities: topCities.map((c) => ({ slug: c.slug, name: c.name })),
  competitors: index.competitors.filter((c) => (c.solutions || []).includes(s.slug)).slice(0, 3).map((c) => ({ slug: c.slug, name: c.name })),
}])));

const bySol = {};
for (const b of siBlocks) (bySol[b.solution] ||= []).push(b);
for (const [s, blocks] of Object.entries(bySol)) put(`shards/si/${s}.json`, agg(blocks, (b) => b.industry));
const buckets = {};
const addB = (kind, key, value) => { ((buckets[kind] ||= {})[bucketFile(kind, key)] ||= {})[key] = value; };
for (const m of cityMarket) addB('city', m.slug, m);
for (const e of expertise) addB('expertise', e.slug, e);
for (const t of tools) addB('tool', t.slug, t);
for (const f of toolFlows) addB('toolflow', `${f.a}__${f.b}`, f);
for (const c of competitors) addB('competitor', c.slug, c);
for (const l of legacy) addB('legacy', l.slug, l);
for (const p of processes) addB('process', p.slug, p);
const regShard = {};
for (const r of regulations) regShard[r.slug] = { ...r, industries: {} };
for (const r of regInd) if (regShard[r.regulation] && r.applicability > 0) regShard[r.regulation].industries[r.industry] = r;
for (const [slug, r] of Object.entries(regShard)) addB('regulation', slug, r);
for (const g of glossary) addB('glossary', g.slug, g);
for (const [kind, files] of Object.entries(buckets)) for (const [f, obj] of Object.entries(files)) put(`shards/${kind}/${f}.json`, obj);

console.log(JSON.stringify({ counts, indexStats: { solutions: index.solutions.length, industries: index.industries.length, cities: index.cities.length, siPairsRelevant2plus: Object.values(siRelevance).reduce((n, o) => n + Object.values(o).filter((v) => v >= 2).length, 0), siPairsRelevant1plus: Object.values(siRelevance).reduce((n, o) => n + Object.values(o).filter((v) => v >= 1).length, 0), cityIndustryPairs: Object.values(cityIndustry).reduce((n, o) => n + Object.keys(o).length, 0) } }));
if (warn.length) { console.log(`${warn.length} avertissement(s) :`); warn.slice(0, 15).forEach((m) => console.log('  ~', m)); }
if (problems.length) { console.log(`${problems.length} problème(s) ignorés (--allow-partial) :`); problems.slice(0, 30).forEach((m) => console.log('  -', m)); }
