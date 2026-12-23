/**
 * Routage de /solutions/:slug : pilier national, hub pays, ou repli sur le routage
 * programmatique. Les données (≈100 Ko) restent dans ce chunk lazy au lieu du bundle
 * principal (l'accueil n'en a pas besoin).
 */
import { useParams } from 'react-router-dom';
import SolutionPage from './SolutionPage';
import ProgrammaticRoute from '@/pages/programmatic/ProgrammaticRoute';
import { ENTERPRISE_SOLUTIONS } from '@/data/seoEnterpriseSolutions';
import { GEO_MARKETS } from '@/data/seoGeoMarkets';

const SolutionRoute = () => {
  const { slug = '' } = useParams();
  if (ENTERPRISE_SOLUTIONS.some((s) => s.slug === slug)) {
    return <SolutionPage solutionSlug={slug} kind="pillar" />;
  }
  for (const s of ENTERPRISE_SOLUTIONS) {
    for (const m of GEO_MARKETS) {
      if (slug === `${s.slug}-${m.slug}`) {
        return <SolutionPage solutionSlug={s.slug} kind="geo-country" marketSlug={m.slug} />;
      }
    }
  }
  return <ProgrammaticRoute />;
};

export default SolutionRoute;
