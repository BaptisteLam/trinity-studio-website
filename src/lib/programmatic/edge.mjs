/**
 * Décisions « en périphérie » pour une URL qui ne correspond à AUCUN fichier
 * statique : page v2 hors budget de prérendu, ancienne URL (301 / 410), route
 * applicative non prérendue (coquille SPA) ou vraie 404.
 *
 * Partagé par la Cloudflare Pages Function (functions/[[path]].js), le script de
 * prérendu et les tests : une seule règle, testée en Node, appliquée en production.
 * JavaScript pur (ESM), sans dépendance.
 */
import { legacyRedirect, normalize } from './enumerate.mjs';
import { hashStr } from './buckets.mjs';
import { RENAMED, RENAMED_MIGRATION, RENAMED_SOLUTION, RENAMED_FILES } from './renames.mjs';

/** Pages v2 non prérendues : réparties dans N fichiers dist/_pp/o<N>.json. */
export const OVERFLOW_SHARDS = 256;
export const overflowShardOf = (path) => hashStr(normalize(path)) % OVERFLOW_SHARDS;

/** Redirections permanentes explicites (reprises de public/_redirects). */
export const REDIRECTS = {
  '/outils/estimateur-mvp-saas': '/offres/estimateur',
  '/outils/calculateur-prix-site-web': '/offres/estimateur',
  '/outils/calculateur-roi-refonte': '/offres/calculateur-roi',
  '/outils/audit-seo-gratuit': '/offres/diagnostic',
  '/outils/quand-refaire-mon-site': '/offres/diagnostic',
  '/privacy-policy': '/politique-de-confidentialite',
  '/terms-of-service': '/cgv',
  '/thank-you': '/merci',
  '/home': '/',
  '/careers': '/contact',
  '/nous-rejoindre': '/contact',
  // Pivot juin 2026 : piliers et landings « site web » → tunnel développement sur-mesure
  // (mêmes cibles que public/_redirects, appliqué en premier par Cloudflare Pages).
  '/agence-web-france': '/developpement-sur-mesure',
  '/refonte-site-web': '/developpement-sur-mesure',
  '/creation-site-ecommerce': '/developpement-sur-mesure',
  '/site-web-entreprise': '/developpement-sur-mesure',
  '/btp/creation-site-web': '/developpement-sur-mesure',
  '/immobilier/creation-site-web': '/developpement-sur-mesure',
  '/artisan/creation-site-web': '/developpement-sur-mesure',
  '/agence-marketing/creation-site-web': '/developpement-sur-mesure',
  '/travaux-renovation/creation-site-web': '/developpement-sur-mesure',
  '/restaurant/creation-site-web': '/developpement-sur-mesure',
  '/medical/creation-site-web': '/developpement-sur-mesure',
  '/avocat/creation-site-web': '/developpement-sur-mesure',
  '/coach/creation-site-web': '/developpement-sur-mesure',
  '/photographe/creation-site-web': '/developpement-sur-mesure',
  // Pages anglaises « web design » retirées (hors positionnement outil sur-mesure).
  '/en/web-agency-france': '/en/services',
  '/en/web-design-paris': '/en/services',
  '/en/web-design-lyon': '/en/services',
};

/** Routes de l'application volontairement non prérendues (servies par la coquille SPA). */
const SPA_ONLY = new Set(['/merci', '/unsubscribe', '/admin']);

/** Anciennes pages « type de service × ville » du parcours développement → solution v2 équivalente. */
const DEV_TYPES = { 'application-web': 'application-metier', 'creation-saas': 'saas-startup', 'crm-sur-mesure': 'crm-b2b-sur-mesure' };

/** Anciennes familles « site web » (positionnement abandonné) : contenu retiré définitivement. */
const GONE_SINGLE = /^(agence-web-|landing-page-|refonte-site-web-|site-ecommerce-)/;
const GONE_ROOTS = new Set(['tarifs', 'faq', 'use-case', 'budget']);

/**
 * Décision pour un chemin SANS fichier statique.
 * @returns {{status: 301, to: string} | {status: 410} | {spa: true} | null} null = 404.
 */
export function edgeDecision(rawPath, index) {
  const path = normalize(rawPath);
  if (REDIRECTS[path]) return { status: 301, to: REDIRECTS[path] };
  if (RENAMED[path]) return { status: 301, to: RENAMED[path] };
  if (RENAMED_FILES[path]) return { status: 301, to: RENAMED_FILES[path] };
  for (const [from, to] of Object.entries(RENAMED_SOLUTION)) {
    if (path.includes(`/${from}`) && !path.startsWith('/blog/')) return { status: 301, to: path.replace(`/${from}`, `/${to}`) };
  }
  if (SPA_ONLY.has(path) || path.startsWith('/admin/')) return { spa: true };
  if (path.startsWith('/creation-site-web-')) return { status: 301, to: '/developpement-sur-mesure' };

  const seg = path.split('/').filter(Boolean);
  if (seg[0] === 'migration' && RENAMED_MIGRATION[seg[1]]) return { status: 301, to: ['', 'migration', RENAMED_MIGRATION[seg[1]], ...seg.slice(2)].join('/') };
  // Expertise × ville hors des 60 plus grandes villes (retirée) : vers la page expertise.
  if (seg[0] === 'expertise' && seg.length === 3 && (index.expertises || []).some((x) => x.slug === seg[1]) && (index.cities || []).some((x) => x.slug === seg[2])) {
    return { status: 301, to: `/expertise/${seg[1]}` };
  }
  if (seg[0] === 'solutions') {
    const leg = legacyRedirect(path, index);
    if (leg) return leg;
    // Ancienne page solution × ville dont la ville n'a plus de fiche : vers le pilier.
    if (seg.length === 2) {
      const all = index.allSolutions || (index.solutions || []).map((s) => s.slug);
      const sol = all.find((s) => seg[1].startsWith(`${s}-`));
      if (sol) return { status: 301, to: `/solutions/${sol}` };
    }
    return null;
  }
  if (seg.length === 1) {
    const s = seg[0];
    for (const [type, sol] of Object.entries(DEV_TYPES)) {
      if (s.startsWith(`${type}-`)) {
        const city = s.slice(type.length + 1);
        const known = (index.cities || []).some((c) => c.slug === city);
        return { status: 301, to: known ? `/solutions/${sol}-${city}` : `/solutions/${sol}` };
      }
    }
    if (GONE_SINGLE.test(s)) return { status: 410 };
    return null;
  }
  if (seg.length === 2) {
    if (/^creation-site-web(-|$)/.test(seg[1]) || seg[1].startsWith('site-web-')) return { status: 410 };
    if (GONE_ROOTS.has(seg[0])) return { status: 410 };
    // Ancien glossaire web/SEO : les termes repris existent en v2 (fichier statique ou page hors budget).
    if (seg[0] === 'glossaire') return { status: 301, to: '/glossaire' };
  }
  return null;
}
