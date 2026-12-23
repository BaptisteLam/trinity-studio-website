/**
 * Trinity Studio — Types de service SEO programmatiques.
 *
 * URL pattern : /[type-slug]-[ville]
 *   /landing-page-paris
 *   /refonte-site-web-lyon
 *   /site-ecommerce-bordeaux
 *   /application-web-toulouse
 *
 * INTENT RADICALEMENT DIFFÉRENT de "création site web [ville]" :
 * - "refonte" = a déjà un site, veut le refaire (B2B)
 * - "ecommerce" = vendeur en ligne (≠ site vitrine)
 * - "application" = SaaS / outil métier (≠ marketing)
 * - "landing-page" = TPE/Startup, 1 page, 5 jours, low budget
 *
 * Donc : 0 cannibalisation avec les pages /[ville]/creation-site-web-[ville].
 */

export type ServiceTypeSlug =
  | 'landing-page'
  | 'refonte-site-web'
  | 'site-ecommerce'
  | 'application-web'
  | 'creation-saas'
  | 'crm-sur-mesure';

export interface ServiceType {
  slug: ServiceTypeSlug;
  /**
   * Track SEO (pivot juin 2026) :
   *  - 'web' = création / refonte / e-commerce « site web » → HORS CIBLE,
   *    déréférencé (noindex + hors sitemap). On ne veut plus se positionner
   *    sur la demande « site web [ville] ».
   *  - 'dev' = développement sur-mesure high-ticket (application web, SaaS,
   *    CRM) → CŒUR DE CIBLE PME/ETI, indexé et mis en avant.
   */
  track: 'web' | 'dev';
  name: string;
  /** H1 base (sera complété par la ville) */
  h1Base: string;
  /** Title base ≤ 50 chars (sera complété par la ville) */
  titleBase: string;
  /** Audience cible */
  audience: string;
  /** Fourchette de prix */
  priceRange: string;
  duration: string;
  /** 4 piliers (intro) */
  pillars: string[];
  /** 6 services / fonctionnalités */
  features: string[];
  /** 5 enjeux du type de prestation */
  challenges: string[];
  /** 3 mots-clés extra */
  extraKeywords: string[];
  /** Cas client générique (description) */
  caseDescription: string;
  /** Indicateurs résultats (4 KPIs) — variantes possibles */
  caseResults: string[];
  /** Population min de la ville pour générer la page (filtrage) */
  minPopulation: number;
  /** Schema serviceType */
  serviceType: string;
}

export const SERVICE_TYPES: ServiceType[] = [
  {
    slug: 'landing-page',
    track: 'web',
    name: 'Landing page',
    h1Base: 'Création de landing page',
    titleBase: 'Landing page',
    audience: 'TPE, startups, lancement produit',
    priceRange: '1 200 € – 2 500 €',
    duration: '5 jours',
    pillars: [
      'page unique haute conversion (méthode AIDA + Problem-Solution-Proof)',
      'design sur-mesure mobile-first, pas de template recyclé',
      'copywriting orienté conversion inclus dans le prix',
      'tracking pixels Google Ads / Meta + GA4 paramétré J0',
    ],
    features: [
      'Hero + USP claire en 5 secondes',
      'Section preuve sociale (témoignages, logos clients)',
      'Tunnel de conversion à 1 CTA principal',
      'Formulaire optimisé (3 champs max)',
      'Tracking événements + heatmap',
      'A/B test setup prêt à l’emploi',
    ],
    challenges: [
      'taux de conversion attendu 4-8% (vs 1-2% pour un site vitrine standard)',
      'compatibilité Google Ads / Meta Ads (Quality Score)',
      'mobile-first impératif (70% du trafic ads)',
      'temps de chargement < 2s sur 4G',
      'message unique, pas de dilution',
    ],
    extraKeywords: ['création landing page', 'page de vente'],
    caseDescription:
      'Lancement produit B2B SaaS : landing page livrée en 5 jours, pixels Meta + Google Ads paramétrés, A/B test setup. Budget Ads géré côté client.',
    caseResults: [
      'Taux de conversion 6,2% sur trafic Google Ads (vs 1,8% sur l’ancien site)',
      'CPA divisé par 3 en 6 semaines',
      '38 leads qualifiés par mois en cap de croisière',
      'Quality Score Google Ads 9/10',
    ],
    minPopulation: 100000,
    serviceType: 'Landing page design',
  },
  {
    slug: 'refonte-site-web',
    track: 'web',
    name: 'Refonte de site web',
    h1Base: 'Refonte de site web',
    titleBase: 'Refonte site web',
    audience: 'PME / ETI avec site existant obsolète',
    priceRange: '4 500 € – 12 000 €',
    duration: '4 à 6 semaines',
    pillars: [
      'audit du site existant (SEO, performance, conversion, accessibilité)',
      'plan de redirections 301 pour préserver le PageRank acquis',
      'migration de contenu sans perte (articles, médias, données)',
      'mise en conformité RGAA / EAA / RGPD intégrée',
    ],
    features: [
      'Audit complet (SEO, perf, UX, accessibilité)',
      'Plan de redirections 301 et conservation du jus SEO',
      'Migration de contenu et médias (jusqu’à 200 pages)',
      'Refonte design sur-mesure aligné branding',
      'Mise en conformité RGAA / EAA / RGPD',
      'Suivi positions GSC sur 3 mois post-livraison',
    ],
    challenges: [
      'préserver le PageRank et les positions Google acquises (0 perte de trafic)',
      'redirection 301 exhaustive (jusqu’à 1000 URLs)',
      'gestion du change pour les équipes éditoriales internes',
      'compatibilité avec les outils existants (CRM, marketing automation)',
      'planning de bascule sans coupure (jour J en heures creuses)',
    ],
    extraKeywords: ['refonte site internet', 'refonte web'],
    caseDescription:
      'ETI 80 collaborateurs : refonte complète d’un site WordPress vieillissant vers une stack Next.js + Sanity. 240 URLs migrées avec redirections 301, audit RGAA, sortie sans perte de trafic.',
    caseResults: [
      '0 perte de positions Google (suivi GSC sur 3 mois)',
      '+45% de vitesse PageSpeed mobile (32 → 78)',
      'Conformité RGAA AA (audit externe validé)',
      'Réduction du Time-to-First-Byte de 1,8s à 240ms',
    ],
    minPopulation: 100000,
    serviceType: 'Website redesign',
  },
  {
    slug: 'site-ecommerce',
    track: 'web',
    name: 'Site e-commerce',
    h1Base: 'Création de site e-commerce',
    titleBase: 'Site e-commerce',
    audience: 'Marques DTC, commerçants multicanal, créateurs',
    priceRange: '3 000 € – 12 000 €',
    duration: '3 à 5 semaines',
    pillars: [
      'plateforme adaptée à votre volume : Shopify, Webflow Ecommerce ou sur-mesure (Next.js + Stripe)',
      'tunnel de paiement zéro friction optimisé conversion mobile',
      'intégration logistique (Sendcloud, Mondial Relay, Chronopost)',
      'SEO produit : structure data Product + Review pour les rich snippets',
    ],
    features: [
      'Catalogue avec filtres avancés et recherche instantanée',
      'Tunnel de paiement express (Apple Pay, Google Pay, PayPal)',
      'Panier abandonné + relance email automatique',
      'Gestion stock multi-canal (Shopify Locations, ERP)',
      'Avis clients avec photos (Loox / Judge.me)',
      'SEO produit + Schema.org Product / Offer',
    ],
    challenges: [
      'conversion mobile cruciale (60-70% du trafic e-commerce)',
      'concurrence Amazon / marketplaces : différenciation marque indispensable',
      'tunnel paiement < 3 étapes attendu',
      'logistique et SAV à intégrer dès J0',
      'SEO produit hyper-compétitif sur les requêtes génériques',
    ],
    extraKeywords: ['création boutique en ligne', 'site marchand'],
    caseDescription:
      'Marque DTC cosmétique : migration Prestashop vers Shopify avec custom theme Webflow-like, intégration Sendcloud + Klaviyo. 120 références produits, abandons paniers automatisés.',
    caseResults: [
      '+62% de taux de conversion en 3 mois',
      'Panier moyen passé de 38€ à 54€',
      'Taux de récupération panier abandonné de 14%',
      'Position 1-3 sur 8 mots-clés produits ciblés',
    ],
    minPopulation: 100000,
    serviceType: 'E-commerce website development',
  },
  {
    slug: 'application-web',
    track: 'dev',
    name: 'Application web sur-mesure',
    h1Base: 'Création d’application web sur-mesure',
    titleBase: 'Application web',
    audience: 'PME, startups tech, ETI avec besoin métier spécifique',
    priceRange: '6 000 € – 25 000 €',
    duration: '4 à 8 semaines',
    pillars: [
      'cadrage produit : user stories, parcours, MVP scope',
      'architecture scalable (Next.js, Node.js, PostgreSQL)',
      'authentification multi-rôles + sécurité grade entreprise',
      'intégrations IA (chatbots, génération de contenu, recommandations)',
    ],
    features: [
      'MVP fonctionnel testable par vos utilisateurs en 4 semaines',
      'Authentification multi-rôles + SSO (Google, Microsoft)',
      'Dashboard utilisateur + back-office admin complet',
      'Base de données PostgreSQL + API REST sécurisée',
      'Paiements Stripe + gestion abonnements',
      'Stockage cloud, emails transactionnels, monitoring (Sentry)',
    ],
    challenges: [
      'spécifications floues côté client : cadrage et arbitrages requis',
      'scope creep risque réel : sprints fixes recommandés',
      'sécurité applicative (OWASP Top 10) impérative',
      'tests end-to-end automatisés (Playwright) pour itérer sans casser',
      'maintenance et évolutions à prévoir dès J0',
    ],
    extraKeywords: ['développement application web', 'web app sur-mesure'],
    caseDescription:
      'Startup B2B SaaS : MVP livré en 5 semaines (Next.js + Supabase + Stripe). Authentification multi-tenants, dashboard analytics, intégration GPT-4 pour génération de rapports.',
    caseResults: [
      'MVP commercialisé en 5 semaines (vs estimation initiale 12 sem.)',
      '12 premiers clients payants en 8 semaines post-lancement',
      'Architecture testée à 500 users simultanés sans dégradation',
      'Stack maintenable par 1 dev junior post-livraison',
    ],
    minPopulation: 100000,
    serviceType: 'Custom web application development',
  },
  {
    slug: 'creation-saas',
    track: 'dev',
    name: 'Création de SaaS',
    h1Base: 'Création de SaaS',
    titleBase: 'Création SaaS',
    audience: 'Startups B2B, éditeurs d’applications, PME tech, porteurs de projet',
    priceRange: '8 000 € – 35 000 €',
    duration: '6 à 12 semaines',
    pillars: [
      'cadrage produit + MVP scope : on tranche ce qui rentre dans la V1 (et ce qui attend)',
      'architecture SaaS multi-tenant (Next.js, Node.js, PostgreSQL, Supabase)',
      'authentification + abonnements Stripe (mensuel / annuel / freemium)',
      'monitoring, logs, métriques activation/rétention dès J0',
    ],
    features: [
      'MVP commercialisable en 6 à 10 semaines',
      'Multi-tenant (chaque client a son espace isolé)',
      'Abonnements Stripe + factures automatiques + relances impayés',
      'Onboarding utilisateur guidé (activation J+1 maximisée)',
      'Dashboard analytics produit (MRR, churn, activation)',
      'API publique + webhooks pour intégrations clients',
    ],
    challenges: [
      'tomber dans le piège de la V1 trop large : nous imposons un MVP scope strict',
      'modèle de facturation à choisir avant le développement (freemium, trial, seat-based)',
      'sécurité multi-tenant : isolation stricte des données entre comptes clients',
      'rétention > acquisition — l\'onboarding J+1 conditionne tout',
      'maintenance et roadmap produit à industrialiser dès les premiers clients payants',
    ],
    extraKeywords: ['developpement saas', 'creer saas', 'mvp saas'],
    caseDescription:
      'Startup B2B SaaS analytics : MVP livré en 8 semaines (Next.js + Supabase + Stripe + PostHog). Abonnements mensuels / annuels, onboarding interactif, webhooks API pour les intégrations clients.',
    caseResults: [
      'MVP commercialisable en 8 semaines (vs 6 mois estimés par le devis concurrent)',
      '18 clients payants en 12 semaines post-lancement (ARR 32k €)',
      'Activation J+1 à 64% — onboarding interactif testé en 3 itérations',
      'Stack maintenable par 1 dev full-stack post-livraison',
    ],
    minPopulation: 100000,
    serviceType: 'SaaS development',
  },
  {
    slug: 'crm-sur-mesure',
    track: 'dev',
    name: 'CRM sur-mesure',
    h1Base: 'Création de CRM sur-mesure',
    titleBase: 'CRM sur-mesure',
    audience: 'PME / ETI à process commercial spécifique (immobilier, BTP, B2B niché)',
    priceRange: '6 500 € – 22 000 €',
    duration: '5 à 10 semaines',
    pillars: [
      'on cartographie votre pipeline commercial réel avant d\'écrire une ligne de code',
      'fonctionnalités cousues main : pas de modules inutiles à la HubSpot / Salesforce',
      'imports CSV depuis votre CRM actuel sans perdre l\'historique',
      'intégrations natives : email, agenda Google/Microsoft, téléphonie, signature électronique',
    ],
    features: [
      'Pipeline visuel Kanban + vue tableau + reporting hebdomadaire',
      'Fiches contacts / sociétés / opportunités personnalisées à votre métier',
      'Affectation automatique des leads + rappels intelligents',
      'Import historique depuis HubSpot, Pipedrive, Salesforce ou Excel',
      'Synchronisation agenda + email transactionnel + signature DocuSign',
      'Reporting hebdo PDF envoyé en automatique aux dirigeants',
    ],
    challenges: [
      'résister à la tentation de copier HubSpot : on garde uniquement les fonctionnalités utilisées',
      'migration sans perdre l\'historique (1 à 5 ans de données souvent)',
      'adoption interne : les commerciaux abandonnent un CRM qui leur fait perdre du temps',
      'mobile : 60% des saisies se font depuis le terrain, l\'app doit être rapide en 4G',
      'sécurité RGPD + hébergement français pour les données B2B sensibles',
    ],
    extraKeywords: ['crm sur mesure', 'outil crm', 'crm personnalise'],
    caseDescription:
      'Promoteur immobilier régional (40 commerciaux) : remplacement de HubSpot par un CRM sur-mesure adapté aux cycles de vente longs (12-18 mois) avec scoring prospects, signature électronique et reporting hebdo automatique au COMEX.',
    caseResults: [
      '7 heures gagnées par commercial / semaine (saisie divisée par 4)',
      'Adoption à 96% des équipes en 30 jours (vs 38% sur HubSpot)',
      'Cycle de vente raccourci de 14% grâce au scoring lead automatisé',
      'Hébergement OVH France + conformité RGPD validée audit externe',
    ],
    minPopulation: 100000,
    serviceType: 'Custom CRM development',
  },
];

export const SERVICE_TYPES_BY_SLUG: Record<string, ServiceType> =
  SERVICE_TYPES.reduce(
    (acc, t) => ({ ...acc, [t.slug]: t }),
    {} as Record<string, ServiceType>,
  );

/**
 * Types « site web » déréférencés (pivot juin 2026) — noindex + hors sitemap.
 * Le reste (track 'dev') reste indexé : c'est le cœur de cible dev sur-mesure.
 * ⚠️ Tenu synchronisé manuellement avec les scripts SEO (.mjs ne peut pas
 * importer ce .ts ; il re-déclare la même liste — cf. scripts/*.mjs).
 */
export const WEB_SERVICE_TYPE_SLUGS: ServiceTypeSlug[] = SERVICE_TYPES.filter(
  (t) => t.track === 'web',
).map((t) => t.slug);
