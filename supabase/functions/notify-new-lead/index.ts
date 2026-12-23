import { createClient } from 'npm:@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

const NOTIFY_TO = 'contact@trinitystudio.fr'

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    const { leadId, nom, entreprise, email, telephone, source, createdAt } = await req.json()

    if (!leadId || !nom || !entreprise || !email) {
      return new Response(JSON.stringify({ error: 'Missing required fields' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      })
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const supabase = createClient(supabaseUrl, serviceKey)

    // Sync lead to external client Supabase
    const externalUrl = Deno.env.get('TRINITY_EXTERNAL_SUPABASE_URL')
    const externalKey = Deno.env.get('TRINITY_EXTERNAL_SERVICE_ROLE_KEY')
    if (externalUrl && externalKey) {
      try {
        const externalClient = createClient(externalUrl, externalKey)
        const { error: extError } = await externalClient.from('leads').insert([{
          id: leadId,
          nom,
          entreprise,
          email,
          telephone: telephone ?? null,
          source: source ?? null,
        }])
        if (extError) console.error('External Supabase insert failed:', JSON.stringify(extError))
        else console.log('External Supabase insert OK for lead:', leadId)
      } catch (extErr) {
        console.error('External Supabase client error:', extErr)
      }
    } else {
      console.warn('External Supabase env vars not set — skipping external sync')
    }

    // Email notification is best-effort — never block or fail the response
    supabase.functions.invoke('send-transactional-email', {
      body: {
        templateName: 'new-lead-notification',
        recipientEmail: NOTIFY_TO,
        idempotencyKey: `new-lead-${leadId}`,
        templateData: {
          nom,
          entreprise,
          email,
          telephone: telephone || '—',
          source: source || '—',
          createdAt: createdAt || new Date().toISOString(),
        },
      },
    }).catch((err) => console.error('send-transactional-email error:', err))

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  } catch (e) {
    console.error('notify-new-lead error:', e)
    return new Response(JSON.stringify({ error: (e as Error).message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }
})
