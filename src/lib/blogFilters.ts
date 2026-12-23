import { BlogArticleMeta, blogArticles } from '@/data/blogArticles';

// ---------------------------------------------------------------------------
// Région / Secteur / Popularité — inférés depuis slug + keywords
// (évite de modifier les 500+ lignes du data file)
// ---------------------------------------------------------------------------

const REGION_KEYWORDS: Record<string, RegExp> = {
  Paris: /\bparis(ien)?\b|\bîle-?de-?france\b|\bidf\b/i,
  Lyon: /\blyon(nais)?\b|\brhône\b|\baura\b/i,
  Bordeaux: /\bbordeaux\b|\bgironde\b|\bnouvelle-aquitaine\b|\bchâteau\b/i,
  Toulouse: /\btoulouse\b|\boccitanie\b|\baerospace\b|\baéronautique\b/i,
  Marseille: /\bmarseille\b|\bprovence\b|\bpaca\b/i,
  Bretagne: /\bbretagne\b|\bbreton\b|\bbrest\b|\bsaint-malo\b|\bvannes\b|\brennes\b/i,
  Alsace: /\balsace\b|\balsacien\b|\bbas-rhin\b|\bstrasbourg\b/i,
};

const SECTOR_KEYWORDS: Record<string, RegExp> = {
  BTP: /\bbtp\b|\bbâtiment\b|\bmaçon\b|\bcouvreur\b|\bélectricien\b|\bplombier\b|\bconstruction\b/i,
  Immobilier: /\bimmobilier\b|\bagence immo\b|\bmandat\b|\bpromoteur\b/i,
  Artisan: /\bartisan\b|\bmenuisier\b|\bpaysagiste\b/i,
  Industrie: /\bindustrie\b|\bindustriel\b|\bappels d'offres\b|\businage\b|\bnaval\b|\baéronautique\b/i,
  Agroalimentaire: /\bagroalimentaire\b|\bagri[- ]?food\b/i,
  Tourisme: /\btourisme\b|\bhôtel\b|\bhôtellerie\b|\brestaurant\b/i,
  SaaS: /\bsaas\b|\bstartup\b|\blanding saas\b/i,
  'E-commerce': /\be-?commerce\b|\bdropshipping\b|\bshopify\b/i,
  Cabinet: /\bcabinet\b|\bavocat\b|\bexpert-comptable\b|\bconseil\b/i,
  Viticole: /\bvin\b|\bviticol\b|\bchâteau\b|\bnégoce\b/i,
  Freelance: /\bfreelance\b|\bweb designer\b/i,
  ETI: /\beti\b|\bgrand[ -]compte\b|\bdsi\b|\bdircom\b/i,
};

// Catégories considérées "Premium / B2B / forte intention" → boost popularité
const HIGH_INTENT_CATEGORIES = new Set([
  'Premium',
  'ETI & grands comptes',
  'B2B Industrie',
  'B2B Cabinets',
  'Refonte corporate',
  'Architecture & refonte',
  'Conformité & DSI',
  'Lead Generation',
  'Conversion & CRO',
  'SaaS & Startup',
]);

export interface EnrichedArticle extends BlogArticleMeta {
  region?: string;
  sector?: string;
  popularity: number; // score 0-100, déterministe
  publishedAt: string; // ISO date pour tri
}

/** Score de popularité déterministe basé sur des signaux du contenu. */
function computePopularity(a: BlogArticleMeta): number {
  let score = 40;
  // Lecture longue = contenu fouillé
  const minutes = parseInt(a.readTime, 10) || 0;
  score += Math.min(minutes, 20);
  // Catégorie haute intention
  if (HIGH_INTENT_CATEGORIES.has(a.category)) score += 15;
  // Mot "guide", "complet", "2026" → evergreen
  if (/guide|complet|stratégique/i.test(a.title)) score += 8;
  if (/2026/.test(a.title)) score += 5;
  // Hash léger pour départager (déterministe, stable)
  let h = 0;
  for (let i = 0; i < a.slug.length; i++) h = (h * 31 + a.slug.charCodeAt(i)) >>> 0;
  score += h % 10;
  return Math.min(100, score);
}

function detect(haystack: string, dict: Record<string, RegExp>): string | undefined {
  for (const [name, re] of Object.entries(dict)) {
    if (re.test(haystack)) return name;
  }
  return undefined;
}

/** Date approximative dérivée de la position dans le tableau (les + récents = + grands index). */
function inferPublishedAt(index: number, total: number): string {
  // Les derniers ajoutés = plus récents. On étale sur ~12 mois.
  const monthsAgo = Math.round(((total - 1 - index) / Math.max(total - 1, 1)) * 12);
  const d = new Date();
  d.setDate(15);
  d.setMonth(d.getMonth() - monthsAgo);
  return d.toISOString().slice(0, 10);
}

export function enrichArticles(articles: BlogArticleMeta[]): EnrichedArticle[] {
  return articles.map((a, i) => {
    const haystack = `${a.title} ${a.description} ${a.keywords} ${a.slug}`;
    return {
      ...a,
      region: detect(haystack, REGION_KEYWORDS),
      sector: detect(haystack, SECTOR_KEYWORDS),
      popularity: computePopularity(a),
      publishedAt: inferPublishedAt(i, articles.length),
    };
  });
}

/**
 * Returns articles most relevant to a city+sector context (for landing page maillage).
 * Matches against the same REGION/SECTOR keyword maps used by enrichArticles.
 */
export function getRelatedArticles(
  cityName?: string,
  sectorName?: string,
  max = 3,
): EnrichedArticle[] {
  const enriched = enrichArticles(blogArticles);
  const regionFilter = cityName ? detect(cityName, REGION_KEYWORDS) : undefined;
  const sectorFilter = sectorName ? detect(sectorName, SECTOR_KEYWORDS) : undefined;

  return enriched
    .map((a) => {
      let score = a.popularity * 0.4;
      if (regionFilter && a.region === regionFilter) score += 35;
      if (sectorFilter && a.sector === sectorFilter) score += 35;
      return { a, score };
    })
    .sort((x, y) => y.score - x.score)
    .slice(0, max)
    .map((x) => x.a);
}

export function uniqueSorted<T>(items: (T | undefined)[]): T[] {
  return Array.from(new Set(items.filter(Boolean) as T[])).sort((a, b) =>
    String(a).localeCompare(String(b), 'fr')
  );
}
