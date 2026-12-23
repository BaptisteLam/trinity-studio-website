/**
 * Trinity Studio — Wrapper de routing pour /[secteur]/site-web-[profil]-[secteur]-[ville]
 */
import ProfileSectorCityLandingPage from '@/components/profile/ProfileSectorCityLandingPage';
import { SEO_CITIES_BY_SLUG } from '@/data/seoCities';
import { SEO_SECTORS_BY_SLUG } from '@/data/seoSectors';
import { BUSINESS_PROFILES_BY_SLUG } from '@/data/seoBusinessProfiles';
import NotFound from '@/pages/NotFound';

export interface ProfileSectorCityPageProps {
  profileSlug: string;
  sectorSlug: string;
  citySlug: string;
}

const ProfileSectorCityPage = ({
  profileSlug,
  sectorSlug,
  citySlug,
}: ProfileSectorCityPageProps) => {
  const profile = BUSINESS_PROFILES_BY_SLUG[profileSlug];
  const sector = SEO_SECTORS_BY_SLUG[sectorSlug];
  const city = SEO_CITIES_BY_SLUG[citySlug];
  if (!profile || !sector || !city) return <NotFound />;
  return (
    <ProfileSectorCityLandingPage profile={profile} sector={sector} city={city} />
  );
};

export default ProfileSectorCityPage;
