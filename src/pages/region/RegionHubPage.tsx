/**
 * Trinity Studio — Wrapper de routing pour /agence-web-[region]
 */
import RegionHubLandingPage from '@/components/region/RegionHubLandingPage';
import { SEO_REGIONS_BY_SLUG } from '@/data/seoRegions';
import NotFound from '@/pages/NotFound';

export interface RegionHubPageProps {
  regionSlug: string;
}

const RegionHubPage = ({ regionSlug }: RegionHubPageProps) => {
  const region = SEO_REGIONS_BY_SLUG[regionSlug];
  if (!region) return <NotFound />;
  return <RegionHubLandingPage region={region} />;
};

export default RegionHubPage;
