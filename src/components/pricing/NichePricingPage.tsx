/**
 * Trinity Studio — Template pour les pages Tarifs Niche.
 *
 * URL : /tarifs/site-web-[niche-slug]
 * Intent : "Combien coûte un site web pour [profession] en 2026 ?"
 *
 * Structure :
 *   1. SEOHead (3 JSON-LD : FAQPage + Product + BreadcrumbList)
 *   2. Breadcrumb
 *   3. Hero (H1 + sous-titre + CTA)
 *   4. AISnippet
 *   5. Intro éditoriale (3 paragraphes)
 *   6. Tableau tarifaire 3 colonnes (Starter / Pro / Premium)
 *   7. Facteurs influençant le prix
 *   8. FAQ (Accordion)
 *   9. CTA final
 */
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Euro,
  HelpCircle,
  Info,
  Layers,
  Sparkles,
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
import AISnippet from '@/components/AISnippet';
import { SeoNiche } from '@/data/seoNiches';
import {
  aiNichePricingSnippet,
  nichePricingBreadcrumb,
  nichePricingCanonical,
  nichePricingFAQ,
  nichePricingFAQSchema,
  nichePricingFactors,
  nichePricingIntro,
  nichePricingMetaDescription,
  nichePricingProductSchema,
  nichePricingTitle,
  nichePricingTiers,
} from '@/lib/nichePricingContent';

export interface NichePricingPageProps {
  niche: SeoNiche;
}

const NichePricingPage = ({ niche }: NichePricingPageProps) => {
  const canonical = nichePricingCanonical(niche);
  const intro = nichePricingIntro(niche);
  const tiers = nichePricingTiers(niche);
  const factors = nichePricingFactors(niche);
  const faq = nichePricingFAQ(niche);
  const aiSnippet = aiNichePricingSnippet(niche);

  return (
    <div className="min-h-screen">
      <SEOHead
        title={nichePricingTitle(niche)}
        description={nichePricingMetaDescription(niche)}
        canonicalUrl={canonical}
        // Pivot juin 2026 : tarif « site web » par niche déréférencé (hors cible).
        noIndex={true}
        structuredData={[
          nichePricingFAQSchema(niche),
          nichePricingProductSchema(niche),
          nichePricingBreadcrumb(niche),
        ]}
      />

      <Header />

      <main>
        {/* ── Breadcrumb ── */}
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
                  <Link to="/tarifs">Tarifs</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>
                  Tarifs {niche.professionLabel} {niche.specialtyLabel}
                </BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        {/* ── Hero ── */}
        <section className="ts-content pt-10 lg:pt-16 pb-16 lg:pb-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <div className="ts-eyebrow" style={{ marginBottom: 24 }}>
                <span className="ts-dot" />
                <Euro className="w-3.5 h-3.5" />
                Tarifs 2026
                <Layers className="w-3.5 h-3.5 ml-2" />
                {niche.professionLabel}
              </div>

              <h1
                style={{
                  fontSize: 'clamp(30px, 4.5vw, 56px)',
                  fontWeight: 600,
                  lineHeight: 1.08,
                  letterSpacing: '-0.03em',
                  color: 'var(--ts-ink)',
                  marginBottom: 24,
                }}
              >
                Combien coûte un site web pour{' '}
                {niche.article === 'une' ? 'une' : 'un'}{' '}
                {niche.profession} {niche.specialty} ?
                <br />
                <span className="ts-serif ts-gradient-text">
                  Prix & Devis 2026
                </span>
              </h1>

              <p
                style={{
                  fontSize: 'clamp(16px, 1.5vw, 20px)',
                  lineHeight: 1.55,
                  color: 'var(--ts-ink-muted)',
                  marginBottom: 32,
                  maxWidth: '54ch',
                }}
              >
                Tarifs transparents, sans abonnement caché. De{' '}
                {tiers[0].price} (Starter) à {tiers[2].price} (Premium) —
                choisissez la formule adaptée à vos ambitions.
              </p>

              <div className="flex flex-wrap gap-3 items-center">
                <Link to="/contact" className="ts-btn ts-btn-primary">
                  Obtenir un devis gratuit
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
                <Link to="/booking" className="ts-btn ts-btn-ghost">
                  Réserver un appel
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ── AISnippet ── */}
        <section className="ts-content pb-8">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <AISnippet
                summary={aiSnippet.summary}
                keyPoints={aiSnippet.keyPoints}
                dateVerified={aiSnippet.dateVerified}
                source={aiSnippet.source}
              />
            </div>
          </div>
        </section>

        {/* ── Intro éditoriale ── */}
        <section className="ts-content py-10 lg:py-14">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-5">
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

        {/* ── Tableau tarifaire ── */}
        <section className="ts-content py-12 lg:py-18">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
              <div className="ts-eyebrow" style={{ marginBottom: 16 }}>
                <Euro className="w-3.5 h-3.5" />
                Nos formules
              </div>
              <h2
                style={{
                  fontSize: 'clamp(24px, 2.8vw, 34px)',
                  fontWeight: 600,
                  lineHeight: 1.15,
                  letterSpacing: '-0.02em',
                  marginBottom: 32,
                }}
              >
                3 formules pour {niche.article}{' '}
                {niche.professionLabel.toLowerCase()} {niche.specialty}
              </h2>

              <div className="grid md:grid-cols-3 gap-6">
                {tiers.map((tier) => (
                  <div
                    key={tier.name}
                    className="ts-glass flex flex-col"
                    style={{
                      padding: 'clamp(20px, 2.5vw, 30px)',
                      border: tier.highlight
                        ? '2px solid var(--ts-blue, #2563eb)'
                        : undefined,
                      position: 'relative',
                    }}
                  >
                    {tier.highlight && (
                      <div
                        style={{
                          position: 'absolute',
                          top: -12,
                          left: '50%',
                          transform: 'translateX(-50%)',
                          background: 'var(--ts-blue, #2563eb)',
                          color: '#fff',
                          fontSize: 12,
                          fontWeight: 600,
                          letterSpacing: '0.05em',
                          padding: '3px 14px',
                          borderRadius: 99,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        Le plus populaire
                      </div>
                    )}

                    <div style={{ marginBottom: 8 }}>
                      <span
                        className="ts-eyebrow"
                        style={{ opacity: 0.7, marginBottom: 6, display: 'block' }}
                      >
                        {tier.name}
                      </span>
                      <span
                        style={{
                          fontSize: 'clamp(26px, 3vw, 36px)',
                          fontWeight: 700,
                          letterSpacing: '-0.03em',
                          color: tier.highlight
                            ? 'var(--ts-blue, #2563eb)'
                            : 'var(--ts-ink)',
                        }}
                      >
                        {tier.price}
                      </span>
                    </div>

                    <ul className="space-y-2.5 flex-1 mt-4 mb-6">
                      {tier.features.map((feat, fi) => (
                        <li
                          key={fi}
                          className="flex items-start gap-2"
                          style={{ fontSize: 14, lineHeight: 1.5, color: 'var(--ts-ink)' }}
                        >
                          <CheckCircle2
                            className="w-4 h-4 shrink-0 mt-0.5"
                            style={{ color: 'var(--ts-blue, #2563eb)', opacity: tier.highlight ? 1 : 0.6 }}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      to="/contact"
                      className={`ts-btn ${tier.highlight ? 'ts-btn-primary' : 'ts-btn-ghost'} w-full justify-center`}
                    >
                      Choisir {tier.name}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </div>
                ))}
              </div>

              <p
                style={{
                  marginTop: 20,
                  fontSize: 13,
                  color: 'var(--ts-ink-muted)',
                  textAlign: 'center',
                }}
              >
                Tous les tarifs sont indicatifs HT. Devis personnalisé gratuit sous 24 h.
              </p>
            </div>
          </div>
        </section>

        {/* ── Facteurs influençant le prix ── */}
        <section className="ts-content py-12 lg:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <div className="ts-eyebrow" style={{ marginBottom: 16 }}>
                <Info className="w-3.5 h-3.5" />
                Ce qui fait varier le prix
              </div>
              <h2
                style={{
                  fontSize: 'clamp(24px, 2.8vw, 34px)',
                  fontWeight: 600,
                  lineHeight: 1.15,
                  letterSpacing: '-0.02em',
                  marginBottom: 28,
                }}
              >
                Facteurs de prix pour un site web{' '}
                {niche.professionLabel.toLowerCase()} {niche.specialty}
              </h2>
              <div className="grid md:grid-cols-2 gap-5">
                {factors.map((factor, i) => (
                  <div key={i} className="ts-glass" style={{ padding: 22 }}>
                    <h3
                      style={{
                        fontSize: 16,
                        fontWeight: 600,
                        lineHeight: 1.3,
                        color: 'var(--ts-ink)',
                        marginBottom: 10,
                      }}
                    >
                      {factor.title}
                    </h3>
                    <p
                      style={{
                        fontSize: 14,
                        lineHeight: 1.6,
                        color: 'var(--ts-ink-muted)',
                      }}
                    >
                      {factor.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="ts-content py-12 lg:py-16" data-faq>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="ts-eyebrow" style={{ marginBottom: 16 }}>
                <HelpCircle className="w-3.5 h-3.5" />
                Questions fréquentes
              </div>
              <h2
                style={{
                  fontSize: 'clamp(24px, 2.8vw, 34px)',
                  fontWeight: 600,
                  lineHeight: 1.15,
                  letterSpacing: '-0.02em',
                  marginBottom: 24,
                }}
              >
                FAQ — Tarifs site web {niche.professionLabel.toLowerCase()}{' '}
                {niche.specialty}
              </h2>
              <Accordion type="single" collapsible className="w-full">
                {faq.map((item, i) => (
                  <AccordionItem
                    key={i}
                    value={`faq-${i}`}
                    className="ts-glass"
                    style={{ marginBottom: 12, padding: '4px 18px' }}
                  >
                    <AccordionTrigger className="text-left">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent>
                      <p
                        style={{ color: 'var(--ts-ink-muted)', lineHeight: 1.65 }}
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

        {/* ── CTA final ── */}
        <section className="ts-content py-16 lg:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className="ts-glass max-w-3xl mx-auto text-center"
              style={{ padding: 'clamp(28px, 4vw, 48px)' }}
            >
              <div className="ts-eyebrow justify-center" style={{ marginBottom: 16 }}>
                <Sparkles className="w-3.5 h-3.5" />
                Devis gratuit
              </div>
              <h2
                style={{
                  fontSize: 'clamp(22px, 2.4vw, 30px)',
                  fontWeight: 600,
                  letterSpacing: '-0.02em',
                  marginBottom: 14,
                }}
              >
                Discutons de votre projet de site web{' '}
                {niche.professionLabel.toLowerCase()} {niche.specialty}
              </h2>
              <p
                style={{
                  fontSize: 16,
                  lineHeight: 1.6,
                  color: 'var(--ts-ink-muted)',
                  marginBottom: 28,
                }}
              >
                Un échange de 30 minutes pour cadrer votre projet et vous
                envoyer un devis personnalisé sous 24 h. Sans engagement.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <Link to="/contact" className="ts-btn ts-btn-primary">
                  Obtenir un devis gratuit
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
                <Link to="/booking" className="ts-btn ts-btn-ghost">
                  Réserver un appel
                </Link>
              </div>
              <p
                style={{
                  marginTop: 28,
                  fontSize: 13,
                  color: 'var(--ts-ink-muted)',
                }}
              >
                Voir aussi :{' '}
                <Link
                  to={`/agence-web-pour-${niche.slug}`}
                  style={{
                    color: 'var(--ts-blue, #2563eb)',
                    textDecoration: 'underline',
                  }}
                >
                  Site web {niche.professionLabel} {niche.specialty}
                </Link>{' '}
                ·{' '}
                <Link
                  to="/tarifs"
                  style={{
                    color: 'var(--ts-blue, #2563eb)',
                    textDecoration: 'underline',
                  }}
                >
                  Tous nos tarifs
                </Link>
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default NichePricingPage;
