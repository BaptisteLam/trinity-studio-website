/**
 * Trinity Studio — Page d'entrée pour les ~2400 pages combinées
 * ville × secteur. Reçoit le slug ville et secteur en props (depuis les
 * routes générées dans App.tsx) et instancie le template unique.
 */
import CitySectorSeoLandingPage from '@/components/city/CitySectorSeoLandingPage';
import { SEO_CITIES_BY_SLUG } from '@/data/seoCities';
import { SEO_SECTORS_BY_SLUG } from '@/data/seoSectors';
import NotFound from '@/pages/NotFound';

export interface CitySectorSeoPageProps {
  citySlug: string;
  sectorSlug: string;
}

const CitySectorSeoPage = ({ citySlug, sectorSlug }: CitySectorSeoPageProps) => {
  const city = SEO_CITIES_BY_SLUG[citySlug];
  const sector = SEO_SECTORS_BY_SLUG[sectorSlug];
  if (!city || !sector) return <NotFound />;
  return <CitySectorSeoLandingPage city={city} sector={sector} />;
};

export default CitySectorSeoPage;
