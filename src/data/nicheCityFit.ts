/**
 * Trinity Studio — Matrice de filtrage Niche × Ville.
 *
 * Pour chaque catégorie de niche métier, définit les 3 villes les plus
 * pertinentes (volume de recherche + densité économique du secteur).
 *
 * Stratégie : 2 060 niches × 3 villes ciblées = ~6 180 pages programmatiques
 * de type `/agence-web-pour-[niche-slug]-[city-slug]`.
 *
 * Pourquoi 3 villes seulement (et pas top 30) :
 *   - Évite la dilution du PageRank entre 60K pages thin
 *   - Garde la pertinence : chaque profession a SES villes (avocat→Paris/Lyon,
 *     producteur viticole→Bordeaux/Reims, etc.)
 *   - Permet d'indexer les pages (vs noIndex des parents génériques)
 *
 * Pour ajouter/modifier : éditer `CATEGORY_TOP_CITIES` ci-dessous.
 */

import type { NicheCategory } from '@/data/seoNiches';
import { SEO_NICHE_SLUGS } from '@/data/seoNicheSlugs';
import { SEO_CITIES } from '@/data/seoCities';

/**
 * Pour chaque catégorie, les 3 villes prioritaires.
 * Doivent toutes exister dans `SEO_CITIES` (vérifié au build).
 */
export const CATEGORY_TOP_CITIES: Record<NicheCategory, string[]> = {
  // ─── Catégories B2C urbaines : top 3 métropoles standard ──────────
  juridique:    ['paris', 'lyon', 'marseille'],
  medical:      ['paris', 'lyon', 'marseille'],
  paramedical:  ['paris', 'lyon', 'toulouse'],
  artisanat:    ['paris', 'lyon', 'marseille'],
  commerce:     ['paris', 'lyon', 'marseille'],
  restauration: ['paris', 'lyon', 'marseille'],
  coach:        ['paris', 'lyon', 'marseille'],
  beaute:       ['paris', 'lyon', 'marseille'],
  formation:    ['paris', 'lyon', 'toulouse'],
  transport:    ['paris', 'lyon', 'marseille'],

  // ─── Catégories B2B / spécialisées ─────────────────────────────────
  services_b2b: ['paris', 'lyon', 'toulouse'],
  immobilier:   ['paris', 'lyon', 'bordeaux'],
  architecture: ['paris', 'lyon', 'bordeaux'],
  tech:         ['paris', 'lyon', 'toulouse'],
  finance:      ['paris', 'lyon', 'bordeaux'],

  // ─── Production agricole / viticole : villes terroir ──────────────
  production:   ['bordeaux', 'reims', 'dijon'],

  // ─── Tourisme : villes touristiques ────────────────────────────────
  tourisme:     ['nice', 'paris', 'marseille'],
};

export interface NicheCityPair {
  nicheSlug: string;
  citySlug: string;
}

/**
 * Génère toutes les paires Niche × Ville (~6 180 paires).
 * Précalculé au module load — pas d'évaluation runtime.
 */
export const NICHE_CITY_PAIRS: NicheCityPair[] = SEO_NICHE_SLUGS.flatMap((niche) => {
  const cities = CATEGORY_TOP_CITIES[niche.category] ?? ['paris', 'lyon', 'marseille'];
  return cities.map((citySlug) => ({ nicheSlug: niche.slug, citySlug }));
});

/**
 * Vérifie au build que toutes les villes référencées existent dans SEO_CITIES.
 * Au lieu de planter, on filtre silencieusement les paires invalides.
 */
const VALID_CITY_SLUGS = new Set(SEO_CITIES.map((c) => c.slug));
export const NICHE_CITY_PAIRS_VALID = NICHE_CITY_PAIRS.filter((p) =>
  VALID_CITY_SLUGS.has(p.citySlug),
);
