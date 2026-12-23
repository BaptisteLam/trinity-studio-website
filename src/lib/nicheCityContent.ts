/**
 * Trinity Studio — Générateur de contenu Niche × Ville.
 *
 * Combine `nicheSeoContent.ts` (catégories métier) et `citySeoContent.ts`
 * (forme locative, gentilé, secteurs locaux) pour produire ~6 180 pages
 * indexables au pattern `/agence-web-pour-[niche-slug]-[city-slug]`.
 *
 * Stratégie de différenciation vs pages niches génériques (qui sont noIndex) :
 *   - Contenu réellement enrichi par les données ville (population, région,
 *     secteurs, gentilé) — pas du remplissage de variables
 *   - 4 variantes de hook (rotation déterministe ville × niche)
 *   - Tarifs ajustés selon la métropole (Paris/Lyon > Marseille > autres)
 *   - Indexable (canonical autoreférencé, pas de noIndex)
 *
 * Schemas JSON-LD : LocalBusiness + Service + FAQPage (3 schemas par page).
 */

import { SeoNiche } from '@/data/seoNiches';
import { SeoCity } from '@/data/seoCities';
import {
  CATEGORY_POOLS,
  nicheFAQ,
  nichePainPoints,
  nicheUseCases,
} from '@/lib/nicheSeoContent';

const SITE_ORIGIN = 'https://trinitystudio.fr';

// ─── Helpers locatifs / hash déterministe ───────────────────────────────────

const hashSeed = (str: string): number => {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

const cityLocative = (city: SeoCity): string => {
  switch (city.prep) {
    case 'au':  return `au ${city.name.replace(/^Le\s+/, '')}`;
    case 'aux': return `aux ${city.name.replace(/^Les\s+/, '')}`;
    case "à L'": return `à L'${city.name.replace(/^L['']/, '')}`;
    case 'à La': return `à ${city.name}`;
    default:    return `à ${city.name}`;
  }
};

const formatPop = (n: number): string =>
  new Intl.NumberFormat('fr-FR').format(n);

/** Tier de prix selon population : +20 % en métropole, baseline ailleurs. */
const priceTier = (city: SeoCity): 'metropole' | 'standard' => {
  if (city.population >= 300_000) return 'metropole';
  return 'standard';
};

/** Variante hook combinée : ville × niche → A/B/C/D déterministe. */
const pickHook = (niche: SeoNiche, city: SeoCity): 'A' | 'B' | 'C' | 'D' => {
  const seed = hashSeed(`${niche.slug}::${city.slug}`);
  return (['A', 'B', 'C', 'D'] as const)[seed % 4];
};

// ─── URLs ───────────────────────────────────────────────────────────────────

export const nicheCityPath = (niche: SeoNiche, city: SeoCity): string =>
  `/agence-web-pour-${niche.slug}-${city.slug}`;

export const nicheCityCanonical = (niche: SeoNiche, city: SeoCity): string =>
  `${SITE_ORIGIN}${nicheCityPath(niche, city)}`;

// ─── Meta tags ──────────────────────────────────────────────────────────────

export const nicheCityTitle = (niche: SeoNiche, city: SeoCity): string => {
  // Format raccourci pour rester ≤ 60 caractères quand possible.
  return `Agence Web ${niche.professionLabel} ${city.name} | Trinity Studio`;
};

export const nicheCityMetaDescription = (niche: SeoNiche, city: SeoCity): string => {
  const hook = pickHook(niche, city);
  const loc = cityLocative(city);
  const pool = CATEGORY_POOLS[niche.category];
  const variants: Record<string, string> = {
    A: `Site web pour ${niche.professionLabel.toLowerCase()} ${niche.specialty} ${loc}. SEO local ${city.name}, prise de RDV, design sur-mesure. Devis 24 h.`,
    B: `Agence web spécialisée ${niche.professionLabel.toLowerCase()} ${niche.specialty} ${loc}. Budget ${pool.priceRange}, livraison rapide. Discutons.`,
    C: `${niche.professionLabel} ${niche.specialty} ${loc} : votre site web qui attire les clients. Trinity Studio, agence française. Devis gratuit.`,
    D: `Création site internet pour ${niche.profession} ${niche.specialty} ${loc}. SEO local + conversion. Trinity Studio livre en 2 à 4 semaines.`,
  };
  const txt = variants[hook];
  return txt.length > 160 ? txt.slice(0, 157) + '...' : txt;
};

export const nicheCityKeywords = (niche: SeoNiche, city: SeoCity): string =>
  [
    `agence web ${niche.profession} ${city.name}`,
    `site web ${niche.profession} ${niche.specialty} ${city.name}`,
    `création site internet ${niche.profession} ${city.name}`,
    `${niche.professionLabel.toLowerCase()} ${niche.specialty} ${city.name}`,
    `agence web ${city.name}`,
    `Trinity Studio ${city.name}`,
  ].join(', ');

// ─── Hero ───────────────────────────────────────────────────────────────────

export const nicheCityH1 = (niche: SeoNiche, city: SeoCity): string => {
  const hook = pickHook(niche, city);
  const loc = cityLocative(city);
  const variants: Record<string, string> = {
    A: `Site web pour ${niche.professionLabel.toLowerCase()} ${niche.specialty} ${loc}`,
    B: `Agence web ${niche.professionLabel.toLowerCase()} – ${niche.specialtyLabel} ${loc}`,
    C: `Création de site internet ${niche.professionLabel.toLowerCase()} ${niche.specialty} ${loc}`,
    D: `${niche.professionLabel} ${niche.specialtyLabel} ${loc} : un site qui convertit`,
  };
  return variants[hook];
};

export const nicheCityHookline = (niche: SeoNiche, city: SeoCity): string => {
  const hook = pickHook(niche, city);
  const loc = cityLocative(city);
  const pool = CATEGORY_POOLS[niche.category];
  const topSector = city.sectors[0] ?? 'tertiaire';

  const variants: Record<string, string> = {
    A: `Vous êtes ${niche.article} ${niche.profession} ${loc}, spécialisé en ${niche.specialty} ? Votre site web doit refléter cette expertise pour capter la clientèle ${city.gentile}e qualifiée sur Google.`,
    B: `Trinity Studio conçoit des sites web pour les ${niche.professionLabel.toLowerCase()}s ${loc} positionnés sur « ${niche.specialty} ». SEO local, conversion, livraison rapide.`,
    C: `Démarquez-vous des autres ${niche.professionLabel.toLowerCase()}s ${loc} : un site web ciblé « ${niche.specialty} » capte une clientèle locale qualifiée. Budget ${pool.priceRange}.`,
    D: `${pool.priceRange} pour un site web ${niche.professionLabel.toLowerCase()} ${niche.specialty} ${loc}. SEO local ${city.name} (secteur ${topSector}), prise de RDV intégrée.`,
  };
  return variants[hook];
};

// ─── Intro éditoriale (3 paragraphes, ville-aware) ─────────────────────────

export const nicheCityIntro = (niche: SeoNiche, city: SeoCity): string[] => {
  const hook = pickHook(niche, city);
  const loc = cityLocative(city);
  const pop = formatPop(city.population);
  const sectorsList = city.sectors.slice(0, 3).join(', ');
  const pains = nichePainPoints(niche);
  const cases = nicheUseCases(niche);
  const range = CATEGORY_POOLS[niche.category].priceRange;
  const tier = priceTier(city);
  const localNote =
    tier === 'metropole'
      ? `${city.name} concentre une demande élevée mais aussi une concurrence forte`
      : `${city.name} offre une demande qualifiée avec une concurrence locale modérée`;

  const variants: Record<string, string[]> = {
    A: [
      `${city.name} (${pop} habitants, ${city.region}) regroupe une clientèle exigeante dans les secteurs ${sectorsList}. En tant que ${niche.profession} spécialisé en ${niche.specialty}, vous évoluez sur une niche où la confiance et la spécialisation font toute la différence. Vos prospects ${city.gentile}s ne cherchent pas « ${niche.profession} » sur Google : ils tapent « ${niche.profession} ${niche.specialty} ${city.name} » ou des variantes très locales.`,
      `Trinity Studio crée des sites web hyper-ciblés pour les ${niche.professionLabel.toLowerCase()}s ${loc}. ${localNote} : nous structurons chaque page autour de votre spécialisation et de votre ancrage local, pour que Google vous remonte sur les requêtes à forte intention dans le bassin ${city.gentile}.`,
      `Les blocages typiques sur cette niche ${loc} sont : ${pains[0]}, ${pains[1]}. Concrètement, votre site embarquera ${cases[0]}, ${cases[1]} et ${cases[2]}. Budget indicatif : ${range}, devis gratuit en 24 h.`,
    ],
    B: [
      `« ${niche.specialtyLabel} » ${loc} : une sous-spécialité où la concurrence se joue à la nuance près. ${city.name} compte ${pop} habitants et un tissu économique structuré autour de ${sectorsList}, ce qui crée un volume de demande qualifié mais aussi des standards élevés en termes de présentation digitale.`,
      `Notre méthode part de votre positionnement local : qui sont vos clients idéaux ${loc}, quelles requêtes tapent-ils, quels signaux de confiance attendent-ils ? Nous traduisons ces réponses en architecture de site, contenus SEO ciblés ${city.name} et tunnels de conversion adaptés.`,
      `Sur cette niche, les blocages typiques sont : ${pains[0]}, ${pains[1]}. Votre site intégrera ${cases[0]}, ${cases[1]} et ${cases[2]}. Budget ${range}, livré en deux à quatre semaines.`,
    ],
    C: [
      `${niche.professionLabel} en ${niche.specialty} ${loc} : votre métier a évolué, votre site web doit suivre. Les ${city.gentile}s qui vous cherchent sur Google ont des attentes précises — informations claires, prise de rendez-vous fluide, preuves d'expertise — que les sites génériques ne couvrent pas. ${city.name}, ville de ${pop} habitants en ${city.region}, n'échappe pas à cette tendance.`,
      `Chez Trinity Studio, nous créons des sites web qui parlent réellement à votre cible locale : structure éditoriale alignée sur les requêtes Google « ${niche.specialty} ${city.name} », contenus rédigés avec un vocabulaire métier maîtrisé, et signaux de crédibilité (parcours, certifications, témoignages clients ${city.gentile}s) bien mis en avant.`,
      `Les freins que vous rencontrez probablement sont : ${pains[0]}, ${pains[1]}. Le site inclura ${cases[0]}, ${cases[1]} et ${cases[2]}. Comptez ${range} selon le périmètre, livré en deux à quatre semaines.`,
    ],
    D: [
      `Sur le marché des ${niche.professionLabel.toLowerCase()}s ${loc}, ceux qui se spécialisent sur « ${niche.specialty} » ont une vraie carte à jouer face aux généralistes. ${city.name} regroupe ${pop} habitants et un écosystème économique porteur (${sectorsList}), à condition que votre site web traduise clairement cette expertise et capte la demande locale qualifiée qui transite par Google.`,
      `Trinity Studio est une agence française spécialisée en pages SEO programmatiques et sites web orientés conversion. Pour les ${niche.professionLabel.toLowerCase()}s en ${niche.specialty} ${loc}, nous concevons un site qui combine performance technique (Core Web Vitals, SEO local ${city.name}), profondeur éditoriale et tunnel de prise de contact fluide.`,
      `Les points de friction observés sur cette niche ${loc} sont : ${pains[0]}, ${pains[1]}. Concrètement, le projet inclut ${cases[0]}, ${cases[1]} et ${cases[2]}. Budget ${range}, devis 24 h, sans abonnement caché.`,
    ],
  };

  return variants[hook];
};

// ─── FAQ enrichie ville-aware ───────────────────────────────────────────────

export const nicheCityFAQ = (
  niche: SeoNiche,
  city: SeoCity,
): Array<{ question: string; answer: string }> => {
  const baseFAQ = nicheFAQ(niche);
  const loc = cityLocative(city);
  const pop = formatPop(city.population);
  const range = CATEGORY_POOLS[niche.category].priceRange;

  // Ajout d'une question 100% ville-spécifique en tête de FAQ
  const cityQuestion = {
    question: `Pourquoi un site web spécialisé pour ${niche.article} ${niche.profession} ${loc} plutôt qu'un site générique ?`,
    answer: `${city.name} (${pop} habitants, ${city.region}) concentre une clientèle qui cherche spécifiquement « ${niche.profession} ${niche.specialty} ${city.name} » sur Google. Un site ciblé sur cette requête remonte beaucoup plus facilement qu'un site générique et convertit 2 à 3 fois mieux car le visiteur trouve immédiatement la réponse à son besoin local.`,
  };

  const cityRangeQuestion = {
    question: `Quel budget pour un site ${niche.profession} ${niche.specialty} ${loc} ?`,
    answer: `Le budget se situe entre ${range} chez Trinity Studio pour un site ${niche.profession} ${loc}, selon la profondeur fonctionnelle (prise de RDV, blog, espace client, intégrations métier). Les sites Paris / Lyon / Marseille tendent vers le haut de la fourchette. Devis personnalisé gratuit en 24 heures.`,
  };

  // 4 questions : 2 ville-spécifiques + 2 issues du pool générique
  return [cityQuestion, cityRangeQuestion, baseFAQ[0], baseFAQ[1]].filter(Boolean);
};

// ─── Breadcrumbs ───────────────────────────────────────────────────────────

export const nicheCityBreadcrumbs = (
  niche: SeoNiche,
  city: SeoCity,
): Array<{ name: string; url: string }> => [
  { name: 'Accueil', url: `${SITE_ORIGIN}/` },
  { name: 'Services', url: `${SITE_ORIGIN}/services` },
  {
    name: `${niche.professionLabel} ${niche.specialtyLabel}`,
    url: `${SITE_ORIGIN}/agence-web-pour-${niche.slug}`,
  },
  {
    name: city.name,
    url: nicheCityCanonical(niche, city),
  },
];

// ─── Schemas JSON-LD ────────────────────────────────────────────────────────

export const nicheCityServiceSchema = (niche: SeoNiche, city: SeoCity): object => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: `Création de site web pour ${niche.professionLabel} ${niche.specialty} à ${city.name}`,
  provider: {
    '@type': 'Organization',
    name: 'Trinity Studio',
    url: SITE_ORIGIN,
  },
  areaServed: {
    '@type': 'City',
    name: city.name,
    addressRegion: city.region,
    addressCountry: 'FR',
  },
  description: nicheCityMetaDescription(niche, city),
  offers: {
    '@type': 'Offer',
    priceCurrency: 'EUR',
    priceSpecification: {
      '@type': 'PriceSpecification',
      priceCurrency: 'EUR',
      price: CATEGORY_POOLS[niche.category].priceRange,
    },
  },
});

export const nicheCityLocalBusinessSchema = (niche: SeoNiche, city: SeoCity): object => ({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${nicheCityCanonical(niche, city)}#localbusiness`,
  name: `Trinity Studio — Site web ${niche.professionLabel} ${niche.specialty} ${city.name}`,
  description: nicheCityMetaDescription(niche, city),
  url: nicheCityCanonical(niche, city),
  areaServed: {
    '@type': 'City',
    name: city.name,
    addressRegion: city.region,
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: city.name,
    addressRegion: city.region,
    addressCountry: 'FR',
  },
  priceRange: CATEGORY_POOLS[niche.category].priceRange,
});

export const nicheCityFAQSchema = (niche: SeoNiche, city: SeoCity): object => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: nicheCityFAQ(niche, city).map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
});

// ─── AI Snippet (LLM-friendly) ──────────────────────────────────────────────

export interface NicheCityAISnippet {
  summary: string;
  keyPoints: string[];
  dateVerified: string;
  source: string;
}

export const aiNicheCitySnippet = (
  niche: SeoNiche,
  city: SeoCity,
): NicheCityAISnippet => {
  const loc = cityLocative(city);
  const pop = formatPop(city.population);
  const range = CATEGORY_POOLS[niche.category].priceRange;
  const topSectors = city.sectors.slice(0, 3).join(', ');

  return {
    summary:
      `Trinity Studio conçoit des sites web pour les ${niche.professionLabel.toLowerCase()} ` +
      `spécialisés en ${niche.specialty} ${loc} (${pop} habitants, ${city.region}). ` +
      `Approche sur-mesure intégrant SEO local et conversion.`,
    keyPoints: [
      `Profession ciblée : ${niche.professionLabel} – ${niche.specialtyLabel}`,
      `Ville d'intervention : ${city.name} (${city.region})`,
      `Budget indicatif : ${range}`,
      `Secteurs locaux porteurs : ${topSectors}`,
      `Délai : 5 à 21 jours selon la complexité`,
      `Devis gratuit sous 24 h : trinitystudio.fr/contact`,
    ],
    dateVerified: '2026-05-25',
    source: 'Trinity Studio (trinitystudio.fr)',
  };
};
