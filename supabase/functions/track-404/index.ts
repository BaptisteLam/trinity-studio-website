/**
 * Trinity Studio — track-404
 *
 * Reçoit les 404 du SPA (à appeler depuis NotFound.tsx) et les enregistre
 * dans la table redirects_404 pour :
 *   - détecter les backlinks cassés (haute valeur SEO : récupérer le link juice)
 *   - proposer une 301 dans _redirects via similarité de slug
 *   - identifier les patterns (ancien WordPress, typo récurrente, etc.)
 *
 * Body JSON :
 *   { "path": "/old-blog/foo", "referer": "https://google.com/...", "userAgent": "..." }
 *
 * Idempotent : upsert sur (path), incrémente hit_count.
 */

import { createClient } from 'npm:@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: corsHeaders })
  if (req.method !== 'POST') {
    return new Response('Method not allowed', { status: 405, headers: corsHeaders })
  }

  try {
    const { path, referer, userAgent } = await req.json()
    if (!path || typeof path !== 'string' || path.length > 2048) {
      return new Response(JSON.stringify({ error: 'invalid path' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    // Filtre rapide : ignorer les chemins de bots évidents (saturation possible)
    if (/\.(php|asp|aspx|cgi|env|git|sql)$/i.test(path) || path.includes('wp-admin')) {
      return new Response(JSON.stringify({ ok: true, ignored: 'bot-pattern' }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
    )

    // Upsert : si le path existe, incrémenter hit_count + maj last_seen_at
    const { data: existing } = await supabase
      .from('redirects_404')
      .select('id, hit_count')
      .eq('path', path)
      .maybeSingle()

    if (existing) {
      await supabase
        .from('redirects_404')
        .update({
          hit_count: existing.hit_count + 1,
          last_seen_at: new Date().toISOString(),
          referer: referer ?? undefined,
          user_agent: userAgent ?? undefined,
        })
        .eq('id', existing.id)
    } else {
      await supabase.from('redirects_404').insert({
        path,
        referer: referer ?? null,
        user_agent: userAgent ?? null,
      })
    }

    return new Response(JSON.stringify({ ok: true }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  } catch (e) {
    return new Response(JSON.stringify({ error: (e as Error).message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }
})
