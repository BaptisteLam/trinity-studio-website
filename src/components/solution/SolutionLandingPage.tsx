/**
 * Trinity Studio — Template unique du silo /solutions/ (B2B high-ticket).
 *
 * Rend un objet `SolutionPageContent` normalisé (produit par
 * lib/enterpriseSolutionContent.ts) → un seul composant couvre les 7 familles
 * de pages (pilier, ville, industrie, industrie×ville, comparatif, prix, cas
 * d'usage). D.A. identique au reste du site.
 */
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Sparkles,
  Clock,
  Tag,
  Users,
  Boxes,
  Scale,
  Workflow,
  BookOpen,
  PenLine,
} from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SEOHead from '@/components/SEOHead';
import SolutionCostCalculator from '@/components/solution/SolutionCostCalculator';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { EnterpriseSolution } from '@/data/seoEnterpriseSolutions';
import { GEO_MARKETS } from '@/data/seoGeoMarkets';
import { getSolutionImage } from '@/lib/seoImages';
import { SolutionPageContent } from '@/lib/enterpriseSolutionContent';

const PILL_ICONS = [Tag, Clock, Users, MapPin];

const SolutionLandingPage = ({
  solution,
  content,
}: {
  solution: EnterpriseSolution;
  content: SolutionPageContent;
}) => {
  const heroAlt = `Trinity Studio — ${content.h1.toLowerCase()}`;

  return (
    <div className="min-h-screen">
      <SEOHead
        title={content.title}
        description={content.description}
        keywords={content.keywords}
        canonicalUrl={content.canonical}
        structuredData={content.schemas}
        breadcrumbs={content.breadcrumbs}
        noIndex={content.noIndex}
      />
      <Header />
      <main>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem><BreadcrumbLink asChild><Link to="/">Accueil</Link></BreadcrumbLink></BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem><BreadcrumbLink asChild><Link to="/solutions">Solutions</Link></BreadcrumbLink></BreadcrumbItem>
              {content.scope !== 'pillar' && (
                <>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem><BreadcrumbLink asChild><Link to={`/solutions/${solution.slug}`}>{solution.shortName}</Link></BreadcrumbLink></BreadcrumbItem>
                </>
              )}
              <BreadcrumbSeparator />
              <BreadcrumbItem><BreadcrumbPage>{content.eyebrow}</BreadcrumbPage></BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        {/* HERO */}
        <section className="ts-content pt-10 lg:pt-16 pb-16 lg:pb-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <div className="ts-eyebrow" style={{ marginBottom: 24 }}>
                <span className="ts-dot" /><Boxes className="w-3.5 h-3.5" />{content.eyebrow}
              </div>
              <h1 style={{ fontSize: 'clamp(32px, 5vw, 60px)', fontWeight: 600, lineHeight: 1.05, letterSpacing: '-0.03em', color: 'var(--ts-ink)', marginBottom: 24 }}>
                {content.h1}
                <br />
                <span className="ts-serif ts-gradient-text">Trinity Studio</span>
              </h1>
              <p style={{ fontSize: 18, color: 'var(--ts-ink-2)', lineHeight: 1.55, maxWidth: 760, marginBottom: 28 }}>
                {content.hookline}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/contact" className="ts-btn ts-btn-primary">
                  Demander un devis <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link to="/portfolio" className="ts-btn ts-btn-ghost">Voir nos réalisations</Link>
              </div>
            </div>
          </div>
        </section>

        {/* INTRO + carte */}
        <section className="py-12 lg:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-14 items-start">
              <div className="space-y-5 max-w-2xl">
                {content.intro.map((p, i) => <p key={i} style={{ fontSize: 16, color: 'var(--ts-ink-2)', lineHeight: 1.7 }}>{p}</p>)}
              </div>
              <div className="space-y-5">
                <div className="ts-glass" style={{ borderRadius: 24, padding: 32, background: 'linear-gradient(135deg, rgba(11,95,255,0.08), rgba(34,211,238,0.10) 60%, rgba(124,196,255,0.18))' }}>
                  <div className="ts-eyebrow" style={{ marginBottom: 20 }}><span className="ts-dot" />En bref</div>
                  <h3 style={{ fontSize: 22, fontWeight: 600, color: 'var(--ts-ink)', marginBottom: 12, letterSpacing: '-0.02em' }}>{solution.shortName}</h3>
                  <ul className="space-y-3 text-sm" style={{ color: 'var(--ts-ink-2)' }}>
                    {content.pills.map((pill, i) => {
                      const Icon = PILL_ICONS[i % PILL_ICONS.length];
                      return (
                        <li key={i} className="flex items-start gap-2">
                          <Icon className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--ts-blue)' }} />
                          <span><strong style={{ fontWeight: 600 }}>{pill.label} :</strong> {pill.value}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* APPROCHE */}
        <section className="py-16 lg:py-20" style={{ background: 'linear-gradient(180deg, transparent, var(--ts-bg-2))' }}>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mb-10">
              <div className="ts-eyebrow" style={{ marginBottom: 20 }}><span className="ts-dot" />Notre approche</div>
              <h2 style={{ fontSize: 'clamp(28px, 3.8vw, 44px)', fontWeight: 600, letterSpacing: '-0.025em', color: 'var(--ts-ink)', lineHeight: 1.1 }}>
                {content.approachHeading}
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
              {content.approach.map((adv, i) => (
                <div key={i} className="ts-glass" style={{ borderRadius: 20, padding: 26 }}>
                  <div className="grid place-items-center rounded-full mb-3" style={{ width: 36, height: 36, background: 'linear-gradient(135deg, #0B5FFF, #22D3EE)' }}>
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                  <p style={{ fontSize: 15, color: 'var(--ts-ink-2)', lineHeight: 1.6 }}>{adv}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FONCTIONNALITÉS */}
        <section className="py-16 lg:py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mb-10">
              <div className="ts-eyebrow" style={{ marginBottom: 20 }}><span className="ts-dot" />Inclus dans le périmètre</div>
              <h2 style={{ fontSize: 'clamp(28px, 3.8vw, 44px)', fontWeight: 600, letterSpacing: '-0.025em', color: 'var(--ts-ink)', lineHeight: 1.1 }}>
                {content.featuresHeading}
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
              {content.features.map((s, i) => (
                <article key={i} className="ts-glass-soft" style={{ borderRadius: 20, padding: 24 }}>
                  <h3 style={{ fontSize: 17, fontWeight: 600, color: 'var(--ts-ink)', marginBottom: 10, letterSpacing: '-0.01em' }}>{s.title}</h3>
                  <p style={{ fontSize: 14, color: 'var(--ts-ink-2)', lineHeight: 1.6 }}>{s.desc}</p>
                </article>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              {content.internalLinks.map((l) => (
                <Link key={l.href} to={l.href} className="ts-btn ts-btn-ghost">{l.label}</Link>
              ))}
            </div>
          </div>
        </section>

        {/* COMPARATIF — sur-mesure vs solution du marché (piliers uniquement) */}
        {content.comparison && (
          <section className="py-16 lg:py-20" style={{ background: 'linear-gradient(180deg, transparent, var(--ts-bg-2))' }}>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl mb-10">
                <div className="ts-eyebrow" style={{ marginBottom: 20 }}><span className="ts-dot" /><Scale className="w-3.5 h-3.5" />Comparatif</div>
                <h2 style={{ fontSize: 'clamp(28px, 3.8vw, 44px)', fontWeight: 600, letterSpacing: '-0.025em', color: 'var(--ts-ink)', lineHeight: 1.1 }}>
                  {content.comparison.heading}
                </h2>
              </div>
              <div className="ts-glass overflow-x-auto" style={{ borderRadius: 20 }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 640 }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--ts-line)' }}>
                      <th style={{ textAlign: 'left', padding: '16px 18px', fontSize: 13, fontWeight: 600, color: 'var(--ts-muted)' }}>Critère</th>
                      <th style={{ textAlign: 'left', padding: '16px 18px', fontSize: 14, fontWeight: 700, color: 'var(--ts-blue)' }}>{content.comparison.colCustom}</th>
                      <th style={{ textAlign: 'left', padding: '16px 18px', fontSize: 14, fontWeight: 600, color: 'var(--ts-ink-2)' }}>{content.comparison.colMarket}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {content.comparison.rows.map((r, i) => (
                      <tr key={i} style={{ borderBottom: i < content.comparison!.rows.length - 1 ? '1px solid var(--ts-line)' : 'none' }}>
                        <td style={{ padding: '14px 18px', fontSize: 14, fontWeight: 600, color: 'var(--ts-ink)' }}>{r.criterion}</td>
                        <td style={{ padding: '14px 18px', fontSize: 14, color: 'var(--ts-ink-2)' }}>
                          <span className="inline-flex items-start gap-2"><CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--ts-blue)' }} />{r.custom}</span>
                        </td>
                        <td style={{ padding: '14px 18px', fontSize: 14, color: 'var(--ts-muted)' }}>{r.market}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* MÉTHODOLOGIE — 5 étapes (schema HowTo, piliers uniquement) */}
        {content.methodology && (
          <section className="py-16 lg:py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl mb-10">
                <div className="ts-eyebrow" style={{ marginBottom: 20 }}><span className="ts-dot" /><Workflow className="w-3.5 h-3.5" />Méthodologie</div>
                <h2 style={{ fontSize: 'clamp(28px, 3.8vw, 44px)', fontWeight: 600, letterSpacing: '-0.025em', color: 'var(--ts-ink)', lineHeight: 1.1, marginBottom: 14 }}>
                  {content.methodology.heading}
                </h2>
                <p style={{ fontSize: 16, color: 'var(--ts-ink-2)', lineHeight: 1.7, maxWidth: 760 }}>{content.methodology.intro}</p>
              </div>
              <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {content.methodology.steps.map((st, i) => (
                  <li key={i} className="ts-glass-soft" style={{ borderRadius: 20, padding: 24 }}>
                    <h3 style={{ fontSize: 16, fontWeight: 600, color: 'var(--ts-ink)', marginBottom: 8, letterSpacing: '-0.01em' }}>{st.title}</h3>
                    <p style={{ fontSize: 14, color: 'var(--ts-ink-2)', lineHeight: 1.6 }}>{st.desc}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {/* ESTIMATEUR DE BUDGET (piliers) — répond à « combien coûte … » + dwell time + aimant à backlinks */}
        {content.scope === 'pillar' && <SolutionCostCalculator solution={solution} />}

        {/* CAS CLIENT */}
        <section className="py-16 lg:py-20" style={{ background: 'linear-gradient(180deg, var(--ts-bg-2), transparent)' }}>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
              <div className="ts-glass overflow-hidden relative" style={{ borderRadius: 28, padding: '40px 32px', background: 'linear-gradient(135deg, rgba(11,95,255,0.07), rgba(34,211,238,0.06))' }}>
                <div className="ts-eyebrow" style={{ marginBottom: 18 }}><span className="ts-dot" /><Users className="w-3.5 h-3.5" />Exemple de projet</div>
                <h3 style={{ fontSize: 'clamp(22px, 2.6vw, 28px)', fontWeight: 600, color: 'var(--ts-ink)', marginBottom: 8, letterSpacing: '-0.02em' }}>{content.caseStudy.industry}</h3>
                <p style={{ fontSize: 15, color: 'var(--ts-ink-2)', lineHeight: 1.7, marginBottom: 22, maxWidth: 760 }}>{content.caseStudy.description}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {content.caseStudy.results.map((r, i) => (
                    <div key={i} className="flex items-start gap-3" style={{ borderRadius: 14, background: 'rgba(255,255,255,0.55)', padding: '12px 16px', border: '1px solid var(--ts-line)' }}>
                      <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--ts-blue)' }} />
                      <span style={{ fontSize: 14, color: 'var(--ts-ink-2)' }}>{r}</span>
                    </div>
                  ))}
                </div>
                {content.realCase ? (
                  <Link to={content.realCase.href} className="inline-flex items-center gap-1.5 mt-5" style={{ fontSize: 14, color: 'var(--ts-blue)', fontWeight: 600 }}>
                    Voir l'étude de cas détaillée : {content.realCase.label}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                ) : (
                  <p className="mt-5" style={{ fontSize: 12, color: 'var(--ts-muted)', fontStyle: 'italic' }}>Scénario type, non lié à un client identifié. Les indicateurs sont des objectifs de pilotage, pas des résultats mesurés.</p>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 lg:py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-10">
                <div className="ts-eyebrow inline-flex" style={{ marginBottom: 20 }}><span className="ts-dot" />Questions fréquentes</div>
                <h2 style={{ fontSize: 'clamp(28px, 3.8vw, 44px)', fontWeight: 600, letterSpacing: '-0.025em', color: 'var(--ts-ink)', lineHeight: 1.1 }}>
                  FAQ {solution.shortName}
                </h2>
              </div>
              <Accordion type="single" collapsible className="space-y-3">
                {content.faq.map((item, index) => (
                  <AccordionItem key={index} value={`faq-${index}`} className="ts-glass-soft border-none" style={{ borderRadius: 16, paddingLeft: 20, paddingRight: 20 }}>
                    <AccordionTrigger className="text-left hover:no-underline" style={{ color: 'var(--ts-ink)', fontWeight: 600 }}>{item.question}</AccordionTrigger>
                    {/* forceMount : la réponse reste dans le DOM même repliée → texte
                        FAQ présent dans le HTML brut SSR (crawlable sans JS), tout en
                        restant visuellement masquée via l'attribut [hidden] de Radix. */}
                    <AccordionContent forceMount style={{ color: 'var(--ts-ink-2)', lineHeight: 1.7, fontSize: 15 }}>{item.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* CLUSTER ÉDITORIAL — maillage pilier → blog (piliers uniquement) */}
        {content.relatedReads && content.relatedReads.length > 0 && (
          <section className="py-12 lg:py-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl mb-8">
                <div className="ts-eyebrow" style={{ marginBottom: 16 }}><span className="ts-dot" /><BookOpen className="w-3.5 h-3.5" />À lire aussi</div>
                <h2 style={{ fontSize: 'clamp(22px, 2.8vw, 32px)', fontWeight: 600, letterSpacing: '-0.02em', color: 'var(--ts-ink)', lineHeight: 1.15 }}>
                  Guides {solution.shortName} sur le blog
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {content.relatedReads.map((l) => (
                  <Link key={l.href} to={l.href} className="ts-glass-soft block" style={{ borderRadius: 18, padding: 22 }}>
                    <span style={{ display: 'block', fontSize: 15, fontWeight: 600, color: 'var(--ts-ink)', lineHeight: 1.4 }}>{l.label}</span>
                    <span className="flex items-center gap-1.5 mt-3" style={{ fontSize: 13, color: 'var(--ts-blue)', fontWeight: 600 }}>Lire l'article <ArrowRight className="w-3.5 h-3.5" /></span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* EXPERTISE / E-E-A-T — auteur identifié + date (piliers uniquement) */}
        {content.expertise && (
          <section className="pb-6">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl">
                <div className="ts-glass-soft" style={{ borderRadius: 20, padding: '24px 26px' }}>
                  <div className="flex items-start gap-4">
                    <div className="grid place-items-center rounded-full flex-shrink-0" style={{ width: 44, height: 44, background: 'linear-gradient(135deg, #0B5FFF, #22D3EE)' }}>
                      <PenLine className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p style={{ fontSize: 15, fontWeight: 600, color: 'var(--ts-ink)' }}>{content.expertise.author}</p>
                      <p style={{ fontSize: 13, color: 'var(--ts-muted)', marginBottom: 10 }}>{content.expertise.role}</p>
                      <p style={{ fontSize: 14, color: 'var(--ts-ink-2)', lineHeight: 1.65, marginBottom: 10 }}>{content.expertise.blurb}</p>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1" style={{ fontSize: 12, color: 'var(--ts-muted)' }}>
                        <span>Mis à jour : {content.expertise.updated}</span>
                        <Link to="/about" style={{ color: 'var(--ts-blue)', fontWeight: 600 }}>À propos de Trinity Studio</Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* INTERNATIONAL — maillage pilier FR → hubs francophones (piliers uniquement) */}
        {content.scope === 'pillar' && (
          <section className="pb-10">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="ts-glass-soft" style={{ borderRadius: 20, padding: '24px 26px' }}>
                <div className="ts-eyebrow" style={{ marginBottom: 14 }}><span className="ts-dot" /><MapPin className="w-3.5 h-3.5" />Aussi dans les marchés francophones</div>
                <p style={{ fontSize: 15, color: 'var(--ts-ink-2)', lineHeight: 1.65, marginBottom: 14, maxWidth: 760 }}>
                  Nous accompagnons aussi les PME et ETI de Suisse romande, de Belgique et du Québec — devise locale, conformité (nLPD, RGPD, Loi 25) et hébergement adaptés à votre marché.
                </p>
                <div className="flex flex-wrap gap-3">
                  {GEO_MARKETS.map((m) => (
                    <Link key={m.slug} to={`/solutions/${solution.slug}-${m.slug}`} className="ts-btn ts-btn-ghost">
                      {solution.shortName} {m.locative}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden" style={{ borderRadius: 32, padding: '72px 40px', background: 'linear-gradient(135deg, #0B5FFF 0%, #1E7BFF 50%, #22D3EE 100%)', boxShadow: '0 30px 80px -20px rgba(11,95,255,0.4)' }}>
              <div className="relative flex flex-wrap items-center justify-between gap-8">
                <div style={{ maxWidth: 640 }}>
                  <div className="inline-flex items-center gap-2 mb-5" style={{ padding: '6px 12px', borderRadius: 999, background: 'rgba(255,255,255,0.18)', border: '1px solid rgba(255,255,255,0.3)', color: 'white', fontSize: 12, fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                    <Sparkles className="w-3 h-3" />{solution.priceRange} · {solution.duration}
                  </div>
                  <h2 className="text-white mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.1 }}>
                    Lancez votre projet
                    <br />
                    <span className="ts-serif" style={{ color: '#7CC4FF' }}>{solution.shortName.toLowerCase()}</span>
                  </h2>
                  <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 17, maxWidth: 540 }}>Cadrage gratuit puis devis détaillé sous 24h. Pas d'engagement, pas de surprise.</p>
                </div>
                <div className="flex flex-col gap-2.5" style={{ minWidth: 280 }}>
                  <Link to="/contact" className="ts-btn" style={{ background: 'white', color: '#0B5FFF', fontWeight: 600, justifyContent: 'center' }}>Demander un devis <ArrowRight className="w-3.5 h-3.5" /></Link>
                  <Link to="/booking" className="ts-btn" style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.3)', justifyContent: 'center' }}>Réserver un appel</Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default SolutionLandingPage;
