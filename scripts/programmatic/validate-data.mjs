#!/usr/bin/env node
/**
 * Validateur des données rédigées du SEO programmatique v2.
 *
 * Usage : node scripts/programmatic/validate-data.mjs <kind> <fichier.json> [--quiet]
 *   kind ∈ expertise | city | solutionInsight | industryInsight | solutionIndustry |
 *          tool | toolFlow | competitor | legacy | regulation | regulationIndustry |
 *          region | glossary | process
 *
 * Contrôles : forme (contrat dataTypes.ts), longueurs en mots, slugs existants
 * (_reference.json), doublons, phrases de remplissage interdites, ET similarité
 * entre entrées d'un même fichier (Jaccard 4-mots) : un rédacteur qui clone son
 * texte d'une entrée à l'autre est rejeté — c'est la leçon de l'ancien silo.
 * Code de sortie 1 s'il y a au moins une erreur.
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const REF = JSON.parse(readFileSync(join(ROOT, 'src/data/programmatic/_reference.json'), 'utf8'));
const SET = (arr) => new Set(arr.map((x) => x.slug));
const REFS = {
  solution: SET(REF.solutions), industry: SET(REF.industries), city: SET(REF.cities),
  expertise: SET(REF.expertises), tool: SET(REF.tools), regulation: SET(REF.regulations),
  competitor: SET(REF.competitors), region: SET(REF.regions),
};
const TOOL_CATS = new Set(REF.tools.map((t) => t.category));

const BANNED = [
  "à l'ère du numérique", "n'hésitez pas", 'solution sur-mesure adaptée à vos besoins', 'de nombreux avantages',
  'qualité trinity studio', 'accompagnement et transfert de compétences', 'dans un monde en constante évolution',
  'lorem ipsum', 'todo', 'à compléter', 'nos clients', 'nos équipes expertes', 'clé en main', 'sur mesure adapté',
  'incontournable', 'révolutionn', 'booster votre', 'en constante évolution', 'de plus en plus',
];

const words = (s) => (typeof s === 'string' ? s.trim().split(/\s+/).filter(Boolean).length : 0);
const errs = [];
const warns = [];
const E = (p, m) => errs.push(`${p}: ${m}`);
const W = (p, m) => warns.push(`${p}: ${m}`);

/* ───────────── primitives de contrôle ───────────── */
function str(v, p, [min, max]) {
  if (typeof v !== 'string' || !v.trim()) return E(p, 'chaîne vide ou absente');
  const n = words(v);
  if (n < Math.floor(min * 0.75)) E(p, `trop court (${n} mots, min ${min})`);
  else if (n > Math.ceil(max * 1.4)) E(p, `trop long (${n} mots, max ${max})`);
  else if (n < min || n > max) W(p, `hors cible (${n} mots, cible ${min}-${max})`);
  const low = v.toLowerCase();
  for (const b of BANNED) if (low.includes(b)) E(p, `phrase interdite « ${b} »`);
  if (/\b(XXX|TBD|\?\?\?)\b/.test(v)) E(p, 'placeholder détecté');
  if (/[{}]|\$\{/.test(v)) E(p, 'accolades / interpolation dans le texte');
}
function strs(v, p, count, w) {
  if (!Array.isArray(v)) return E(p, 'tableau attendu');
  if (count && v.length !== count) E(p, `${v.length} éléments, ${count} attendus`);
  v.forEach((x, i) => str(x, `${p}[${i}]`, w));
}
function num(v, p, [min, max]) {
  if (typeof v !== 'number' || Number.isNaN(v)) return E(p, 'nombre attendu');
  if (v < min || v > max) E(p, `hors bornes (${v}, attendu ${min}-${max})`);
}
/** Licences facturées par taille (optionnel) : 3 entiers croissants ou égaux. */
function seats(v, p) {
  if (v === undefined) return;
  if (!v || typeof v !== 'object') return E(p, 'objet { taille: nombre } attendu');
  let prev = 0;
  for (const sz of SIZES) {
    const n = v[sz];
    if (!Number.isInteger(n) || n < 1 || n > 20000) E(`${p}.${sz}`, 'entier de 1 à 20000 attendu');
    else if (n < prev) E(`${p}.${sz}`, 'doit croître avec la taille');
    else prev = n;
  }
}

function range(v, p, [min, max]) {
  if (!v || typeof v.min !== 'number' || typeof v.max !== 'number') return E(p, '{min,max} attendu');
  if (v.min >= v.max) E(p, `min >= max (${v.min}/${v.max})`);
  if (v.min < min || v.max > max) E(p, `hors bornes (${v.min}-${v.max}, attendu ${min}-${max})`);
}
function qa(v, p, count) {
  if (!Array.isArray(v)) return E(p, 'tableau de questions attendu');
  if (count && v.length !== count) E(p, `${v.length} questions, ${count} attendues`);
  v.forEach((x, i) => {
    str(x?.q, `${p}[${i}].q`, [4, 22]);
    str(x?.a, `${p}[${i}].a`, [25, 90]);
    if (typeof x?.q === 'string' && !/\?\s*$/.test(x.q)) W(`${p}[${i}].q`, 'ne se termine pas par « ? »');
  });
}
function ref(v, p, kind) {
  if (typeof v !== 'string' || !REFS[kind].has(v)) E(p, `slug ${kind} inconnu « ${v} »`);
}
function oneOf(v, p, list) {
  if (!list.includes(v)) E(p, `valeur « ${v} » invalide (attendu : ${list.join(' | ')})`);
}
function slugFmt(v, p) {
  if (typeof v !== 'string' || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(v)) E(p, `slug invalide « ${v} »`);
}

/* ───────────── contrats par type ───────────── */
const SIZES = ['10-49-salaries', '50-249-salaries', '250-salaries-et-plus'];
const KINDS = {
  expertise: {
    keyOf: (e) => e.slug, refKind: 'expertise',
    check(e, p) {
      slugFmt(e.slug, `${p}.slug`); str(e.name, `${p}.name`, [1, 8]); str(e.role, `${p}.role`, [2, 8]);
      oneOf(e.category, `${p}.category`, ['mobile', 'front', 'back', 'cms-nocode', 'data-ia', 'cloud-devops', 'erp', 'integration', 'securite-qualite']);
      str(e.definition, `${p}.definition`, [40, 65]);
      strs(e.bestFor, `${p}.bestFor`, 4, [15, 35]); strs(e.notFor, `${p}.notFor`, 3, [15, 35]);
      strs(e.typicalProjects, `${p}.typicalProjects`, 4, [25, 45]);
      range(e.pricing?.tjmFreelance, `${p}.pricing.tjmFreelance`, [250, 1200]);
      range(e.pricing?.tjmAgency, `${p}.pricing.tjmAgency`, [400, 1800]);
      range(e.pricing?.mvpFixed, `${p}.pricing.mvpFixed`, [4000, 150000]);
      str(e.pricing?.note, `${p}.pricing.note`, [25, 50]);
      if (!Array.isArray(e.alternatives) || e.alternatives.length !== 3) E(`${p}.alternatives`, '3 alternatives attendues');
      else e.alternatives.forEach((a, i) => { str(a.name, `${p}.alternatives[${i}].name`, [1, 6]); str(a.whenBetter, `${p}.alternatives[${i}].whenBetter`, [15, 35]); });
      str(e.hiring?.freelance, `${p}.hiring.freelance`, [25, 45]); str(e.hiring?.agency, `${p}.hiring.agency`, [25, 45]); str(e.hiring?.inHouse, `${p}.hiring.inHouse`, [25, 45]);
      strs(e.pitfalls, `${p}.pitfalls`, 4, [15, 35]);
      if (!Array.isArray(e.industryFit) || e.industryFit.length !== 8) E(`${p}.industryFit`, '8 secteurs attendus');
      else e.industryFit.forEach((f, i) => { ref(f.industry, `${p}.industryFit[${i}].industry`, 'industry'); str(f.why, `${p}.industryFit[${i}].why`, [15, 35]); });
      if (!Array.isArray(e.relatedSolutions) || e.relatedSolutions.length < 2 || e.relatedSolutions.length > 4) E(`${p}.relatedSolutions`, '2 à 4 slugs attendus');
      else e.relatedSolutions.forEach((s, i) => ref(s, `${p}.relatedSolutions[${i}]`, 'solution'));
      qa(e.questions, `${p}.questions`, 5);
    },
  },
  city: {
    keyOf: (e) => e.slug, refKind: 'city',
    check(e, p) {
      str(e.digitalEcosystem, `${p}.digitalEcosystem`, [55, 95]);
      if (!Array.isArray(e.employers) || e.employers.length < 3 || e.employers.length > 6) E(`${p}.employers`, '3 à 6 employeurs attendus');
      else e.employers.forEach((x, i) => { str(x.name, `${p}.employers[${i}].name`, [1, 8]); str(x.sector, `${p}.employers[${i}].sector`, [1, 8]); });
      str(e.fabric, `${p}.fabric`, [50, 85]); str(e.talentPool, `${p}.talentPool`, [30, 55]);
      if (!Array.isArray(e.industries) || e.industries.length > 7) E(`${p}.industries`, 'tableau de 0 à 7 secteurs attendu');
      else e.industries.forEach((x, i) => {
        ref(x.industry, `${p}.industries[${i}].industry`, 'industry'); oneOf(x.strength, `${p}.industries[${i}].strength`, ['forte', 'moyenne']);
        str(x.hook, `${p}.industries[${i}].hook`, [25, 55]);
        if (!Array.isArray(x.entities) || x.entities.length < 2 || x.entities.length > 5) E(`${p}.industries[${i}].entities`, '2 à 5 entités nommées attendues');
      });
      num(e.costFactor, `${p}.costFactor`, [0.86, 1.18]); str(e.collaboration, `${p}.collaboration`, [25, 45]);
      if (typeof e.verified !== 'boolean') E(`${p}.verified`, 'booléen attendu');
    },
  },
  solutionInsight: {
    keyOf: (e) => e.slug, refKind: 'solution',
    check(e, p) {
      str(e.definition, `${p}.definition`, [40, 65]);
      strs(e.whenCustomBeatsSaas, `${p}.whenCustomBeatsSaas`, 4, [12, 30]); strs(e.whenSaasBeatsCustom, `${p}.whenSaasBeatsCustom`, 3, [12, 30]);
      if (!Array.isArray(e.saasReferences) || e.saasReferences.length !== 3) E(`${p}.saasReferences`, '3 références attendues');
      else e.saasReferences.forEach((s, i) => { str(s.name, `${p}.saasReferences[${i}].name`, [1, 5]); str(s.pricingModel, `${p}.saasReferences[${i}].pricingModel`, [4, 25]); range(s.perUserMonthEur, `${p}.saasReferences[${i}].perUserMonthEur`, [1, 400]); seats(s.seats, `${p}.saasReferences[${i}].seats`); str(s.note, `${p}.saasReferences[${i}].note`, [10, 35]); });
      if (!Array.isArray(e.buildModules) || e.buildModules.length !== 6) E(`${p}.buildModules`, '6 modules attendus');
      else e.buildModules.forEach((m, i) => { str(m.name, `${p}.buildModules[${i}].name`, [1, 7]); range(m.days, `${p}.buildModules[${i}].days`, [2, 120]); str(m.desc, `${p}.buildModules[${i}].desc`, [10, 30]); });
      const c = e.costModel || {};
      range(c.baseEur, `${p}.costModel.baseEur`, [5000, 200000]); range(c.weeks, `${p}.costModel.weeks`, [3, 60]); range(c.maintenancePct, `${p}.costModel.maintenancePct`, [8, 30]);
      str(c.team, `${p}.costModel.team`, [6, 25]); range(c.perIntegrationEur, `${p}.costModel.perIntegrationEur`, [500, 20000]); strs(c.drivers, `${p}.costModel.drivers`, 0, [8, 20]);
      if (Array.isArray(c.drivers) && (c.drivers.length < 4 || c.drivers.length > 6)) E(`${p}.costModel.drivers`, '4 à 6 facteurs attendus');
      for (const sz of SIZES) {
        const b = e.sizes?.[sz]; const q = `${p}.sizes.${sz}`;
        if (!b) { E(q, 'bloc taille absent'); continue; }
        str(b.scope, `${q}.scope`, [35, 70]); str(b.users, `${q}.users`, [2, 12]); num(b.budgetFactor, `${q}.budgetFactor`, [0.55, 1.6]); num(b.weeksFactor, `${q}.weeksFactor`, [0.6, 1.5]);
        str(b.rollout, `${q}.rollout`, [35, 60]); str(b.risk, `${q}.risk`, [25, 50]); str(b.governance, `${q}.governance`, [25, 50]);
      }
      strs(e.successMetrics, `${p}.successMetrics`, 4, [8, 20]); qa(e.questions, `${p}.questions`, 6);
    },
  },
  industryInsight: {
    keyOf: (e) => e.slug, refKind: 'industry',
    check(e, p) {
      str(e.landscape, `${p}.landscape`, [70, 110]); str(e.buyingProcess, `${p}.buyingProcess`, [45, 80]); str(e.budgetContext, `${p}.budgetContext`, [35, 70]);
      strs(e.regulation, `${p}.regulation`, 0, [10, 25]); if (Array.isArray(e.regulation) && (e.regulation.length < 3 || e.regulation.length > 5)) E(`${p}.regulation`, '3 à 5 items attendus');
      strs(e.triggers2026, `${p}.triggers2026`, 0, [12, 30]); if (Array.isArray(e.triggers2026) && (e.triggers2026.length < 3 || e.triggers2026.length > 4)) E(`${p}.triggers2026`, '3 à 4 items attendus');
      strs(e.buyingMistakes, `${p}.buyingMistakes`, 3, [12, 30]); qa(e.questions, `${p}.questions`, 5);
    },
  },
  solutionIndustry: {
    keyOf: (e) => `${e.solution}__${e.industry}`,
    check(e, p) {
      ref(e.solution, `${p}.solution`, 'solution'); ref(e.industry, `${p}.industry`, 'industry');
      if (![0, 1, 2, 3].includes(e.relevance)) E(`${p}.relevance`, '0|1|2|3 attendu');
      if (e.relevance === 0) return; // combinaison incohérente : seuls solution/industry/relevance requis
      str(e.headline, `${p}.headline`, [6, 20]); str(e.problem, `${p}.problem`, [60, 95]);
      if (!Array.isArray(e.scenarios) || e.scenarios.length !== 3) E(`${p}.scenarios`, '3 scénarios attendus');
      else e.scenarios.forEach((s, i) => { str(s.title, `${p}.scenarios[${i}].title`, [4, 9]); str(s.text, `${p}.scenarios[${i}].text`, [30, 55]); });
      strs(e.entities, `${p}.entities`, 5, [1, 6]); strs(e.integrations, `${p}.integrations`, 4, [1, 9]);
      if (!Array.isArray(e.kpis) || e.kpis.length !== 3) E(`${p}.kpis`, '3 indicateurs attendus');
      else e.kpis.forEach((k, i) => { str(k.name, `${p}.kpis[${i}].name`, [2, 9]); str(k.target, `${p}.kpis[${i}].target`, [4, 20]); });
      strs(e.compliance, `${p}.compliance`, 0, [6, 25]); if (Array.isArray(e.compliance) && (e.compliance.length < 2 || e.compliance.length > 3)) E(`${p}.compliance`, '2 à 3 items attendus');
      strs(e.pitfalls, `${p}.pitfalls`, 3, [15, 35]);
      num(e.budgetFactor, `${p}.budgetFactor`, [0.85, 1.4]); str(e.budgetWhy, `${p}.budgetWhy`, [15, 35]); num(e.weeksFactor, `${p}.weeksFactor`, [0.85, 1.4]);
      qa(e.questions, `${p}.questions`, 3);
    },
  },
  tool: {
    keyOf: (e) => e.slug, refKind: 'tool',
    check(e, p) {
      str(e.name, `${p}.name`, [1, 8]); str(e.vendor, `${p}.vendor`, [1, 5]); oneOf(e.category, `${p}.category`, [...TOOL_CATS]);
      str(e.whatItIs, `${p}.whatItIs`, [35, 60]); str(e.integration, `${p}.integration`, [55, 90]);
      if (!Array.isArray(e.interfaces) || !e.interfaces.length) E(`${p}.interfaces`, 'au moins une interface');
      strs(e.commonFlows, `${p}.commonFlows`, 4, [10, 22]); strs(e.pitfalls, `${p}.pitfalls`, 3, [15, 35]);
      range(e.effortDays, `${p}.effortDays`, [3, 120]);
      if (!Array.isArray(e.relatedSolutions) || e.relatedSolutions.length < 2 || e.relatedSolutions.length > 5) E(`${p}.relatedSolutions`, '2 à 5 slugs attendus');
      else e.relatedSolutions.forEach((s, i) => ref(s, `${p}.relatedSolutions[${i}]`, 'solution'));
      qa(e.questions, `${p}.questions`, 4);
    },
  },
  toolFlow: {
    keyOf: (e) => `${e.a}__${e.b}`,
    check(e, p) {
      oneOf(e.a, `${p}.a`, [...TOOL_CATS]); oneOf(e.b, `${p}.b`, [...TOOL_CATS]);
      str(e.overview, `${p}.overview`, [60, 95]);
      if (!Array.isArray(e.flows) || e.flows.length < 3 || e.flows.length > 5) E(`${p}.flows`, '3 à 5 flux attendus');
      else e.flows.forEach((f, i) => { str(f.name, `${p}.flows[${i}].name`, [2, 9]); oneOf(f.direction, `${p}.flows[${i}].direction`, ['A→B', 'B→A', 'bidirectionnel']); str(f.frequency, `${p}.flows[${i}].frequency`, [1, 8]); str(f.note, `${p}.flows[${i}].note`, [10, 30]); });
      strs(e.risks, `${p}.risks`, 3, [15, 35]); str(e.pattern, `${p}.pattern`, [40, 70]);
    },
  },
  competitor: {
    keyOf: (e) => e.slug, refKind: 'competitor',
    check(e, p) {
      str(e.name, `${p}.name`, [1, 6]); str(e.vendor, `${p}.vendor`, [1, 6]); str(e.category, `${p}.category`, [1, 6]);
      if (!Array.isArray(e.solutions) || !e.solutions.length) E(`${p}.solutions`, 'au moins une solution'); else e.solutions.forEach((s, i) => ref(s, `${p}.solutions[${i}]`, 'solution'));
      str(e.pricing, `${p}.pricing`, [35, 65]); if (e.perUserMonthEur) range(e.perUserMonthEur, `${p}.perUserMonthEur`, [0.5, 600]); seats(e.seats, `${p}.seats`);
      strs(e.strengths, `${p}.strengths`, 3, [12, 28]); strs(e.limits, `${p}.limits`, 3, [12, 28]);
      str(e.idealFor, `${p}.idealFor`, [25, 45]); str(e.whenToLeave, `${p}.whenToLeave`, [30, 55]); str(e.migration, `${p}.migration`, [30, 55]);
      if (!/^20\d\d-\d\d$/.test(e.asOf || '')) E(`${p}.asOf`, 'format AAAA-MM attendu');
      qa(e.questions, `${p}.questions`, 3);
    },
  },
  legacy: {
    keyOf: (e) => e.slug,
    check(e, p) {
      slugFmt(e.slug, `${p}.slug`); str(e.name, `${p}.name`, [1, 9]);
      oneOf(e.kind, `${p}.kind`, ['tableur', 'application-vieillissante', 'saas-limite', 'papier-email', 'no-code-limite', 'erp-rigide']);
      str(e.signals, `${p}.signals`, [55, 85]); strs(e.problems, `${p}.problems`, 4, [15, 30]);
      if (!Array.isArray(e.steps) || e.steps.length !== 5) E(`${p}.steps`, '5 étapes attendues'); else e.steps.forEach((s, i) => { str(s.title, `${p}.steps[${i}].title`, [3, 7]); str(s.text, `${p}.steps[${i}].text`, [25, 45]); });
      str(e.dataExtraction, `${p}.dataExtraction`, [30, 55]); strs(e.risks, `${p}.risks`, 3, [12, 30]); range(e.effortWeeks, `${p}.effortWeeks`, [3, 60]);
      if (!Array.isArray(e.relatedSolutions) || !e.relatedSolutions.length) E(`${p}.relatedSolutions`, 'au moins une solution'); else e.relatedSolutions.forEach((s, i) => ref(s, `${p}.relatedSolutions[${i}]`, 'solution'));
      qa(e.questions, `${p}.questions`, 3);
    },
  },
  regulation: {
    keyOf: (e) => e.slug, refKind: 'regulation',
    check(e, p) {
      str(e.name, `${p}.name`, [1, 12]); str(e.scope, `${p}.scope`, [25, 45]); str(e.softwareImpact, `${p}.softwareImpact`, [60, 95]);
      strs(e.requirements, `${p}.requirements`, 5, [12, 28]); str(e.timeline, `${p}.timeline`, [25, 55]); str(e.authority, `${p}.authority`, [1, 12]);
      if (!/à vérifier/i.test(e.timeline || '')) W(`${p}.timeline`, 'mention « à vérifier auprès de l\'autorité » absente');
      qa(e.questions, `${p}.questions`, 4);
    },
  },
  regulationIndustry: {
    keyOf: (e) => `${e.regulation}__${e.industry}`,
    check(e, p) {
      ref(e.regulation, `${p}.regulation`, 'regulation'); ref(e.industry, `${p}.industry`, 'industry');
      if (![0, 1, 2, 3].includes(e.applicability)) E(`${p}.applicability`, '0|1|2|3 attendu');
      if (e.applicability === 0) return;
      str(e.implication, `${p}.implication`, [55, 90]); strs(e.actions, `${p}.actions`, 3, [12, 28]);
    },
  },
  region: {
    keyOf: (e) => e.slug, refKind: 'region',
    check(e, p) {
      str(e.name, `${p}.name`, [1, 6]); num(e.costFactor, `${p}.costFactor`, [0.86, 1.18]); str(e.overview, `${p}.overview`, [55, 90]);
      if (!Array.isArray(e.poles) || e.poles.length < 3 || e.poles.length > 5) E(`${p}.poles`, '3 à 5 pôles nommés attendus');
    },
  },
  process: {
    keyOf: (e) => e.slug,
    check(e, p) {
      slugFmt(e.slug, `${p}.slug`); str(e.name, `${p}.name`, [2, 10]); ref(e.solution, `${p}.solution`, 'solution');
      if (!Array.isArray(e.altSolutions) || e.altSolutions.length > 2) E(`${p}.altSolutions`, '0 à 2 slugs attendus'); else e.altSolutions.forEach((s, i) => ref(s, `${p}.altSolutions[${i}]`, 'solution'));
      str(e.definition, `${p}.definition`, [40, 60]);
      if (!Array.isArray(e.steps) || e.steps.length !== 5) E(`${p}.steps`, '5 étapes attendues'); else e.steps.forEach((s, i) => { str(s.title, `${p}.steps[${i}].title`, [3, 7]); str(s.text, `${p}.steps[${i}].text`, [25, 45]); });
      strs(e.dataModel, `${p}.dataModel`, 5, [1, 6]); strs(e.painToday, `${p}.painToday`, 3, [15, 30]);
      if (!Array.isArray(e.kpis) || e.kpis.length !== 3) E(`${p}.kpis`, '3 indicateurs attendus'); else e.kpis.forEach((k, i) => { str(k.name, `${p}.kpis[${i}].name`, [2, 9]); str(k.target, `${p}.kpis[${i}].target`, [4, 20]); });
      strs(e.legacyTools, `${p}.legacyTools`, 3, [2, 8]); str(e.buildNotes, `${p}.buildNotes`, [40, 60]);
      if (!Array.isArray(e.industries) || e.industries.length < 6 || e.industries.length > 10) E(`${p}.industries`, '6 à 10 secteurs attendus');
      else e.industries.forEach((x, i) => { ref(x.industry, `${p}.industries[${i}].industry`, 'industry'); str(x.twist, `${p}.industries[${i}].twist`, [20, 35]); });
      qa(e.questions, `${p}.questions`, 3);
    },
  },
  glossary: {
    keyOf: (e) => e.slug,
    check(e, p) {
      slugFmt(e.slug, `${p}.slug`); str(e.term, `${p}.term`, [1, 8]); str(e.category, `${p}.category`, [1, 5]);
      str(e.definition, `${p}.definition`, [35, 60]); str(e.whyItMatters, `${p}.whyItMatters`, [35, 60]); str(e.example, `${p}.example`, [25, 45]); str(e.commonMistake, `${p}.commonMistake`, [20, 40]);
      if (!Array.isArray(e.related)) E(`${p}.related`, 'tableau attendu');
      if (!Array.isArray(e.relatedSolutions)) E(`${p}.relatedSolutions`, 'tableau attendu'); else e.relatedSolutions.forEach((s, i) => ref(s, `${p}.relatedSolutions[${i}]`, 'solution'));
      qa(e.questions, `${p}.questions`, 2);
    },
  },
};

/* ───────────── similarité entre entrées (anti-clonage) ───────────── */
function shingles(text, n = 4) {
  const w = String(text).toLowerCase().replace(/[^\p{L}\p{N}\s'-]/gu, ' ').split(/\s+/).filter(Boolean);
  const s = new Set();
  for (let i = 0; i + n <= w.length; i++) s.add(w.slice(i, i + n).join(' '));
  return s;
}
function textOf(v) {
  if (typeof v === 'string') return v;
  if (Array.isArray(v)) return v.map(textOf).join(' ');
  if (v && typeof v === 'object') return Object.entries(v).filter(([k]) => !['slug', 'solution', 'industry', 'city', 'regulation', 'a', 'b', 'asOf', 'verified'].includes(k)).map(([, x]) => textOf(x)).join(' ');
  return '';
}
function similarityReport(entries, kind, spec) {
  if (entries.length < 2) return;
  const sh = entries.map((e) => shingles(textOf(e)));
  let worst = { j: 0, a: '', b: '' };
  let flagged = 0;
  const cap = Math.min(entries.length, 700);
  for (let i = 0; i < cap; i++) for (let k = i + 1; k < cap; k++) {
    let inter = 0; const [s1, s2] = sh[i].size < sh[k].size ? [sh[i], sh[k]] : [sh[k], sh[i]];
    for (const x of s1) if (s2.has(x)) inter++;
    const j = inter / (sh[i].size + sh[k].size - inter || 1);
    if (j > worst.j) worst = { j, a: spec.keyOf(entries[i]), b: spec.keyOf(entries[k]) };
    if (j > 0.35) flagged++;
  }
  if (worst.j > 0.35) E(`similarité`, `deux entrées trop proches (Jaccard-4 = ${worst.j.toFixed(2)} entre « ${worst.a} » et « ${worst.b} ») ; ${flagged} paires > 0,35. Réécrire — pas de gabarit répété.`);
  else if (worst.j > 0.25) W('similarité', `max Jaccard-4 = ${worst.j.toFixed(2)} (${worst.a} / ${worst.b})`);
}

/* ───────────── exécution ───────────── */
const [, , kind, file, flag] = process.argv;
const spec = KINDS[kind];
if (!spec || !file) {
  console.error(`Usage : node scripts/programmatic/validate-data.mjs <${Object.keys(KINDS).join('|')}> <fichier.json> [--quiet]`);
  process.exit(2);
}
let data;
try { data = JSON.parse(readFileSync(file, 'utf8')); } catch (e) { console.error(`JSON invalide : ${e.message}`); process.exit(1); }
if (!Array.isArray(data)) { console.error('Le fichier doit contenir un tableau JSON.'); process.exit(1); }

const seen = new Set();
data.forEach((e, i) => {
  const key = spec.keyOf(e);
  const p = `[${i}:${key}]`;
  if (seen.has(key)) E(p, 'entrée en doublon');
  seen.add(key);
  if (spec.refKind && !REFS[spec.refKind].has(e.slug) && kind !== 'legacy' && kind !== 'glossary') E(p, `slug « ${e.slug} » absent de _reference.json`);
  spec.check(e, p);
});
similarityReport(data, kind, spec);

// Doublons de chaînes exactes entre entrées (hors très courtes)
const counts = new Map();
const walk = (v) => { if (typeof v === 'string') { if (words(v) >= 8) counts.set(v, (counts.get(v) || 0) + 1); } else if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v === 'object') Object.values(v).forEach(walk); };
data.forEach(walk);
let dupStrings = 0; for (const [, c] of counts) if (c > 1) dupStrings++;
if (dupStrings > 0) E('doublons', `${dupStrings} chaîne(s) de ≥ 8 mots répétée(s) à l'identique entre entrées`);

const tw = data.reduce((n, e) => n + words(textOf(e)), 0);
console.log(`${kind} · ${file} · ${data.length} entrées · ${tw} mots · ${errs.length} erreur(s) · ${warns.length} avertissement(s)`);
if (flag !== '--quiet') {
  errs.slice(0, 40).forEach((m) => console.log('  ✗', m));
  if (errs.length > 40) console.log(`  … ${errs.length - 40} autres erreurs`);
  warns.slice(0, 8).forEach((m) => console.log('  ~', m));
}
process.exit(errs.length ? 1 : 0);
