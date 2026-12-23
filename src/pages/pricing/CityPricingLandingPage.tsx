import CityPricingPage from '@/components/pricing/CityPricingPage';
import { SEO_CITIES } from '@/data/seoCities';
import NotFound from '@/pages/NotFound';

const CITIES_BY_SLUG = Object.fromEntries(SEO_CITIES.map((c) => [c.slug, c]));

export interface CityPricingLandingPageProps {
  citySlug: string;
}

const CityPricingLandingPage = ({ citySlug }: CityPricingLandingPageProps) => {
  const city = CITIES_BY_SLUG[citySlug];
  if (!city) return <NotFound />;
  return <CityPricingPage city={city} />;
};

export default CityPricingLandingPage;
