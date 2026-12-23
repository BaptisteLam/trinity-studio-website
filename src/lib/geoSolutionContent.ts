/**
 * Trinity Studio — Contenu LOCALISÉ des pages /solutions/ pour les marchés
 * francophones internationaux (Suisse, Belgique, Québec).
 *
 * Module ISOLÉ : il produit le même `SolutionPageContent` que le moteur France
 * (rendu par <SolutionLandingPage />) mais adapte devise, conformité,
 * hébergement et formulation au marché — sans toucher au moteur FR (15k pages).
 * Réutilise les briques communes exportées par enterpriseSolutionContent.ts.
 *
 * URL : /solutions/[solution]-[pays]   (hub national, ex. -suisse)
 *       /solutions/[solution]-[ville]  (ville francophone, ex. -geneve)
 */
import pillarData from '@/data/programmatic/pillarData.json';
import type { PillarData } from '@/lib/enterpriseSolutionContent';
import { EnterpriseSolution } from '@/data/seoEnterpriseSolutions';
import { GeoMarket, GeoCity } from '@/data/seoGeoMarkets';
import {
  SolutionPageContent,
  buildComparison,
  buildMethodology,
  faqSchema,
  howToSchema,
  authorSchema,
  parsePriceRange,
  SOLUTION_CLUSTER,
  SOLUTION_REAL_CASE,
  SOLUTIONS_UPDATED_LABEL,
} from './enterpriseSolutionContent';

const ORIGIN = 'https://trinitystudio.fr';
const cap = (s: string): string => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
const nf = new Intl.NumberFormat('fr-FR');

/** Reformate la fourchette EUR dans la devise du marché (arrondi au millier). */
export function formatGeoPrice(range: string, market: GeoMarket): string {
  const pr = parsePriceRange(range);
  if (!pr) return range;
  const conv = (n: number) => Math.round((n * market.priceFactor) / 1000) * 1000;
  const lo = nf.format(conv(pr.min));
  const hi = nf.format(conv(pr.max));
  return market.currency === '€'
    ? `${lo} € – ${hi} €`
    : `${lo} – ${hi} ${market.currency}`;
}

export function geoSolutionPath(
  s: EnterpriseSolution,
  market: GeoMarket,
  city?: GeoCity,
): string {
  return city ? `/solutions/${s.slug}-${city.slug}` : `/solutions/${s.slug}-${market.slug}`;
}

/**
 * Construit le contenu localisé d'une page solution × (pays | ville franco.).
 * Pages « money » géo → niveau pilier (comparatif, méthodo, cluster, E-E-A-T).
 */
export function buildGeoSolutionContent(
  s: EnterpriseSolution,
  market: GeoMarket,
  city?: GeoCity,
): SolutionPageContent {
  const where = city ? city.locative : market.locative; // « à Genève » / « en Suisse »
  const place = city ? city.name : market.name;
  const path = geoSolutionPath(s, market, city);
  const canonical = `${ORIGIN}${path}`;
  const price = formatGeoPrice(s.priceRange, market);
  const sl = s.shortName.toLowerCase();

  const h1 = `${s.h1Base} ${where}`;
  const title = `${s.titleBase} ${place} | Trinity Studio`;
  const eyebrow = `${s.shortName} · ${place}`;

  const description = `${s.h1Base} ${where} pour les PME et ETI ${market.demonym} : ${price}, livraison ${s.duration}. ${cap(market.hosting)}, conformité ${market.compliance}. Code source livré.`;

  const keywords = [
    ...new Set([
      `${sl} ${place.toLowerCase()}`,
      `${s.titleBase.toLowerCase()} ${place.toLowerCase()}`,
      `développement sur-mesure ${market.demonym.replace(/s$/, '')}`,
      ...s.extraKeywords.map((k) => `${k} ${place.toLowerCase()}`),
      'Trinity Studio',
    ]),
  ].join(', ');

  const hookline = `${s.tagline} Pour les PME et ETI ${market.demonym} (${market.region}).`;

  const intro = [
    `Trinity Studio conçoit des projets ${sl} sur-mesure pour les entreprises ${market.demonym}${city ? `, ${where}` : ''}. Plutôt qu'un outil SaaS standard auquel vous adaptez votre organisation, vous obtenez un outil qui épouse vos process — et dont vous possédez le code et les données.`,
    `Nous travaillons avec les PME et ETI de ${market.region} à distance et sur site selon le projet : le développement sur-mesure se pilote très bien en remote, avec des démos régulières et un interlocuteur unique. Budget indicatif ${price}, livraison en ${s.duration}.`,
    `Côté données, nous adaptons l'hébergement et la conformité à votre marché : ${market.hosting}, dans le respect de ${market.compliance}. Stack moderne (React/Next.js, PostgreSQL), intégration à votre SI (ERP, CRM, SSO) et transfert de compétences inclus.`,
  ];

  const pills: { label: string; value: string }[] = [
    { label: 'Budget', value: price },
    { label: 'Délai', value: s.duration },
    { label: 'Cible', value: `PME & ETI ${market.demonym}` },
    { label: 'Marché', value: city ? `${place}, ${market.region}` : market.region },
  ];

  const approachHeading = `Notre approche ${sl} ${where}`;
  const approach = s.pillars.map((p) => cap(p));

  const featuresHeading = `Fonctionnalités ${sl}`;
  const features = s.features.slice(0, 6).map((f) => ({
    title: f,
    desc: `Inclus dans nos projets ${sl} ${where} : ${market.hosting}, conformité ${market.compliance}, accompagnement et transfert de compétences.`,
  }));

  const caseStudy = {
    industry: `${s.shortName} — ${cap(where)}`,
    description: s.caseDescription,
    results: (pillarData as Record<string, PillarData | undefined>)[s.slug]?.successMetrics ?? [],
  };

  const faq = [
    {
      question: `Intervenez-vous ${where} ?`,
      answer: `Oui. Nous accompagnons les PME et ETI ${market.demonym} (${market.region}) à distance et sur site selon le projet. Le développement sur-mesure se pilote très bien en remote, avec des points réguliers et des livraisons par sprints.`,
    },
    {
      question: `Combien coûte un projet ${sl} ${where} ?`,
      answer: `Comptez ${price} selon le périmètre, pour une livraison en ${s.duration}. Le budget exact est défini lors d'un cadrage gratuit. Devis détaillé sous 24h.`,
    },
    {
      question: `Où sont hébergées les données ?`,
      answer: `${cap(market.hosting)}, dans le respect de ${market.compliance}. Nous adaptons l'hébergement à vos exigences de souveraineté et de conformité.`,
    },
    {
      question: `Facturez-vous en ${market.currency === '€' ? 'euros' : market.currency} ?`,
      answer:
        market.currency === '€'
          ? `Oui, la facturation se fait en euros. Les montants indiqués sont des fourchettes indicatives, précisées au devis.`
          : `Oui, nous pouvons facturer en ${market.currency}. Les montants indiqués sont des fourchettes indicatives (converties depuis l'euro) précisées au devis.`,
    },
    {
      question: `À qui appartient le code source ?`,
      answer: `À vous. Le code vous est livré, sans dépendance à un éditeur. Vous pouvez le faire évoluer en interne ou nous confier la maintenance (TMA).`,
    },
  ];

  // Maillage : pilier national FR de la solution + hub pays + autres villes du marché.
  const internalLinks: { label: string; href: string }[] = [];
  if (city) {
    internalLinks.push({ label: `${s.shortName} ${market.locative}`, href: `/solutions/${s.slug}-${market.slug}` });
  }
  internalLinks.push({ label: `${s.shortName} (solution)`, href: `/solutions/${s.slug}` });
  market.cities
    .filter((c) => c.slug !== city?.slug)
    .slice(0, 3)
    .forEach((c) => internalLinks.push({ label: `${s.shortName} ${c.locative}`, href: `/solutions/${s.slug}-${c.slug}` }));
  internalLinks.push({ label: 'Toutes nos solutions entreprise', href: '/solutions' });
  internalLinks.push({ label: 'Demander un devis', href: '/contact' });

  const breadcrumbs = [
    { name: 'Accueil', url: `${ORIGIN}/` },
    { name: 'Solutions', url: `${ORIGIN}/solutions` },
    { name: s.shortName, url: `${ORIGIN}/solutions/${s.slug}` },
    { name: place, url: canonical },
  ];

  // ── Schemas (Service localisé areaServed + FAQ + HowTo + Person) ──
  const pr = parsePriceRange(s.priceRange);
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${canonical}#service`,
    name: `${s.h1Base} ${where}`,
    description,
    provider: { '@id': `${ORIGIN}/#organization` },
    serviceType: s.name,
    category: s.category,
    areaServed: { '@type': 'Country', name: market.schemaCountry },
    offers: {
      '@type': 'Offer',
      priceCurrency: market.currency === '€' ? 'EUR' : market.currency,
      ...(pr
        ? {
            priceSpecification: {
              '@type': 'PriceSpecification',
              priceCurrency: market.currency === '€' ? 'EUR' : market.currency,
              minPrice: Math.round((pr.min * market.priceFactor) / 1000) * 1000,
              maxPrice: Math.round((pr.max * market.priceFactor) / 1000) * 1000,
              description: price,
            },
          }
        : {}),
    },
  };

  const comparison = buildComparison(s);
  const methodology = buildMethodology(s);
  const schemas: object[] = [serviceSchema, faqSchema(canonical, faq), authorSchema()];
  if (methodology) schemas.push(howToSchema(canonical, methodology));

  return {
    scope: 'city', // réutilise le rendu « ville » du composant
    path,
    canonical,
    title,
    description,
    keywords,
    eyebrow,
    h1,
    hookline,
    intro,
    pills,
    approachHeading,
    approach,
    featuresHeading,
    features,
    caseStudy,
    faq,
    internalLinks,
    breadcrumbs,
    schemas,
    noIndex: false,
    comparison,
    methodology,
    relatedReads: SOLUTION_CLUSTER[s.slug],
    expertise: {
      author: 'Baptiste Lamidey',
      role: 'Fondateur & Lead Developer — Trinity Studio',
      blurb: `Nous concevons des projets ${sl} pour les PME et ETI ${market.demonym} : stack moderne (React/Next.js, PostgreSQL), code source livré, ${market.hosting}, conformité ${market.compliance}. Page rédigée et maintenue par l'équipe Trinity Studio.`,
      updated: SOLUTIONS_UPDATED_LABEL,
    },
    realCase: SOLUTION_REAL_CASE[s.slug],
  };
}
