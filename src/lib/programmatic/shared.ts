/** Briques partagées par les builders de familles de pages. */
import { index, industryOf, solutionInsights, solutionName } from './dataStore';
import type { CompanySize, SaasReference, SolutionInsight } from './dataTypes';
import { costParams, crossingSentence, estimateFromParams, moduleSplit, tco, USERS_BY_SIZE, type Estimate } from './costModel';
import { de, eur, eurRange, lcName, num, weeksRange } from './format';
import type { Block, EstimatorParams, LeadContext, LinkItem } from './pageTypes';

export const SIZE_SLUGS: CompanySize[] = ['10-49-salaries', '50-249-salaries', '250-salaries-et-plus'];
export const sizeInfo = (z: string) => index.sizes.find((s) => s.slug === z)!;
/** Taille de référence pour les pages qui n'en fixent pas (PME 50–249). */
export const REF_SIZE: CompanySize = '50-249-salaries';

export const insightOf = (sol: string): SolutionInsight => solutionInsights[sol];

/** Formes d'une solution dans une phrase (articles, contractions, majuscule initiale). */
export interface SolNames {
  /** Libellé court pour étiquettes et fils d'Ariane (« CRM B2B sur-mesure »). */
  short: string;
  /** « CRM B2B », « intranet d'entreprise » ; `Noun` : majuscule initiale. */
  noun: string;
  Noun: string;
  /** « un CRM B2B », « une GED » ; `Un` : majuscule initiale. */
  un: string;
  Un: string;
  /** « d'un CRM B2B », « d'une GED ». */
  dun: string;
  /** « le CRM B2B », « la GED », « l'intranet d'entreprise ». */
  le: string;
  /** « du CRM B2B », « de la GED », « de l'intranet d'entreprise ». */
  du: string;
  /** Libellé minimal pour les titres longs (« CRM », « GED », « Appli métier »). */
  tiny: string;
}
const VOWEL = /^[aeiouyâàéèêëîïôöûü]/i;
export function names(sol: string): SolNames {
  const s = index.solutions.find((x) => x.slug === sol);
  const noun = s?.noun ?? sol;
  const art = s?.art ?? 'un';
  const vowel = VOWEL.test(noun);
  const cap1 = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);
  return {
    short: s?.shortName ?? sol,
    noun,
    Noun: cap1(noun),
    un: `${art} ${noun}`,
    Un: cap1(`${art} ${noun}`),
    dun: `d'${art} ${noun}`,
    le: vowel ? `l'${noun}` : `${art === 'une' ? 'la' : 'le'} ${noun}`,
    du: vowel ? `de l'${noun}` : art === 'une' ? `de la ${noun}` : `du ${noun}`,
    tiny: s?.tiny ?? cap1(noun),
  };
}

/** Paramètres de l'estimateur interactif embarqués dans la page. */
export function estimatorBlock(o: {
  title: string;
  intro?: string;
  sol: string;
  size?: CompanySize;
  industry?: string;
  industryBudget?: number;
  industryWeeks?: number;
  cityFactor?: number;
  integrations?: string[];
}): Block {
  const insight = insightOf(o.sol);
  const params: EstimatorParams = {
    solution: o.sol,
    solutionName: solutionName(o.sol),
    industry: o.industry,
    size: o.size ?? REF_SIZE,
    cost: costParams({ insight, industryBudgetFactor: o.industryBudget, industryWeeksFactor: o.industryWeeks, cityFactor: o.cityFactor }),
    defaultIntegrations: Math.max(2, Math.min(6, o.integrations?.length ?? 3)),
    integrationsHint: o.integrations ?? [],
    saas: insight.saasReferences.map((s) => ({ name: s.name, perUserMonthEur: s.perUserMonthEur, ...(s.seats ? { seats: s.seats } : {}) })),
  };
  return { type: 'estimator', title: o.title, intro: o.intro, params };
}

/** Tableau « budget selon la taille de l'entreprise ». */
export function sizeTable(o: { sol: string; industryBudget?: number; industryWeeks?: number; cityFactor?: number; integrations?: number; title: string; note?: string }): Block {
  const insight = insightOf(o.sol);
  const cp = costParams({ insight, industryBudgetFactor: o.industryBudget, industryWeeksFactor: o.industryWeeks, cityFactor: o.cityFactor });
  return {
    type: 'table',
    title: o.title,
    head: ['Taille', 'Utilisateurs', 'Budget estimé', 'Délai', 'Maintenance / an'],
    rows: SIZE_SLUGS.map((z) => {
      const e = estimateFromParams(cp, z, o.integrations ?? 3);
      return [sizeInfo(z).label, `${e.users} environ`, eurRange(e.eur), weeksRange(e.weeks), eurRange(e.maintenanceYearEur)];
    }),
    note: o.note,
  };
}

/** Répartition du budget par module (taille donnée). */
export function moduleTable(o: { sol: string; size: CompanySize; industryBudget?: number; cityFactor?: number; integrations?: number; title: string; intro?: string }): Block {
  const insight = insightOf(o.sol);
  const est = estimateFromParams(costParams({ insight, industryBudgetFactor: o.industryBudget, cityFactor: o.cityFactor }), o.size, o.integrations ?? 3);
  const rows = moduleSplit(insight, est);
  return {
    type: 'table',
    title: o.title,
    caption: o.intro,
    head: ['Module', 'Part du budget', 'Budget médian', 'Effort'],
    rows: rows.map((r) => [`${r.name} — ${r.desc}`, `${Math.round(r.share * 100)} %`, eur(r.eur), `${r.days} j-h`]),
  };
}

/** Bloc TCO 5 ans : sur-mesure vs licences SaaS. */
export function tcoBlock(o: { sol: string; size: CompanySize; industryBudget?: number; cityFactor?: number; integrations?: number; title: string; intro?: string }): { block: Block; est: Estimate; crossing: { label: string; year: number | null }[]; custom5: number; saas5: { label: string; value: number }[] } {
  const insight = insightOf(o.sol);
  const est = estimateFromParams(costParams({ insight, industryBudgetFactor: o.industryBudget, cityFactor: o.cityFactor }), o.size, o.integrations ?? 3);
  const t = tco(est, insight.saasReferences, 5);
  return {
    est,
    crossing: t.crossing,
    custom5: t.custom[t.custom.length - 1],
    saas5: t.series.map((x) => ({ label: x.label, value: x.values[x.values.length - 1] })),
    block: {
      type: 'tco',
      title: o.title,
      intro: o.intro,
      years: 5,
      series: [
        { label: 'Sur-mesure (construction + maintenance)', kind: 'custom', values: t.custom },
        ...t.series.map((s) => ({ label: `${s.label} (licences)`, kind: 'saas' as const, values: s.values })),
      ],
      note: `Hypothèses : ${est.users} utilisateurs actifs (milieu de fourchette de la taille) ; licences au milieu de la fourchette publique estimée (${insight.saasReferences.map((s) => `${s.name} ${num(s.perUserMonthEur.min)}–${num(s.perUserMonthEur.max)} € par licence et par mois × ${num(s.seats?.[est.size] ?? est.users)} licences`).join(' ; ')}) ; sur-mesure au budget médian avec maintenance annuelle médiane. Hors formation, migration de données et évolutions.`,
    },
  };
}

export const leadCtx = (family: string, o: Partial<LeadContext> = {}): LeadContext => ({ family, ...o });

/* ─────────────────────────────  liens internes  ───────────────────────────── */

export const L = {
  pillar: (s: string): LinkItem => ({ label: `${solutionName(s)} sur-mesure : la solution`, href: `/solutions/${s}` }),
  cost: (s: string): LinkItem => ({ label: `Prix : ${lcName(solutionName(s))}`, href: `/cout/${s}` }),
  template: (s: string): LinkItem => ({ label: `Cahier des charges : ${lcName(solutionName(s))}`, href: `/cahier-des-charges/${s}` }),
  solIndustry: (s: string, i: string): LinkItem => ({ label: `${solutionName(s)} ${de(industryOf(i)?.name ?? i)}`.replace(' de ', ' pour '), href: `/solutions/${s}/${i}` }),
  costIndustry: (s: string, i: string): LinkItem => ({ label: `Prix ${lcName(solutionName(s))} — ${industryOf(i)?.name ?? i}`, href: `/cout/${s}/${i}` }),
  industry: (i: string): LinkItem => ({ label: `Outils sur-mesure pour ${industryOf(i)?.nameLong ?? i}`, href: `/secteurs/${i}` }),
  city: (c: string): LinkItem => ({ label: `Développement sur-mesure à ${index.cities.find((x) => x.slug === c)?.name ?? c}`, href: `/ville/${c}` }),
  stack: (e: string): LinkItem => ({ label: `${index.expertises.find((x) => x.slug === e)?.name ?? e} : expertise et tarifs`, href: `/expertise/${e}` }),
};

/** Solutions pertinentes (relevance ≥ 2) pour un secteur, triées par pertinence décroissante. */
export function solutionsForIndustry(industry: string, min = 2): { slug: string; rel: number }[] {
  return index.solutions
    .map((s) => ({ slug: s.slug, rel: index.siRelevance[s.slug]?.[industry] ?? 0 }))
    .filter((x) => x.rel >= min)
    .sort((a, b) => b.rel - a.rel || a.slug.localeCompare(b.slug));
}
/** Secteurs pertinents pour une solution. */
export function industriesForSolution(sol: string, min = 2): { slug: string; rel: number }[] {
  return index.industries
    .map((i) => ({ slug: i.slug, rel: index.siRelevance[sol]?.[i.slug] ?? 0 }))
    .filter((x) => x.rel >= min)
    .sort((a, b) => b.rel - a.rel || a.slug.localeCompare(b.slug));
}

export type { SaasReference };
export { USERS_BY_SIZE, crossingSentence };
