/**
 * Modèle de chiffrage TRANSPARENT (donnée citable par les IA et les humains).
 *
 * Toutes les pages « coût » utilisent cette fonction : les montants diffèrent
 * réellement d'une page à l'autre parce que les entrées diffèrent (solution,
 * taille, secteur, ville, intégrations), pas parce qu'un texte est réécrit.
 * Les hypothèses sont publiées sur la page (bloc « Méthode ») et dans le jeu de
 * données ouvert /data/cout-application-web-sur-mesure-2026.json.
 *
 * Ce sont des ESTIMATIONS indicatives de Trinity Studio (septembre 2026), pas
 * des devis ni des statistiques de marché.
 */
import type { CompanySize, SaasReference, SolutionInsight } from './dataTypes';
import { roundEur } from './format';

/** Nombre d'utilisateurs actifs typique par taille (milieu de fourchette), pour le TCO SaaS. */
export const USERS_BY_SIZE: Record<CompanySize, number> = {
  '10-49-salaries': 25,
  '50-249-salaries': 120,
  '250-salaries-et-plus': 450,
};

/** Prix maximal affiché sur le site, toutes pages confondues. */
export const PRICE_CAP_EUR = 20000;
/** Prix minimal affiché : la grille commerciale commence à 5 000 €. */
export const PRICE_FLOOR_EUR = 5000;

/** Paramètres compacts du calcul : embarqués dans la page pour l'estimateur interactif. */
export interface CostParams {
  baseEur: { min: number; max: number };
  weeks: { min: number; max: number };
  sizeFactors: Record<CompanySize, { budget: number; weeks: number }>;
  industryBudget: number;
  industryWeeks: number;
  cityFactor: number;
  perIntegration: { min: number; max: number };
  maintenancePct: { min: number; max: number };
}

export interface EstimateInput {
  insight: SolutionInsight;
  size: CompanySize;
  /** Multiplicateur du couple solution × secteur (1 par défaut). */
  industryBudgetFactor?: number;
  industryWeeksFactor?: number;
  /** Coût relatif du territoire (ville / région), 1 par défaut. */
  cityFactor?: number;
  /** Nombre d'intégrations externes (ERP, SSO, API…). */
  integrations?: number;
}

export interface Estimate {
  size: CompanySize;
  eur: { min: number; max: number };
  weeks: { min: number; max: number };
  maintenanceYearEur: { min: number; max: number };
  users: number;
  integrations: number;
  /** Détail des facteurs appliqués (pour la transparence). */
  factors: { size: number; industry: number; city: number; integrationsEur: { min: number; max: number } };
}

/** Construit les paramètres compacts à partir d'une fiche solution. */
export function costParams(input: Omit<EstimateInput, 'size' | 'integrations'>): CostParams {
  const cm = input.insight.costModel;
  const sizeFactors = {} as CostParams['sizeFactors'];
  for (const z of Object.keys(input.insight.sizes) as CompanySize[]) {
    sizeFactors[z] = { budget: input.insight.sizes[z].budgetFactor, weeks: input.insight.sizes[z].weeksFactor };
  }
  return {
    baseEur: cm.baseEur,
    weeks: cm.weeks,
    sizeFactors,
    industryBudget: input.industryBudgetFactor ?? 1,
    industryWeeks: input.industryWeeksFactor ?? 1,
    cityFactor: input.cityFactor ?? 1,
    perIntegration: cm.perIntegrationEur,
    maintenancePct: cm.maintenancePct,
  };
}

/** Calcul pur (mêmes résultats côté serveur, prérendu et navigateur). */
export function estimateFromParams(p: CostParams, size: CompanySize, integrations = 2): Estimate {
  const sz = p.sizeFactors[size];
  // Le socle inclut déjà ~2 intégrations : seules les intégrations supplémentaires s'ajoutent.
  const extra = Math.max(0, integrations - 2);
  const integ = { min: extra * p.perIntegration.min, max: extra * p.perIntegration.max };
  // Plafond commercial : aucun projet affiché au-delà de 20 000 € (positionnement petits budgets).
  // Plancher commercial : aucun projet affiché sous 5 000 € (grille 5 à 20 k€).
  const min = Math.max(PRICE_FLOOR_EUR, Math.min(PRICE_CAP_EUR - 2000, roundEur(p.baseEur.min * sz.budget * p.industryBudget * p.cityFactor + integ.min)));
  const max = Math.min(PRICE_CAP_EUR, Math.max(min + 2000, roundEur(p.baseEur.max * sz.budget * p.industryBudget * p.cityFactor + integ.max)));
  const wMin = Math.max(3, Math.round(p.weeks.min * sz.weeks * p.industryWeeks));
  const wMax = Math.max(wMin + 1, Math.round(p.weeks.max * sz.weeks * p.industryWeeks));
  const mid = (min + max) / 2;
  return {
    size,
    eur: { min, max },
    weeks: { min: wMin, max: wMax },
    maintenanceYearEur: {
      min: roundEur((mid * p.maintenancePct.min) / 100),
      max: roundEur((mid * p.maintenancePct.max) / 100),
    },
    users: USERS_BY_SIZE[size],
    integrations,
    factors: { size: sz.budget, industry: p.industryBudget, city: p.cityFactor, integrationsEur: integ },
  };
}

export function estimate(input: EstimateInput): Estimate {
  return estimateFromParams(costParams(input), input.size, input.integrations ?? 2);
}

/** Coût cumulé sur `years` années : sur-mesure (build + maintenance) vs SaaS (licences). */
export function tco(est: Estimate, saas: Pick<SaasReference, 'name' | 'perUserMonthEur' | 'seats'>[], years = 5) {
  const build = (est.eur.min + est.eur.max) / 2;
  const maint = (est.maintenanceYearEur.min + est.maintenanceYearEur.max) / 2;
  const custom: number[] = [];
  for (let y = 1; y <= years; y++) custom.push(Math.round(build + maint * y));
  const series = saas.map((s) => {
    const perMonth = (s.perUserMonthEur.min + s.perUserMonthEur.max) / 2;
    const seats = s.seats?.[est.size] ?? est.users;
    const values: number[] = [];
    for (let y = 1; y <= years; y++) values.push(Math.round(perMonth * seats * 12 * y));
    return { label: s.name, values, perMonth, seats };
  });
  // Année où le cumul SaaS dépasse le sur-mesure (null si jamais dans l'horizon).
  const crossing = series.map((s) => {
    const k = s.values.findIndex((v, i) => v > custom[i]);
    return { label: s.label, year: k === -1 ? null : k + 1 };
  });
  return { custom, series, crossing, years };
}

/** Décomposition du budget médian par module, au prorata de l'effort de chaque module. */
export function moduleSplit(insight: SolutionInsight, est: Estimate) {
  const mid = (est.eur.min + est.eur.max) / 2;
  const total = insight.buildModules.reduce((n, m) => n + (m.days.min + m.days.max) / 2, 0) || 1;
  return insight.buildModules.map((m) => {
    const share = (m.days.min + m.days.max) / 2 / total;
    return { name: m.name, desc: m.desc, share, eur: roundEur(mid * share), days: Math.round((m.days.min + m.days.max) / 2) };
  });
}

/** Phrase de synthèse sur le point de croisement SaaS / sur-mesure (formulée honnêtement). */
export function crossingSentence(crossing: { label: string; year: number | null }[], sizeLabel: string): string {
  const hits = crossing.filter((c) => c.year !== null);
  if (!hits.length) return `Pour une entreprise de ${sizeLabel}, le cumul des licences reste inférieur au sur-mesure sur 5 ans avec les hypothèses retenues : le sur-mesure se justifie alors par la spécificité des process et la propriété de l'outil, pas par le coût.`;
  const first = hits.reduce((a, b) => (a.year! <= b.year! ? a : b));
  return `Pour une entreprise de ${sizeLabel}, le cumul des licences ${first.label} dépasse le coût d'un projet sur-mesure à partir de l'année ${first.year} (hypothèses détaillées plus bas).`;
}
