/**
 * CONTRAT DE DONNÉES du SEO programmatique v2 (≈ 30 000 pages).
 *
 * Principe directeur (leçon mesurée sur l'ancien silo : 96 800 pages = 484
 * documents clonés 200 fois, similarité 0,90) : l'unicité d'une page doit venir
 * de données qui existent AU NIVEAU de la page. Chaque entité ci-dessous est
 * rédigée spécifiquement (jamais interpolée) ; une page composée = deux blocs
 * d'entités différentes (environ 50/50) + des chiffres calculés + une colle
 * minimale. Deux pages qui partagent UNE dimension restent donc < 0,5 de
 * similarité (Jaccard sur 5 mots).
 *
 * Règles de rédaction impératives (validées par scripts/programmatic/validate-data.mjs) :
 *  - Français précis, factuel, sans remplissage. Interdit : « à l'ère du numérique »,
 *    « n'hésitez pas », « solution sur-mesure adaptée à vos besoins », « de nombreux
 *    avantages », « qualité Trinity Studio », « accompagnement et transfert de compétences ».
 *  - Aucun chiffre inventé présenté comme un fait mesuré. Les prix sont des
 *    ESTIMATIONS 2026 exprimées en fourchettes ; les ordres de grandeur marché sont
 *    marqués comme tels. Jamais de « nos clients », « +50 projets », « 98 % ».
 *  - Faits nommés (entreprises, institutions, outils, réglementations) : uniquement
 *    ceux dont la rédaction est CERTAINE. En cas de doute, formuler de façon générale
 *    ou omettre. Les faits locaux sont vérifiés par recherche web.
 *  - Slugs : kebab-case sans accents ; les slugs de solution / secteur / ville doivent
 *    exister dans src/data/programmatic/_reference.json.
 */

export type Slug = string;

export interface QA {
  /** Question telle qu'un dirigeant la poserait à un assistant IA (15–110 caractères). */
  q: string;
  /** Réponse autonome et citable, 25–90 mots, avec un chiffre ou un critère concret. */
  a: string;
}

export interface Range {
  min: number;
  max: number;
}

/* ─────────────────────────────  SOLUTION (22)  ───────────────────────────── */

export type CompanySize = '10-49-salaries' | '50-249-salaries' | '250-salaries-et-plus';

export interface SizeBlock {
  /** Périmètre réaliste d'un projet pour cette taille (35–70 mots). */
  scope: string;
  /** Nombre d'utilisateurs typiques (ex. « 15 à 40 utilisateurs actifs »). */
  users: string;
  /** Multiplicateur de budget vs fourchette de base de la solution (0.55–1.6). */
  budgetFactor: number;
  /** Multiplicateur de délai (0.6–1.5). */
  weeksFactor: number;
  /** Déploiement / conduite du changement à cette taille (35–60 mots). */
  rollout: string;
  /** Risque n°1 propre à cette taille (25–50 mots). */
  risk: string;
  /** Gouvernance : qui décide, qui pilote (25–50 mots). */
  governance: string;
}

export interface SaasReference {
  name: string;
  /** Modèle de tarification (par utilisateur, par module, forfait…). */
  pricingModel: string;
  /** Ordre de grandeur €/utilisateur/mois constaté sur les offres publiques (estimation 2026). */
  perUserMonthEur: Range;
  /**
   * Licences réellement facturées par taille d'entreprise quand l'outil ne se paie
   * pas pour chaque utilisateur actif (agents support, commerciaux, comptes clients…).
   * Absent = tous les utilisateurs actifs (25 / 120 / 450). La base est expliquée dans `note`.
   */
  seats?: Record<CompanySize, number>;
  note: string;
}

export interface BuildModule {
  name: string;
  /** Effort typique en jours-homme (estimation). */
  days: Range;
  desc: string;
}

export interface SolutionInsight {
  slug: Slug;
  /** Définition autonome et citable, 40–65 mots. */
  definition: string;
  /** 4 conditions réelles où le sur-mesure bat le SaaS (chaque item 12–30 mots). */
  whenCustomBeatsSaas: string[];
  /** 3 conditions honnêtes où un SaaS du marché est le meilleur choix (12–30 mots). */
  whenSaasBeatsCustom: string[];
  /** 3 références de marché avec ordre de grandeur de prix. */
  saasReferences: SaasReference[];
  /** 6 modules de construction avec effort. */
  buildModules: BuildModule[];
  costModel: {
    baseEur: Range;
    weeks: Range;
    /** Maintenance annuelle en % du coût initial. */
    maintenancePct: Range;
    /** Équipe type (ex. « 1 lead dev, 1 dev, 0,5 designer, 0,3 chef de projet »). */
    team: string;
    /** Surcoût par intégration externe (ERP, SSO, API…). */
    perIntegrationEur: Range;
    /** Facteurs qui font varier le budget (4–6, 8–20 mots chacun). */
    drivers: string[];
  };
  sizes: Record<CompanySize, SizeBlock>;
  /** 4 indicateurs de succès mesurables (8–20 mots chacun). */
  successMetrics: string[];
  /** 6 questions GEO spécifiques à la solution. */
  questions: QA[];
}

/* ────────────────────────────  SECTEUR (22)  ─────────────────────────────── */

export interface IndustryInsight {
  slug: Slug;
  /** Paysage outil du secteur, 70–110 mots : outils en place, dettes, contraintes. */
  landscape: string;
  /** Qui décide et comment on achète un outil dans ce secteur (45–80 mots) : cycle, rôles, appels d'offres. */
  buyingProcess: string;
  /** Ordre de grandeur des budgets IT/logiciel accessibles par taille (35–70 mots, estimation). */
  budgetContext: string;
  /** Réglementation et normes structurantes (3–5 items, 10–25 mots chacun, avec leur nom exact). */
  regulation: string[];
  /** Tendances 2026 qui déclenchent des projets (3–4 items, 12–30 mots). */
  triggers2026: string[];
  /** Erreurs classiques d'achat outil dans ce secteur (3 items, 12–30 mots). */
  buyingMistakes: string[];
  /** 5 questions GEO propres au secteur. */
  questions: QA[];
}

/* ─────────────────────  SOLUTION × SECTEUR (≈ 484 blocs)  ────────────────── */

export interface SolutionIndustryBlock {
  solution: Slug;
  industry: Slug;
  /**
   * Pertinence commerciale réelle : 0 = combinaison incohérente (AUCUNE page),
   * 1 = marginale (hub seulement), 2 = solide, 3 = cœur de cible.
   */
  relevance: 0 | 1 | 2 | 3;
  /** Angle éditorial de la page en une phrase (≤ 110 caractères, unique). */
  headline: string;
  /** Problème métier précis de ce couple (60–95 mots), dans le vocabulaire du secteur. */
  problem: string;
  /** 3 scénarios concrets (titre 4–9 mots + texte 30–55 mots). */
  scenarios: { title: string; text: string }[];
  /** 5 objets métier propres au couple (ex. « ordre de transport », « lot », « dossier patient »). */
  entities: string[];
  /** 4 systèmes / outils nommés que cet outil doit rejoindre dans ce secteur. */
  integrations: string[];
  /** 3 indicateurs avec cible réaliste (formuler comme objectif, pas comme résultat client). */
  kpis: { name: string; target: string }[];
  /** 2–3 contraintes de conformité spécifiques (avec noms exacts). */
  compliance: string[];
  /** 3 pièges propres au couple (15–35 mots). */
  pitfalls: string[];
  /** Multiplicateur de budget vs base de la solution (0.85–1.4) et sa raison en 15–35 mots. */
  budgetFactor: number;
  budgetWhy: string;
  /** Multiplicateur de délai (0.85–1.4). */
  weeksFactor: number;
  /** 3 questions GEO propres au couple. */
  questions: QA[];
}

/* ────────────────────────────  VILLE (200)  ──────────────────────────────── */

export interface CityIndustryHook {
  industry: Slug;
  strength: 'forte' | 'moyenne';
  /** 25–55 mots : la réalité économique locale de ce secteur, avec entités nommées vérifiées. */
  hook: string;
  /** 2–5 entités nommées vérifiées (entreprises, sites, pôles, hôpitaux, ports…). */
  entities: string[];
}

export interface CityMarket {
  slug: Slug;
  /** Écosystème numérique vérifié (55–95 mots) : label French Tech, technopôles, écoles, événements. Omettre l'incertain. */
  digitalEcosystem: string;
  /** 3–6 employeurs / sites majeurs nommés : UNIQUEMENT des entités notoires dont l'implantation locale est certaine. */
  employers: { name: string; sector: string }[];
  /** Tissu économique (50–85 mots) : concentration PME/ETI, secteurs dominants réels. */
  fabric: string;
  /** Vivier de talents (30–55 mots) : universités / écoles d'ingénieurs vérifiées. */
  talentPool: string;
  /** Secteurs avec preuve locale (0–7). Vide si aucune preuve solide. */
  industries: CityIndustryHook[];
  /** Coût relatif des prestations tech vs moyenne nationale (0.86–1.18). */
  costFactor: number;
  /** Modalité de collaboration à distance / sur site depuis ce territoire (25–45 mots, honnête). */
  collaboration: string;
  /** true si les faits nommés ont été contrôlés par recherche web ; false = entités notoires et certaines, sans contrôle web exhaustif. */
  verified: boolean;
}

/* ─────────────────────  EXPERTISE / STACK (≈ 36)  ────────────────────────── */

export type ExpertiseCategory =
  | 'mobile'
  | 'front'
  | 'back'
  | 'cms-nocode'
  | 'data-ia'
  | 'cloud-devops'
  | 'erp'
  | 'integration'
  | 'securite-qualite';

export interface Expertise {
  slug: Slug;
  name: string;
  /** Intitulé du profil recherché (ex. « développeur React Native »). */
  role: string;
  category: ExpertiseCategory;
  /** Définition autonome, 40–65 mots. */
  definition: string;
  /** 4 cas où cette techno est le bon choix en B2B (15–35 mots). */
  bestFor: string[];
  /** 3 cas où il ne faut PAS la choisir (honnêteté) (15–35 mots). */
  notFor: string[];
  /** 4 projets B2B typiques avec périmètre (25–45 mots). */
  typicalProjects: string[];
  /** Estimations France 2026 en €/jour (TJM) et forfait MVP. */
  pricing: {
    tjmFreelance: Range;
    tjmAgency: Range;
    mvpFixed: Range;
    /** Base du calcul et limites (25–50 mots). */
    note: string;
  };
  /** 3 alternatives avec quand elles sont meilleures (15–35 mots). */
  alternatives: { name: string; whenBetter: string }[];
  /** Freelance / agence / interne : un avantage et une limite chacun (25–45 mots). */
  hiring: { freelance: string; agency: string; inHouse: string };
  /** 4 pièges de projet (15–35 mots). */
  pitfalls: string[];
  /** 8 secteurs où la techno s'applique avec le pourquoi (15–35 mots). */
  industryFit: { industry: Slug; why: string }[];
  /** Solutions du catalogue souvent construites avec (2–4 slugs). */
  relatedSolutions: Slug[];
  questions: QA[];
}

/* ────────────────────  OUTILS MÉTIER À INTÉGRER (≈ 45)  ──────────────────── */

export type ToolCategory =
  | 'erp'
  | 'crm'
  | 'compta'
  | 'ecommerce'
  | 'paiement'
  | 'rh-paie'
  | 'signature'
  | 'collab'
  | 'ticketing'
  | 'bi'
  | 'marketing'
  | 'logistique'
  | 'identite'
  | 'stockage';

export interface Tool {
  /** Outil sans pages « paires » (trop proche d'un autre outil de sa catégorie). */
  noPairs?: boolean;
  slug: Slug;
  name: string;
  vendor: string;
  category: ToolCategory;
  /** Ce que fait l'outil, 35–60 mots. */
  whatItIs: string;
  /** Réalité de l'intégration : type d'API, auth, limites (55–90 mots). Ne rien inventer. */
  integration: string;
  /** Types d'API/échange réellement disponibles. */
  interfaces: ('REST' | 'SOAP' | 'GraphQL' | 'Webhooks' | 'EDI' | 'SFTP/fichiers' | 'SDK' | 'ODBC/SQL' | 'aucune API publique')[];
  /** 4 flux de données typiquement synchronisés avec un outil sur-mesure (10–22 mots). */
  commonFlows: string[];
  /** 3 pièges d'intégration spécifiques (15–35 mots). */
  pitfalls: string[];
  /** Effort d'un connecteur sur-mesure en jours-homme (estimation). */
  effortDays: Range;
  /** Solutions du catalogue où cet outil apparaît le plus (2–5). */
  relatedSolutions: Slug[];
  questions: QA[];
}

export interface ToolCategoryFlow {
  a: ToolCategory;
  b: ToolCategory;
  /** Ce que l'on synchronise entre ces deux familles d'outils (60–95 mots). */
  overview: string;
  flows: { name: string; direction: 'A→B' | 'B→A' | 'bidirectionnel'; frequency: string; note: string }[];
  /** 3 risques classiques (15–35 mots). */
  risks: string[];
  /** Architecture recommandée (40–70 mots). */
  pattern: string;
}

/* ─────────────────────  CONCURRENTS / ALTERNATIVES (≈ 85)  ───────────────── */

export interface Competitor {
  slug: Slug;
  name: string;
  vendor: string;
  category: string;
  /** Solutions du catalogue concernées. */
  solutions: Slug[];
  /** Modèle de prix constaté publiquement, formulation prudente (35–65 mots). */
  pricing: string;
  perUserMonthEur?: Range;
  /** Licences facturées par taille si elles ne concernent pas tous les utilisateurs (cf. SaasReference.seats). */
  seats?: Record<CompanySize, number>;
  /** 3 forces réelles (12–28 mots) et 3 limites (12–28 mots). */
  strengths: string[];
  limits: string[];
  /** Pour qui c'est le bon choix (25–45 mots) — reconnaître honnêtement les cas où ne PAS faire du sur-mesure. */
  idealFor: string;
  /** Quand quitter cet outil pour du sur-mesure (30–55 mots). */
  whenToLeave: string;
  /** Migration : difficulté de sortie des données, formats d'export (30–55 mots). */
  migration: string;
  /** Date de vérification des informations (AAAA-MM). */
  asOf: string;
  questions: QA[];
}

/* ───────────────────  SITUATIONS HÉRITÉES / MIGRATION (≈ 60)  ────────────── */

export interface LegacySituation {
  slug: Slug;
  name: string;
  kind: 'tableur' | 'application-vieillissante' | 'saas-limite' | 'papier-email' | 'no-code-limite' | 'erp-rigide';
  /** Signaux qu'il est temps de migrer (55–85 mots). */
  signals: string;
  /** 4 problèmes typiques (15–30 mots). */
  problems: string[];
  /** Étapes d'une migration sans rupture (5 étapes, titre 3–7 mots + texte 25–45 mots). */
  steps: { title: string; text: string }[];
  /** Données à extraire / formats (30–55 mots). */
  dataExtraction: string;
  risks: string[];
  effortWeeks: Range;
  relatedSolutions: Slug[];
  questions: QA[];
}

/* ──────────────────────────  RÉGLEMENTATIONS (≈ 15)  ─────────────────────── */

export interface Regulation {
  slug: Slug;
  name: string;
  /** Portée en une phrase exacte (25–45 mots) — uniquement du vérifiable. */
  scope: string;
  /** Ce que ça change concrètement pour un outil métier (60–95 mots). */
  softwareImpact: string;
  /** 5 exigences techniques/organisationnelles concrètes (12–28 mots). */
  requirements: string[];
  /** Calendrier / statut (25–55 mots), avec la mention « à vérifier auprès de l'autorité ». */
  timeline: string;
  /** Autorité de référence (nom exact). */
  authority: string;
  questions: QA[];
}

export interface RegulationIndustry {
  regulation: Slug;
  industry: Slug;
  /** 0 = non applicable (aucune page), 1 = indirect, 2 = direct, 3 = central. */
  applicability: 0 | 1 | 2 | 3;
  /** Ce que cela implique dans CE secteur (55–90 mots). */
  implication: string;
  /** 3 actions concrètes côté outil (12–28 mots). */
  actions: string[];
}

/* ───────────────────────────  RÉGIONS (14)  ─────────────────────────────── */

export interface RegionMarket {
  slug: Slug;
  name: string;
  /** Coût relatif des prestations tech (0.86–1.18). */
  costFactor: number;
  /** Marché numérique régional vérifié (55–90 mots). */
  overview: string;
  /** 3–5 pôles / acteurs nommés vérifiés. */
  poles: string[];
}

/* ──────────────────────  GLOSSAIRE ÉTENDU (≈ 500)  ───────────────────────── */

export interface GlossaryTerm {
  slug: Slug;
  term: string;
  /** Sigle développé éventuel. */
  expansion?: string;
  category: string;
  /** Définition autonome et citable, 35–60 mots, commence par « X est/désigne… ». */
  definition: string;
  /** Pourquoi c'est important pour un dirigeant / DSI (35–60 mots). */
  whyItMatters: string;
  /** Exemple concret B2B (25–45 mots). */
  example: string;
  /** Erreur fréquente (20–40 mots). */
  commonMistake: string;
  /** Termes voisins (slugs du glossaire) et solutions liées. */
  related: Slug[];
  relatedSolutions: Slug[];
  questions: QA[];
}

/* ──────────────────  PROCESSUS MÉTIER (≈ 150) — requêtes d'achat B2B  ──────────────── */

export interface BusinessProcess {
  slug: Slug;
  /** Nom du processus tel qu'on le cherche (ex. « Suivi des non-conformités qualité »). */
  name: string;
  /** Solution du catalogue qui porte ce processus (slug) + éventuelles alternatives (0–2). */
  solution: Slug;
  altSolutions: Slug[];
  /** Définition autonome et citable, 40–60 mots. */
  definition: string;
  /** Comment le processus se déroule aujourd'hui, 5 étapes (titre 3–7 mots + texte 25–45 mots). */
  steps: { title: string; text: string }[];
  /** 5 objets métier manipulés. */
  dataModel: string[];
  /** 3 douleurs quand le processus est géré avec des outils inadaptés (15–30 mots). */
  painToday: string[];
  /** 3 indicateurs avec cible réaliste (objectifs, pas des résultats obtenus). */
  kpis: { name: string; target: string }[];
  /** 3 outils / pratiques que l’outil remplace typiquement (2–8 mots). */
  legacyTools: string[];
  /** Ce qu'il faut construire, périmètre d'un premier lot (40–60 mots). */
  buildNotes: string;
  /** 6 à 10 secteurs où ce processus est central, avec la spécificité sectorielle (20–35 mots). */
  industries: { industry: Slug; twist: string }[];
  questions: QA[];
}

/* ─────────────────────  TYPES D'ASSEMBLAGE (côté builders)  ──────────────── */

export type SolutionSlug = Slug;
export type IndustrySlug = Slug;
export type CitySlug = Slug;
