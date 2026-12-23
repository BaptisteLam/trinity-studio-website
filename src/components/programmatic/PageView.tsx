/**
 * Composant unique de rendu d'une page du SEO programmatique v2.
 * Structure pensée pour les moteurs génératifs : réponse courte et citable en tête,
 * date de mise à jour + auteur visibles, contenu en sections autonomes, FAQ et méthode.
 * Conversion : CTA dans le hero, estimateur/générateur dans le corps, formulaire de lead
 * contextualisé en fin de page (page d'origine, solution, secteur, ville transmis à
 * Formspree) et barre d'action collante sur mobile.
 */
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, ShieldCheck, Code2, MapPin, Wallet, MessageSquareText } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SEOHead from '@/components/SEOHead';
import LeadForm from '@/components/lead/LeadForm';
import type { PageContent } from '@/lib/programmatic/pageTypes';
import { SOLUTION_TO_LEAD_OPTION, type LeadPrefill } from '@/lib/leadContext';
import { trackEvent } from '@/lib/analytics';
import Blocks from './blocks';
import MidCta from './MidCta';
import { PageLeadContext } from './leadContext';

/** Étude de cas la plus proche du contexte de la page (3 cas publiés dans src/data/caseStudies.ts). */
function caseStudyFor(lead: { industry?: string; solution?: string }): string {
  const i = lead.industry ?? '';
  const s = lead.solution ?? '';
  if (/industrie|automobile|energie|agroalimentaire|logistique|btp|pharma/.test(i) || /application-metier|gestion-metier|logistique|mobile/.test(s)) {
    return '/cas-client/application-metier-industrie-aeronautique';
  }
  if (/finance|assurance|juridique|conseil|immobilier|sante/.test(i) || /crm|intranet|extranet|portail|ged/.test(s)) {
    return '/cas-client/crm-intranet-courtage-assurance';
  }
  return '/cas-client/saas-analytics-b2b-martech';
}

const parseBudget = (estimate?: string): number | undefined => {
  const nums = (estimate ?? '').match(/\d[\d\u202F\u00A0 ]*/g)?.map((n) => Number(n.replace(/\D/g, ''))).filter(Boolean);
  if (!nums?.length) return undefined;
  return Math.round(nums.reduce((a, b) => a + b, 0) / nums.length);
};

const dateFr = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export default function PageView({ content }: { content: PageContent }) {
  const lead = content.lead;
  const prefill = useMemo<LeadPrefill>(() => {
    const context: Record<string, string> = { fam: lead.family };
    if (lead.solution) context.sol = lead.solution;
    if (lead.industry) context.ind = lead.industry;
    if (lead.city) context.city = lead.city;
    if (lead.stack) context.stack = lead.stack;
    if (lead.metier) context.metier = lead.metier;
    if (lead.estimate) context.est = lead.estimate;
    return {
      solutionOption: lead.solution ? SOLUTION_TO_LEAD_OPTION[lead.solution] : undefined,
      budget: lead.budget ?? parseBudget(lead.estimate),
      context,
    };
  }, [lead]);

  const midAt = Math.max(2, Math.floor(content.blocks.length * 0.4));

  return (
    <PageLeadContext.Provider value={lead}>
      <div className="min-h-screen">
        <SEOHead
          title={content.title}
          exactTitle
          description={content.description}
          keywords={content.keywords.join(', ')}
          canonicalUrl={content.canonical}
          structuredData={content.schemas}
          noIndex={content.noIndex}
          articleModifiedTime={content.updated}
        />
        <Header />
        <main id="contenu">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-6">
            <nav aria-label="Fil d’Ariane">
              <ol className="flex flex-wrap items-center gap-1.5" style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: 13.5, color: 'var(--ts-muted)' }}>
                {content.breadcrumbs.map((c, i) => (
                  <li key={c.url + i} className="flex items-center gap-1.5">
                    {i > 0 && <span aria-hidden>/</span>}
                    {i < content.breadcrumbs.length - 1 ? <Link to={c.url} style={{ color: 'var(--ts-muted)' }}>{c.name}</Link> : <span aria-current="page" style={{ color: 'var(--ts-ink-2)' }}>{c.name}</span>}
                  </li>
                ))}
              </ol>
            </nav>
          </div>

          <section className="ts-content pt-8 lg:pt-12 pb-6">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl">
                <div className="ts-eyebrow" style={{ marginBottom: 20 }}><span className="ts-dot" />{content.eyebrow}</div>
                <h1 style={{ fontSize: 'clamp(28px, 4.6vw, 52px)', fontWeight: 600, lineHeight: 1.08, letterSpacing: '-0.03em', color: 'var(--ts-ink)', marginBottom: 22 }}>{content.h1}</h1>
                <section aria-label="Réponse rapide" className="ts-glass" style={{ borderRadius: 20, padding: '20px 24px', marginBottom: 20, borderLeft: '4px solid var(--ts-blue)' }}>
                  <p style={{ fontSize: 17, color: 'var(--ts-ink)', lineHeight: 1.65, margin: 0 }} data-answer>{content.answer}</p>
                </section>
                <p className="flex flex-wrap items-center gap-x-4 gap-y-1" style={{ fontSize: 13.5, color: 'var(--ts-muted)', marginBottom: 20 }}>
                  <span className="inline-flex items-center gap-1.5"><ShieldCheck className="w-4 h-4" aria-hidden />Par <Link to="/about" style={{ color: 'inherit', textDecoration: 'underline' }}>Baptiste Lamidey</Link>, fondateur de Trinity Studio</span>
                  <span className="inline-flex items-center gap-1.5"><Clock className="w-4 h-4" aria-hidden />Mis à jour le <time dateTime={content.updated}>{dateFr(content.updated)}</time></span>
                </p>
                <div className="flex flex-wrap gap-3">
                  <a href="#devis" onClick={() => trackEvent('cta_hero_click', { family: lead.family })} className="ts-btn ts-btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    Obtenir un chiffrage sous 24h <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                  <Link to={caseStudyFor(lead)} className="ts-btn ts-btn-ghost">Voir une étude de cas</Link>
                </div>
              </div>
            </div>
          </section>

          {/* Capture rapide au milieu de la page : après ~40 % du contenu, jamais avant la réponse ni juste avant le formulaire final. */}
          {content.blocks.length >= 6 && lead.family !== 'offer-finder' ? (
            <>
              <Blocks blocks={content.blocks.slice(0, midAt)} />
              <MidCta context={prefill.context ?? {}} value={prefill.budget} />
              <Blocks blocks={content.blocks.slice(midAt)} />
            </>
          ) : (
            <Blocks blocks={content.blocks} />
          )}

          {/* Engagements vérifiables (pas d'avis inventés) juste avant le formulaire final. */}
          <section aria-label="Nos engagements" className="pb-2">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {[
                  { Icon: Code2, t: 'Code source livré', d: 'Le code et la documentation vous appartiennent, sans dépendance à Trinity Studio.' },
                  { Icon: MapPin, t: 'Hébergement en France', d: 'Données hébergées en France, droits d’accès par rôle, journal des actions.' },
                  { Icon: Wallet, t: 'Budget plafonné à 20 000 €', d: 'Un premier lot cadré à l’avance, livré par étapes avec démonstration.' },
                  { Icon: MessageSquareText, t: 'Cadrage gratuit', d: 'Réponse sous 24 h ouvrées, sans engagement, par la personne qui réalisera le projet.' },
                ].map(({ Icon, t, d }) => (
                  <li key={t} className="ts-glass" style={{ borderRadius: 16, padding: '16px 18px' }}>
                    <Icon className="w-5 h-5" aria-hidden style={{ color: 'var(--ts-blue)', marginBottom: 8 }} />
                    <p style={{ fontWeight: 600, color: 'var(--ts-ink)', fontSize: 15, margin: '0 0 4px' }}>{t}</p>
                    <p style={{ color: 'var(--ts-ink-2)', fontSize: 14, lineHeight: 1.5, margin: 0 }}>{d}</p>
                  </li>
                ))}
              </ul>
              <p style={{ textAlign: 'center', fontSize: 14, marginTop: 14 }}>
                <Link to="/portfolio" style={{ color: 'var(--ts-blue)' }}>Voir des réalisations</Link> · <Link to={caseStudyFor(lead)} style={{ color: 'var(--ts-blue)' }}>Lire une étude de cas</Link>
              </p>
            </div>
          </section>

          <section id="devis" className="py-12 lg:py-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mx-auto">
                <h2 style={{ fontSize: 'clamp(24px, 3vw, 34px)', fontWeight: 600, letterSpacing: '-0.02em', color: 'var(--ts-ink)', textAlign: 'center', marginBottom: 8 }}>Recevez un chiffrage adapté à votre contexte</h2>
                <p style={{ textAlign: 'center', color: 'var(--ts-ink-2)', fontSize: 16, marginBottom: 24 }}>Cinq questions, une réponse sous 24h ouvrées, sans engagement.</p>
                <LeadForm prefill={prefill} forceFr />
              </div>
            </div>
          </section>
        </main>
        <Footer />
        <div className="ts-sticky-cta md:hidden fixed bottom-0 inset-x-0 z-40" style={{ padding: 10, background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(8px)', borderTop: '1px solid var(--ts-line)' }}>
          <a href="#devis" onClick={() => trackEvent('cta_sticky_click', { family: lead.family })} className="ts-btn ts-btn-primary" style={{ width: '100%', justifyContent: 'center', display: 'flex' }}>Chiffrage gratuit sous 24h</a>
        </div>
      </div>
    </PageLeadContext.Provider>
  );
}
