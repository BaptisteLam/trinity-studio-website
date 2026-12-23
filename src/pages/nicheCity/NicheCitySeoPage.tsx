/**
 * Trinity Studio — Page d'entrée pour les ~6 180 pages Niche × Ville.
 *
 * Pattern identique à NicheSeoPage / CitySeoPage : reçoit les slugs en
 * props (depuis les routes générées dans App.tsx), résout les entités
 * et instancie le template unique.
 *
 * URL : /agence-web-pour-[niche-slug]-[city-slug]
 */
import NicheCitySeoLandingPage from '@/components/nicheCity/NicheCitySeoLandingPage';
import { SEO_NICHES_BY_SLUG } from '@/data/seoNiches';
import { SEO_CITIES } from '@/data/seoCities';
import NotFound from '@/pages/NotFound';

const CITIES_BY_SLUG = Object.fromEntries(SEO_CITIES.map((c) => [c.slug, c]));

export interface NicheCitySeoPageProps {
  nicheSlug: string;
  citySlug: string;
}

const NicheCitySeoPage = ({ nicheSlug, citySlug }: NicheCitySeoPageProps) => {
  const niche = SEO_NICHES_BY_SLUG[nicheSlug];
  const city = CITIES_BY_SLUG[citySlug];
  if (!niche || !city) return <NotFound />;
  return <NicheCitySeoLandingPage niche={niche} city={city} />;
};

export default NicheCitySeoPage;
