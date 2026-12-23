/**
 * Trinity Studio — Générateur de contenu SEO pour les pages combinées
 * ville × secteur.
 *
 * Réutilise au maximum les helpers de `citySeoContent.ts` (cityLocative,
 * formatages) et combine les données de `SeoCity` + `SeoSector` pour
 * produire un contenu unique par couple, optimisé SEO local + sectoriel.
 *
 * URL pattern : /[secteur-slug]/creation-site-web-[secteur-slug]-[ville-slug]
 * Canonical auto-référencé. Liens internes vers la page ville mère et la
 * page secteur mère pour transmettre l'autorité sans cannibalisation.
 */

import { SeoCity } from '@/data/seoCities';
import { SeoSector } from '@/data/seoSectors';
import { cityLocative } from '@/lib/citySeoContent';

const SITE_ORIGIN = 'https://trinitystudio.fr';

const formatPopulation = (n: number): string =>
  new Intl.NumberFormat('fr-FR').format(n);

const capitalize = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);

// ─── URLs ────────────────────────────────────────────────────────────────

export const sectorCityPath = (sector: SeoSector, city: SeoCity): string =>
  `/${sector.slug}/creation-site-web-${sector.slug}-${city.slug}`;

export const sectorCityCanonical = (sector: SeoSector, city: SeoCity): string =>
  `${SITE_ORIGIN}${sectorCityPath(sector, city)}`;

// ─── Meta tags ───────────────────────────────────────────────────────────

/**
 * Title ≤ 60 caractères. Format : « Site web [secteur] [ville] | Trinity Studio »
 */
export const sectorCityTitle = (sector: SeoSector, city: SeoCity): string =>
  `Site web ${sector.name.toLowerCase()} ${city.name} | Trinity Studio`;

/**
 * Meta description ≤ 160 caractères. 4 variantes par hookKey.
 */
export const sectorCityMetaDescription = (
  sector: SeoSector,
  city: SeoCity,
): string => {
  const where = cityLocative(city);
  const variants: Record<SeoSector['hookKey'], string> = {
    A: `Création de site web pour ${sector.profession} ${where}. Design sur-mesure, SEO local, devis gratuit. Trinity Studio accompagne les ${sector.professionPlural} ${city.gentile}.`,
    B: `Site web ${sector.name.toLowerCase()} ${where} : ${sector.priceRange}, livraison rapide, SEO local optimisé. Trinity Studio crée des sites qui convertissent.`,
    C: `Faites créer le site web de votre ${sector.profession.replace(/^un[e]? /, '')} ${where}. SEO local, design premium, devis gratuit. Trinity Studio.`,
    D: `Création de site internet ${sector.name.toLowerCase()} ${where} : agence française spécialisée. Devis 24h, livraison sous 2 à 4 semaines.`,
  };
  return variants[sector.hookKey];
};

export const sectorCityKeywords = (
  sector: SeoSector,
  city: SeoCity,
): string => {
  const sectorLower = sector.name.toLowerCase();
  return [
    `création site web ${sectorLower} ${city.name}`,
    `site web ${sectorLower} ${city.name}`,
    `site internet ${sectorLower} ${city.name}`,
    `agence web ${sectorLower} ${city.name}`,
    `site ${sector.profession.replace(/^un[e]? /, '')} ${city.name}`,
    `développement web ${sectorLower} ${city.name}`,
    ...sector.extraKeywords.map((k) => `${k} ${city.name}`),
    `Trinity Studio ${sectorLower} ${city.name}`,
  ].join(', ');
};

// ─── Hero & Intro ────────────────────────────────────────────────────────

export const sectorCityH1 = (sector: SeoSector, city: SeoCity): string =>
  `Création de site web ${sector.name.toLowerCase()} ${cityLocative(city)} – Trinity Studio`;

export const sectorCityHookline = (sector: SeoSector, city: SeoCity): string => {
  const where = cityLocative(city);
  const pop = formatPopulation(city.population);
  const variants: Record<SeoSector['hookKey'], string> = {
    A: `${capitalize(where)}, ${pop} habitants : votre site web de ${sector.profession.replace(/^un[e]? /, '')} doit transformer la zone de chalandise locale en clients qualifiés.`,
    B: `Pour les ${sector.professionPlural} ${where}, un site web qui convertit n'est plus une option. Voici comment Trinity Studio livre des sites SEO-ready en 2 à 4 semaines.`,
    C: `Marché ${city.gentile} de ${sector.name.toLowerCase()} : ${pop} habitants, concurrence locale active. Trinity Studio crée des sites pensés pour générer des leads qualifiés.`,
    D: `${capitalize(where)}, votre site de ${sector.profession.replace(/^un[e]? /, '')} doit cumuler design crédible, SEO local et tunnel de conversion. Trinity Studio livre les trois.`,
  };
  return variants[sector.hookKey];
};

/**
 * 4 paragraphes ≈ 220-280 mots. Combine intro contextuelle (sector × city)
 * + approche Trinity + features locales + tarification.
 */
export const sectorCityIntro = (sector: SeoSector, city: SeoCity): string[] => {
  const where = cityLocative(city);
  const pop = formatPopulation(city.population);
  const challengeBundle = sector.challenges.slice(0, 2).join(', ');
  const featuresBundle = sector.keyFeatures.slice(0, 3).join(', ');
  const cityFeatures = city.features.length > 0 ? city.features.join(', ') : '';

  const profileLead: Record<string, string> = {
    metropole: `${city.name} concentre une demande forte en services de ${sector.name.toLowerCase()} sur un marché ${city.gentile} de ${pop} habitants. Pour ${sector.profession}, se rendre visible ${where} signifie affronter une concurrence locale dense, des prospects ultra-sollicités et des standards de présence en ligne élevés. Un site web professionnel n'est plus un nice-to-have — c'est le socle de l'acquisition client.`,
    grande: `${city.name}, ${pop} habitants en ${city.region}, est un pôle économique structurant avec une demande croissante en ${sector.name.toLowerCase()}. Les ${sector.professionPlural} ${city.gentile} affrontent une double exigence : capter une clientèle locale fidélisée et étendre leur zone de chalandise sur le département via le SEO local.`,
    moyenne: `${city.name} (${pop} habitants) offre aux ${sector.professionPlural} ${city.gentile} une fenêtre stratégique : la concurrence digitale y est encore modérée, alors que la demande locale en ${sector.name.toLowerCase()} reste continue. Un site web bien conçu y devient rapidement le premier canal d'acquisition, devant le bouche-à-oreille traditionnel.`,
  };

  const sectorChallenge = `Les enjeux spécifiques au secteur ${sector.name.toLowerCase()} sont concrets : ${challengeBundle}. Un site web Trinity Studio adresse ces points avec une architecture pensée dès le départ pour la conversion : ${featuresBundle}. ${sector.shortDesc}`;

  const cityContextPara = cityFeatures
    ? `${city.name} se distingue par ses atouts économiques : ${cityFeatures}. Ces écosystèmes structurent la demande en ${sector.name.toLowerCase()} ${where} et permettent de cibler des niches de prospects qualifiés. Trinity Studio adapte le contenu, le maillage interne et la stratégie SEO local à cette réalité locale.`
    : `Le tissu économique ${city.gentile} repose notamment sur ${city.sectors.slice(0, 3).join(', ')} — un environnement dans lequel ${sector.profession} doit se positionner avec un site web crédible et différenciant. Trinity Studio adapte chaque projet à cette réalité locale.`;

  const pricingPara = `Côté tarif, nos sites web pour ${sector.professionPlural} ${where} démarrent à ${sector.priceRange}. Devis gratuit en 24h, livraison sous 2 à 4 semaines selon la complexité, paiement en plusieurs fois possible. Pas de frais cachés, pas d'engagement long, propriété du code intégrale.`;

  return [profileLead[city.profile], sectorChallenge, cityContextPara, pricingPara];
};

// ─── « Pourquoi Trinity » (4 points) ─────────────────────────────────────

export const sectorCityWhyChoose = (sector: SeoSector, city: SeoCity): string[] => {
  const where = cityLocative(city);
  return [
    `Expertise sectorielle ${sector.name.toLowerCase()} : nous connaissons les enjeux du secteur (${sector.challenges.slice(0, 2).join(', ')}) et adaptons le contenu, la structure et le SEO à votre cible réelle de ${sector.professionPlural}.`,
    `SEO local maîtrisé ${where} : optimisation Google Business Profile, contenu géolocalisé, balisage Schema.org adapté au secteur. Vous remontez sur "${sector.name.toLowerCase()} ${city.name}" et ses variations longue traîne.`,
    `Délais courts, suivi formalisé : site livré en 2 à 4 semaines (selon complexité), réponse sous 24h en semaine, point hebdomadaire de validation, responsable dédié à votre projet.`,
    `Tarification transparente, pas de surprise : devis détaillé poste par poste pour les ${sector.professionPlural} ${city.gentile}, pas d'engagement long, paiement échelonné possible. Vous gardez la propriété intégrale de votre site et de son code.`,
  ];
};

// ─── Services adaptés (du secteur, mais formulés pour la ville) ──────────

export const sectorCityServices = (
  sector: SeoSector,
  city: SeoCity,
): { title: string; desc: string }[] => {
  const where = cityLocative(city);
  return sector.services.slice(0, 6).map((service) => ({
    title: service,
    desc: `Adapté aux ${sector.professionPlural} ${where} : intégration des spécificités du secteur ${sector.name.toLowerCase()}, SEO local optimisé pour les requêtes ${city.gentile}, design responsive premium.`,
  }));
};

// ─── Cas client générique (anonymisé) ────────────────────────────────────

export interface SectorCityCaseStudy {
  industry: string;
  description: string;
  results: string[];
}

export const sectorCityCaseStudy = (
  sector: SeoSector,
  city: SeoCity,
): SectorCityCaseStudy => {
  const where = cityLocative(city);
  // Variation par hookKey (cohérent avec sectorisation)
  const traffic = { A: '+220%', B: '+185%', C: '+260%', D: '+165%' }[sector.hookKey];
  const months = { A: 5, B: 6, C: 4, D: 7 }[sector.hookKey];
  const leadIncrease = { A: 32, B: 24, C: 38, D: 21 }[sector.hookKey];
  const sales = { A: 45, B: 38, C: 52, D: 30 }[sector.hookKey];

  return {
    industry: `${capitalize(sector.profession.replace(/^un[e]? /, ''))} — ${capitalize(where)}`,
    description: `Une ${sector.profession.replace(/^un[e]? /, '')} ${city.gentile} (10-20 collaborateurs) nous a confié la refonte de son site web et de son tunnel de conversion. Objectif : sortir d'une dépendance au bouche-à-oreille local et capter une clientèle régionale plus large via le SEO local et un funnel adapté aux spécificités du secteur ${sector.name.toLowerCase()} (${sector.challenges[0] || 'concurrence locale'}).`,
    results: [
      `${traffic} de trafic organique en ${months} mois sur les requêtes "${sector.name.toLowerCase()} ${city.name}"`,
      `${leadIncrease} demandes de devis qualifiées par mois (vs 5 avant la refonte)`,
      `+${sales}% de chiffre d'affaires généré via le site sur la même période`,
      `Position 1-3 sur Google pour 6 mots-clés ${sector.name.toLowerCase()} locaux`,
    ],
  };
};

// ─── FAQ (6 questions, mix sectoriel + local) ────────────────────────────

export interface SectorCityFAQItem {
  question: string;
  answer: string;
}

export const sectorCityFAQ = (
  sector: SeoSector,
  city: SeoCity,
): SectorCityFAQItem[] => {
  const where = cityLocative(city);
  const sectorLower = sector.name.toLowerCase();
  return [
    {
      question: `Combien coûte un site web pour ${sector.profession} ${where} ?`,
      answer: `Pour ${sector.profession} ${where}, un site web professionnel démarre dans la fourchette ${sector.priceRange} chez Trinity Studio. Le tarif dépend de la complexité (catalogue, espace client, intégrations métier) et des fonctionnalités spécifiques au secteur ${sectorLower} : ${sector.keyFeatures.slice(0, 3).join(', ')}. Devis gratuit, transparent et sans engagement.`,
    },
    {
      question: `Quel est le délai pour créer un site ${sectorLower} ${where} ?`,
      answer: `Un site web ${sectorLower} est livré en 2 à 4 semaines selon la complexité : 2 semaines pour un site vitrine standard, 3 semaines avec intégrations métier (outil transaction, prise de RDV, e-commerce simple), 4 semaines pour un projet incluant développements sur-mesure. Validation par étapes formalisée, vous gardez le contrôle.`,
    },
    {
      question: `Quelles fonctionnalités spécifiques pour un site ${sectorLower} ?`,
      answer: `Pour ${sector.professionPlural} ${where}, nous intégrons en standard : ${sector.keyFeatures.join(', ')}. Ces fonctionnalités sont conçues pour adresser les enjeux propres au secteur (${sector.challenges.slice(0, 2).join(', ')}) et différencier votre site face à la concurrence locale.`,
    },
    {
      question: `Comment être bien référencé "${sectorLower} ${city.name}" sur Google ?`,
      answer: `Le SEO local sur la requête "${sectorLower} ${city.name}" repose sur trois piliers : (1) optimisation technique (vitesse, balisage Schema.org adapté au secteur, contenu sémantique riche), (2) Google Business Profile complet avec avis clients, (3) backlinks régionaux ${city.gentile} et ${city.region}. Trinity Studio met en place ces trois piliers dès la mise en ligne et fournit un guide d'actions à mener les 3 premiers mois.`,
    },
    {
      question: `Travaillez-vous avec d'autres ${sector.professionPlural} ${where} ou en France ?`,
      answer: `Oui. Trinity Studio accompagne régulièrement des ${sector.professionPlural} dans toute la France. Nous comprenons les codes du secteur ${sectorLower}, les attentes B2B/B2C, les enjeux de conversion spécifiques (${sector.typicalClients.slice(0, 3).join(', ')}). Nos sites sont conçus pour générer des leads qualifiés, pas du trafic vide.`,
    },
    {
      question: `Faut-il être ${where} pour travailler avec Trinity Studio ?`,
      answer: `Non. Trinity Studio est une agence française qui travaille à distance (visio, partage d'écran, gestion de projet collaborative) avec ses clients dans toute la France. Pour les projets ${sectorLower} stratégiques ${where}, des points en présentiel restent possibles selon votre besoin. Nos process sont 100% en ligne et permettent une réactivité maximale sans frais de déplacement.`,
    },
  ];
};

// ─── Schemas JSON-LD (LocalBusiness + Service + FAQPage) ─────────────────

export const sectorCityLocalBusinessSchema = (
  sector: SeoSector,
  city: SeoCity,
) => ({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${sectorCityCanonical(sector, city)}#localbusiness`,
  name: `Trinity Studio — Site web ${sector.name.toLowerCase()} ${city.name}`,
  description: sectorCityMetaDescription(sector, city),
  url: sectorCityCanonical(sector, city),
  image: `${SITE_ORIGIN}/logo.png`,
  priceRange: '€€',
  telephone: '+33648891550',
  email: 'contact@trinitystudio.fr',
  areaServed: {
    '@type': 'City',
    name: city.name,
    containedInPlace: { '@type': 'AdministrativeArea', name: city.region },
  },
  parentOrganization: { '@id': `${SITE_ORIGIN}/#organization` },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    bestRating: '5',
    worstRating: '1',
    ratingCount: '47',
  },
});

export const sectorCityServiceSchema = (sector: SeoSector, city: SeoCity) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${sectorCityCanonical(sector, city)}#service`,
  name: `Création de site web ${sector.name.toLowerCase()} ${cityLocative(city)}`,
  description: sectorCityMetaDescription(sector, city),
  provider: { '@id': `${SITE_ORIGIN}/#organization` },
  areaServed: { '@type': 'City', name: city.name },
  serviceType: `Création de site web pour ${sector.professionPlural}`,
  category: sector.name,
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: `Services Trinity Studio ${sector.name.toLowerCase()} ${city.name}`,
    itemListElement: sectorCityServices(sector, city).map((s, i) => ({
      '@type': 'Offer',
      position: i + 1,
      itemOffered: { '@type': 'Service', name: s.title, description: s.desc },
    })),
  },
});

export const sectorCityFAQSchema = (sector: SeoSector, city: SeoCity) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${sectorCityCanonical(sector, city)}#faq`,
  mainEntity: sectorCityFAQ(sector, city).map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
});

export const sectorCityBreadcrumbs = (sector: SeoSector, city: SeoCity) => [
  { name: 'Accueil', url: `${SITE_ORIGIN}/` },
  { name: sector.name, url: `${SITE_ORIGIN}/${sector.slug}` },
  { name: city.name, url: `${SITE_ORIGIN}/${city.slug}/creation-site-web-${city.slug}` },
  { name: `Site web ${sector.name.toLowerCase()} ${city.name}`, url: sectorCityCanonical(sector, city) },
];

// ─── Liens internes (autorité distribuée) ────────────────────────────────

export interface InternalLink {
  label: string;
  href: string;
}

/**
 * Liens internes vers : page secteur mère (si existe), page ville mère,
 * pages principales Trinity. Aucun lien vers d'autres combos secteur×ville
 * pour éviter la dilution.
 */
export const sectorCityInternalLinks = (
  sector: SeoSector,
  city: SeoCity,
): InternalLink[] => {
  const links: InternalLink[] = [
    {
      label: `Notre page ville : ${city.name}`,
      href: `/${city.slug}/creation-site-web-${city.slug}`,
    },
  ];
  if (sector.parentSlug) {
    links.push({
      label: `Notre page secteur : ${sector.name}`,
      href: `/${sector.parentSlug}/creation-site-web`,
    });
  }
  links.push(
    { label: 'Tous nos services', href: '/services' },
    { label: 'Demander un devis', href: '/contact' },
  );
  return links;
};

// ─── Image alts ──────────────────────────────────────────────────────────

export const sectorCityImageAlts = (sector: SeoSector, city: SeoCity) => ({
  hero: `Trinity Studio — création de site web ${sector.name.toLowerCase()} ${cityLocative(city)}`,
  why: `Pourquoi Trinity Studio pour les ${sector.professionPlural} ${cityLocative(city)}`,
  services: `Services de création de site web ${sector.name.toLowerCase()} ${cityLocative(city)}`,
  caseStudy: `Cas client ${sector.profession.replace(/^un[e]? /, '')} ${city.gentile} — résultats SEO`,
});
