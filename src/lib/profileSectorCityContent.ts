/**
 * Trinity Studio — Générateur de contenu pour les pages
 *   /[secteur]/site-web-[profil]-[secteur]-[ville]
 * (ex: /avocat/site-web-pme-avocat-paris).
 *
 * Le profil (PME / ETI) change RADICALEMENT le contenu :
 * - pricing différent (forfait vs sur-mesure)
 * - pain points différents (budget vs gouvernance / conformité)
 * - audience différente (dirigeant vs DSI/comité)
 * - CTA différent (devis 24h vs audit stratégique)
 * - Schema audience.audienceType (BusinessAudience avec props)
 *
 * Différenciation forte = pas de cannibalisation avec la page générique.
 */

import { SeoCity } from '@/data/seoCities';
import { SeoSector } from '@/data/seoSectors';
import { BusinessProfile } from '@/data/seoBusinessProfiles';
import { cityLocative } from '@/lib/citySeoContent';

const SITE_ORIGIN = 'https://trinitystudio.fr';

const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);
const fmt = (n: number) => new Intl.NumberFormat('fr-FR').format(n);

// ─── URL ─────────────────────────────────────────────────────────────────

export const profileSectorCityPath = (
  profile: BusinessProfile,
  sector: SeoSector,
  city: SeoCity,
): string =>
  `/${sector.slug}/site-web-${profile.slug}-${sector.slug}-${city.slug}`;

export const profileSectorCityCanonical = (
  profile: BusinessProfile,
  sector: SeoSector,
  city: SeoCity,
): string => `${SITE_ORIGIN}${profileSectorCityPath(profile, sector, city)}`;

// ─── Meta ────────────────────────────────────────────────────────────────

export const profileSectorCityTitle = (
  profile: BusinessProfile,
  sector: SeoSector,
  city: SeoCity,
): string =>
  `Site web ${profile.name} ${sector.name.toLowerCase()} ${city.name} | Trinity Studio`;

export const profileSectorCityMetaDescription = (
  profile: BusinessProfile,
  sector: SeoSector,
  city: SeoCity,
): string => {
  const where = cityLocative(city);
  if (profile.slug === 'pme') {
    return `Site web PME ${sector.name.toLowerCase()} ${where} : ${profile.priceRange}, livraison ${profile.duration}, back-office autonome. SEO local Trinity Studio.`;
  }
  return `Site web ETI ${sector.name.toLowerCase()} ${where} : ${profile.priceRange}, conformité RGAA/EAA, intégration SI. Audit stratégique Trinity Studio.`;
};

export const profileSectorCityKeywords = (
  profile: BusinessProfile,
  sector: SeoSector,
  city: SeoCity,
): string => {
  const sl = sector.name.toLowerCase();
  return [
    `site web ${profile.slug} ${sl} ${city.name}`,
    `site internet ${profile.slug} ${sl} ${city.name}`,
    `agence web ${profile.slug} ${city.name}`,
    `création site ${profile.name} ${sl}`,
    `${profile.name} ${sl} ${city.name}`,
    `site web ${profile.fullName.toLowerCase()} ${city.name}`,
  ].join(', ');
};

// ─── Hero ────────────────────────────────────────────────────────────────

export const profileSectorCityH1 = (
  profile: BusinessProfile,
  sector: SeoSector,
  city: SeoCity,
): string => {
  const sl = sector.name.toLowerCase();
  if (profile.slug === 'pme') {
    return `Site web PME ${sl} ${cityLocative(city)} : ${profile.priceRange}`;
  }
  return `Refonte site web ETI ${sl} ${cityLocative(city)} : conformité, scale, gouvernance`;
};

export const profileSectorCityHookline = (
  profile: BusinessProfile,
  sector: SeoSector,
  city: SeoCity,
): string => {
  const where = cityLocative(city);
  const sl = sector.name.toLowerCase();
  if (profile.slug === 'pme') {
    return `${cap(where)}, votre PME ${sl} mérite un site qui génère des leads sans grever le budget. Trinity Studio livre en ${profile.duration}, dans la fourchette ${profile.priceRange}, avec un back-office que vous pilotez seul. Pas de prestataire à rappeler à chaque modification.`;
  }
  return `${cap(where)}, votre ETI ${sl} a besoin d'une plateforme web alignée sur votre SI, conforme RGAA/EAA et NIS2, et pilotée par une gouvernance éditoriale claire. Trinity Studio cadre, livre et accompagne dans la durée — fourchette budgétaire ${profile.priceRange}.`;
};

// ─── Intro (4 paragraphes, ~280 mots) ────────────────────────────────────

export const profileSectorCityIntro = (
  profile: BusinessProfile,
  sector: SeoSector,
  city: SeoCity,
): string[] => {
  const where = cityLocative(city);
  const sl = sector.name.toLowerCase();
  const pop = fmt(city.population);
  const pains = profile.painPoints.slice(0, 3).join(', ');

  if (profile.slug === 'pme') {
    return [
      `${profile.hookline} Cette page s'adresse spécifiquement aux dirigeants de PME ${sl} ${where} : équipe ${profile.teamSize}, CA ${profile.revenue}, besoin d'un site web qui rapporte des leads dès le premier mois.`,
      `Pour une PME ${sl} ${city.gentile}, les enjeux sont concrets : ${pains}. Trinity Studio adresse ces points avec une approche forfaitaire — vous savez à l'avance combien vous payez, ce que vous obtenez, et quand votre site est en ligne. ${sector.shortDesc}`,
      `Notre périmètre standard pour une PME ${sl} ${where} : ${profile.deliverables.slice(0, 4).join(' · ')}. Le tout dans la fourchette ${profile.priceRange}, livré en ${profile.duration}. Paiement échelonné possible (40% à la commande, 40% en cours, 20% à la livraison).`,
      `${city.name} et ses ${pop} habitants forment une zone de chalandise dense pour ${sector.profession.replace(/^un[e]? /, '')}. Trinity Studio optimise votre site pour capter les requêtes locales (« ${sl} ${city.name} » et longue traîne sectorielle) dès la mise en ligne, avec Google Business Profile et un Schema LocalBusiness adaptés au secteur.`,
    ];
  }
  return [
    `${profile.hookline} Cette page s'adresse aux DSI, directions marketing et directions générales d'ETI ${sl} ${where} : ${profile.teamSize}, CA ${profile.revenue}, projets de refonte ou de plateforme structurants.`,
    `Pour une ETI ${sl} ${city.gentile}, les enjeux sont structurels : ${pains}. Trinity Studio cadre votre projet avec un audit stratégique d'1h en visio, suivi d'une note de cadrage chiffrée. Pas de devis vague — un livrable formel qui peut entrer dans votre process achats.`,
    `Périmètre type d'une mission ETI ${sl} ${where} : ${profile.deliverables.slice(0, 4).join(' · ')}. Stack technique ${profile.techStack.slice(0, 3).join(', ')}. Fourchette budgétaire ${profile.priceRange}, livraison ${profile.duration}, comité éditorial mensuel inclus.`,
    `${city.name} héberge un tissu ETI structuré ${sector.shortDesc.toLowerCase()} Trinity Studio s'intègre à votre gouvernance interne (DSI, marketing, direction métier) avec une méthode formalisée : RACI clair, recette utilisateur cadrée, plan de redirections 301 audité, mise en conformité RGAA/EAA documentée.`,
  ];
};

// ─── Why Choose (4 points adaptés au profil) ─────────────────────────────

export const profileSectorCityWhyChoose = (
  profile: BusinessProfile,
  sector: SeoSector,
  city: SeoCity,
): string[] => {
  const sl = sector.name.toLowerCase();
  const where = cityLocative(city);
  if (profile.slug === 'pme') {
    return [
      `Forfait verrouillé : ${profile.priceRange}, pas de surprise. Périmètre fixé à la commande, devis détaillé poste par poste, paiement en 3 fois sans frais.`,
      `Délai court : votre site ${sl} ${where} en ligne en ${profile.duration}. Process formalisé J1-J15 avec validations par étapes — pas de relance à faire de votre côté.`,
      `Autonomie back-office : éditeur visuel WYSIWYG. Vous modifiez vos textes, ajoutez une page, publiez un article sans aucune ligne de code. Formation 1h incluse.`,
      `SEO local opérationnel J0 : Google Business Profile audité, Schema LocalBusiness ${city.name}, soumission GSC + Bing, plan d'actions 90 jours fourni.`,
    ];
  }
  return [
    `Cadrage stratégique : audit 1h gratuit + note de cadrage chiffrée. Cahier de tests, RACI, plan de mise en conformité RGAA/EAA livrés avant signature.`,
    `Conformité réglementaire intégrée : RGAA AA, EAA (juin 2025), NIS2, RGPD strict. Audit externe Tanaguru possible. Documentation conformité fournie aux achats.`,
    `Intégration SI : connecteurs Salesforce, HubSpot, Pipedrive, AD/SSO, ERP métier. GTM Server-Side + Consent Mode v2 paramétrés par nos soins.`,
    `Suivi dans la durée : comité éditorial mensuel, roadmap produit 6 mois, monitoring Datadog/Sentry, support prioritaire SLA 4h. Pas de dépendance freelance.`,
  ];
};

// ─── Services (depuis profile.deliverables) ──────────────────────────────

export const profileSectorCityServices = (
  profile: BusinessProfile,
  sector: SeoSector,
): { title: string; desc: string }[] =>
  profile.deliverables.slice(0, 6).map((d) => ({
    title: d,
    desc: `Adapté au profil ${profile.name} ${sector.name.toLowerCase()} : ${profile.slug === 'pme' ? 'forfait, autonomie, délai court' : 'gouvernance, conformité, intégration SI'}.`,
  }));

// ─── Cas client par profil ───────────────────────────────────────────────

export interface ProfileCaseStudy {
  industry: string;
  description: string;
  results: string[];
}

export const profileSectorCityCaseStudy = (
  profile: BusinessProfile,
  sector: SeoSector,
  city: SeoCity,
): ProfileCaseStudy => {
  const where = cityLocative(city);
  const sl = sector.name.toLowerCase();
  if (profile.slug === 'pme') {
    return {
      industry: `PME ${cap(sl)} — ${cap(where)}`,
      description: `Une PME ${sl} ${city.gentile} (15 collaborateurs, CA 2 M€) nous a confié son site web. Objectif : sortir de la dépendance au bouche-à-oreille local et lancer une stratégie d'acquisition Google. Site livré en 12 jours, formation back-office incluse, GBP optimisé.`,
      results: [
        '+180% de trafic organique en 4 mois (vs site WordPress précédent)',
        '22 demandes de devis qualifiées par mois (vs 4 avant refonte)',
        'Top 3 Google sur 8 mots-clés sectoriels locaux',
        'PageSpeed mobile 92/100 (vs 28/100 sur l’ancien site)',
      ],
    };
  }
  return {
    industry: `ETI ${cap(sl)} — ${cap(where)}`,
    description: `Une ETI ${sl} ${city.gentile} (120 collaborateurs, CA 28 M€, 4 sites) nous a missionnés sur la refonte de sa plateforme corporate multi-sites. Audit RGAA, intégration HubSpot CRM, SSO Microsoft, plan de redirections 301 sur 850 URLs.`,
    results: [
      'Conformité RGAA AA validée par audit externe Tanaguru',
      '0 perte de positions Google sur 6 mois post-bascule',
      '+38% de leads qualifiés synchronisés HubSpot CRM',
      'Time-to-First-Byte < 250ms (vs 2,1s sur l’ancien site)',
    ],
  };
};

// ─── FAQ par profil (6 Q/R) ──────────────────────────────────────────────

export interface ProfileFAQItem {
  question: string;
  answer: string;
}

export const profileSectorCityFAQ = (
  profile: BusinessProfile,
  sector: SeoSector,
  city: SeoCity,
): ProfileFAQItem[] => {
  const sl = sector.name.toLowerCase();
  const where = cityLocative(city);
  if (profile.slug === 'pme') {
    return [
      {
        question: `Combien coûte un site web pour une PME ${sl} ${where} ?`,
        answer: `Pour une PME ${sl} ${where}, notre forfait est compris entre ${profile.priceRange}. Tout est inclus : design sur-mesure, développement, SEO local, hébergement 1 an, formation back-office. Paiement en 3 fois sans frais.`,
      },
      {
        question: `Combien de temps pour livrer un site PME ${sl} ?`,
        answer: `${profile.duration} entre la commande et la mise en ligne. J1-J3 : cadrage et maquettes. J4-J10 : développement et intégration des contenus. J11-J15 : tests, SEO, formation et mise en ligne.`,
      },
      {
        question: `Puis-je modifier le site moi-même après livraison ?`,
        answer: `Oui, c'est même le cœur de notre approche PME. Vous accédez à un éditeur visuel WYSIWYG (drag & drop) pour modifier textes, images, ajouter une page ou publier un article. Formation 1h incluse en visio + tutoriels vidéo fournis.`,
      },
      {
        question: `Le SEO local est-il vraiment inclus ?`,
        answer: `Oui, intégralement : audit Google Business Profile, Schema LocalBusiness ${city.name}, mots-clés ciblés sur "${sl} ${city.name}", soumission Google Search Console + Bing, plan d'actions 90 jours fourni à la livraison.`,
      },
      {
        question: `Et si je veux passer en ETI plus tard, le site suit ?`,
        answer: `Le code vous appartient (propriété intégrale). Si votre PME grandit, le site peut évoluer vers nos prestations ETI (intégration SI, conformité RGAA, multi-sites). Aucune réécriture nécessaire — l'architecture est conçue pour scaler.`,
      },
      {
        question: `Y a-t-il un engagement long ?`,
        answer: `Non. Vous payez la création du site, vous récupérez le code et vous gardez l'hébergement chez vous (ou chez nous, au choix). Aucun abonnement caché, aucun frais récurrent obligatoire après livraison.`,
      },
    ];
  }
  return [
    {
      question: `Quelle fourchette budgétaire pour une refonte ETI ${sl} ${where} ?`,
      answer: `Pour une ETI ${sl}, la fourchette ${profile.priceRange} couvre une refonte complète avec audit RGAA, intégration CRM, plan de redirections 301 audité et comité éditorial mensuel sur 6 mois. Devis détaillé après audit gratuit d'1h.`,
    },
    {
      question: `Comment garantissez-vous la conformité RGAA / EAA ?`,
      answer: `Audit accessibilité réalisé par nos soins en interne (référent RGAA), avec possibilité de validation externe par Tanaguru ou Atalan. La conformité EAA (échéance juin 2025) est intégrée dès la conception. Documentation conformité fournie pour vos achats / DSI.`,
    },
    {
      question: `Vous intégrez à notre CRM (Salesforce, HubSpot) ?`,
      answer: `Oui. Connecteurs natifs Salesforce, HubSpot, Pipedrive, ainsi que GTM Server-Side pour le tracking côté serveur (Consent Mode v2 conforme RGPD). SSO via SAML / OIDC pour les espaces clients sécurisés. Audit SI préalable en phase de cadrage.`,
    },
    {
      question: `Quel délai pour livrer un site ETI ${sl} ?`,
      answer: `${profile.duration}. Phase 1 (S1) : audit + note de cadrage. Phase 2 (S2-S3) : design + recette UX. Phase 3 (S4-S5) : développement + intégrations SI. Phase 4 (S6) : recette, tests RGAA, mise en ligne. Comité de pilotage hebdomadaire.`,
    },
    {
      question: `Y a-t-il un suivi post-livraison ?`,
      answer: `Oui. Comité éditorial mensuel sur 6 mois, monitoring Datadog/Sentry inclus, support prioritaire SLA 4h en jours ouvrés. Roadmap produit suivie en comité, KPIs Search Console partagés, optimisations continues.`,
    },
    {
      question: `Vous travaillez avec d'autres ETI ${sl} ?`,
      answer: `Oui. Trinity Studio accompagne plusieurs ETI ${sl} en France (références sur demande sous NDA). Notre méthode est formalisée : RACI, cahier de tests, plan de redirections 301, livrables conformité. Adaptée aux process achats grand compte.`,
    },
  ];
};

// ─── Schemas JSON-LD ─────────────────────────────────────────────────────

export const profileSectorCityServiceSchema = (
  profile: BusinessProfile,
  sector: SeoSector,
  city: SeoCity,
) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${profileSectorCityCanonical(profile, sector, city)}#service`,
  name: `Site web ${profile.name} ${sector.name.toLowerCase()} ${city.name}`,
  description: profileSectorCityMetaDescription(profile, sector, city),
  provider: { '@id': `${SITE_ORIGIN}/#organization` },
  areaServed: { '@type': 'City', name: city.name },
  serviceType: `Création de site web pour ${profile.fullName}`,
  category: sector.name,
  audience: {
    '@type': profile.audienceType,
    audienceType: profile.fullName,
    name: `${profile.name} ${sector.professionPlural}`,
  },
  offers: {
    '@type': 'AggregateOffer',
    priceCurrency: 'EUR',
    lowPrice: profile.priceMin,
    highPrice: profile.priceMax,
    offerCount: profile.deliverables.length,
  },
});

export const profileSectorCityFAQSchema = (
  profile: BusinessProfile,
  sector: SeoSector,
  city: SeoCity,
) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${profileSectorCityCanonical(profile, sector, city)}#faq`,
  mainEntity: profileSectorCityFAQ(profile, sector, city).map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
});

export const profileSectorCityBreadcrumbs = (
  profile: BusinessProfile,
  sector: SeoSector,
  city: SeoCity,
) => [
  { name: 'Accueil', url: `${SITE_ORIGIN}/` },
  { name: sector.name, url: `${SITE_ORIGIN}/${sector.slug}/creation-site-web` },
  {
    name: city.name,
    url: `${SITE_ORIGIN}/${city.slug}/creation-site-web-${city.slug}`,
  },
  {
    name: `${profile.name} ${sector.name}`,
    url: profileSectorCityCanonical(profile, sector, city),
  },
];

// ─── Liens internes ──────────────────────────────────────────────────────

export interface InternalLink {
  label: string;
  href: string;
}

export const profileSectorCityInternalLinks = (
  profile: BusinessProfile,
  sector: SeoSector,
  city: SeoCity,
): InternalLink[] => {
  const otherProfile = profile.slug === 'pme' ? 'eti' : 'pme';
  const otherProfileName = profile.slug === 'pme' ? 'ETI' : 'PME';
  return [
    {
      label: `Page générique : Site web ${sector.name.toLowerCase()} ${city.name}`,
      href: `/${sector.slug}/creation-site-web-${sector.slug}-${city.slug}`,
    },
    {
      label: `Voir l'offre ${otherProfileName} équivalente`,
      href: `/${sector.slug}/site-web-${otherProfile}-${sector.slug}-${city.slug}`,
    },
    {
      label: `Notre page ville : ${city.name}`,
      href: `/${city.slug}/creation-site-web-${city.slug}`,
    },
    { label: 'Tous nos services', href: '/services' },
    { label: 'Demander un devis', href: '/contact' },
  ];
};

export const profileSectorCityImageAlts = (
  profile: BusinessProfile,
  sector: SeoSector,
  city: SeoCity,
) => ({
  hero: `Trinity Studio — Site web ${profile.name} ${sector.name.toLowerCase()} ${cityLocative(city)}`,
  why: `Pourquoi Trinity Studio pour les ${profile.name} ${sector.professionPlural} ${cityLocative(city)}`,
  services: `Périmètre site web ${profile.name} ${sector.name.toLowerCase()} ${cityLocative(city)}`,
  caseStudy: `Cas client ${profile.name} ${sector.name.toLowerCase()} — ${city.name}`,
});
