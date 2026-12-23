/**
 * Trinity Studio — notify-search-engines
 *
 * Notifie IndexNow (Bing + Yandex) et pingue Google/Bing pour le sitemap.
 * À déclencher après chaque déploiement (webhook Cloudflare Pages) ou
 * manuellement quand des pages clés sont mises à jour.
 *
 * Body JSON optionnel:
 *   { "urls": ["https://trinitystudio.fr/blog/nouvel-article"] }
 *
 * Sans body : déclenche un ping sitemap global aux moteurs.
 *
 * Variables d'environnement requises :
 *   - INDEXNOW_KEY : clé publiée à https://trinitystudio.fr/<key>.txt
 *
 * Référence : https://www.indexnow.org/documentation
 */

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

const HOST = 'trinitystudio.fr'
const SITEMAP_URL = `https://${HOST}/sitemap.xml`

async function indexNow(urls: string[], key: string) {
  const body = {
    host: HOST,
    key,
    keyLocation: `https://${HOST}/${key}.txt`,
    urlList: urls,
  }
  const res = await fetch('https://api.indexnow.org/IndexNow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(body),
  })
  return { ok: res.ok, status: res.status }
}

async function pingSitemap() {
  const targets = [
    `https://www.google.com/ping?sitemap=${encodeURIComponent(SITEMAP_URL)}`,
    `https://www.bing.com/ping?sitemap=${encodeURIComponent(SITEMAP_URL)}`,
  ]
  const results = await Promise.allSettled(targets.map((u) => fetch(u)))
  return results.map((r, i) => ({
    target: targets[i],
    ok: r.status === 'fulfilled' && r.value.ok,
  }))
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: corsHeaders })

  try {
    const key = Deno.env.get('INDEXNOW_KEY')
    if (!key) {
      return new Response(JSON.stringify({ error: 'INDEXNOW_KEY non configuré' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    let urls: string[] = []
    if (req.method === 'POST') {
      try {
        const body = await req.json()
        if (Array.isArray(body?.urls)) urls = body.urls.slice(0, 10000)
      } catch {
        // pas de body → ping sitemap seulement
      }
    }

    const sitemapPings = await pingSitemap()
    const indexNowResult = urls.length > 0 ? await indexNow(urls, key) : null

    return new Response(
      JSON.stringify({
        ok: true,
        urls: urls.length,
        indexNow: indexNowResult,
        sitemapPings,
        timestamp: new Date().toISOString(),
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
    )
  } catch (e) {
    return new Response(JSON.stringify({ error: (e as Error).message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }
})
