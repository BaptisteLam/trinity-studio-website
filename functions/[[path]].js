/**
 * Cloudflare Pages Function — routage en périphérie (septembre 2026).
 *
 * Les fichiers statiques gagnent toujours : la Function ne décide que lorsque
 * `next()` répond 404 (aucun fichier pour ce chemin, dist/404.html servi).
 *  1. Page du SEO programmatique v2 hors budget de prérendu → <head> SEO complet
 *     + HTML léger (dist/_pp/o<N>.json), puis React prend le relais côté navigateur.
 *  2. Ancienne URL → 301 vers l'équivalent, ou 410 si le contenu est retiré
 *     (familles « site web » abandonnées).
 *  3. Route applicative non prérendue (/merci, /admin…) → coquille SPA.
 *  4. Sinon → vraie 404 (fini les soft-404 servis avec la home).
 * Toute erreur inattendue retombe sur la réponse statique : la Function ne peut
 * pas casser une page qui existe.
 *
 * Règles partagées et testées : src/lib/programmatic/edge.mjs.
 */
import index from '../src/data/programmatic/index.json';
import { edgeDecision, overflowShardOf } from '../src/lib/programmatic/edge.mjs';
import { normalize } from '../src/lib/programmatic/enumerate.mjs';

const HTML = 'text/html; charset=utf-8';

export async function onRequest(context) {
  const { request, env, next } = context;
  const res = await next();
  if (res.status !== 404 || (request.method !== 'GET' && request.method !== 'HEAD')) return res;
  try {
    const url = new URL(request.url);
    const path = normalize(url.pathname);
    const head = request.method === 'HEAD';

    const shard = await env.ASSETS.fetch(new URL(`/_pp/o${overflowShardOf(path)}.json`, url));
    if (shard.ok) {
      const rec = (await shard.json())[path];
      if (rec && url.pathname !== path) {
        // Même règle que les fichiers statiques : une seule URL (minuscules, sans slash final).
        return new Response(null, { status: 301, headers: { location: new URL(path + url.search, url).toString() } });
      }
      if (rec) {
        const shell = await (await env.ASSETS.fetch(new URL('/_pp/shell.txt', url))).text();
        const html = shell.replace('</head>', `${rec.h}</head>`).replace('<div id="root"></div>', `<div id="root">${rec.b}</div>`);
        return new Response(head ? null : html, {
          status: 200,
          headers: { 'content-type': HTML, 'cache-control': 'public, max-age=0, must-revalidate' },
        });
      }
    }

    const d = edgeDecision(path, index);
    if (d && 'status' in d && d.status === 301) {
      return new Response(null, { status: 301, headers: { location: new URL(d.to, url).toString(), 'cache-control': 'public, max-age=3600' } });
    }
    if (d && 'status' in d && d.status === 410) {
      return new Response(head ? null : res.body, { status: 410, headers: { 'content-type': HTML, 'x-robots-tag': 'noindex' } });
    }
    if (d && 'spa' in d) {
      const shell = await env.ASSETS.fetch(new URL('/', url));
      return new Response(head ? null : shell.body, { status: 200, headers: { 'content-type': HTML, 'x-robots-tag': 'noindex' } });
    }
  } catch (err) {
    console.error('edge', err && err.message);
  }
  return res;
}
