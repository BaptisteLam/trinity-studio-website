/**
 * Trinity Studio — Profils business (PME / ETI)
 *
 * Source unique pour les pages programmatiques par profil :
 *   /[secteur]/site-web-pme-[secteur]-[ville]
 *   /[secteur]/site-web-eti-[secteur]-[ville]
 *
 * Le contenu (intro, FAQ, pricing, cas client) est dérivé de cette config :
 * chaque profil a SES propres pain points, prix, audience et angle éditorial.
 * Zéro duplication avec la page secteur×ville générique.
 */

export type BusinessProfileSlug = 'pme' | 'eti';

export interface BusinessProfile {
  slug: BusinessProfileSlug;
  /** Acronyme affiché (PME, ETI) */
  name: string;
  /** Nom complet pour les schemas et la prose */
  fullName: string;
  /** Fourchette de prix sites web pour ce profil */
  priceRange: string;
  priceMin: number;
  priceMax: number;
  /** Délai de livraison typique */
  duration: string;
  /** Taille d'équipe cible */
  teamSize: string;
  /** Chiffre d'affaires typique cible */
  revenue: string;
  /** Pain points spécifiques au profil (4-5) */
  painPoints: string[];
  /** Décideurs cibles (RACI) */
  decisionMakers: string[];
  /** Stack technique recommandée pour ce profil */
  techStack: string[];
  /** Process / livrables typiques */
  deliverables: string[];
  /** Angle commercial : forfait simple vs pilotage stratégique */
  ctaPrimary: string;
  ctaSecondary: string;
  /** Hook intro (250 mots) — tonalité spécifique */
  hookline: string;
  /** Adapté pour Schema.org `audience.audienceType` */
  audienceType: string;
}

export const BUSINESS_PROFILES: BusinessProfile[] = [
  {
    slug: 'pme',
    name: 'PME',
    fullName: 'Petite et moyenne entreprise',
    priceRange: '2 500 € – 4 000 €',
    priceMin: 2500,
    priceMax: 4000,
    duration: '10 à 15 jours',
    teamSize: '10 à 50 collaborateurs',
    revenue: '500 k€ à 10 M€',
    painPoints: [
      'budget maîtrisé sans rogner sur la qualité',
      'délai court (lancement sous 2 semaines)',
      'autonomie complète sur le back-office (pas de prestataire à rappeler à chaque modif)',
      'SEO local opérationnel dès la mise en ligne',
      'pas de dépendance à un freelance fragile',
    ],
    decisionMakers: ['dirigeant', 'directeur commercial', 'responsable marketing'],
    techStack: ['React + Tailwind', 'CMS headless (Sanity)', 'Hébergement Cloudflare', 'Formspree / Calendly'],
    deliverables: [
      'Site multi-pages sur-mesure (5-8 pages)',
      'Back-office éditeur visuel',
      'Tracking GA4 + Google Ads + Meta',
      'SEO local : Google Business Profile + Schema LocalBusiness',
      'Formation back-office (1h en visio)',
      'Support post-livraison 30 jours',
    ],
    ctaPrimary: 'Devis détaillé sous 24h',
    ctaSecondary: 'Appel de cadrage 30 min',
    hookline:
      "Pour une PME, un site web doit générer des leads sans alourdir le run. Trinity Studio livre un site sur-mesure en 10-15 jours, avec un back-office que vous pilotez seul, un SEO local qui décolle dès le mois 1, et un budget verrouillé entre 2 500 et 4 000 €. Pas de surprise, pas de dépendance.",
    audienceType: 'BusinessAudience',
  },
  {
    slug: 'eti',
    name: 'ETI',
    fullName: 'Entreprise de taille intermédiaire',
    priceRange: '5 000 € – 10 000 €',
    priceMin: 5000,
    priceMax: 10000,
    duration: '4 à 6 semaines',
    teamSize: '50 à 250 collaborateurs',
    revenue: '10 M€ à 200 M€',
    painPoints: [
      'gouvernance multi-pays / multi-marques / multi-sites',
      'conformité RGAA, EAA et NIS2 obligatoire',
      'intégration au système d’information existant (CRM Salesforce/HubSpot, ERP, AD)',
      'sécurité grade entreprise (SSO, audit logs, RGPD strict)',
      'roadmap produit étalée sur 12-24 mois',
    ],
    decisionMakers: ['DSI', 'directeur marketing', 'direction générale', 'achats'],
    techStack: ['Next.js + TypeScript', 'CMS headless gouvernance (Strapi / Sanity Enterprise)', 'CDN entreprise', 'Auth SSO / SAML', 'Observabilité Datadog'],
    deliverables: [
      'Architecture multi-sites pilotée par gouvernance éditoriale',
      'Audit accessibilité RGAA / EAA + plan de mise en conformité',
      'Intégrations CRM (Salesforce, HubSpot, Pipedrive) et marketing automation',
      'Tracking serveur (GTM Server-Side) + Consent Mode v2',
      'Cahier de tests + recette utilisateur formalisée',
      'Roadmap produit 6 mois + comité éditorial mensuel',
    ],
    ctaPrimary: 'Audit stratégique 1h',
    ctaSecondary: 'Réserver un échange DSI / direction marketing',
    hookline:
      "Pour une ETI, un site web n'est plus un outil de comm — c'est un actif business. Trinity Studio conçoit des plateformes multi-sites, conformes RGAA/EAA/NIS2, intégrées à votre SI (CRM, ERP, SSO), avec une roadmap produit suivie en comité mensuel. Budget cadré 5 000 - 10 000 €, livraison 4-6 semaines, gouvernance éditoriale incluse.",
    audienceType: 'BusinessAudience',
  },
];

export const BUSINESS_PROFILES_BY_SLUG: Record<string, BusinessProfile> =
  BUSINESS_PROFILES.reduce(
    (acc, p) => ({ ...acc, [p.slug]: p }),
    {} as Record<string, BusinessProfile>,
  );
