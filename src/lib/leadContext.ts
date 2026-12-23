/**
 * Contexte de lead : relie une page (solution / secteur / ville / stack) au
 * formulaire de contact, pour (1) préremplir le formulaire, (2) savoir quelle
 * page a généré la demande.
 *
 * Paramètres d'URL reconnus par /contact et par <LeadForm/> :
 *   sol=<slug solution>  budget=<nombre>  ind=<slug secteur>  city=<slug ville>
 *   stack=<slug expertise>  metier=<slug métier>  fam=<famille de page>  est=<estimation affichée>
 */

/** Slug de solution (silo /solutions/) → identifiant d'option du formulaire. */
export const SOLUTION_TO_LEAD_OPTION: Record<string, string> = {
  'intranet-entreprise': 'intranet',
  'portail-client-b2b': 'intranet',
  'extranet-partenaires': 'intranet',
  'crm-b2b-sur-mesure': 'crm',
  'outil-automatisation-metier': 'metier',
  'dashboard-bi': 'bi',
  'application-metier': 'metier',
  'application-logistique': 'metier',
  'application-gestion-metier': 'metier',
  'plateforme-rh': 'rh',
  'plateforme-saas-abonnement': 'saas',
  'chatbot-ia-entreprise': 'saas',
  'saas-startup': 'startup',
  'plateforme-elearning': 'elearning',
  'gestion-documentaire-ged': 'metier',
  'marketplace-sur-mesure': 'ecommerce',
  'plateforme-reservation': 'metier',
  'application-mobile-metier': 'metier',
  'application-sav-ticketing': 'metier',
  'application-gestion-projet': 'metier',
  'configurateur-cpq': 'metier',
  'portail-patient-sante': 'sante',
  'application-facturation': 'metier',
  'application-gestion-commerciale': 'metier',
  'erp-sur-mesure': 'metier',
  'micro-crm-sur-mesure': 'crm',
  'application-chantier-btp': 'metier',
};

export interface LeadPrefill {
  /** Identifiant d'option du formulaire (intranet, crm, bi…). */
  solutionOption?: string;
  budget?: number;
  /** Champs de contexte joints à la soumission (préfixés page_ à l'envoi). */
  context?: Record<string, string>;
}

const CONTEXT_KEYS = ['sol', 'ind', 'city', 'stack', 'fam', 'est', 'metier'] as const;

/** Construit un lien /contact contextualisé (à utiliser dans les CTA des pages). */
export function buildContactHref(ctx: {
  solution?: string;
  budget?: number;
  industry?: string;
  city?: string;
  stack?: string;
  metier?: string;
  family?: string;
  estimate?: string;
}): string {
  const p = new URLSearchParams();
  if (ctx.solution) p.set('sol', ctx.solution);
  if (ctx.budget) p.set('budget', String(Math.round(ctx.budget)));
  if (ctx.industry) p.set('ind', ctx.industry);
  if (ctx.city) p.set('city', ctx.city);
  if (ctx.stack) p.set('stack', ctx.stack);
  if (ctx.metier) p.set('metier', ctx.metier);
  if (ctx.family) p.set('fam', ctx.family);
  if (ctx.estimate) p.set('est', ctx.estimate);
  const qs = p.toString();
  return qs ? `/contact?${qs}` : '/contact';
}

/** Lit le préremplissage depuis une query-string (ex. location.search). */
export function readLeadPrefill(search: string): LeadPrefill {
  const p = new URLSearchParams(search);
  const out: LeadPrefill = {};
  const sol = p.get('sol') || p.get('solution');
  if (sol) out.solutionOption = SOLUTION_TO_LEAD_OPTION[sol] ?? (sol.length < 20 ? sol : undefined);
  const budget = Number(p.get('budget'));
  if (Number.isFinite(budget) && budget > 0) out.budget = Math.min(Math.max(budget, 5000), 50000);
  const context: Record<string, string> = {};
  for (const k of CONTEXT_KEYS) {
    const v = p.get(k);
    if (v) context[k] = v.slice(0, 200);
  }
  if (Object.keys(context).length) out.context = context;
  return out;
}

/** Transforme le contexte en champs Formspree lisibles (page_solution, page_ville…). */
export function contextToFormFields(context: Record<string, string> | undefined): Record<string, string> {
  if (!context) return {};
  const names: Record<string, string> = {
    sol: 'page_solution',
    ind: 'page_secteur',
    city: 'page_ville',
    stack: 'page_expertise',
    fam: 'page_famille',
    est: 'estimation_affichee',
    metier: 'page_metier',
  };
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(context)) {
    if (names[k] && v) out[names[k]] = v;
  }
  return out;
}
