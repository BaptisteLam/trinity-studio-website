/**
 * Trinity Studio — Wrapper de routing pour /[type-de-service]-[ville]
 */
import ServiceTypeCityLandingPage from '@/components/serviceType/ServiceTypeCityLandingPage';
import { SEO_CITIES_BY_SLUG } from '@/data/seoCities';
import { SERVICE_TYPES_BY_SLUG } from '@/data/seoServiceTypes';
import NotFound from '@/pages/NotFound';

export interface ServiceTypeCityPageProps {
  typeSlug: string;
  citySlug: string;
}

const ServiceTypeCityPage = ({ typeSlug, citySlug }: ServiceTypeCityPageProps) => {
  const type = SERVICE_TYPES_BY_SLUG[typeSlug];
  const city = SEO_CITIES_BY_SLUG[citySlug];
  if (!type || !city) return <NotFound />;
  return <ServiceTypeCityLandingPage type={type} city={city} />;
};

export default ServiceTypeCityPage;
