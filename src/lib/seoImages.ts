/**
 * Trinity Studio — Mapping centralisé slug/profil → image hero pour les pages SEO programmatiques.
 *
 * Toutes les images sont dans /public/assets/seo/ (servies statiquement par Vite/Cloudflare).
 * Les fonctions retournent des URL strings (pas d'imports statiques) car les templates
 * sont partagés par des milliers de pages avec des données différentes.
 *
 * SEO : alt text calculé côté consommateur (cityImageAlts, sectorCityImageAlts…).
 */

import { SeoCity } from '@/data/seoCities';
import { SeoSector } from '@/data/seoSectors';

// ─── City images (by city.profile) ──────────────────────────────────────────

const CITY_IMAGES: Record<string, string> = {
  metropole: '/assets/seo/cities/city-metropole.jpg',
  grande:    '/assets/seo/cities/city-grande.jpg',
  moyenne:   '/assets/seo/cities/city-moyenne.jpg',
};

export const getCityImage = (city: SeoCity): string =>
  CITY_IMAGES[city.profile] ?? CITY_IMAGES.grande;

// ─── Sector images (by sector.slug) ─────────────────────────────────────────

const SECTOR_IMAGES: Record<string, string> = {
  // Immobilier
  'immobilier':          '/assets/seo/sectors/sector-immobilier.jpg',
  'agence-immobiliere':  '/assets/seo/sectors/sector-immobilier.jpg',
  'promoteur-immobilier':'/assets/seo/sectors/sector-immobilier.jpg',

  // Artisanat / BTP
  'plomberie':    '/assets/seo/sectors/sector-artisan.jpg',
  'electricite':  '/assets/seo/sectors/sector-artisan.jpg',
  'peinture':     '/assets/seo/sectors/sector-artisan.jpg',
  'menuiserie':   '/assets/seo/sectors/sector-artisan.jpg',
  'couverture':   '/assets/seo/sectors/sector-artisan.jpg',
  'chauffage':    '/assets/seo/sectors/sector-artisan.jpg',
  'climatisation':'/assets/seo/sectors/sector-artisan.jpg',
  'paysagiste':   '/assets/seo/sectors/sector-artisan.jpg',
  'maconnerie':   '/assets/seo/sectors/sector-artisan.jpg',
  'carrelage':    '/assets/seo/sectors/sector-artisan.jpg',
  'piscine':      '/assets/seo/sectors/sector-artisan.jpg',

  // Restauration
  'restaurant':   '/assets/seo/sectors/sector-restaurant.jpg',
  'boulangerie':  '/assets/seo/sectors/sector-restaurant.jpg',
  'traiteur':     '/assets/seo/sectors/sector-restaurant.jpg',

  // Fleuriste
  'fleuriste': '/assets/seo/sectors/sector-fleuriste.jpg',

  // Beauté / bien-être
  'salon-coiffure': '/assets/seo/sectors/sector-beaute.jpg',
  'esthetique':     '/assets/seo/sectors/sector-beaute.jpg',

  // Sport
  'salle-sport': '/assets/seo/sectors/sector-sport.jpg',
  'yoga':        '/assets/seo/sectors/sector-sport.jpg',

  // Automobile
  'auto-ecole':          '/assets/seo/sectors/sector-auto.jpg',
  'garage-automobile':   '/assets/seo/sectors/sector-auto.jpg',
  'concessionnaire-auto':'/assets/seo/sectors/sector-auto.jpg',

  // Voyage
  'agence-voyage': '/assets/seo/sectors/sector-voyage.jpg',

  // Santé
  'dentiste':          '/assets/seo/sectors/sector-sante.jpg',
  'veterinaire':       '/assets/seo/sectors/sector-sante.jpg',
  'opticien':          '/assets/seo/sectors/sector-sante.jpg',
  'osteopathe':        '/assets/seo/sectors/sector-sante.jpg',
  'kinesitherapeute':  '/assets/seo/sectors/sector-sante.jpg',

  // Déménagement / logistique
  'demenagement': '/assets/seo/sectors/sector-demenagement.jpg',

  // Juridique / finance
  'avocat':          '/assets/seo/sectors/sector-juridique.jpg',
  'notaire':         '/assets/seo/sectors/sector-juridique.jpg',
  'expert-comptable':'/assets/seo/sectors/sector-juridique.jpg',
  'assurance':       '/assets/seo/sectors/sector-finance.jpg',
  'courtier-credit': '/assets/seo/sectors/sector-finance.jpg',

  // Conseil / consulting
  'consultant': '/assets/seo/sectors/sector-conseil.jpg',

  // Digital / agences
  'agence-communication': '/assets/seo/sectors/sector-digital.jpg',
  'agence-marketing':     '/assets/seo/sectors/sector-digital.jpg',
  'agence-web':           '/assets/seo/sectors/sector-digital.jpg',

  // Coaching / formation
  'coach':                   '/assets/seo/sectors/sector-coach.jpg',
  'formation-professionnelle':'/assets/seo/sectors/sector-coach.jpg',

  // Architecture / design
  'architecte':          '/assets/seo/sectors/sector-architecture.jpg',
  'architecte-interieur':'/assets/seo/sectors/sector-architecture.jpg',

  // Créatif / photo / vidéo
  'graphiste':   '/assets/seo/sectors/sector-creative.jpg',
  'videaste':    '/assets/seo/sectors/sector-creative.jpg',
  'photographe': '/assets/seo/sectors/sector-creative.jpg',

  // Recrutement / RH
  'recrutement': '/assets/seo/sectors/sector-recrutement.jpg',

  // E-commerce
  'ecommerce': '/assets/seo/sectors/sector-ecommerce.jpg',
};

export const getSectorImage = (sector: SeoSector): string =>
  SECTOR_IMAGES[sector.slug] ?? '/assets/seo/sectors/sector-digital.jpg';

export const getSectorImageBySlug = (slug: string): string =>
  SECTOR_IMAGES[slug] ?? '/assets/seo/sectors/sector-digital.jpg';

// ─── Service type images ────────────────────────────────────────────────────

const SERVICE_IMAGES: Record<string, string> = {
  'landing-page':    '/assets/seo/services/service-landing-page.jpg',
  'refonte-site-web':'/assets/seo/services/service-refonte.jpg',
  'site-ecommerce':  '/assets/seo/services/service-ecommerce.jpg',
  'application-web': '/assets/seo/services/service-application.jpg',
  'creation-saas':   '/assets/seo/services/service-application.jpg',
  'crm-sur-mesure':  '/assets/seo/services/service-application.jpg',
};

export const getServiceTypeImage = (slug: string): string =>
  SERVICE_IMAGES[slug] ?? '/assets/seo/services/service-landing-page.jpg';

// ─── Enterprise solution images (silo /solutions/) ───────────────────────────
// Réutilise les visuels existants (pas de nouveaux assets requis) : la plupart
// des solutions B2B sont des applications → service-application.jpg par défaut.

const SOLUTION_IMAGES: Record<string, string> = {
  'intranet-entreprise':       '/assets/seo/services/service-application.jpg',
  'portail-client-b2b':        '/assets/seo/services/service-application.jpg',
  'extranet-partenaires':      '/assets/seo/services/service-application.jpg',
  'crm-b2b-sur-mesure':        '/assets/seo/services/service-application.jpg',
  'outil-automatisation-metier':'/assets/seo/services/service-application.jpg',
  'dashboard-bi':              '/assets/seo/services/service-application.jpg',
  'application-metier':        '/assets/seo/services/service-application.jpg',
  'application-logistique':       '/assets/seo/services/service-application.jpg',
  'application-gestion-metier':   '/assets/seo/services/service-application.jpg',
  'plateforme-rh':             '/assets/seo/services/service-application.jpg',
  'plateforme-saas-abonnement':'/assets/seo/services/service-application.jpg',
  'chatbot-ia-entreprise':     '/assets/seo/services/service-application.jpg',
};

export const getSolutionImage = (slug: string): string =>
  SOLUTION_IMAGES[slug] ?? '/assets/seo/services/service-application.jpg';

// ─── Region images ──────────────────────────────────────────────────────────

const REGION_IMAGES: Record<string, string> = {
  // Sud
  'occitanie':                    '/assets/seo/regions/region-sud.jpg',
  'provence-alpes-cote-d-azur':   '/assets/seo/regions/region-sud.jpg',
  'corse':                        '/assets/seo/regions/region-sud.jpg',
  'auvergne-rhone-alpes':         '/assets/seo/regions/region-sud.jpg',

  // Ouest
  'bretagne':          '/assets/seo/regions/region-ouest.jpg',
  'pays-de-la-loire':  '/assets/seo/regions/region-ouest.jpg',
  'nouvelle-aquitaine':'/assets/seo/regions/region-ouest.jpg',
  'normandie':         '/assets/seo/regions/region-ouest.jpg',

  // Nord / Est / Centre → default
  'ile-de-france':          '/assets/seo/regions/region-nord.jpg',
  'hauts-de-france':        '/assets/seo/regions/region-nord.jpg',
  'grand-est':              '/assets/seo/regions/region-nord.jpg',
  'bourgogne-franche-comte':'/assets/seo/regions/region-nord.jpg',
  'centre-val-de-loire':    '/assets/seo/regions/region-nord.jpg',
};

export const getRegionImage = (regionSlug: string): string =>
  REGION_IMAGES[regionSlug] ?? '/assets/seo/regions/region-nord.jpg';

// ─── Business profile images ────────────────────────────────────────────────

const PROFILE_IMAGES: Record<string, string> = {
  'pme': '/assets/seo/profiles/profile-pme.jpg',
  'eti': '/assets/seo/profiles/profile-eti.jpg',
};

export const getProfileImage = (profileSlug: string): string =>
  PROFILE_IMAGES[profileSlug] ?? '/assets/seo/profiles/profile-pme.jpg';
