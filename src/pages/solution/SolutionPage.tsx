/**
 * Trinity Studio — Wrapper de routing pour le silo /solutions/.
 *
 * Un seul composant résout les slugs (solution, ville, industrie, concurrent,
 * cas d'usage) et construit le contenu via buildSolutionContent(). Toutes les
 * routes du silo pointent vers ce composant lazy → 0 bloat bundle.
 */
import SolutionLandingPage from '@/components/solution/SolutionLandingPage';
import NotFound from '@/pages/NotFound';
import { ENTERPRISE_SOLUTIONS_BY_SLUG } from '@/data/seoEnterpriseSolutions';
import { SEO_CITIES_BY_SLUG } from '@/data/seoCities';
import { B2B_INDUSTRIES_BY_SLUG } from '@/data/seoB2bIndustries';
import { GEO_MARKET_BY_SLUG, GEO_CITY_BY_SLUG } from '@/data/seoGeoMarkets';
import {
  buildSolutionContent,
  SolutionScope,
} from '@/lib/enterpriseSolutionContent';
import { buildGeoSolutionContent } from '@/lib/geoSolutionContent';

export interface SolutionPageProps {
  solutionSlug: string;
  kind: SolutionScope['kind'] | 'geo-country' | 'geo-city';
  citySlug?: string;
  industrySlug?: string;
  competitorSlug?: string;
  useCaseSlug?: string;
  /** Slug du marché francophone (suisse | belgique | quebec) — kind geo-country. */
  marketSlug?: string;
}

const SolutionPage = ({
  solutionSlug,
  kind,
  citySlug,
  industrySlug,
  competitorSlug,
  useCaseSlug,
  marketSlug,
}: SolutionPageProps) => {
  const solution = ENTERPRISE_SOLUTIONS_BY_SLUG[solutionSlug];
  if (!solution) return <NotFound />;

  // ── Marchés francophones internationaux (Suisse / Belgique / Québec) ──
  // Module isolé (geoSolutionContent) → 0 impact sur les pages FR.
  if (kind === 'geo-country') {
    const market = marketSlug ? GEO_MARKET_BY_SLUG[marketSlug] : undefined;
    if (!market) return <NotFound />;
    return <SolutionLandingPage solution={solution} content={buildGeoSolutionContent(solution, market)} />;
  }
  if (kind === 'geo-city') {
    const geo = citySlug ? GEO_CITY_BY_SLUG[citySlug] : undefined;
    if (!geo) return <NotFound />;
    return <SolutionLandingPage solution={solution} content={buildGeoSolutionContent(solution, geo.market, geo.city)} />;
  }

  let scope: SolutionScope | null = null;
  switch (kind) {
    case 'pillar':
      scope = { kind: 'pillar' };
      break;
    case 'city': {
      const city = citySlug ? SEO_CITIES_BY_SLUG[citySlug] : undefined;
      if (city) scope = { kind: 'city', city };
      break;
    }
    case 'pricing-city': {
      const city = citySlug ? SEO_CITIES_BY_SLUG[citySlug] : undefined;
      if (city) scope = { kind: 'pricing-city', city };
      break;
    }
    case 'industry': {
      const industry = industrySlug ? B2B_INDUSTRIES_BY_SLUG[industrySlug] : undefined;
      if (industry) scope = { kind: 'industry', industry };
      break;
    }
    case 'industry-city': {
      const industry = industrySlug ? B2B_INDUSTRIES_BY_SLUG[industrySlug] : undefined;
      const city = citySlug ? SEO_CITIES_BY_SLUG[citySlug] : undefined;
      if (industry && city) scope = { kind: 'industry-city', industry, city };
      break;
    }
    case 'compare': {
      const competitor = solution.competitors.find((c) => c.slug === competitorSlug);
      if (competitor) scope = { kind: 'compare', competitor };
      break;
    }
    case 'usecase': {
      const useCase = solution.useCases.find((u) => u.slug === useCaseSlug);
      if (useCase) scope = { kind: 'usecase', useCase };
      break;
    }
  }

  if (!scope) return <NotFound />;

  const content = buildSolutionContent(solution, scope);
  return <SolutionLandingPage solution={solution} content={content} />;
};

export default SolutionPage;
