/**
 * Trinity Studio — Génération du fragment sitemap pour les pages SEO
 * programmatiques : 200 villes + ~2400 paires secteur × ville.
 *
 * Lit /src/data/seoCities.ts et /src/data/seoSectors.ts (extrait via regex
 * les slugs/populations/tiers), filtre les paires éligibles selon
 * `cityTier` (A : population ≥ 120 000, B : population ≥ 70 000), et écrit
 * deux blocs auto-générés dans public/sitemap.xml entre des sentinelles.
 *
 * Usage :
 *   node scripts/generate-seo-sitemap.mjs              # affiche les blocs
 *   node scripts/generate-seo-sitemap.mjs --update     # met à jour sitemap.xml
 *
 * Intégration CMS : ce script peut être déclenché par un build hook
 * (Cloudflare Pages, Netlify, GitHub Action) à chaque push pour régénérer
 * automatiquement le sitemap quand une ville ou un secteur est ajouté.
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const SITE_ORIGIN = 'https://trinitystudio.fr';
const TODAY = new Date().toISOString().slice(0, 10);

const CITIES_FILE = join(ROOT, 'src/data/seoCities.ts');
const SECTORS_FILE = join(ROOT, 'src/data/seoSectors.ts');
const SITEMAP_FILE = join(ROOT, 'public/sitemap.xml');

const CITY_SENTINEL_OPEN = '<!-- BEGIN: SEO city pages (auto-generated) -->';
const CITY_SENTINEL_CLOSE = '<!-- END: SEO city pages (auto-generated) -->';
const SECTOR_SENTINEL_OPEN = '<!-- BEGIN: SEO sector x city pages (auto-generated) -->';
const SECTOR_SENTINEL_CLOSE = '<!-- END: SEO sector x city pages (auto-generated) -->';

// ─── Extraction (regex naïve mais suffisante) ────────────────────────────

function extractCities(src) {
  // Capture chaque entrée { slug: '...', name: '...', ..., population: 12345, ... }
  const re = /{\s*slug:\s*'([^']+)'[^}]*?population:\s*(\d+)/g;
  return [...src.matchAll(re)].map((m) => ({
    slug: m[1],
    population: parseInt(m[2], 10),
  }));
}

function extractSectors(src) {
  // Capture { slug: '...', ..., cityTier: 'A' | 'B', ... }
  const re = /{\s*slug:\s*'([^']+)'[\s\S]*?cityTier:\s*'([AB])'/g;
  return [...src.matchAll(re)].map((m) => ({
    slug: m[1],
    cityTier: m[2],
  }));
}

function isEligible(population, tier) {
  if (tier === 'A') return population >= 120000;
  return population >= 70000;
}

// ─── Construction des blocs ──────────────────────────────────────────────

function urlBlock(loc, priority = '0.6') {
  return `  <url>
    <loc>${loc}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>
  </url>`;
}

function buildCityFragment(cities) {
  const blocks = cities.map((c) =>
    urlBlock(`${SITE_ORIGIN}/${c.slug}/creation-site-web-${c.slug}`, '0.6'),
  );
  return ['', CITY_SENTINEL_OPEN, ...blocks, CITY_SENTINEL_CLOSE, ''].join('\n');
}

function buildSectorCityFragment(sectors, cities) {
  const pairs = [];
  for (const s of sectors) {
    for (const c of cities) {
      if (isEligible(c.population, s.cityTier)) {
        pairs.push({ sector: s.slug, city: c.slug });
      }
    }
  }
  const blocks = pairs.map((p) =>
    urlBlock(
      `${SITE_ORIGIN}/${p.sector}/creation-site-web-${p.sector}-${p.city}`,
      '0.5',
    ),
  );
  return {
    fragment: ['', SECTOR_SENTINEL_OPEN, ...blocks, SECTOR_SENTINEL_CLOSE, ''].join('\n'),
    count: pairs.length,
  };
}

// ─── Mise à jour du fichier sitemap ──────────────────────────────────────

function injectFragment(content, openSentinel, closeSentinel, fragment) {
  if (content.includes(openSentinel) && content.includes(closeSentinel)) {
    const before = content.split(openSentinel)[0];
    const after = content.split(closeSentinel)[1];
    return before.trimEnd() + fragment + after.trimStart();
  }
  // Inject just before </urlset>
  return content.replace('</urlset>', fragment + '\n</urlset>');
}

function updateSitemap(cityFrag, sectorFrag) {
  let sitemap = readFileSync(SITEMAP_FILE, 'utf-8');
  sitemap = injectFragment(sitemap, CITY_SENTINEL_OPEN, CITY_SENTINEL_CLOSE, cityFrag);
  sitemap = injectFragment(sitemap, SECTOR_SENTINEL_OPEN, SECTOR_SENTINEL_CLOSE, sectorFrag);
  writeFileSync(SITEMAP_FILE, sitemap, 'utf-8');
}

// ─── Exécution ───────────────────────────────────────────────────────────

const citiesSrc = readFileSync(CITIES_FILE, 'utf-8');
const sectorsSrc = readFileSync(SECTORS_FILE, 'utf-8');

const cities = extractCities(citiesSrc);
const sectors = extractSectors(sectorsSrc);

if (cities.length === 0) {
  console.error('⚠ Aucune ville extraite — vérifier le format de seoCities.ts');
  process.exit(1);
}
if (sectors.length === 0) {
  console.error('⚠ Aucun secteur extrait — vérifier le format de seoSectors.ts');
  process.exit(1);
}

const cityFrag = buildCityFragment(cities);
const { fragment: sectorFrag, count: sectorCityCount } = buildSectorCityFragment(
  sectors,
  cities,
);

if (process.argv.includes('--update')) {
  updateSitemap(cityFrag, sectorFrag);
  console.error(
    `✓ Sitemap mis à jour : ${cities.length} villes + ${sectorCityCount} couples secteur×ville (${sectors.length} secteurs).`,
  );
} else {
  console.log(cityFrag);
  console.log(sectorFrag);
  console.error(
    `(${cities.length} villes + ${sectorCityCount} secteur×ville — utiliser --update pour modifier le sitemap)`,
  );
}
