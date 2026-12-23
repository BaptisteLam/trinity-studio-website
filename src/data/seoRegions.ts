/**
 * Trinity Studio — Hubs régionaux SEO.
 *
 * URL pattern : /agence-web-[region-slug]
 *
 * Rôle : pages "hub" qui interceptent la requête « agence web [région] »
 * (1 000-2 500 vol/mois) et redistribuent le PageRank vers les pages villes
 * de la région. Effet booster sur les 200 pages villes existantes.
 *
 * Couverture : 13 régions métropolitaines + 5 DROM-COM (avec La Réunion).
 */

export interface SeoRegion {
  slug: string;
  name: string;
  /** Adjectif des habitants (au pluriel) */
  gentile: string;
  /** Population approx. (millions) */
  populationM: number;
  /** Capitale / métropole de référence */
  capital: string;
  /** Secteurs économiques dominants (3-5) */
  topSectors: string[];
  /** Description courte (160 chars max) */
  shortDesc: string;
  /** Hookline d'introduction (250 mots max) */
  hookline: string;
  /** Variante de hook intro */
  hookKey: 'A' | 'B' | 'C' | 'D';
}

export const SEO_REGIONS: SeoRegion[] = [
  {
    slug: 'ile-de-france',
    name: 'Île-de-France',
    gentile: 'franciliens',
    populationM: 12.3,
    capital: 'Paris',
    topSectors: ['finance', 'tech & startups', 'conseil', 'luxe', 'médias'],
    shortDesc: 'Trinity Studio accompagne les entreprises franciliennes sur tous les segments : tech, finance, retail, conseil.',
    hookline:
      "L'Île-de-France concentre 30% du PIB français. Trinity Studio y conçoit des sites web pour TPE, PME et ETI sur tous les secteurs : tech (Station F, La Défense), finance, conseil, médias (Boulogne-Billancourt), luxe (Triangle d'Or). SEO Paris ultra-compétitif → notre approche : long-tail sectoriel + pages ville/quartier ciblées.",
    hookKey: 'A',
  },
  {
    slug: 'auvergne-rhone-alpes',
    name: 'Auvergne-Rhône-Alpes',
    gentile: 'rhônalpins',
    populationM: 8.0,
    capital: 'Lyon',
    topSectors: ['santé & biotech', 'numérique', 'industrie', 'tourisme alpin', 'gastronomie'],
    shortDesc: 'Sites web pour PME et ETI rhônalpines : Lyon, Grenoble, Saint-Étienne, Annecy, Clermont-Ferrand.',
    hookline:
      "2e région économique française (12% du PIB), Auvergne-Rhône-Alpes mêle métropoles tech (Lyon, Grenoble), industrie (Michelin Clermont, Volvo), tourisme alpin (Annecy, Chamonix) et gastronomie. Trinity Studio adapte chaque site à votre territoire et secteur, avec un SEO local maîtrisé.",
    hookKey: 'B',
  },
  {
    slug: 'provence-alpes-cote-d-azur',
    name: "Provence-Alpes-Côte d'Azur",
    gentile: 'provençaux',
    populationM: 5.1,
    capital: 'Marseille',
    topSectors: ['tourisme', 'tech (Sophia Antipolis)', 'logistique portuaire', 'immobilier de prestige', 'santé'],
    shortDesc: 'Création de sites web sur la Côte d\'Azur, à Marseille, Nice, Aix, Toulon. Tourisme, immobilier, tech.',
    hookline:
      "PACA : la 3e économie française, mêlant tourisme international, technopole de Sophia Antipolis (5e cluster tech européen), logistique portuaire (Marseille, Toulon) et immobilier de prestige. Trinity Studio crée des sites multilingues (FR/EN/IT) pour les PME provençales avec un SEO local et international.",
    hookKey: 'C',
  },
  {
    slug: 'occitanie',
    name: 'Occitanie',
    gentile: 'occitans',
    populationM: 6.0,
    capital: 'Toulouse',
    topSectors: ['aéronautique & spatial', 'santé', 'agroalimentaire', 'tourisme', 'viticulture'],
    shortDesc: 'Trinity Studio accompagne les entreprises occitanes : Toulouse, Montpellier, Nîmes, Perpignan, Béziers.',
    hookline:
      "Occitanie : 1er pôle aéronautique européen (Airbus, ATR à Toulouse), pôle santé majeur (Montpellier), agroalimentaire et viticulture. Trinity Studio livre des sites B2B techniques (sous-traitants aéronautique, biotechs) et B2C (œnotourisme, hôtellerie) avec un SEO local optimisé.",
    hookKey: 'D',
  },
  {
    slug: 'nouvelle-aquitaine',
    name: 'Nouvelle-Aquitaine',
    gentile: 'aquitains',
    populationM: 6.0,
    capital: 'Bordeaux',
    topSectors: ['viticulture', 'aéronautique', 'tourisme', 'agroalimentaire', 'numérique'],
    shortDesc: 'Sites web pour PME aquitaines, châteaux viticoles, sous-traitants aéronautique et acteurs du tourisme.',
    hookline:
      "Nouvelle-Aquitaine, plus grande région de France : viticulture mondialement connue (Bordeaux, Cognac), aéronautique (Dassault, Airbus Helicopters), tourisme balnéaire et littoral atlantique. Trinity Studio crée des sites premium pour les châteaux du négoce et des sites techniques pour l'industrie.",
    hookKey: 'A',
  },
  {
    slug: 'hauts-de-france',
    name: 'Hauts-de-France',
    gentile: 'nordistes',
    populationM: 6.0,
    capital: 'Lille',
    topSectors: ['e-commerce (OVH, La Redoute)', 'logistique transfrontalière', 'industrie', 'textile', 'agroalimentaire'],
    shortDesc: 'Trinity Studio accompagne PME et ETI nordistes : Lille, Roubaix, Tourcoing, Amiens, Dunkerque.',
    hookline:
      "Hauts-de-France : capitale française du e-commerce (OVHcloud, La Redoute, Showroomprivé à Roubaix), logistique transfrontalière (Lille, Calais, Dunkerque), industrie automobile (Toyota Onnaing) et textile. Trinity Studio livre des sites e-commerce techniques et des plateformes B2B logistique.",
    hookKey: 'B',
  },
  {
    slug: 'grand-est',
    name: 'Grand Est',
    gentile: 'lorrains',
    populationM: 5.5,
    capital: 'Strasbourg',
    topSectors: ['logistique transfrontalière', 'industrie pharmaceutique', 'champagne & viticulture', 'horlogerie', 'industrie automobile'],
    shortDesc: 'Sites web pour PME du Grand Est : Strasbourg, Reims, Metz, Mulhouse, Nancy. SEO multilingue FR/DE.',
    hookline:
      "Grand Est : porte d'entrée de l'Allemagne et du Luxembourg, écosystème pharma (Strasbourg), champagne (Reims, Épernay), horlogerie et microtechniques (Besançon), automobile (Mulhouse). Trinity Studio crée des sites multilingues FR/DE/EN pour les PME exportatrices.",
    hookKey: 'C',
  },
  {
    slug: 'pays-de-la-loire',
    name: 'Pays de la Loire',
    gentile: 'ligériens',
    populationM: 3.9,
    capital: 'Nantes',
    topSectors: ['numérique (Nantes)', 'agroalimentaire', 'industrie navale', 'tourisme', 'biotech'],
    shortDesc: 'Trinity Studio accompagne les entreprises ligériennes : Nantes, Angers, Le Mans, Saint-Nazaire.',
    hookline:
      "Pays de la Loire : pôle numérique majeur (Nantes 5 000+ entreprises tech), construction navale (Saint-Nazaire), agroalimentaire (Pasquier, Lactalis) et tourisme (Vendée, Sarthe). Trinity Studio livre des sites SaaS pour la French Tech Nantes et des plateformes B2B agroalimentaire.",
    hookKey: 'D',
  },
  {
    slug: 'bretagne',
    name: 'Bretagne',
    gentile: 'bretons',
    populationM: 3.4,
    capital: 'Rennes',
    topSectors: ['cybersécurité (Rennes)', 'agroalimentaire', 'marine & défense (Brest)', 'tourisme', 'numérique'],
    shortDesc: 'Sites web pour PME bretonnes : Rennes, Brest, Quimper, Lorient, Saint-Malo. Cybersécurité, marine, agroalimentaire.',
    hookline:
      "Bretagne : 1er pôle français de cybersécurité (Rennes, B<>Com), industrie navale et défense (Brest, Lorient), agroalimentaire (1ère région française), tourisme côtier. Trinity Studio crée des sites techniques B2B sécurisés (audits CSPN, RGS) et des sites tourisme multilingues.",
    hookKey: 'A',
  },
  {
    slug: 'normandie',
    name: 'Normandie',
    gentile: 'normands',
    populationM: 3.3,
    capital: 'Rouen',
    topSectors: ['logistique portuaire (Le Havre, Rouen)', 'industrie pharmaceutique', 'agroalimentaire', 'tourisme mémoriel', 'pétrochimie'],
    shortDesc: 'Trinity Studio accompagne PME normandes : Rouen, Caen, Le Havre, Cherbourg, Évreux.',
    hookline:
      "Normandie : axe Seine logistique majeur (Le Havre 1er port français pour le commerce extérieur), pharma (GSK, Sanofi), agroalimentaire (cidre, fromage) et tourisme mémoriel (D-Day). Trinity Studio livre des sites B2B techniques pour la logistique portuaire et des sites tourisme bilingues.",
    hookKey: 'B',
  },
  {
    slug: 'centre-val-de-loire',
    name: 'Centre-Val de Loire',
    gentile: 'tourangeaux',
    populationM: 2.6,
    capital: 'Orléans',
    topSectors: ['cosmétique & pharma (Cosmetic Valley)', 'tourisme (châteaux de la Loire)', 'logistique', 'agroalimentaire', 'pharmacie'],
    shortDesc: 'Sites web pour PME du Centre-Val de Loire : Orléans, Tours, Bourges, Blois, Chartres.',
    hookline:
      "Centre-Val de Loire : Cosmetic Valley (1er cluster mondial cosmétique-parfumerie), pharma, tourisme patrimonial (châteaux de la Loire 9M visiteurs/an), logistique (croisée Paris-Lyon-Bordeaux). Trinity Studio crée des sites premium pour les marques cosmétiques et des sites multilingues pour le tourisme.",
    hookKey: 'C',
  },
  {
    slug: 'bourgogne-franche-comte',
    name: 'Bourgogne-Franche-Comté',
    gentile: 'bourguignons',
    populationM: 2.8,
    capital: 'Dijon',
    topSectors: ['viticulture (Bourgogne)', 'horlogerie & microtechniques', 'industrie automobile', 'agroalimentaire', 'tourisme'],
    shortDesc: 'Trinity Studio accompagne PME bourguignonnes et franc-comtoises : Dijon, Besançon, Belfort, Chalon-sur-Saône.',
    hookline:
      "Bourgogne-Franche-Comté : grands crus mondialement connus, microtechniques et horlogerie (Besançon), industrie automobile (PSA Sochaux), agroalimentaire (moutarde Dijon, Comté). Trinity Studio crée des sites œnotourisme premium et des sites B2B techniques pour les microtechniques.",
    hookKey: 'D',
  },
  {
    slug: 'corse',
    name: 'Corse',
    gentile: 'corses',
    populationM: 0.35,
    capital: 'Ajaccio',
    topSectors: ['tourisme', 'agroalimentaire (charcuterie, fromages)', 'BTP', 'commerce', 'viticulture'],
    shortDesc: 'Sites web pour PME corses : Ajaccio, Bastia, Porto-Vecchio, Calvi. Tourisme, agroalimentaire AOP.',
    hookline:
      "La Corse mise sur un tourisme premium et des AOP fortes (charcuterie, brocciu, vin de Corse). Trinity Studio livre des sites multilingues (FR/EN/IT) pour les PME du tourisme et de l'agroalimentaire, avec un SEO local et international optimisé pour les marchés européens.",
    hookKey: 'A',
  },
];

export const SEO_REGIONS_BY_SLUG: Record<string, SeoRegion> = SEO_REGIONS.reduce(
  (acc, r) => ({ ...acc, [r.slug]: r }),
  {} as Record<string, SeoRegion>,
);

/** Mapping nom officiel de région (depuis seoCities.ts) → slug régional */
export const REGION_NAME_TO_SLUG: Record<string, string> = {
  'Île-de-France': 'ile-de-france',
  'Auvergne-Rhône-Alpes': 'auvergne-rhone-alpes',
  "Provence-Alpes-Côte d'Azur": 'provence-alpes-cote-d-azur',
  Occitanie: 'occitanie',
  'Nouvelle-Aquitaine': 'nouvelle-aquitaine',
  'Hauts-de-France': 'hauts-de-france',
  'Grand Est': 'grand-est',
  'Pays de la Loire': 'pays-de-la-loire',
  Bretagne: 'bretagne',
  Normandie: 'normandie',
  'Centre-Val de Loire': 'centre-val-de-loire',
  'Bourgogne-Franche-Comté': 'bourgogne-franche-comte',
  Corse: 'corse',
};
