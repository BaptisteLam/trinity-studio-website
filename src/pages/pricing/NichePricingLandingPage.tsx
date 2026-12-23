/**
 * Trinity Studio — Page d'entrée pour les pages Tarifs Niche.
 *
 * Pattern identique à NicheCitySeoPage : reçoit le slug en props
 * (depuis les routes générées dans App.tsx), résout l'entité niche
 * et instancie le template unique.
 *
 * URL : /tarifs/site-web-[niche-slug]
 */
import NichePricingPage from '@/components/pricing/NichePricingPage';
import { SEO_NICHES_BY_SLUG } from '@/data/seoNiches';
import NotFound from '@/pages/NotFound';

export interface NichePricingLandingPageProps {
  nicheSlug: string;
}

const NichePricingLandingPage = ({ nicheSlug }: NichePricingLandingPageProps) => {
  const niche = SEO_NICHES_BY_SLUG[nicheSlug];
  if (!niche) return <NotFound />;
  return <NichePricingPage niche={niche} />;
};

export default NichePricingLandingPage;
