/**
 * SOURCE UNIQUE DE VÉRITÉ des URLs du SEO programmatique v2.
 *
 * JavaScript pur (ESM, sans dépendance) pour être importé À LA FOIS par le code
 * TypeScript du site (routes, builders), par les scripts Node (sitemaps, prérendu)
 * et par la Cloudflare Pages Function (404 / 410 / 301 en périphérie). Ainsi une
 * URL est « valide » selon exactement la même règle partout : c'est ce qui évite
 * les soft-404 et les pages orphelines.
 *
 * Entrée : `index` = src/data/programmatic/index.json (petit index généré par
 * scripts/programmatic/merge-data.mjs : slugs, matrices de pertinence, liens).
 *
 * Règle de fond : une page n'existe que si les DONNÉES qui la rendent unique
 * existent (pertinence solution×secteur ≥ 2, secteur avec preuve locale dans la
 * ville, applicabilité réglementaire ≥ 2…). Aucune page « pour faire du volume ».
 */

import { METIER_SLUGS } from './metiers.mjs';
import { REMPLACER_SLUGS } from './remplacer.mjs';
import { AUTOMATISER_SLUGS } from './automatiser.mjs';
import { POUR_SLUGS } from './pour.mjs';
import { QUESTIONS_SLUGS } from './questions.mjs';
import { MODELES_SLUGS } from './modeles.mjs';
import { COMPARER_SLUGS } from './comparer.mjs';
import { CHECKLISTS_SLUGS } from './checklists.mjs';
import { AUTOMATISER_POUR } from './automatiser-pour.mjs';
import { METIERS_AUTOMATISER } from './metiers-automatiser.mjs';

const cache = new WeakMap();

/** Paliers de budget des pages /offres/moins-de-… (miroir de families/offers.ts). */
const OFFER_TIER_SLUGS = ['moins-de-10000-euros', 'de-10000-a-15000-euros', 'de-15000-a-20000-euros'];

/** Pages d'index de familles → clé de l'index qui les alimente : un hub n'existe que si la famille a au moins une entité (jamais de page d'index vide). */
export const HUB_DATA = { cout: 'solutions', alternative: 'competitors', integrations: 'tools', migration: 'legacy', conformite: 'regulations', glossaire: 'glossary', 'tarifs-developpeur': 'expertises', 'cahier-des-charges': 'solutions', expertise: 'expertises', processus: 'processes', secteurs: 'industries', ville: 'cities' };

/** Contexte de résolution (Maps de slugs, prédicats de validité) mis en cache par index. */
export function ctxOf(index) {
  let c = cache.get(index);
  if (c) return c;
  const by = (arr) => new Map((arr || []).map((x) => [x.slug, x]));
  c = {
    index,
    sol: by(index.solutions),
    ind: by(index.industries),
    city: by(index.cities),
    exp: by(index.expertises),
    tool: by(index.tools),
    comp: by(index.competitors),
    legacy: by(index.legacy),
    proc: by(index.processes),
    reg: by(index.regulations),
    gloss: by(index.glossary),
    region: by(index.regions),
    size: by(index.sizes),
    solSlugs: (index.solutions || []).map((s) => s.slug),
    /** Toutes les solutions du catalogue (piliers), même sans données v2 : pour les redirections. */
    allSol: index.allSolutions || (index.solutions || []).map((s) => s.slug),
    allInd: index.allIndustries || (index.industries || []).map((s) => s.slug),
    indSlugs: (index.industries || []).map((s) => s.slug),
    geoCountries: index.geoCountries || ['suisse', 'belgique', 'quebec'],
    rel: (s, i) => index.siRelevance?.[s]?.[i] ?? 0,
    hook: (city, i) => index.cityIndustry?.[city]?.[i] ?? null,
    regInd: (r, i) => index.regulationIndustry?.[r]?.[i] ?? 0,
    costCities: new Set(index.costCities || []),
    pairCats: new Set((index.toolCategoryPairs || []).map(([a, b]) => `${a}|${b}`)),
  };
  /**
   * Garde-fou qualité des pages expertise × ville : seulement les villes qui ont un vrai
   * marché local (≥ 80 000 habitants ou au moins 2 secteurs avec ancrage local). Une page
   * « développeur X à {petite commune} » n'a ni demande ni contenu propre suffisant.
   */
  c.hubOk = (hub) => (index[HUB_DATA[hub]] || []).length > 0;
  c.expCity = (slug) => {
    const city = c.city.get(slug);
    return !!city && (city.population >= 80000 || Object.keys(index.cityIndustry?.[slug] || {}).length >= 2);
  };
  cache.set(index, c);
  return c;
}

const clamp01 = (x) => Math.max(0, Math.min(1, x));
/** Score de taille de ville 0..1 (20 k → 0, 2 M → 1), pour ordonner le prérendu. */
const popScore = (pop) => clamp01(Math.log10(Math.max(pop, 20000) / 20000) / 2);

/** Découpe « {solution}-{reste} » en testant chaque slug de solution comme préfixe. */
function splitSolution(c, str, list = c.solSlugs) {
  for (const s of list) {
    if (str.startsWith(s + '-') && str.length > s.length + 1) return [s, str.slice(s.length + 1)];
  }
  return null;
}
/** Découpe « {secteur}-{reste} » en testant chaque slug de secteur comme préfixe. */
function splitIndustry(c, str, list = c.indSlugs) {
  for (const i of list) {
    if (str.startsWith(i + '-') && str.length > i.length + 1) return [i, str.slice(i.length + 1)];
  }
  return null;
}
/** Découpe « {outilA}-{outilB} » : tous les points de coupe où les deux moitiés sont des outils. */
function splitTools(c, str) {
  const out = [];
  for (let k = 1; k < str.length - 1; k++) {
    if (str[k] !== '-') continue;
    const a = str.slice(0, k);
    const b = str.slice(k + 1);
    if (c.tool.has(a) && c.tool.has(b)) out.push([a, b]);
  }
  return out;
}

/** true si la paire d'outils (a, b) est une association autorisée (ordre canonique). */
export function validToolPair(c, a, b) {
  const ta = c.tool.get(a);
  const tb = c.tool.get(b);
  if (!ta || !tb || a === b || ta.noPairs || tb.noPairs) return false;
  return c.pairCats.has(`${ta.category}|${tb.category}`);
}

/* ─────────────────────────────  RÉSOLUTION  ─────────────────────────────── */

/**
 * Résout un chemin en descripteur { family, params, path } ou null si l'URL n'est
 * pas une page valide du système. Ne regarde que l'index (aucun chargement lourd).
 */
export function resolvePath(rawPath, index) {
  const c = ctxOf(index);
  const path = normalize(rawPath);
  const seg = path.split('/').filter(Boolean);
  if (!seg.length) return null;
  const [root, a, b, d] = seg;
  const n = seg.length;
  const hit = (family, params = {}) => ({ family, params, path });

  switch (root) {
    case 'solutions': {
      if (n === 1) return null; // /solutions : index géré par l'ancien composant
      if (n === 2) {
        if (c.sol.has(a)) return hit('pillar', { sol: a });
        const sc = splitSolution(c, a);
        if (sc) {
          const [s, rest] = sc;
          if (c.city.has(rest)) return hit('sol-city', { sol: s, city: rest });
          if (c.geoCountries.includes(rest)) return hit('geo-country', { sol: s, country: rest });
        }
        return null;
      }
      if (n === 3 && c.sol.has(a)) {
        if (c.ind.has(b)) return c.rel(a, b) >= 1 ? hit('sol-industry', { sol: a, industry: b }) : null;
        const ic = splitIndustry(c, b);
        if (ic && c.city.has(ic[1]) && c.rel(a, ic[0]) >= 2 && c.hook(ic[1], ic[0])) {
          return hit('sol-industry-city', { sol: a, industry: ic[0], city: ic[1] });
        }
      }
      return null;
    }
    case 'cout': {
      if (n === 1) return c.hubOk('cout') ? hit('hub', { hub: 'cout' }) : null;
      if (!c.sol.has(a)) return null;
      if (n === 2) return hit('cost-sol', { sol: a });
      if (n === 3) {
        if (c.size.has(b)) return hit('cost-size', { sol: a, size: b });
        if (c.ind.has(b)) return c.rel(a, b) >= 2 ? hit('cost-industry', { sol: a, industry: b }) : null;
        if (c.city.has(b)) return c.costCities.has(b) ? hit('cost-city', { sol: a, city: b }) : null;
        return null;
      }
      if (n === 4 && c.ind.has(b) && c.size.has(d) && c.rel(a, b) >= 2) return hit('cost-industry-size', { sol: a, industry: b, size: d });
      return null;
    }
    case 'alternative': {
      if (n === 1) return c.hubOk('alternative') ? hit('hub', { hub: 'alternative' }) : null;
      const comp = c.comp.get(a);
      if (!comp) return null;
      if (n === 2) return hit('alt-comp', { comp: a });
      if (n === 3 && c.ind.has(b) && (comp.solutions || []).some((s) => c.rel(s, b) >= 2)) return hit('alt-industry', { comp: a, industry: b });
      return null;
    }
    case 'integrations': {
      if (n === 1) return c.hubOk('integrations') ? hit('hub', { hub: 'integrations' }) : null;
      if (n === 2) {
        if (c.tool.has(a)) return hit('integration-tool', { tool: a });
        for (const [x, y] of splitTools(c, a)) if (validToolPair(c, x, y)) return hit('integration-pair', { a: x, b: y });
        return null;
      }
      if (n === 3 && c.tool.has(a) && c.sol.has(b) && (c.tool.get(a).solutions || []).includes(b)) return hit('integration-solution', { tool: a, sol: b });
      return null;
    }
    case 'migration': {
      if (n === 1) return c.hubOk('migration') ? hit('hub', { hub: 'migration' }) : null;
      const lg = c.legacy.get(a);
      if (!lg) return null;
      if (n === 2) return hit('migration', { legacy: a });
      if (n === 3 && c.sol.has(b) && (lg.solutions || []).includes(b)) return hit('migration-solution', { legacy: a, sol: b });
      return null;
    }
    case 'conformite': {
      if (n === 1) return c.hubOk('conformite') ? hit('hub', { hub: 'conformite' }) : null;
      if (!c.reg.has(a)) return null;
      if (n === 2) return hit('compliance', { reg: a });
      if (n === 3 && c.ind.has(b) && c.regInd(a, b) >= 2) return hit('compliance-industry', { reg: a, industry: b });
      return null;
    }
    case 'glossaire': {
      if (n === 1) return c.hubOk('glossaire') ? hit('hub', { hub: 'glossaire' }) : null;
      if (n === 2 && c.gloss.has(a)) return hit('glossary', { term: a });
      return null;
    }
    case 'tarifs-developpeur': {
      if (n === 1) return c.hubOk('tarifs-developpeur') ? hit('hub', { hub: 'tarifs-developpeur' }) : null;
      if (!c.exp.has(a)) return null;
      if (n === 2) return hit('benchmark', { stack: a });
      if (n === 3 && c.region.has(b)) return hit('benchmark-region', { stack: a, region: b });
      return null;
    }
    case 'cahier-des-charges': {
      if (n === 1) return c.hubOk('cahier-des-charges') ? hit('hub', { hub: 'cahier-des-charges' }) : null;
      if (!c.sol.has(a)) return null;
      if (n === 2) return hit('template', { sol: a });
      if (n === 3 && c.ind.has(b) && c.rel(a, b) >= 2) return hit('template-industry', { sol: a, industry: b });
      return null;
    }
    case 'expertise': {
      if (n === 1) return c.hubOk('expertise') ? hit('hub', { hub: 'expertise' }) : null;
      const ex = c.exp.get(a);
      if (!ex) return null;
      if (n === 2) return hit('expertise', { stack: a });
      if (n === 3) {
        if (c.ind.has(b)) return (ex.industries || []).includes(b) && c.solSlugs.some((x) => c.rel(x, b) >= 2) ? hit('expertise-industry', { stack: a, industry: b }) : null;
        if (c.expCity(b)) return hit('expertise-city', { stack: a, city: b });
      }
      return null;
    }
    case 'processus': {
      if (n === 1) return c.hubOk('processus') ? hit('hub', { hub: 'processus' }) : null;
      const pr = c.proc.get(a);
      if (!pr) return null;
      if (n === 2) return hit('process', { proc: a });
      if (n === 3 && c.ind.has(b) && (pr.industries || []).includes(b)) return hit('process-industry', { proc: a, industry: b });
      return null;
    }
    case 'secteurs': {
      if (n === 1) return c.hubOk('secteurs') ? hit('hub', { hub: 'secteurs' }) : null;
      if (!c.ind.has(a)) return null;
      if (n === 2) return hit('industry', { industry: a });
      if (n === 3 && c.city.has(b) && c.hook(b, a)) return hit('industry-city', { industry: a, city: b });
      return null;
    }
    case 'offres': {
      if (n === 1) return hit('offer-hub');
      if (n === 2) {
        if (a === 'estimateur') return hit('offer-finder');
        if (a === 'diagnostic') return hit('offer-quiz');
        if (a === 'calculateur-roi') return hit('offer-roi');
        if (a === 'comparatif') return hit('offer-compare');
        if (a === 'cahier-des-charges') return hit('offer-spec');
        if (a === 'questions-prestataire') return hit('offer-checklist');
        if (a === 'freelance-agence-no-code') return hit('offer-who');
        if (OFFER_TIER_SLUGS.includes(a)) return hit('offer-tier', { tier: a });
        if (c.sol.has(a)) return hit('offer', { sol: a });
      }
      return null;
    }
    case 'metiers': {
      if (n === 1) return hit('metier-hub');
      if (n === 2 && METIER_SLUGS.includes(a)) return hit('metier', { metier: a });
      if (n === 3 && METIERS_AUTOMATISER.some(([m, t]) => m === a && t === b)) return hit('metier-tache', { metier: a, task: b });
      return null;
    }
    case 'remplacer': {
      if (n === 1) return hit('remplacer-hub');
      if (n === 2 && REMPLACER_SLUGS.includes(a)) return hit('remplacer', { tool: a });
      return null;
    }
    case 'automatiser': {
      if (n === 1) return hit('automatiser-hub');
      if (n === 2 && AUTOMATISER_SLUGS.includes(a)) return hit('automatiser', { task: a });
      if (n === 3 && AUTOMATISER_POUR.some(([t, r]) => t === a && r === b)) return hit('automatiser-pour', { task: a, role: b });
      return null;
    }
    case 'pour': {
      if (n === 1) return hit('pour-hub');
      if (n === 2 && POUR_SLUGS.includes(a)) return hit('pour', { role: a });
      return null;
    }
    case 'checklists': {
      if (n === 1) return hit('checklist-hub');
      if (n === 2 && CHECKLISTS_SLUGS.includes(a)) return hit('checklist', { slug: a });
      return null;
    }
    case 'comparer': {
      if (n === 1) return hit('comparer-hub');
      if (n === 2 && COMPARER_SLUGS.includes(a)) return hit('comparer', { slug: a });
      return null;
    }
    case 'modeles': {
      if (n === 1) return hit('modele-hub');
      if (n === 2 && MODELES_SLUGS.includes(a)) return hit('modele', { slug: a });
      return null;
    }
    case 'questions': {
      if (n === 1) return hit('question-hub');
      if (n === 2 && QUESTIONS_SLUGS.includes(a)) return hit('question', { slug: a });
      return null;
    }
    case 'ville': {
      if (n === 1) return c.hubOk('ville') ? hit('hub', { hub: 'ville' }) : null;
      if (n === 2 && c.city.has(a)) return hit('city', { city: a });
      return null;
    }
    default:
      return null;
  }
}

/** Normalise : sans domaine, sans query/hash, sans slash final (sauf racine), en minuscules. */
export function normalize(p) {
  let s = String(p || '/').split('#')[0].split('?')[0];
  s = s.replace(/^https?:\/\/[^/]+/i, '');
  if (!s.startsWith('/')) s = '/' + s;
  s = s.replace(/\/{2,}/g, '/');
  if (s.length > 1) s = s.replace(/\/+$/, '');
  return s.toLowerCase();
}

/* ─────────────────────────────  ÉNUMÉRATION  ────────────────────────────── */

/**
 * Énumère toutes les pages valides : [{ family, path, priority }].
 * priority ∈ [0,1] ordonne le prérendu statique (budget de fichiers Cloudflare) :
 * les pages les plus stratégiques sont rendues en HTML complet en premier.
 */
export function enumerate(index) {
  const c = ctxOf(index);
  const out = [];
  const push = (family, path, priority) => out.push({ family, path, priority: Math.round(priority * 1000) / 1000 });
  const sols = index.solutions;
  const inds = index.industries;
  const cityP = (city) => popScore(city.population);

  // Pages d'index (hubs de familles)
  for (const h of ['cout', 'alternative', 'integrations', 'migration', 'conformite', 'glossaire', 'tarifs-developpeur', 'cahier-des-charges', 'expertise', 'processus', 'secteurs', 'ville']) {
    if (c.hubOk(h)) push('hub', `/${h}`, 1);
  }

  for (const s of sols) {
    push('pillar', `/solutions/${s.slug}`, 1);
    for (const country of c.geoCountries) push('geo-country', `/solutions/${s.slug}-${country}`, 0.5);
    push('cost-sol', `/cout/${s.slug}`, 0.95);
    for (const z of index.sizes) push('cost-size', `/cout/${s.slug}/${z.slug}`, 0.85);
    push('template', `/cahier-des-charges/${s.slug}`, 0.8);

    for (const i of inds) {
      const r = c.rel(s.slug, i.slug);
      if (r >= 1) push('sol-industry', `/solutions/${s.slug}/${i.slug}`, r >= 2 ? 0.92 : 0.6);
      if (r >= 2) {
        push('cost-industry', `/cout/${s.slug}/${i.slug}`, 0.82);
        for (const z of index.sizes) push('cost-industry-size', `/cout/${s.slug}/${i.slug}/${z.slug}`, 0.7);
        push('template-industry', `/cahier-des-charges/${s.slug}/${i.slug}`, 0.72);
      }
    }
    for (const city of index.cities) {
      push('sol-city', `/solutions/${s.slug}-${city.slug}`, 0.3 + 0.35 * cityP(city));
      if (c.costCities.has(city.slug)) push('cost-city', `/cout/${s.slug}/${city.slug}`, 0.45 + 0.3 * cityP(city));
      for (const i of inds) {
        if (c.rel(s.slug, i.slug) >= 2 && c.hook(city.slug, i.slug)) {
          const strong = c.hook(city.slug, i.slug) === 'forte';
          push('sol-industry-city', `/solutions/${s.slug}/${i.slug}-${city.slug}`, (strong ? 0.42 : 0.34) + 0.25 * cityP(city));
        }
      }
    }
  }

  for (const comp of index.competitors) {
    push('alt-comp', `/alternative/${comp.slug}`, 0.85);
    for (const i of inds) {
      if ((comp.solutions || []).some((s) => c.rel(s, i.slug) >= 2)) push('alt-industry', `/alternative/${comp.slug}/${i.slug}`, 0.66);
    }
  }

  for (const t of index.tools) {
    push('integration-tool', `/integrations/${t.slug}`, 0.85);
    for (const s of t.solutions || []) push('integration-solution', `/integrations/${t.slug}/${s}`, 0.68);
  }
  for (const [ca, cb] of index.toolCategoryPairs || []) {
    for (const ta of index.tools.filter((t) => t.category === ca && !t.noPairs)) {
      for (const tb of index.tools.filter((t) => t.category === cb && !t.noPairs)) push('integration-pair', `/integrations/${ta.slug}-${tb.slug}`, 0.78);
    }
  }

  for (const lg of index.legacy) {
    push('migration', `/migration/${lg.slug}`, 0.82);
    for (const s of lg.solutions || []) push('migration-solution', `/migration/${lg.slug}/${s}`, 0.7);
  }

  for (const r of index.regulations) {
    push('compliance', `/conformite/${r.slug}`, 0.85);
    for (const i of inds) if (c.regInd(r.slug, i.slug) >= 2) push('compliance-industry', `/conformite/${r.slug}/${i.slug}`, 0.68);
  }

  for (const g of index.glossary) push('glossary', `/glossaire/${g.slug}`, 0.74);

  for (const ex of index.expertises) {
    push('expertise', `/expertise/${ex.slug}`, 0.88);
    push('benchmark', `/tarifs-developpeur/${ex.slug}`, 0.8);
    for (const r of index.regions) push('benchmark-region', `/tarifs-developpeur/${ex.slug}/${r.slug}`, 0.55);
    for (const i of ex.industries || []) if (c.solSlugs.some((x) => c.rel(x, i) >= 2)) push('expertise-industry', `/expertise/${ex.slug}/${i}`, 0.66);
    for (const city of index.cities) if (c.expCity(city.slug)) push('expertise-city', `/expertise/${ex.slug}/${city.slug}`, 0.3 + 0.35 * cityP(city));
  }

  for (const pr of index.processes) {
    push('process', `/processus/${pr.slug}`, 0.84);
    for (const i of pr.industries || []) push('process-industry', `/processus/${pr.slug}/${i}`, 0.7);
  }

  for (const i of inds) {
    push('industry', `/secteurs/${i.slug}`, 0.9);
    for (const city of index.cities) if (c.hook(city.slug, i.slug)) push('industry-city', `/secteurs/${i.slug}/${city.slug}`, 0.5 + 0.25 * cityP(city));
  }
  push('offer-hub', '/offres', 1);
  for (const t of OFFER_TIER_SLUGS) push('offer-tier', `/offres/${t}`, 0.95);
  for (const s of sols) push('offer', `/offres/${s.slug}`, 0.93);
  push('offer-finder', '/offres/estimateur', 0.97);
  push('offer-quiz', '/offres/diagnostic', 0.93);
  push('offer-roi', '/offres/calculateur-roi', 0.93);
  push('offer-compare', '/offres/comparatif', 0.93);
  push('offer-spec', '/offres/cahier-des-charges', 0.93);
  push('offer-checklist', '/offres/questions-prestataire', 0.9);
  push('offer-who', '/offres/freelance-agence-no-code', 0.92);
  push('remplacer-hub', '/remplacer', 0.95);
  for (const slug of REMPLACER_SLUGS) push('remplacer', `/remplacer/${slug}`, 0.9);
  push('automatiser-hub', '/automatiser', 0.95);
  for (const slug of AUTOMATISER_SLUGS) push('automatiser', `/automatiser/${slug}`, 0.88);
  for (const [t, r] of AUTOMATISER_POUR) push('automatiser-pour', `/automatiser/${t}/${r}`, 0.8);
  push('pour-hub', '/pour', 0.95);
  for (const slug of POUR_SLUGS) push('pour', `/pour/${slug}`, 0.88);
  push('question-hub', '/questions', 0.95);
  for (const slug of QUESTIONS_SLUGS) push('question', `/questions/${slug}`, 0.9);
  push('checklist-hub', '/checklists', 0.95);
  for (const slug of CHECKLISTS_SLUGS) push('checklist', `/checklists/${slug}`, 0.88);
  push('comparer-hub', '/comparer', 0.95);
  for (const slug of COMPARER_SLUGS) push('comparer', `/comparer/${slug}`, 0.9);
  push('modele-hub', '/modeles', 0.95);
  for (const slug of MODELES_SLUGS) push('modele', `/modeles/${slug}`, 0.88);
  push('metier-hub', '/metiers', 0.95);
  for (const slug of METIER_SLUGS) push('metier', `/metiers/${slug}`, 0.88);
  for (const [m, t] of METIERS_AUTOMATISER) push('metier-tache', `/metiers/${m}/${t}`, 0.8);
  for (const city of index.cities) push('city', `/ville/${city.slug}`, 0.5 + 0.3 * cityP(city));

  return out;
}

/**
 * Sélectionne exactement `target` pages : on garde les plus prioritaires (tri
 * stable, déterministe). Sert à atteindre un volume cible sans jamais inclure
 * une page faible avant une page forte.
 */
export function select(pages, target) {
  if (!target || pages.length <= target) return pages;
  const idx = pages.map((p, k) => [p, k]);
  idx.sort((x, y) => y[0].priority - x[0].priority || x[1] - y[1]);
  const keep = new Set(idx.slice(0, target).map(([, k]) => k));
  return pages.filter((_, k) => keep.has(k));
}

/**
 * Réduction des pages villes (décision Trinity, 8/10/2026, spam update Google du 24/09) :
 * seules les INDEXED_CITY_COUNT villes les plus peuplées restent indexées. Les pages des autres
 * villes existent toujours (aucune suppression) mais sont en noindex et hors sitemap.
 * Annulable : passer INDEXED_CITY_COUNT à Infinity.
 */
export const INDEXED_CITY_COUNT = 50;
const indexedCache = new WeakMap();
export function indexedCities(index) {
  let set = indexedCache.get(index);
  if (!set) {
    const ranked = [...(index.cities || [])].map((c, k) => [c, k]).sort((a, b) => b[0].population - a[0].population || a[1] - b[1]);
    set = new Set(ranked.slice(0, INDEXED_CITY_COUNT).map(([c]) => c.slug));
    indexedCache.set(index, set);
  }
  return set;
}
/** false pour une page rattachée à une ville hors du top. */
export function isCityIndexable(city, index) {
  return !city || indexedCities(index).has(city);
}
/** Indexable = pas de ville, ou ville du top. */
export function isPathIndexable(path, index) {
  const d = resolvePath(path, index);
  return isCityIndexable(d?.params?.city, index);
}

/** true si la page expertise × ville existe pour cette ville (même règle partout : liens, sitemap, prérendu). */
export function expertiseCityAllowed(index, citySlug) {
  return ctxOf(index).expCity(citySlug);
}

/** Comptage par famille (pour les rapports). */
export function countByFamily(pages) {
  const m = {};
  for (const p of pages) m[p.family] = (m[p.family] || 0) + 1;
  return m;
}

/* ────────────────  URLs SUPPRIMÉES → 301 / 410 (anciens silos)  ─────────────── */

const GEO_CITIES = new Set([
  'geneve', 'lausanne', 'fribourg', 'neuchatel', 'sion', 'montreux', 'vevey', 'nyon', 'yverdon-les-bains', 'la-chaux-de-fonds', 'morges', 'bulle',
  'bruxelles', 'liege', 'charleroi', 'namur', 'mons', 'tournai', 'wavre', 'louvain-la-neuve', 'arlon', 'nivelles', 'verviers', 'la-louviere',
  'montreal', 'quebec-ville', 'laval-quebec', 'gatineau', 'longueuil', 'sherbrooke', 'trois-rivieres', 'levis', 'saguenay', 'terrebonne', 'drummondville', 'saint-jerome',
]);
const GEO_CITY_COUNTRY = {};
for (const c of ['geneve', 'lausanne', 'fribourg', 'neuchatel', 'sion', 'montreux', 'vevey', 'nyon', 'yverdon-les-bains', 'la-chaux-de-fonds', 'morges', 'bulle']) GEO_CITY_COUNTRY[c] = 'suisse';
for (const c of ['bruxelles', 'liege', 'charleroi', 'namur', 'mons', 'tournai', 'wavre', 'louvain-la-neuve', 'arlon', 'nivelles', 'verviers', 'la-louviere']) GEO_CITY_COUNTRY[c] = 'belgique';
for (const c of ['montreal', 'quebec-ville', 'laval-quebec', 'gatineau', 'longueuil', 'sherbrooke', 'trois-rivieres', 'levis', 'saguenay', 'terrebonne', 'drummondville', 'saint-jerome']) GEO_CITY_COUNTRY[c] = 'quebec';

/**
 * Pour une URL de l'ANCIEN silo /solutions/ qui n'est plus une page valide :
 * renvoie { status: 301, to } vers l'équivalent le plus proche, ou { status: 410 }.
 * Renvoie null si le chemin n'appartient pas à l'ancien silo (ou s'il est valide).
 */
export function legacyRedirect(rawPath, index) {
  const c = ctxOf(index);
  const path = normalize(rawPath);
  if (resolvePath(path, index)) return null;
  const seg = path.split('/').filter(Boolean);
  if (seg[0] !== 'solutions') return null;
  const [, a, b] = seg;
  if (seg.length === 2) {
    const sc = splitSolution(c, a, c.allSol);
    if (sc && GEO_CITIES.has(sc[1])) return { status: 301, to: `/solutions/${sc[0]}-${GEO_CITY_COUNTRY[sc[1]]}` };
    return null;
  }
  if (seg.length !== 3 || !c.allSol.includes(a)) return null;
  const pillar = { status: 301, to: `/solutions/${a}` };
  if (b.startsWith('alternative-')) {
    const comp = b.slice('alternative-'.length);
    return c.comp.has(comp) ? { status: 301, to: `/alternative/${comp}` } : pillar;
  }
  if (b.startsWith('prix-')) {
    if (!c.sol.has(a)) return pillar;
    const city = b.slice('prix-'.length);
    return c.costCities.has(city) ? { status: 301, to: `/cout/${a}/${city}` } : { status: 301, to: `/cout/${a}` };
  }
  if (b.startsWith('cas-usage-')) return pillar;
  // Ancienne page solution × secteur : valide en v2 si pertinence ≥ 1 (déjà résolue plus haut), sinon pilier.
  if (c.allInd.includes(b)) return pillar;
  // Ancienne page solution × secteur × ville : vers la page solution × secteur si elle existe, sinon le pilier.
  const ic = splitIndustry(c, b, c.allInd);
  // L'intention locale (« intranet champigny ») prime : vers la page solution × ville quand elle existe.
  if (ic && c.sol.has(a) && c.city.has(ic[1])) return { status: 301, to: `/solutions/${a}-${ic[1]}` };
  if (ic) return c.rel(a, ic[0]) >= 1 && c.ind.has(ic[0]) && c.sol.has(a) ? { status: 301, to: `/solutions/${a}/${ic[0]}` } : pillar;
  return { status: 410 };
}
