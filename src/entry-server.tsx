/**
 * Trinity Studio — Entry point for server-side rendering (Phase 1 SSR).
 *
 * Imported via `dist/entry-server.js` in scripts/prerender-routes.mjs.
 * Built via: vite build --ssr src/entry-server.tsx
 *
 * Renders Tier A routes with full React HTML so Googlebot sees complete content
 * without executing JavaScript. Tier B/C routes keep the lightweight skeleton
 * approach from Phase 1 (prerender-routes.mjs).
 *
 * Pattern: import Tier A page components directly (non-lazy) and match
 * routes via simple string comparison / regex — no React Router needed here,
 * we only need the rendered HTML string.
 */
import React from 'react';
import { renderToString } from 'react-dom/server';
import { Helmet } from 'react-helmet';
import { StaticRouter } from 'react-router-dom/server';
import { Routes, Route } from 'react-router-dom';
import { AppChrome } from '@/AppChrome';
import ProgrammaticRoute from '@/pages/programmatic/ProgrammaticRoute';
import { buildPath, describe as describePath } from '@/lib/programmatic/builders';
import type { PageContent } from '@/lib/programmatic/pageTypes';
import { useTranslation } from '@/hooks/useTranslation';

// ─── Blog : articles rendus côté serveur ─────────────────────────────
// Les articles sont chargés en lazy dans App.tsx ; ici on les importe tous
// (bundle serveur uniquement) et on relit la table slug → composant depuis les
// <Route> d'App.tsx, pour qu'un article ajouté là soit prérendu sans autre
// déclaration. Sans cela, le blog n'était servi qu'en squelette H1 + description :
// invisible pour les robots d'IA qui n'exécutent pas le JavaScript.
import appSource from './App.tsx?raw';
const BLOG_MODULES = import.meta.glob<{ default: React.ComponentType }>('./pages/blog/Article*.tsx', { eager: true });
const BLOG_COMPONENT_BY_SLUG: Record<string, React.ComponentType | undefined> = Object.fromEntries(
  [...appSource.matchAll(/path="\/blog\/([^"]+)" element=\{<(Article\d+) \/>\}/g)].map((m) => [
    m[1],
    BLOG_MODULES[`./pages/blog/${m[2]}.tsx`]?.default,
  ]),
);

// ─── Tier A — static pages ────────────────────────────────────────────
import Home from '@/pages/Home';
import Services from '@/pages/Services';
import Portfolio from '@/pages/Portfolio';
import About from '@/pages/About';
import Contact from '@/pages/Contact';
import Blog from '@/pages/Blog';

// ─── Named city pages ─────────────────────────────────────────────────
import ParisPage from '@/pages/city/Paris';
import LyonPage from '@/pages/city/Lyon';
import BordeauxPage from '@/pages/city/Bordeaux';
import ToulousePage from '@/pages/city/Toulouse';
import MarseillePage from '@/pages/city/Marseille';

// ─── Programmatic templates ───────────────────────────────────────────
import CitySeoLandingPage from '@/components/city/CitySeoLandingPage';
import CitySectorSeoLandingPage from '@/components/city/CitySectorSeoLandingPage';
import SectorHubPage from '@/pages/sector/SectorHubPage';

// ─── Silo B2B /solutions/ — SSR complet du hub + des 12 piliers (pages « money ») ──
import SolutionsIndex from '@/pages/solution/SolutionsIndex';
import SolutionLandingPage from '@/components/solution/SolutionLandingPage';
import { ENTERPRISE_SOLUTIONS_BY_SLUG } from '@/data/seoEnterpriseSolutions';
import { B2B_INDUSTRIES_BY_SLUG } from '@/data/seoB2bIndustries';
import { buildSolutionContent } from '@/lib/enterpriseSolutionContent';

// ─── Named sector hubs ────────────────────────────────────────────────
import BTPPage from '@/pages/sector/BTP';
import ImmobilierPage from '@/pages/sector/Immobilier';
import AvocatPage from '@/pages/sector/Avocat';
import RestaurantPage from '@/pages/sector/Restaurant';
import MedicalPage from '@/pages/sector/Medical';
import ArtisanPage from '@/pages/sector/Artisan';
import CoachPage from '@/pages/sector/Coach';
import PhotographePage from '@/pages/sector/Photographe';
import AgenceMarketingPage from '@/pages/sector/AgenceMarketing';

// ─── Phase 3 — Pages piliers nationales ──────────────────────────────
import AgenceWebFrance from '@/pages/AgenceWebFrance';

// ─── Phase 4 — EN pages ──────────────────────────────────────────────
import HomeEn from '@/pages/en/HomeEn';
import ServicesEn from '@/pages/en/ServicesEn';
import AboutEn from '@/pages/en/AboutEn';
import BlogEn from '@/pages/en/BlogEn';
import Article1En from '@/pages/en/Article1En';
import Article2En from '@/pages/en/Article2En';
import Article5En from '@/pages/en/Article5En';
import RefonteSiteWeb from '@/pages/RefonteSiteWeb';
import CreationSiteEcommerce from '@/pages/CreationSiteEcommerce';
import SiteWebEntreprise from '@/pages/SiteWebEntreprise';

// ─── Top blog articles ────────────────────────────────────────────────
import Article1 from '@/pages/blog/Article1';
import Article2 from '@/pages/blog/Article2';
import Article3 from '@/pages/blog/Article3';
import Article4 from '@/pages/blog/Article4';
import Article5 from '@/pages/blog/Article5';
import Article10 from '@/pages/blog/Article10';
import Article15 from '@/pages/blog/Article15';
import Article18 from '@/pages/blog/Article18';
import Article22 from '@/pages/blog/Article22';

// ─── Data ─────────────────────────────────────────────────────────────
import { SEO_CITIES } from '@/data/seoCities';
import { SEO_SECTORS, isCityEligibleForSector } from '@/data/seoSectors';

// ─── Route resolution ─────────────────────────────────────────────────

const STATIC_ROUTES: Record<string, React.ReactElement> = {
  '/':         React.createElement(Home),
  '/services': React.createElement(Services),
  '/portfolio':React.createElement(Portfolio),
  '/about':    React.createElement(About),
  '/contact':  React.createElement(Contact),
  '/blog':     React.createElement(Blog),
  '/solutions':React.createElement(SolutionsIndex),
  // Named city pages
  '/creation-site-web-paris':     React.createElement(ParisPage),
  '/creation-site-web-lyon':      React.createElement(LyonPage),
  '/creation-site-web-bordeaux':  React.createElement(BordeauxPage),
  '/creation-site-web-toulouse':  React.createElement(ToulousePage),
  '/creation-site-web-marseille': React.createElement(MarseillePage),
  // Named sector hubs
  '/btp/creation-site-web':              React.createElement(BTPPage),
  '/immobilier/creation-site-web':       React.createElement(ImmobilierPage),
  '/avocat/creation-site-web':           React.createElement(AvocatPage),
  '/restaurant/creation-site-web':       React.createElement(RestaurantPage),
  '/medical/creation-site-web':          React.createElement(MedicalPage),
  '/artisan/creation-site-web':          React.createElement(ArtisanPage),
  '/coach/creation-site-web':            React.createElement(CoachPage),
  '/photographe/creation-site-web':      React.createElement(PhotographePage),
  '/agence-marketing/creation-site-web': React.createElement(AgenceMarketingPage),
  // Phase 3 — Pages piliers nationales
  '/agence-web-france':          React.createElement(AgenceWebFrance),
  '/refonte-site-web':           React.createElement(RefonteSiteWeb),
  '/creation-site-ecommerce':    React.createElement(CreationSiteEcommerce),
  '/site-web-entreprise':        React.createElement(SiteWebEntreprise),
  // Phase 4 — EN pages
  '/en':                                              React.createElement(HomeEn),
  '/en/':                                             React.createElement(HomeEn),
  '/en/services':                                     React.createElement(ServicesEn),
  '/en/about':                                        React.createElement(AboutEn),
  '/en/blog':                                         React.createElement(BlogEn),
  '/en/blog/how-to-create-professional-website':      React.createElement(Article1En),
  '/en/blog/how-much-does-website-cost':              React.createElement(Article2En),
  '/en/blog/how-to-get-first-freelance-clients':      React.createElement(Article5En),
  // Top blog articles
  '/blog/comment-creer-site-web-professionnel': React.createElement(Article1),
  '/blog/combien-coute-site-web':               React.createElement(Article2),
  '/blog/site-web-qui-rapporte-clients':         React.createElement(Article3),
  '/blog/10-erreurs-fatales-site-web':           React.createElement(Article4),
  '/blog/freelance-obtenir-premiers-clients':    React.createElement(Article5),
  '/blog/guide-seo-sites-2026':                  React.createElement(Article10),
  '/blog/vitesse-site-web-impact-revenue-2026':  React.createElement(Article15),
  '/blog/combien-coute-vraiment-site-web-2026':  React.createElement(Article18),
  '/blog/landing-page-conversion-2026-structure':React.createElement(Article22),
};

// City slugs eligible for Tier A SSR (population ≥ 120 000)
const TIER_A_CITIES = SEO_CITIES.filter((c) => c.population >= 120000);

// Programmatic sector hub slugs (those without a parentSlug)
const PROG_SECTOR_HUBS = SEO_SECTORS
  .filter((s) => !s.parentSlug)
  .map((s) => s.slug);

function resolveRoute(url: string): React.ReactElement | null {
  if (STATIC_ROUTES[url]) return STATIC_ROUTES[url];

  // /blog/[slug]  →  article complet (corps, FAQ, liens internes) dans le HTML brut.
  const blogMatch = url.match(/^\/blog\/([^/]+)$/);
  if (blogMatch && BLOG_COMPONENT_BY_SLUG[blogMatch[1]]) {
    return React.createElement(BLOG_COMPONENT_BY_SLUG[blogMatch[1]]!);
  }

  // /[citySlug]/creation-site-web-[citySlug]  →  CitySeoLandingPage
  const cityMatch = url.match(/^\/([^/]+)\/creation-site-web-([^/]+)$/);
  if (cityMatch && cityMatch[1] === cityMatch[2]) {
    const city = TIER_A_CITIES.find((c) => c.slug === cityMatch[1]);
    if (city) return React.createElement(CitySeoLandingPage, { city });
  }

  // /[sectorSlug]/creation-site-web-[sectorSlug]-[citySlug]  →  CitySectorSeoLandingPage
  const sectorCityMatch = url.match(/^\/([^/]+)\/creation-site-web-([^/]+)-([^/]+)$/);
  if (sectorCityMatch) {
    const [, seg, sectorSlug, citySlug] = sectorCityMatch;
    if (seg === sectorSlug) {
      const sector = SEO_SECTORS.find((s) => s.slug === sectorSlug);
      const city = TIER_A_CITIES.find((c) => c.slug === citySlug);
      if (sector && city && isCityEligibleForSector(city.population, sector.cityTier)) {
        return React.createElement(CitySectorSeoLandingPage, { sector, city });
      }
    }
  }

  // /[sectorSlug]/creation-site-web  →  SectorHubPage (programmatic)
  const progHubMatch = url.match(/^\/([^/]+)\/creation-site-web$/);
  if (progHubMatch && PROG_SECTOR_HUBS.includes(progHubMatch[1])) {
    return React.createElement(SectorHubPage, { sectorSlug: progHubMatch[1] });
  }

  // /solutions/[slug]  →  pilier B2B (les 12 pages money) en SSR complet.
  // Le segment des pages filles (`[slug]-[ville]`) n'est jamais une clé pilier
  // exacte → la lookup échoue et elles conservent le skeleton léger. Les pages
  // pilier embarquent comparatif, méthodologie (HowTo), FAQ enrichie et bloc
  // E-E-A-T : on veut ce contenu dans le HTML brut, pas seulement après hydration.
  const solutionPillarMatch = url.match(/^\/solutions\/([^/]+)$/);
  if (solutionPillarMatch) {
    const solution = ENTERPRISE_SOLUTIONS_BY_SLUG[solutionPillarMatch[1]];
    if (solution) {
      const content = buildSolutionContent(solution, { kind: 'pillar' });
      return React.createElement(SolutionLandingPage, { solution, content });
    }
  }

  // /solutions/[slug]/[sous] → hubs industrie + comparatifs « alternative-X »
  // (pages money de second rang). prix-[ville] et cas-usage-[slug] tombent en
  // skeleton (la lookup industrie échoue), tout comme les industrie×ville
  // (4 segments) → volume maîtrisé pour le temps de build.
  const solutionSubMatch = url.match(/^\/solutions\/([^/]+)\/([^/]+)$/);
  if (solutionSubMatch) {
    const solution = ENTERPRISE_SOLUTIONS_BY_SLUG[solutionSubMatch[1]];
    if (solution) {
      const rest = solutionSubMatch[2];
      if (rest.startsWith('alternative-')) {
        const competitor = solution.competitors.find(
          (c) => c.slug === rest.slice('alternative-'.length),
        );
        if (competitor) {
          const content = buildSolutionContent(solution, { kind: 'compare', competitor });
          return React.createElement(SolutionLandingPage, { solution, content });
        }
      } else {
        const industry = B2B_INDUSTRIES_BY_SLUG[rest];
        if (industry) {
          const content = buildSolutionContent(solution, { kind: 'industry', industry });
          return React.createElement(SolutionLandingPage, { solution, content });
        }
      }
    }
  }

  return null;
}

// ─── Public API ──────────────────────────────────────────────────────

/** Résultat SSR : corps applicatif + balises <head> issues de react-helmet. */
export interface SSRResult {
  /** HTML du composant (injecté dans #root). */
  html: string;
  /** Balises <head> rendues par Helmet : title, meta, link (canonical/hreflang),
   *  script (JSON-LD). Injectées dans le <head> par le prerender, en remplacement
   *  des valeurs par défaut (celles de la home) du shell. */
  head: string;
  /** Contenu JSON de la page programmatique (embarqué dans le HTML pour l'hydratation). */
  page?: PageContent;
}

/**
 * Renders a Tier A route to HTML + its Helmet <head> tags.
 * Returns null for routes not in Tier A (Tier B/C use skeleton injection).
 */
let chromeWarm: Promise<void> | null = null;
/**
 * Les widgets de l'enveloppe (toasts, contact, popup…) sont React.lazy : tant que leur
 * chunk n'est pas résolu, renderToString émet une frontière « <!--$!--> » et le client
 * déclenche l'erreur #419 à l'hydratation. Un rendu à blanc les résout avant le premier vrai rendu.
 */
function warmChrome(): Promise<void> {
  chromeWarm ??= (async () => {
    for (let i = 0; i < 3; i++) {
      try {
        renderToString(React.createElement(AppChrome, { Router: StaticRouter, routerProps: { location: '/' } }));
      } catch { /* sans importance : rendu de chauffe */ }
      await new Promise((r) => setTimeout(r, 150));
    }
  })();
  return chromeWarm;
}

export async function render(url: string): Promise<SSRResult | null> {
  await warmChrome();
  // 1) Pages du SEO programmatique v2 : même arbre que le client (AppChrome) → hydratation identique.
  const desc = describePath(url);
  if (desc && desc.family !== 'pillar' && desc.family !== 'geo-country') {
    const content = await buildPath(url);
    if (content) {
      (globalThis as { __PAGE__?: PageContent }).__PAGE__ = content;
      try {
        const html = renderToString(
          React.createElement(
            AppChrome,
            { Router: StaticRouter, routerProps: { location: url } },
            React.createElement(Routes, null, React.createElement(Route, { path: '*', element: React.createElement(ProgrammaticRoute) })),
          ),
        );
        const helmet = Helmet.renderStatic();
        const head = helmet.title.toString() + helmet.meta.toString() + helmet.link.toString() + helmet.script.toString();
        return { html, head, page: content };
      } catch (err) {
        console.error(`[SSR] page programmatique ${url}:`, (err as Error).message);
        return null;
      } finally {
        delete (globalThis as { __PAGE__?: PageContent }).__PAGE__;
      }
    }
  }

  // 2) Pages historiques (piliers /solutions/, pages statiques…)
  const page = resolveRoute(url);
  if (!page) return null;

  // Set language before renderToString (Zustand is sync — safe for SSR)
  const isEn = url.startsWith('/en');
  useTranslation.getState().setLanguage(isEn ? 'en' : 'fr');

  try {
    // Même enveloppe (AppChrome : providers, Suspense, widgets) que le client → hydratation sans erreur.
    const renderPage = () =>
      renderToString(
        React.createElement(
          AppChrome,
          { Router: StaticRouter, routerProps: { location: url } },
          React.createElement(Routes, null, React.createElement(Route, { path: '*', element: page })),
        ),
      );
    let html = renderPage();
    // Sections React.lazy de la page non encore résolues (« <!--$!--> ») : on laisse leurs
    // chunks se charger puis on refait le rendu, pour éviter l'erreur #419 à l'hydratation.
    for (let i = 0; i < 3 && html.includes('<!--$!-->'); i++) {
      await new Promise((r) => setTimeout(r, 100));
      html = renderPage();
    }
    // Capture l'état <head> collecté par react-helmet pendant le rendu.
    // renderStatic() doit être appelé APRÈS renderToString (il « rewind »
    // l'état global de Helmet). title/meta/link/script → balises SEO de la page.
    const helmet = Helmet.renderStatic();
    const head =
      helmet.title.toString() +
      helmet.meta.toString() +
      helmet.link.toString() +
      helmet.script.toString();
    return { html, head };
  } catch (err) {
    // Graceful degradation: if SSR fails for a route, fall back to skeleton
    console.error(`[SSR] renderToString failed for ${url}:`, (err as Error).message);
    return null;
  } finally {
    // Always reset to FR after each SSR pass (singleton store in Node.js)
    useTranslation.getState().setLanguage('fr');
  }
}

/**
 * Construit le contenu (JSON) d'une page programmatique sans rendu React : utilisé
 * par le prérendu pour les pages servies par la Pages Function (HTML léger + <head>).
 */
export async function buildProgrammaticPage(url: string): Promise<PageContent | null> {
  const desc = describePath(url);
  if (!desc || desc.family === 'pillar' || desc.family === 'geo-country') return null;
  return buildPath(url);
}

// Fichiers pour assistants IA et jeu de données ouvert (écrits par le prérendu).
export { buildCostCsv, buildCostDataset, buildLlmsFull, buildLlmsTxt } from '@/lib/programmatic/geoFiles';
