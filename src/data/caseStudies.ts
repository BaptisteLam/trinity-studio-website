/**
 * Trinity Studio — Études de cas dev sur-mesure.
 *
 * Données anonymisées : secteur conservé, client masqué.
 *
 * URL : /cas-client/:slug
 */

export type CaseStudyType = 'saas' | 'app-metier' | 'crm-intranet';

export interface CaseStudyResult {
  value: string;
  label: string;
}

export interface CaseStudyPhase {
  title: string;
  desc: string;
}

export interface CaseStudy {
  slug: string;
  type: CaseStudyType;
  typeLabel: string;
  /** Secteur conservé (anonymisation = on masque le nom, pas le métier). */
  sector: string;
  /** Taille du client, pour que le prospect se projette. */
  clientSize: string;
  /** Titre de projet anonymisé. */
  title: string;
  metaTitle: string;
  metaDescription: string;
  /** Sous-titre hero. */
  tagline: string;
  /** Le problème de départ (paragraphes). */
  challenge: string[];
  /** La solution livrée (paragraphes). */
  solution: string[];
  /** Fonctionnalités clés livrées. */
  features: string[];
  /** Stack technique. */
  stack: string[];
  /** Déroulé cadrage → sprints → lancement. */
  phases: CaseStudyPhase[];
  /** Résultats chiffrés (le levier de conversion #1). */
  results: CaseStudyResult[];
  /** Fourchette budget réelle du projet. */
  budgetRange: string;
  /** Délai de livraison. */
  duration: string;
  /** Verbatim client anonymisé. */
  quote: string;
  /** Auteur du verbatim (rôle, anonymisé). */
  quoteAuthor: string;
  /** Page service connexe à mailler. */
  relatedService: { label: string; href: string };
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'saas-analytics-b2b-martech',
    type: 'saas',
    typeLabel: 'SaaS B2B',
    sector: 'MarTech (analytics marketing)',
    clientSize: 'Startup — 3 fondateurs, pré-levée',
    title: 'Un SaaS analytics B2B lancé en 8 semaines, 18 clients payants à M+3',
    metaTitle: 'Étude de cas : SaaS analytics B2B livré en 8 semaines | Trinity Studio',
    metaDescription:
      "Comment Trinity Studio a développé un MVP SaaS analytics B2B (Next.js, Supabase, Stripe, PostHog) en 8 semaines — 18 clients payants et 32k€ d'ARR en 12 semaines. Architecture, stack, résultats.",
    tagline:
      "Une startup MarTech voulait valider son produit auprès de vrais clients payants — sans brûler 9 mois et 80k€ dans une V1 surdimensionnée.",
    challenge: [
      "Trois fondateurs issus du marketing, sans équipe technique, avec une idée validée par des entretiens mais aucune ligne de code. Le risque classique : sur-spécifier une V1 (SSO, intégrations, analytics avancées, multi-équipes) et mettre 9 mois à livrer un produit jamais confronté à un client payant.",
      "L'enjeu réel n'était pas technique mais business : prouver que des clients sortent leur carte bleue, le plus vite possible, pour décrocher une levée pré-seed sur des métriques réelles plutôt que sur un deck.",
    ],
    solution: [
      "Semaine de cadrage produit pour trancher le scope au minimum vendable : authentification, une fonctionnalité cœur (tableau de bord d'attribution multi-canal), connexion des sources de données, paiement Stripe et facturation conforme France. Tout le reste (SSO, API publique, multi-équipes) repoussé en V2.",
      "Architecture multi-tenant stricte dès le départ (isolation des données par client vérifiée à chaque requête), analytics produit (PostHog) intégrés à J0 pour piloter activation et rétention, onboarding interactif pour viser une activation J+1 supérieure à 50 %.",
    ],
    features: [
      'Authentification + comptes multi-utilisateurs',
      'Tableau de bord d\'attribution multi-canal (fonctionnalité cœur)',
      'Connecteurs sources de données (Google Ads, Meta, GA4)',
      'Abonnements Stripe mensuel/annuel + factures conformes France',
      'Onboarding interactif (product tour + checklist d\'activation)',
      'Analytics produit PostHog (activation, rétention, MRR)',
    ],
    stack: ['Next.js', 'Supabase (PostgreSQL)', 'Stripe', 'PostHog', 'Vercel EU'],
    phases: [
      { title: 'Cadrage produit (sem. 1)', desc: 'Scope tranché à 1 fonctionnalité cœur + paiement. Personas, user stories, wireframes validés.' },
      { title: 'Design UI (sem. 2)', desc: 'Design system sur-mesure Figma, validé avant développement.' },
      { title: 'Développement MVP (sem. 3–7)', desc: 'Sprints de 2 semaines avec démo. Le client teste chaque sprint en pré-production.' },
      { title: 'Tests + lancement (sem. 8)', desc: 'Tests end-to-end, audit sécurité, mise en production. Premier client payant 2 semaines après.' },
    ],
    results: [
      { value: '8 sem.', label: 'Du brief au lancement' },
      { value: '18', label: 'Clients payants à M+3' },
      { value: '32k€', label: 'ARR à 12 semaines' },
      { value: '> 50 %', label: 'Activation J+1' },
    ],
    budgetRange: '14 000 € – 18 000 €',
    duration: '8 semaines',
    quote:
      "Trinity Studio a livré un MVP qu'on peut vraiment vendre — pas un prototype. Premier client signé 2 semaines après le lancement, et des métriques réelles pour notre levée.",
    quoteAuthor: 'CEO — startup MarTech (anonymisé)',
    relatedService: { label: 'Création de SaaS', href: '/creation-saas' },
  },
  {
    slug: 'application-metier-industrie-aeronautique',
    type: 'app-metier',
    typeLabel: 'Application métier sur-mesure',
    sector: 'Industrie — sous-traitance aéronautique',
    clientSize: 'PME — 80 salariés, 2 sites de production',
    title: 'Une application métier qui a remplacé 14 fichiers Excel et fait gagner 6 h/semaine par chef d\'atelier',
    metaTitle: 'Étude de cas : application web métier pour l\'industrie | Trinity Studio',
    metaDescription:
      "Comment Trinity Studio a remplacé un suivi de production sur Excel par une application web métier sur-mesure (suivi d'ordres de fabrication, traçabilité, contrôle qualité). Gains chiffrés, stack et déroulé.",
    tagline:
      "Un sous-traitant aéronautique pilotait sa production sur 14 fichiers Excel partagés — désynchronisés, sans traçabilité, impossibles à auditer pour ses donneurs d'ordre.",
    challenge: [
      "Le suivi des ordres de fabrication, le contrôle qualité et la traçabilité matière vivaient dans des classeurs Excel dupliqués entre deux sites. Résultat : double saisie, versions contradictoires, et aucune capacité à répondre à un audit client en moins de plusieurs jours.",
      "Les outils ERP du marché étaient surdimensionnés (déploiement 12 mois, licences à 5 chiffres/an) et inadaptés au process spécifique de l'atelier. Le client voulait un outil taillé pour SON métier, pas l'inverse.",
    ],
    solution: [
      "Application web métier sur-mesure : suivi d'ordres de fabrication en temps réel, traçabilité matière complète (du lot à la pièce livrée), checklists de contrôle qualité numériques, et export d'audit en un clic pour les donneurs d'ordre.",
      "Multi-rôles (opérateur, chef d'atelier, qualité, direction), accès multi-sites synchronisé, hébergement souverain en France (conformité exigée par le secteur). Code source livré, pas de vendor lock-in.",
    ],
    features: [
      'Suivi d\'ordres de fabrication temps réel',
      'Traçabilité matière (lot → pièce livrée)',
      'Contrôle qualité numérique (checklists, non-conformités)',
      'Export d\'audit donneur d\'ordre en un clic',
      'Multi-rôles + multi-sites synchronisés',
      'Tableau de bord direction (charge, délais, rebuts)',
    ],
    stack: ['React', 'Node.js', 'PostgreSQL', 'Hébergement OVH France'],
    phases: [
      { title: 'Cadrage métier (sem. 1–2)', desc: 'Immersion atelier, cartographie du process réel, priorisation des modules avec les chefs d\'atelier.' },
      { title: 'Design + V1 modules cœur (sem. 3–7)', desc: 'Ordres de fabrication + traçabilité livrés en premier, testés sur un site pilote.' },
      { title: 'Qualité + multi-sites (sem. 8–10)', desc: 'Module contrôle qualité, synchronisation 2 sites, reprise des données Excel existantes.' },
      { title: 'Déploiement + formation', desc: 'Mise en production, formation des équipes, support 60 jours.' },
    ],
    results: [
      { value: '14 → 1', label: 'Fichiers Excel remplacés' },
      { value: '6 h/sem.', label: 'Gagnées par chef d\'atelier' },
      { value: '< 1 h', label: 'Pour répondre à un audit (vs jours)' },
      { value: '0', label: 'Licence annuelle (vs ERP)' },
    ],
    budgetRange: '22 000 € – 28 000 €',
    duration: '10 semaines',
    quote:
      "Pour la première fois, on a un outil pensé pour notre atelier — pas un ERP générique qu'on tord pour qu'il rentre. Et quand un client demande un audit, on l'envoie le jour même.",
    quoteAuthor: 'Directeur des opérations — sous-traitant aéronautique (anonymisé)',
    relatedService: { label: 'Application web sur-mesure', href: '/creation-application-web' },
  },
  {
    slug: 'crm-intranet-courtage-assurance',
    type: 'crm-intranet',
    typeLabel: 'CRM / intranet sur-mesure',
    sector: 'Courtage en assurance',
    clientSize: 'PME — 35 collaborateurs, 6 agences',
    title: 'Un CRM sur-mesure qui a remplacé Salesforce et divisé par deux le temps de traitement d\'un dossier',
    metaTitle: 'Étude de cas : CRM sur-mesure pour le courtage | Trinity Studio',
    metaDescription:
      "Comment Trinity Studio a remplacé un Salesforce sous-utilisé par un CRM sur-mesure taillé pour le courtage en assurance : pipeline métier, signature électronique, reporting auto. Résultats et déroulé.",
    tagline:
      "Un cabinet de courtage payait Salesforce 1 900 €/mois pour un outil que personne n'utilisait — trop générique, inadapté au cycle de vente du courtage.",
    challenge: [
      "Le CRM générique en place imposait un pipeline qui ne correspondait pas au métier (devis multi-assureurs, relances réglementaires, renouvellements annuels). Les commerciaux retombaient sur leurs tableurs personnels, et la direction n'avait aucune visibilité fiable.",
      "Coût : ~23k€/an de licences pour un taux d'usage marginal. L'objectif : un outil que les équipes utilisent vraiment parce qu'il épouse leur process, et un reporting de direction enfin fiable.",
    ],
    solution: [
      "CRM sur-mesure calé sur le cycle réel du courtage : pipeline multi-assureurs, comparateur de devis intégré, relances automatiques (réglementaires + renouvellements), signature électronique des mandats, et reporting hebdomadaire automatique par agence.",
      "Intranet centralisé multi-agences, gestion fine des droits (commercial, manager, direction), intégration email et agenda. Hébergement France, conformité RGPD, code source livré.",
    ],
    features: [
      'Pipeline multi-assureurs adapté au courtage',
      'Comparateur de devis intégré',
      'Relances automatiques (réglementaires + renouvellements)',
      'Signature électronique des mandats',
      'Reporting hebdo automatique par agence',
      'Gestion des droits multi-agences (commercial / manager / direction)',
    ],
    stack: ['React', 'Node.js', 'PostgreSQL', 'Signature électronique', 'Hébergement France'],
    phases: [
      { title: 'Cadrage process (sem. 1–2)', desc: 'Cartographie du cycle de vente courtage, des relances réglementaires et des rôles. Reprise des données existantes.' },
      { title: 'Pipeline + dossiers (sem. 3–6)', desc: 'Cœur du CRM livré en premier, testé par une agence pilote.' },
      { title: 'Automatisations + reporting (sem. 7–9)', desc: 'Relances auto, signature électronique, tableaux de bord direction.' },
      { title: 'Déploiement 6 agences', desc: 'Migration, formation, support 60 jours.' },
    ],
    results: [
      { value: '÷ 2', label: 'Temps de traitement d\'un dossier' },
      { value: '23k€/an', label: 'Licences Salesforce supprimées' },
      { value: '6', label: 'Agences sur un outil unique' },
      { value: '100 %', label: 'Adoption commerciale (vs marginale)' },
    ],
    budgetRange: '24 000 € – 30 000 €',
    duration: '9 semaines',
    quote:
      "Pour la première fois, les commerciaux utilisent le CRM sans qu'on les force — parce qu'il est fait pour notre métier. Et on a coupé l'abonnement Salesforce.",
    quoteAuthor: 'Dirigeant — cabinet de courtage (anonymisé)',
    relatedService: { label: 'CRM sur-mesure', href: '/creation-crm-sur-mesure' },
  },
];

export const getCaseStudy = (slug: string): CaseStudy | undefined =>
  CASE_STUDIES.find((c) => c.slug === slug);
