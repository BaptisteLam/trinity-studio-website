/**
 * Trinity Studio — Marchés francophones internationaux (Suisse, Belgique, Québec).
 *
 * Étend le silo /solutions/ aux marchés francophones hors France, avec un
 * contenu LOCALISÉ (devise, conformité, hébergement, formulation) — cf.
 * src/lib/geoSolutionContent.ts.
 *
 * URL : /solutions/[solution]-[pays]   (hub national)
 *       /solutions/[solution]-[ville]  (ville francophone du marché)
 *
 * ⚠️ Slugs villes choisis pour ne PAS entrer en collision avec les villes
 *    françaises de src/data/seoCities.ts (ex. « laval » existe en France →
 *    Laval QC = « laval-quebec ») ni avec les slugs de hub pays (ville de
 *    Québec = « quebec-ville », province = « quebec »).
 */

export interface GeoCity {
  /** Slug unique (suffixe de /solutions/[solution]-[slug]). */
  slug: string;
  name: string;
  /** Locatif prêt à insérer : « à Genève », « à Bruxelles », « à Montréal ». */
  locative: string;
}

export interface GeoMarket {
  /** Slug pays (hub national) : suisse | belgique | quebec. */
  slug: string;
  code: 'CH' | 'BE' | 'QC';
  /** Nom du marché : Suisse | Belgique | Québec. */
  name: string;
  /** Locatif pays : « en Suisse », « en Belgique », « au Québec ». */
  locative: string;
  /** Démonyme pluriel pour « PME … » : suisses | belges | québécoises. */
  demonym: string;
  /** Région francophone ciblée (formulation). */
  region: string;
  /** Devise affichée. */
  currency: string;
  /** Multiplicateur indicatif depuis l'EUR pour la fourchette de prix. */
  priceFactor: number;
  /** Cadre réglementaire de protection des données du marché. */
  compliance: string;
  /** Promesse d'hébergement adaptée au marché. */
  hosting: string;
  /** Pays schema.org areaServed. */
  schemaCountry: string;
  cities: GeoCity[];
}

export const GEO_MARKETS: GeoMarket[] = [
  {
    slug: 'suisse',
    code: 'CH',
    name: 'Suisse',
    locative: 'en Suisse',
    demonym: 'suisses',
    region: 'Suisse romande',
    currency: 'CHF',
    priceFactor: 1, // CHF ≈ EUR (parité indicative)
    compliance: 'nLPD (loi fédérale révisée sur la protection des données) et RGPD',
    hosting: 'hébergement en Suisse (ou dans l\'UE) au choix',
    schemaCountry: 'Suisse',
    cities: [
      { slug: 'geneve', name: 'Genève', locative: 'à Genève' },
      { slug: 'lausanne', name: 'Lausanne', locative: 'à Lausanne' },
      { slug: 'fribourg', name: 'Fribourg', locative: 'à Fribourg' },
      { slug: 'neuchatel', name: 'Neuchâtel', locative: 'à Neuchâtel' },
      { slug: 'sion', name: 'Sion', locative: 'à Sion' },
      { slug: 'montreux', name: 'Montreux', locative: 'à Montreux' },
      { slug: 'vevey', name: 'Vevey', locative: 'à Vevey' },
      { slug: 'nyon', name: 'Nyon', locative: 'à Nyon' },
      { slug: 'yverdon-les-bains', name: 'Yverdon-les-Bains', locative: 'à Yverdon-les-Bains' },
      { slug: 'la-chaux-de-fonds', name: 'La Chaux-de-Fonds', locative: 'à La Chaux-de-Fonds' },
      { slug: 'morges', name: 'Morges', locative: 'à Morges' },
      { slug: 'bulle', name: 'Bulle', locative: 'à Bulle' },
    ],
  },
  {
    slug: 'belgique',
    code: 'BE',
    name: 'Belgique',
    locative: 'en Belgique',
    demonym: 'belges',
    region: 'Wallonie et Bruxelles',
    currency: '€',
    priceFactor: 1,
    compliance: 'RGPD',
    hosting: 'hébergement souverain dans l\'Union européenne',
    schemaCountry: 'Belgique',
    cities: [
      { slug: 'bruxelles', name: 'Bruxelles', locative: 'à Bruxelles' },
      { slug: 'liege', name: 'Liège', locative: 'à Liège' },
      { slug: 'charleroi', name: 'Charleroi', locative: 'à Charleroi' },
      { slug: 'namur', name: 'Namur', locative: 'à Namur' },
      { slug: 'mons', name: 'Mons', locative: 'à Mons' },
      { slug: 'tournai', name: 'Tournai', locative: 'à Tournai' },
      { slug: 'wavre', name: 'Wavre', locative: 'à Wavre' },
      { slug: 'louvain-la-neuve', name: 'Louvain-la-Neuve', locative: 'à Louvain-la-Neuve' },
      { slug: 'arlon', name: 'Arlon', locative: 'à Arlon' },
      { slug: 'nivelles', name: 'Nivelles', locative: 'à Nivelles' },
      { slug: 'verviers', name: 'Verviers', locative: 'à Verviers' },
      { slug: 'la-louviere', name: 'La Louvière', locative: 'à La Louvière' },
    ],
  },
  {
    slug: 'quebec',
    code: 'QC',
    name: 'Québec',
    locative: 'au Québec',
    demonym: 'québécoises',
    region: 'Québec',
    currency: 'CAD',
    priceFactor: 1.45, // EUR → CAD (indicatif)
    compliance: 'Loi 25 (protection des renseignements personnels)',
    hosting: 'hébergement des données au Canada',
    schemaCountry: 'Canada',
    cities: [
      { slug: 'montreal', name: 'Montréal', locative: 'à Montréal' },
      { slug: 'quebec-ville', name: 'Québec', locative: 'à Québec' },
      { slug: 'laval-quebec', name: 'Laval', locative: 'à Laval' },
      { slug: 'gatineau', name: 'Gatineau', locative: 'à Gatineau' },
      { slug: 'longueuil', name: 'Longueuil', locative: 'à Longueuil' },
      { slug: 'sherbrooke', name: 'Sherbrooke', locative: 'à Sherbrooke' },
      { slug: 'trois-rivieres', name: 'Trois-Rivières', locative: 'à Trois-Rivières' },
      { slug: 'levis', name: 'Lévis', locative: 'à Lévis' },
      { slug: 'saguenay', name: 'Saguenay', locative: 'à Saguenay' },
      { slug: 'terrebonne', name: 'Terrebonne', locative: 'à Terrebonne' },
      { slug: 'drummondville', name: 'Drummondville', locative: 'à Drummondville' },
      { slug: 'saint-jerome', name: 'Saint-Jérôme', locative: 'à Saint-Jérôme' },
    ],
  },
];

export const GEO_MARKET_BY_SLUG: Record<string, GeoMarket> = GEO_MARKETS.reduce(
  (acc, m) => ({ ...acc, [m.slug]: m }),
  {} as Record<string, GeoMarket>,
);

/** city slug → { market, city } (résolution des routes /solutions/[sol]-[ville]). */
export const GEO_CITY_BY_SLUG: Record<string, { market: GeoMarket; city: GeoCity }> =
  GEO_MARKETS.reduce(
    (acc, m) => {
      m.cities.forEach((city) => {
        acc[city.slug] = { market: m, city };
      });
      return acc;
    },
    {} as Record<string, { market: GeoMarket; city: GeoCity }>,
  );

/** Tous les couples (solution-agnostiques) pour générer les routes/sitemaps. */
export const GEO_MARKET_SLUGS: string[] = GEO_MARKETS.map((m) => m.slug);
export const GEO_CITY_SLUGS: string[] = GEO_MARKETS.flatMap((m) =>
  m.cities.map((c) => c.slug),
);
