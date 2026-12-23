import { SEO_SECTORS, isCityEligibleForSector } from '@/data/seoSectors';
import { SEO_CITIES } from '@/data/seoCities';

export interface ClusterSectorLink {
  sectorSlug: string;
  sectorName: string;
  href: string;
}

export interface ClusterCityLink {
  citySlug: string;
  cityName: string;
  prep: string;
  href: string;
}

/**
 * Returns the top sectors available for a given city (up to `max`).
 * Links point to the /{sector}/creation-site-web-{sector}-{city} landing pages.
 */
export function getCitySectorLinks(citySlug: string, max = 8): ClusterSectorLink[] {
  const city = SEO_CITIES.find((c) => c.slug === citySlug);
  if (!city) return [];
  return SEO_SECTORS.filter((s) => isCityEligibleForSector(city.population, s.cityTier))
    .slice(0, max)
    .map((s) => ({
      sectorSlug: s.slug,
      sectorName: s.name,
      href: `/${s.slug}/creation-site-web-${s.slug}-${city.slug}`,
    }));
}

/**
 * Returns top cities eligible for a given sector (up to `max`).
 * Links point to the /{sector}/creation-site-web-{sector}-{city} landing pages.
 */
export function getSectorCityLinks(sectorSlug: string, max = 10): ClusterCityLink[] {
  const sector = SEO_SECTORS.find((s) => s.slug === sectorSlug);
  if (!sector) return [];
  return SEO_CITIES.filter((c) => isCityEligibleForSector(c.population, sector.cityTier))
    .slice(0, max)
    .map((c) => ({
      citySlug: c.slug,
      cityName: c.name,
      prep: c.prep,
      href: `/${sectorSlug}/creation-site-web-${sectorSlug}-${c.slug}`,
    }));
}
