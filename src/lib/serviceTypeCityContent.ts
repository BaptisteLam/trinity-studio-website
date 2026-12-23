/**
 * Trinity Studio — Générateur pour les pages /[type-de-service]-[ville]
 *
 *   /landing-page-paris
 *   /refonte-site-web-lyon
 *   /site-ecommerce-bordeaux
 *   /application-web-toulouse
 *
 * Intent radicalement différent de la requête « création site web [ville] » :
 * landing-page (TPE/Startup) vs refonte (PME/ETI avec site existant)
 * vs ecommerce (vendeur en ligne) vs application (SaaS / outil métier).
 *
 * Aucune cannibalisation : Google voit 4 intents distincts.
 */

import { SeoCity } from '@/data/seoCities';
import { ServiceType } from '@/data/seoServiceTypes';
import { cityLocative } from '@/lib/citySeoContent';

const SITE_ORIGIN = 'https://trinitystudio.fr';
const cap = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);
const fmt = (n: number) => new Intl.NumberFormat('fr-FR').format(n);

// ─── URL ─────────────────────────────────────────────────────────────────

export const serviceTypeCityPath = (
  type: ServiceType,
  city: SeoCity,
): string => `/${type.slug}-${city.slug}`;

export const serviceTypeCityCanonical = (
  type: ServiceType,
  city: SeoCity,
): string => `${SITE_ORIGIN}${serviceTypeCityPath(type, city)}`;

// ─── Meta ────────────────────────────────────────────────────────────────

export const serviceTypeCityTitle = (type: ServiceType, city: SeoCity): string =>
  `${type.titleBase} ${city.name} | Trinity Studio`;

export const serviceTypeCityMetaDescription = (
  type: ServiceType,
  city: SeoCity,
): string => {
  const where = cityLocative(city);
  return `${type.h1Base} ${where} : ${type.priceRange}, livraison ${type.duration}. Trinity Studio, agence française. ${type.audience}.`;
};

export const serviceTypeCityKeywords = (
  type: ServiceType,
  city: SeoCity,
): string =>
  [
    `${type.name.toLowerCase()} ${city.name}`,
    `${type.titleBase.toLowerCase()} ${city.name}`,
    `${type.h1Base.toLowerCase()} ${city.name}`,
    `agence ${type.name.toLowerCase()} ${city.name}`,
    ...type.extraKeywords.map((k) => `${k} ${city.name}`),
    `Trinity Studio ${city.name}`,
  ].join(', ');

// ─── Hero ────────────────────────────────────────────────────────────────

export const serviceTypeCityH1 = (type: ServiceType, city: SeoCity): string =>
  `${type.h1Base} ${cityLocative(city)} – Trinity Studio`;

export const serviceTypeCityHookline = (
  type: ServiceType,
  city: SeoCity,
): string => {
  const where = cityLocative(city);
  const pop = fmt(city.population);
  if (type.slug === 'landing-page') {
    return `${cap(where)}, ${pop} habitants : votre landing page doit transformer le trafic Google Ads / Meta en leads qualifiés. Trinity Studio livre en 5 jours, ${type.priceRange}, copywriting + tracking inclus.`;
  }
  if (type.slug === 'refonte-site-web') {
    return `Votre site ${where} est obsolète, lent ou non conforme RGAA ? Trinity Studio refond votre site en préservant 100% de vos positions Google. Audit + plan 301 + migration sans coupure.`;
  }
  if (type.slug === 'site-ecommerce') {
    return `${cap(where)}, lancez ou refondez votre boutique en ligne avec une plateforme adaptée à votre volume : Shopify, Webflow Ecommerce ou sur-mesure (Next.js + Stripe). Trinity Studio livre en ${type.duration}.`;
  }
  return `${cap(where)}, votre application web métier (SaaS, MVP, outil interne) prête en ${type.duration}. Trinity Studio cadre, livre et accompagne — ${type.priceRange} selon scope.`;
};

// ─── Intro 4 paragraphes ─────────────────────────────────────────────────

export const serviceTypeCityIntro = (
  type: ServiceType,
  city: SeoCity,
): string[] => {
  const where = cityLocative(city);
  const sl = type.name.toLowerCase();
  const pop = fmt(city.population);
  return [
    `${cap(where)} (${pop} habitants), Trinity Studio livre des prestations de ${sl} pour ${type.audience}. ${type.pillars[0]}.`,
    `Les enjeux d'un projet de ${sl} sont concrets : ${type.challenges.slice(0, 3).join(' ; ')}. Notre méthode adresse chacun de ces points avec un livrable formalisé et un planning précis.`,
    `Périmètre standard d'une mission ${sl} ${where} : ${type.features.slice(0, 4).join(' · ')}. Tout est inclus dans la fourchette ${type.priceRange}, livraison ${type.duration}, paiement échelonné possible.`,
    `${city.name} et son tissu économique (${city.sectors.slice(0, 3).join(', ')}) offrent un terrain d'application idéal pour un projet de ${sl}. Trinity Studio adapte chaque livrable au contexte local : copywriting orienté ${city.gentile}, SEO local intégré, références régionales valorisées.`,
  ];
};

// ─── Why Choose ──────────────────────────────────────────────────────────

export const serviceTypeCityWhyChoose = (
  type: ServiceType,
  city: SeoCity,
): string[] =>
  type.pillars.map((p) => cap(p));

// ─── Services ────────────────────────────────────────────────────────────

export const serviceTypeCityServices = (
  type: ServiceType,
  city: SeoCity,
): { title: string; desc: string }[] =>
  type.features.slice(0, 6).map((f) => ({
    title: f,
    desc: `Pour les projets ${type.name.toLowerCase()} ${cityLocative(city)} : qualité Trinity Studio, livraison ${type.duration}, support 30 jours inclus.`,
  }));

// ─── Cas client ──────────────────────────────────────────────────────────

export const serviceTypeCityCaseStudy = (type: ServiceType, city: SeoCity) => ({
  industry: `${type.name} — ${cap(cityLocative(city))}`,
  description: type.caseDescription,
  results: type.caseResults,
});

// ─── FAQ (5 Q/R orientées sur le type de service) ────────────────────────

export const serviceTypeCityFAQ = (
  type: ServiceType,
  city: SeoCity,
): { question: string; answer: string }[] => {
  const where = cityLocative(city);
  const sl = type.name.toLowerCase();
  return [
    {
      question: `Combien coûte une prestation de ${sl} ${where} ?`,
      answer: `Pour un projet de ${sl} ${where}, notre fourchette est ${type.priceRange}, livraison ${type.duration}. Tout est inclus (design, dev, SEO, hébergement). Devis détaillé sous 24h.`,
    },
    {
      question: `Quels sont les délais pour une ${sl} ${where} ?`,
      answer: `${type.duration}. Process formalisé avec validations par étapes, point hebdomadaire de pilotage, livrables clairs.`,
    },
    {
      question: `Quelles sont les fonctionnalités incluses ?`,
      answer: `${type.features.slice(0, 4).join(' · ')} et plus. Liste complète et personnalisable selon votre brief.`,
    },
    {
      question: `Pour quels profils est adaptée cette prestation ?`,
      answer: `${type.audience}. Si vous êtes en dehors de cette cible, on peut adapter — contactez-nous pour un audit gratuit.`,
    },
    {
      question: `Trinity Studio est-elle basée ${where} ?`,
      answer: `Trinity Studio est une agence française qui travaille à distance avec ses clients dans toute la France, dont ${city.name}. Visio, partage d'écran et points en présentiel possibles selon le projet.`,
    },
  ];
};

// ─── Schemas ─────────────────────────────────────────────────────────────

export const serviceTypeCityServiceSchema = (
  type: ServiceType,
  city: SeoCity,
) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${serviceTypeCityCanonical(type, city)}#service`,
  name: `${type.h1Base} ${cityLocative(city)}`,
  description: serviceTypeCityMetaDescription(type, city),
  provider: { '@id': `${SITE_ORIGIN}/#organization` },
  areaServed: { '@type': 'City', name: city.name },
  serviceType: type.serviceType,
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: `${type.name} — ${city.name}`,
    itemListElement: type.features.slice(0, 6).map((f, i) => ({
      '@type': 'Offer',
      position: i + 1,
      itemOffered: { '@type': 'Service', name: f },
    })),
  },
});

export const serviceTypeCityFAQSchema = (type: ServiceType, city: SeoCity) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${serviceTypeCityCanonical(type, city)}#faq`,
  mainEntity: serviceTypeCityFAQ(type, city).map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
});

export const serviceTypeCityBreadcrumbs = (
  type: ServiceType,
  city: SeoCity,
) => [
  { name: 'Accueil', url: `${SITE_ORIGIN}/` },
  { name: 'Services', url: `${SITE_ORIGIN}/services` },
  {
    name: city.name,
    url: `${SITE_ORIGIN}/${city.slug}/creation-site-web-${city.slug}`,
  },
  { name: type.name, url: serviceTypeCityCanonical(type, city) },
];

// ─── Liens internes ──────────────────────────────────────────────────────

export const serviceTypeCityInternalLinks = (
  type: ServiceType,
  city: SeoCity,
): { label: string; href: string }[] => [
  {
    label: `Notre page ville : création site web ${city.name}`,
    href: `/${city.slug}/creation-site-web-${city.slug}`,
  },
  { label: 'Voir tous nos services', href: '/services' },
  { label: 'Voir notre portfolio', href: '/portfolio' },
  { label: 'Demander un devis', href: '/contact' },
];

export const serviceTypeCityImageAlts = (
  type: ServiceType,
  city: SeoCity,
) => ({
  hero: `Trinity Studio — ${type.h1Base.toLowerCase()} ${cityLocative(city)}`,
  why: `Pourquoi Trinity Studio pour ${type.name.toLowerCase()} ${cityLocative(city)}`,
  services: `Périmètre ${type.name.toLowerCase()} ${cityLocative(city)}`,
  caseStudy: `Cas client ${type.name.toLowerCase()} — ${city.name}`,
});
