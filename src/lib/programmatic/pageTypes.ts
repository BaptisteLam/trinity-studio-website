/**
 * Modèle de page du SEO programmatique v2 : un builder produit un `PageContent`
 * (JSON pur, sérialisable) ; un seul composant React le rend. Le même JSON est
 * incorporé au HTML prérendu pour l'hydratation.
 *
 * Structure pensée pour le GEO (moteurs génératifs) : réponse courte citable en
 * tête (`answer`), tableau de faits, sections autonomes, FAQ, méthode et date de
 * mise à jour explicites, données structurées schema.org.
 */
import type { CompanySize } from './dataTypes';
import type { CostParams } from './costModel';

export interface Crumb {
  name: string;
  /** Chemin (ex. /cout/crm-b2b-sur-mesure) ; converti en URL absolue pour le schéma. */
  url: string;
}

export interface LinkItem {
  label: string;
  href: string;
  hint?: string;
}

/** Contexte transmis au formulaire de lead et à l'estimateur. */
export interface LeadContext {
  family: string;
  solution?: string;
  industry?: string;
  city?: string;
  stack?: string;
  /** Métier visé (famille /metiers). */
  metier?: string;
  size?: CompanySize;
  budget?: number;
  /** Estimation affichée (ex. « 32 000 – 61 000 € »). */
  estimate?: string;
}

/** Paramètres d'un estimateur interactif (calcul identique côté serveur et client). */
export interface EstimatorParams {
  solution: string;
  solutionName: string;
  industry?: string;
  size: CompanySize;
  cost: CostParams;
  defaultIntegrations: number;
  integrationsHint: string[];
  saas: { name: string; perUserMonthEur: { min: number; max: number }; seats?: Record<CompanySize, number> }[];
}

export type Block =
  | { type: 'facts'; title: string; rows: [string, string][]; note?: string }
  | { type: 'prose'; title?: string; paragraphs: string[]; id?: string }
  | { type: 'list'; title?: string; intro?: string; items: string[]; ordered?: boolean }
  | { type: 'cards'; title?: string; intro?: string; items: { title: string; text: string }[] }
  | { type: 'table'; title?: string; caption?: string; head: string[]; rows: string[][]; note?: string }
  | { type: 'steps'; title: string; intro?: string; steps: { title: string; text: string }[] }
  | { type: 'compare'; title: string; left: string; right: string; rows: { criterion: string; left: string; right: string }[]; note?: string }
  | { type: 'tco'; title: string; intro?: string; years: number; series: { label: string; kind: 'custom' | 'saas'; values: number[] }[]; note?: string }
  | { type: 'estimator'; title: string; intro?: string; params: EstimatorParams }
  | { type: 'finder'; title: string; intro?: string; needs: { id: string; label: string; params: EstimatorParams }[] }
  | { type: 'roi'; title: string; intro?: string; needs: { id: string; label: string; params: EstimatorParams }[] }
  | { type: 'quiz'; title: string; intro?: string; questions: { id: string; text: string; options: { label: string; points: number }[] }[]; tiers: { min: number; title: string; text: string; next: string }[] }
  | { type: 'specbuilder'; title: string; intro?: string; solutionName: string; industryName?: string; modules: { name: string; desc: string; days: number }[]; entities: string[]; integrations: string[]; compliance: string[]; weeks: string; budget: string }
  | { type: 'faq'; title?: string; items: { q: string; a: string }[] }
  | { type: 'links'; title: string; intro?: string; items: LinkItem[] }
  | { type: 'callout'; tone: 'info' | 'warn' | 'tip'; title?: string; text: string }
  | { type: 'method'; title: string; paragraphs: string[]; asOf: string };

export interface PageContent {
  family: string;
  path: string;
  canonical: string;
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  /** Réponse courte et citable (40–70 mots), affichée en tête et reprise dans le JSON-LD. */
  answer: string;
  /** Date de dernière mise à jour éditoriale (AAAA-MM-JJ). */
  updated: string;
  breadcrumbs: Crumb[];
  blocks: Block[];
  schemas: object[];
  lead: LeadContext;
  keywords: string[];
  noIndex?: boolean;
}

/** Descripteur produit par resolvePath (enumerate.mjs). */
export interface PageDescriptor {
  family: string;
  params: Record<string, string>;
  path: string;
}
