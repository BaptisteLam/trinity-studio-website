/**
 * Trinity Studio — Modèle unique pour les 2 060+ pages hyper-niche
 * (ex: /agence-web-pour-avocat-droit-famille).
 *
 * Réutilise la D.A. globale du site (ts-glass, ts-eyebrow, ts-btn,
 * ts-gradient-text). Le contenu est entièrement dérivé du générateur
 * `nicheSeoContent.ts` à partir d'une `SeoNiche`.
 *
 * Pages crawlables (sitemap), invisibles dans le menu. Liens internes
 * vers la page secteur mère et la page services pour transmettre
 * l'autorité SEO sans cannibaliser.
 */
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Tag,
  Target,
  Lightbulb,
} from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SEOHead from '@/components/SEOHead';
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
import { SeoNiche } from '@/data/seoNiches';
import {
  nicheBreadcrumbs,
  nicheCanonical,
  nicheCTA,
  nicheFAQ,
  nicheFAQSchema,
  nicheH1,
  nicheHookline,
  nicheImageAlt,
  nicheIntro,
  nicheKeywords,
  nicheMetaDescription,
  nicheParentLink,
  nichePainPoints,
  nichePriceRange,
  nicheServiceSchema,
  nicheTitle,
  nicheUseCases,
} from '@/lib/nicheSeoContent';
import AISnippet from '@/components/AISnippet';
import { aiNicheSnippet } from '@/lib/aiOptimizedContent';

const NicheSeoLandingPage = ({ niche }: { niche: SeoNiche }) => {
  const canonical = nicheCanonical(niche);
  const intro = nicheIntro(niche);
  const pains = nichePainPoints(niche);
  const cases = nicheUseCases(niche);
  const faq = nicheFAQ(niche);
  const breadcrumbs = nicheBreadcrumbs(niche);
  const parent = nicheParentLink(niche);
  const cta = nicheCTA(niche);
  const range = nichePriceRange(niche);
  const aiSnippet = aiNicheSnippet(niche);

  return (
    <div className="min-h-screen">
      <SEOHead
        title={nicheTitle(niche)}
        description={nicheMetaDescription(niche)}
        keywords={nicheKeywords(niche)}
        canonicalUrl={canonical}
        noIndex
        structuredData={[nicheServiceSchema(niche), nicheFAQSchema(niche)]}
        breadcrumbs={breadcrumbs}
      />

      <Header />

      <main>
        {/* Breadcrumb */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link to="/">Accueil</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link to="/services">Services</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>
                  {niche.professionLabel} {niche.specialtyLabel}
                </BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        {/* HERO */}
        <section className="ts-content pt-10 lg:pt-16 pb-16 lg:pb-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <div className="ts-eyebrow" style={{ marginBottom: 24 }}>
                <span className="ts-dot" />
                <Tag className="w-3.5 h-3.5" />
                {niche.professionLabel} · {niche.specialtyLabel}
              </div>

              <h1
                style={{
                  fontSize: 'clamp(32px, 5vw, 60px)',
                  fontWeight: 600,
                  lineHeight: 1.05,
                  letterSpacing: '-0.03em',
                  color: 'var(--ts-ink)',
                  marginBottom: 24,
                }}
              >
                {nicheH1(niche)}
                <br />
                <span className="ts-serif ts-gradient-text">Trinity Studio</span>
              </h1>

              <p
                style={{
                  fontSize: 'clamp(17px, 1.6vw, 21px)',
                  lineHeight: 1.55,
                  color: 'var(--ts-ink-muted)',
                  marginBottom: 32,
                  maxWidth: '52ch',
                }}
              >
                {nicheHookline(niche)}
              </p>

              <div className="flex flex-wrap gap-3 items-center">
                <Link to="/contact" className="ts-btn ts-btn-primary">
                  {cta}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
                <Link to="/booking" className="ts-btn ts-btn-ghost">
                  Réserver un appel
                </Link>
                <span
                  className="ts-eyebrow"
                  style={{ marginLeft: 8, color: 'var(--ts-ink-muted)' }}
                >
                  Budget indicatif : {range}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* INTRO 250-350 mots */}
        <section className="ts-content py-12 lg:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-5">
              {/* AI Snippet — résumé factuel pour LLMs et AI Overviews */}
              <AISnippet
                summary={aiSnippet.summary}
                keyPoints={aiSnippet.keyPoints}
                dateVerified={aiSnippet.dateVerified}
                source={aiSnippet.source}
              />
              {intro.map((p, i) => (
                <p
                  key={i}
                  style={{
                    fontSize: 'clamp(15px, 1.25vw, 17px)',
                    lineHeight: 1.7,
                    color: 'var(--ts-ink-muted)',
                  }}
                >
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* PAIN POINTS */}
        <section className="ts-content py-12 lg:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <div className="ts-eyebrow" style={{ marginBottom: 16 }}>
                <Target className="w-3.5 h-3.5" />
                Les blocages de votre niche
              </div>
              <h2
                style={{
                  fontSize: 'clamp(26px, 3vw, 36px)',
                  fontWeight: 600,
                  lineHeight: 1.15,
                  letterSpacing: '-0.02em',
                  marginBottom: 28,
                }}
              >
                Les freins typiques pour {niche.article}{' '}
                {niche.professionLabel.toLowerCase()} en {niche.specialty}
              </h2>
              <div className="grid md:grid-cols-3 gap-5">
                {pains.map((p, i) => (
                  <div key={i} className="ts-glass" style={{ padding: 22 }}>
                    <div
                      className="ts-eyebrow"
                      style={{ marginBottom: 10, opacity: 0.7 }}
                    >
                      Frein {i + 1}
                    </div>
                    <p
                      style={{
                        fontSize: 15,
                        lineHeight: 1.55,
                        color: 'var(--ts-ink)',
                      }}
                    >
                      {p}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* USE CASES */}
        <section className="ts-content py-12 lg:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <div className="ts-eyebrow" style={{ marginBottom: 16 }}>
                <Lightbulb className="w-3.5 h-3.5" />
                Comment Trinity Studio répond
              </div>
              <h2
                style={{
                  fontSize: 'clamp(26px, 3vw, 36px)',
                  fontWeight: 600,
                  lineHeight: 1.15,
                  letterSpacing: '-0.02em',
                  marginBottom: 28,
                }}
              >
                Cas d'usage concrets pour {niche.specialty}
              </h2>
              <ul className="space-y-4">
                {cases.map((c, i) => (
                  <li
                    key={i}
                    className="ts-glass flex gap-3 items-start"
                    style={{ padding: 18 }}
                  >
                    <CheckCircle2
                      className="w-5 h-5 mt-0.5 flex-shrink-0"
                      style={{ color: 'var(--ts-blue, #2563eb)' }}
                    />
                    <span
                      style={{
                        fontSize: 16,
                        lineHeight: 1.55,
                        color: 'var(--ts-ink)',
                      }}
                    >
                      {c}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="ts-content py-12 lg:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="ts-eyebrow" style={{ marginBottom: 16 }}>
                <Sparkles className="w-3.5 h-3.5" />
                Vos questions
              </div>
              <h2
                style={{
                  fontSize: 'clamp(26px, 3vw, 36px)',
                  fontWeight: 600,
                  lineHeight: 1.15,
                  letterSpacing: '-0.02em',
                  marginBottom: 24,
                }}
              >
                FAQ — Site web {niche.professionLabel.toLowerCase()}{' '}
                {niche.specialty}
              </h2>
              <Accordion type="single" collapsible className="w-full">
                {faq.map((item, i) => (
                  <AccordionItem
                    key={i}
                    value={`item-${i}`}
                    className="ts-glass"
                    style={{ marginBottom: 12, padding: '4px 18px' }}
                  >
                    <AccordionTrigger className="text-left">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent>
                      <p
                        style={{
                          color: 'var(--ts-ink-muted)',
                          lineHeight: 1.6,
                        }}
                      >
                        {item.answer}
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="ts-content py-16 lg:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className="ts-glass max-w-3xl mx-auto text-center"
              style={{ padding: 'clamp(28px, 4vw, 48px)' }}
            >
              <h2
                style={{
                  fontSize: 'clamp(24px, 2.6vw, 32px)',
                  fontWeight: 600,
                  letterSpacing: '-0.02em',
                  marginBottom: 14,
                }}
              >
                Discutons de votre projet
              </h2>
              <p
                style={{
                  fontSize: 16,
                  lineHeight: 1.6,
                  color: 'var(--ts-ink-muted)',
                  marginBottom: 24,
                }}
              >
                Un échange de 30 minutes pour cadrer votre site web{' '}
                {niche.professionLabel.toLowerCase()} {niche.specialty}, sans
                engagement. Devis personnalisé sous 24 h.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <Link to="/contact" className="ts-btn ts-btn-primary">
                  {cta}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
                <Link to="/booking" className="ts-btn ts-btn-ghost">
                  Réserver un appel
                </Link>
              </div>
              {parent && (
                <p
                  style={{
                    marginTop: 28,
                    fontSize: 14,
                    color: 'var(--ts-ink-muted)',
                  }}
                >
                  Voir aussi :{' '}
                  <Link
                    to={parent.href}
                    style={{
                      color: 'var(--ts-blue, #2563eb)',
                      textDecoration: 'underline',
                    }}
                  >
                    {parent.label}
                  </Link>{' '}
                  · <Link to="/services" style={{ color: 'var(--ts-blue, #2563eb)', textDecoration: 'underline' }}>Tous nos services</Link>
                </p>
              )}
            </div>
          </div>
        </section>

        {/* SR-only image alt placeholder pour le SEO accessibility */}
        <span className="sr-only">{nicheImageAlt(niche)}</span>
      </main>

      <Footer />
    </div>
  );
};

export default NicheSeoLandingPage;
