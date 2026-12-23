/**
 * Trinity Studio — Hubs régionaux : /agence-web-[region]
 *
 * Pages "hub" qui :
 *  1. Captent la requête « agence web [région] » (1k-2,5k vol/mois selon région)
 *  2. Listent toutes les villes de la région avec leurs liens internes
 *  3. Listent les secteurs prioritaires de la région
 *  4. Distribuent du PageRank vers les 200 pages programmatiques villes
 *
 * → effet booster sur les positions de toutes les pages enfants.
 */

import { SeoCity, SEO_CITIES } from '@/data/seoCities';
import { SeoRegion, REGION_NAME_TO_SLUG } from '@/data/seoRegions';
import { cityLocative } from '@/lib/citySeoContent';

const SITE_ORIGIN = 'https://trinitystudio.fr';
const fmt = (n: number) => new Intl.NumberFormat('fr-FR').format(n);

// ─── URL ─────────────────────────────────────────────────────────────────

export const regionHubPath = (region: SeoRegion): string =>
  `/agence-web-${region.slug}`;

export const regionHubCanonical = (region: SeoRegion): string =>
  `${SITE_ORIGIN}${regionHubPath(region)}`;

// ─── Meta ────────────────────────────────────────────────────────────────

export const regionHubTitle = (region: SeoRegion): string =>
  `Agence web ${region.name} | Trinity Studio`;

export const regionHubMetaDescription = (region: SeoRegion): string =>
  `Trinity Studio, agence web ${region.name} : création de sites internet pour PME et ETI ${region.gentile}. ${region.shortDesc}`;

export const regionHubKeywords = (region: SeoRegion): string =>
  [
    `agence web ${region.name}`,
    `création site web ${region.name}`,
    `agence digitale ${region.name}`,
    `agence web ${region.gentile}`,
    `développement web ${region.name}`,
    `Trinity Studio ${region.name}`,
  ].join(', ');

// ─── Hero ────────────────────────────────────────────────────────────────

export const regionHubH1 = (region: SeoRegion): string =>
  `Agence web ${region.name} – Trinity Studio`;

export const regionHubHookline = (region: SeoRegion): string => region.hookline;

// ─── Cities of region (filtré + trié par population descendant) ──────────

export const regionCities = (region: SeoRegion): SeoCity[] =>
  SEO_CITIES.filter((c) => REGION_NAME_TO_SLUG[c.region] === region.slug).sort(
    (a, b) => b.population - a.population,
  );

// ─── Intro 4 paragraphes ─────────────────────────────────────────────────

export const regionHubIntro = (region: SeoRegion): string[] => {
  const cities = regionCities(region);
  const topCities = cities.slice(0, 8).map((c) => c.name).join(', ');
  const sectorsList = region.topSectors.slice(0, 4).join(', ');
  return [
    region.hookline,
    `Trinity Studio accompagne PME, ETI et freelances ${region.gentile} sur ${cities.length} villes : ${topCities}. Chaque projet est cadré, livré et suivi par notre équipe — pas de sous-traitance déguisée, pas de freelance fragile.`,
    `Nos secteurs forts en ${region.name} : ${sectorsList}. Nous adaptons le contenu, la structure et le SEO local à votre métier — sites vitrines, e-commerce, applications métier, refontes.`,
    `Tarification transparente : forfait pour les PME (2 500-4 000 €), sur-devis pour les ETI (5 000-10 000 €+). Devis détaillé sous 24h, pas d'engagement, pas de surprise.`,
  ];
};

// ─── Why Trinity en région ───────────────────────────────────────────────

export const regionHubWhyChoose = (region: SeoRegion): string[] => [
  `Connaissance du tissu économique ${region.gentile} : ${region.topSectors.slice(0, 3).join(', ')}. Notre copywriting et notre SEO sont adaptés à la réalité régionale.`,
  `${regionCities(region).length} villes couvertes, depuis ${region.capital} jusqu'aux villes moyennes. Chaque ville a sa page dédiée optimisée SEO local.`,
  `Trois offres claires : Landing page (TPE/Startup), site PME (forfait), refonte ETI (sur-mesure). Vous savez ce que vous payez avant de signer.`,
  `Process formalisé, livraison rapide (10 jours pour PME, 4-6 sem. pour ETI), conformité RGAA / EAA / RGPD intégrée. Code et hébergement vous appartiennent.`,
];

// ─── FAQ région ──────────────────────────────────────────────────────────

export const regionHubFAQ = (
  region: SeoRegion,
): { question: string; answer: string }[] => [
  {
    question: `Trinity Studio intervient-elle dans toute la région ${region.name} ?`,
    answer: `Oui. Trinity Studio accompagne des PME et ETI dans les ${regionCities(region).length} principales villes ${region.gentile}, depuis ${region.capital} jusqu'aux villes moyennes. Process 100% en ligne (visio, partage d'écran), points en présentiel possibles sur les projets stratégiques.`,
  },
  {
    question: `Quels sont les secteurs forts en ${region.name} ?`,
    answer: `Les secteurs structurants en ${region.name} sont : ${region.topSectors.join(', ')}. Trinity Studio a une expertise sectorielle sur la majorité de ces verticales — copywriting, SEO et fonctionnalités métier adaptés.`,
  },
  {
    question: `Combien coûte un site web en ${region.name} ?`,
    answer: `Pour une PME ${region.gentile}, notre forfait standard est entre 2 500 € et 4 000 €. Pour une ETI, fourchette 5 000-10 000 €+ selon scope (intégration SI, conformité RGAA, multi-sites). Devis gratuit sous 24h.`,
  },
  {
    question: `Comment se positionner sur "agence web ${region.name}" sur Google ?`,
    answer: `Le SEO sur la requête « agence web ${region.name} » (et ses variantes) repose sur : (1) une page hub régionale dédiée (cette page), (2) un maillage interne vers les pages villes, (3) des références régionales valorisées, (4) un Schema Place + LocalBusiness adapté. Trinity Studio met en place ces 4 piliers pour ses clients.`,
  },
  {
    question: `Faut-il être ${region.gentile.toLowerCase()} pour travailler avec Trinity Studio ?`,
    answer: `Non. Trinity Studio est une agence française qui travaille à distance avec ses clients dans toute la France. Pour des projets stratégiques, des points en présentiel restent possibles selon votre besoin.`,
  },
];

// ─── Schemas ─────────────────────────────────────────────────────────────

export const regionHubServiceSchema = (region: SeoRegion) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${regionHubCanonical(region)}#service`,
  name: `Agence web ${region.name}`,
  description: regionHubMetaDescription(region),
  provider: { '@id': `${SITE_ORIGIN}/#organization` },
  areaServed: {
    '@type': 'AdministrativeArea',
    name: region.name,
    containsPlace: regionCities(region)
      .slice(0, 30)
      .map((c) => ({ '@type': 'City', name: c.name })),
  },
  serviceType: 'Web design and development agency',
});

export const regionHubFAQSchema = (region: SeoRegion) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${regionHubCanonical(region)}#faq`,
  mainEntity: regionHubFAQ(region).map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
});

export const regionHubBreadcrumbs = (region: SeoRegion) => [
  { name: 'Accueil', url: `${SITE_ORIGIN}/` },
  { name: 'Régions', url: `${SITE_ORIGIN}/services` },
  { name: region.name, url: regionHubCanonical(region) },
];

export const regionHubImageAlts = (region: SeoRegion) => ({
  hero: `Trinity Studio — agence web ${region.name}`,
  cities: `Villes ${region.gentile} couvertes par Trinity Studio`,
  sectors: `Secteurs forts en ${region.name}`,
});
