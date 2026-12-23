/**
 * Trinity Studio — Template unique pour les ~10 pages Budget.
 *
 * URL : /budget/site-web-[slug]
 * Indexable (noIndex=false) car contenu substantiel.
 *
 * Design aligné sur la D.A. globale : ts-glass, ts-eyebrow, ts-btn,
 * ts-gradient-text, AISnippet.
 */
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Euro,
  Sparkles,
  ThumbsUp,
  User,
  XCircle,
} from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SEOHead from '@/components/SEOHead';
import AISnippet from '@/components/AISnippet';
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
import { BudgetBracket } from '@/data/budgetBrackets';
import {
  aiBudgetSnippet,
  budgetBreadcrumb,
  budgetCanonical,
  budgetFAQ,
  budgetFAQSchema,
  budgetIntro,
  budgetMetaDescription,
  budgetTitle,
} from '@/lib/budgetContent';

export interface BudgetPageProps {
  bracket: BudgetBracket;
}

const BudgetPage = ({ bracket }: BudgetPageProps) => {
  const canonical = budgetCanonical(bracket);
  const intro = budgetIntro(bracket);
  const faq = budgetFAQ(bracket);
  const aiSnippet = aiBudgetSnippet(bracket);

  const breadcrumbItems = [
    { name: 'Accueil', url: 'https://trinitystudio.fr/' },
    { name: 'Tarifs et budgets', url: 'https://trinitystudio.fr/budget' },
    { name: bracket.headline, url: canonical },
  ];

  return (
    <div className="min-h-screen">
      <SEOHead
        title={budgetTitle(bracket)}
        description={budgetMetaDescription(bracket)}
        canonicalUrl={canonical}
        // Pivot juin 2026 : tranche budget « site web » déréférencée (hors cible).
        noIndex={true}
        structuredData={[budgetFAQSchema(bracket), budgetBreadcrumb(bracket)]}
        breadcrumbs={breadcrumbItems}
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
                  <Link to="/budget">Tarifs et budgets</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{bracket.headline}</BreadcrumbPage>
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
                <Euro className="w-3.5 h-3.5" />
                Budget site web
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
                {bracket.headline}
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
                {bracket.description}
              </p>

              <div className="flex flex-wrap gap-3 items-center">
                <Link to="/contact" className="ts-btn ts-btn-primary">
                  Demander un devis
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
                <Link to="/booking" className="ts-btn ts-btn-ghost">
                  Réserver un appel
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* INTRO + AI SNIPPET */}
        <section className="ts-content py-12 lg:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-5">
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

        {/* CE QUE VOUS OBTENEZ */}
        <section className="ts-content py-12 lg:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <div className="ts-eyebrow" style={{ marginBottom: 16 }}>
                <CheckCircle2 className="w-3.5 h-3.5" />
                Livrables inclus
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
                Ce que vous obtenez à {bracket.label}
              </h2>
              <ul className="space-y-4">
                {bracket.whatYouGet.map((item, i) => (
                  <li
                    key={i}
                    className="ts-glass flex gap-3 items-start"
                    style={{ padding: 18 }}
                  >
                    <CheckCircle2
                      className="w-5 h-5 mt-0.5 flex-shrink-0"
                      style={{ color: 'var(--ts-blue, #2563eb)' }}
                    />
                    <span style={{ fontSize: 16, lineHeight: 1.55, color: 'var(--ts-ink)' }}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* CE QUI N'EST PAS INCLUS */}
        <section className="ts-content py-12 lg:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <div className="ts-eyebrow" style={{ marginBottom: 16 }}>
                <XCircle className="w-3.5 h-3.5" />
                Hors périmètre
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
                Ce qui n'est pas inclus à {bracket.label}
              </h2>
              <ul className="space-y-4">
                {bracket.limitations.map((item, i) => (
                  <li
                    key={i}
                    className="ts-glass flex gap-3 items-start"
                    style={{ padding: 18 }}
                  >
                    <XCircle
                      className="w-5 h-5 mt-0.5 flex-shrink-0"
                      style={{ color: 'var(--ts-ink-muted)' }}
                    />
                    <span style={{ fontSize: 16, lineHeight: 1.55, color: 'var(--ts-ink-muted)' }}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* IDÉAL POUR */}
        <section className="ts-content py-12 lg:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <div className="ts-eyebrow" style={{ marginBottom: 16 }}>
                <User className="w-3.5 h-3.5" />
                Profils recommandés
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
                Ce budget est idéal pour…
              </h2>
              <div className="grid sm:grid-cols-2 gap-5">
                {bracket.idealFor.map((profile, i) => (
                  <div
                    key={i}
                    className="ts-glass flex gap-3 items-start"
                    style={{ padding: 22 }}
                  >
                    <ThumbsUp
                      className="w-5 h-5 mt-0.5 flex-shrink-0"
                      style={{ color: 'var(--ts-blue, #2563eb)' }}
                    />
                    <span style={{ fontSize: 15, lineHeight: 1.55, color: 'var(--ts-ink)' }}>
                      {profile}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* RECOMMANDATION TRINITY STUDIO */}
        <section className="ts-content py-12 lg:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className="ts-glass max-w-3xl"
              style={{ padding: 'clamp(24px, 3vw, 40px)' }}
            >
              <div className="ts-eyebrow" style={{ marginBottom: 16 }}>
                <Sparkles className="w-3.5 h-3.5" />
                Conseil Trinity Studio
              </div>
              <h2
                style={{
                  fontSize: 'clamp(22px, 2.4vw, 28px)',
                  fontWeight: 600,
                  lineHeight: 1.2,
                  letterSpacing: '-0.02em',
                  marginBottom: 16,
                }}
              >
                Notre recommandation pour {bracket.label}
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.7, color: 'var(--ts-ink-muted)' }}>
                {bracket.recommendation}
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="ts-content py-12 lg:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="ts-eyebrow" style={{ marginBottom: 16 }}>
                <Sparkles className="w-3.5 h-3.5" />
                Questions fréquentes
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
                FAQ — Site web à {bracket.label}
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
                      <p style={{ color: 'var(--ts-ink-muted)', lineHeight: 1.6 }}>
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
                Lancez votre projet à {bracket.label}
              </h2>
              <p
                style={{
                  fontSize: 16,
                  lineHeight: 1.6,
                  color: 'var(--ts-ink-muted)',
                  marginBottom: 24,
                }}
              >
                Un échange de 30 minutes pour cadrer votre projet, sans engagement.
                Devis personnalisé et fixe sous 24 h.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <Link to="/contact" className="ts-btn ts-btn-primary">
                  Demander un devis gratuit
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
                <Link to="/booking" className="ts-btn ts-btn-ghost">
                  Réserver un appel
                </Link>
              </div>
              <p
                style={{
                  marginTop: 28,
                  fontSize: 14,
                  color: 'var(--ts-ink-muted)',
                }}
              >
                Voir aussi :{' '}
                <Link
                  to="/budget"
                  style={{ color: 'var(--ts-blue, #2563eb)', textDecoration: 'underline' }}
                >
                  Tous les budgets
                </Link>
                {' '}·{' '}
                <Link
                  to="/services"
                  style={{ color: 'var(--ts-blue, #2563eb)', textDecoration: 'underline' }}
                >
                  Nos services
                </Link>
                {' '}·{' '}
                <Link
                  to="/use-cases"
                  style={{ color: 'var(--ts-blue, #2563eb)', textDecoration: 'underline' }}
                >
                  Use cases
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

export default BudgetPage;
