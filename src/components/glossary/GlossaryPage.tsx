/**
 * Trinity Studio — Modèle pour les pages Glossaire.
 *
 * URL : /glossaire/[terme-slug]
 * Schemas : DefinedTerm + FAQPage + BreadcrumbList
 * Indexable (noIndex=false), contenu enrichi par terme.
 */
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  ExternalLink,
  Info,
  Sparkles,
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
import type { GlossaryTerm } from '@/data/glossary';
import { GLOSSARY_BY_SLUG } from '@/data/glossary';
import {
  aiGlossarySnippet,
  glossaryBreadcrumb,
  glossaryCanonical,
  glossaryCategoryCTA,
  glossaryCategoryLabel,
  glossaryDefinedTermSchema,
  glossaryFAQ,
  glossaryFAQSchema,
  glossaryMetaDescription,
  glossaryTitle,
} from '@/lib/glossaryContent';

export interface GlossaryPageProps {
  term: GlossaryTerm;
}

const GlossaryPage = ({ term }: GlossaryPageProps) => {
  const canonical = glossaryCanonical(term);
  const faq = glossaryFAQ(term);
  const aiSnippet = aiGlossarySnippet(term);
  const ctaLabel = glossaryCategoryCTA(term.category);
  const categoryLabel = glossaryCategoryLabel(term.category);

  const relatedTermObjects = term.relatedTerms
    .map((slug) => GLOSSARY_BY_SLUG[slug])
    .filter(Boolean) as GlossaryTerm[];

  return (
    <div className="min-h-screen">
      <SEOHead
        title={glossaryTitle(term)}
        description={glossaryMetaDescription(term)}
        canonicalUrl={canonical}
        noIndex={false}
        structuredData={[
          glossaryDefinedTermSchema(term),
          glossaryFAQSchema(term),
          glossaryBreadcrumb(term),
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
                  <Link to="/glossaire">Glossaire</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{term.term}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        {/* ── Hero ── */}
        <section className="ts-content pt-10 lg:pt-16 pb-12 lg:pb-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              {/* Eyebrow catégorie */}
              <div className="ts-eyebrow" style={{ marginBottom: 20 }}>
                <span className="ts-dot" />
                <BookOpen className="w-3.5 h-3.5" />
                {categoryLabel}
              </div>

              <h1
                style={{
                  fontSize: 'clamp(30px, 4.5vw, 52px)',
                  fontWeight: 600,
                  lineHeight: 1.08,
                  letterSpacing: '-0.03em',
                  color: 'var(--ts-ink)',
                  marginBottom: 20,
                }}
              >
                <span className="ts-gradient-text">{term.term}</span>
                <br />
                — Définition
              </h1>

              <p
                style={{
                  fontSize: 'clamp(16px, 1.5vw, 19px)',
                  lineHeight: 1.6,
                  color: 'var(--ts-ink-muted)',
                  maxWidth: '60ch',
                }}
              >
                {term.shortDefinition}
              </p>
            </div>
          </div>
        </section>

        {/* ── AI Snippet ── */}
        <section className="ts-content pb-6">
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

        {/* ── Définition complète ── */}
        <section className="ts-content py-10 lg:py-14">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="ts-eyebrow" style={{ marginBottom: 14 }}>
                <Info className="w-3.5 h-3.5" />
                Définition complète
              </div>
              <h2
                style={{
                  fontSize: 'clamp(22px, 2.4vw, 30px)',
                  fontWeight: 600,
                  lineHeight: 1.2,
                  letterSpacing: '-0.02em',
                  marginBottom: 20,
                }}
              >
                Qu&apos;est-ce que {term.term} ?
              </h2>
              <div
                className="ts-glass"
                style={{ padding: 'clamp(20px, 3vw, 32px)' }}
              >
                <p
                  style={{
                    fontSize: 'clamp(15px, 1.2vw, 17px)',
                    lineHeight: 1.75,
                    color: 'var(--ts-ink-muted)',
                  }}
                >
                  {term.fullDefinition}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Exemple (si disponible) ── */}
        {term.example && (
          <section className="ts-content py-8 lg:py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl">
                <div className="ts-eyebrow" style={{ marginBottom: 12 }}>
                  <ExternalLink className="w-3.5 h-3.5" />
                  Exemple concret
                </div>
                <blockquote
                  className="ts-glass border-l-4"
                  style={{
                    padding: 'clamp(16px, 2vw, 24px)',
                    borderLeftColor: 'var(--ts-blue, #2563eb)',
                  }}
                >
                  <p
                    style={{
                      fontSize: 'clamp(14px, 1.2vw, 16px)',
                      lineHeight: 1.65,
                      color: 'var(--ts-ink)',
                      fontStyle: 'italic',
                    }}
                  >
                    {term.example}
                  </p>
                </blockquote>
              </div>
            </div>
          </section>
        )}

        {/* ── Termes associés ── */}
        {relatedTermObjects.length > 0 && (
          <section className="ts-content py-10 lg:py-14">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl">
                <div className="ts-eyebrow" style={{ marginBottom: 14 }}>
                  <Sparkles className="w-3.5 h-3.5" />
                  Termes associés
                </div>
                <h2
                  style={{
                    fontSize: 'clamp(20px, 2vw, 26px)',
                    fontWeight: 600,
                    lineHeight: 1.2,
                    letterSpacing: '-0.02em',
                    marginBottom: 20,
                  }}
                >
                  Pour aller plus loin
                </h2>
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {relatedTermObjects.map((related) => (
                    <Link
                      key={related.slug}
                      to={`/glossaire/${related.slug}`}
                      className="ts-glass group flex flex-col gap-2 no-underline"
                      style={{ padding: '16px 20px' }}
                    >
                      <span
                        className="ts-eyebrow"
                        style={{ fontSize: 11, opacity: 0.65 }}
                      >
                        {glossaryCategoryLabel(related.category)}
                      </span>
                      <span
                        style={{
                          fontWeight: 600,
                          fontSize: 15,
                          color: 'var(--ts-ink)',
                        }}
                        className="group-hover:text-[var(--ts-blue,#2563eb)] transition-colors"
                      >
                        {related.term}
                      </span>
                      <span
                        style={{
                          fontSize: 13,
                          lineHeight: 1.5,
                          color: 'var(--ts-ink-muted)',
                        }}
                      >
                        {related.shortDefinition.length > 70
                          ? related.shortDefinition.slice(0, 67) + '…'
                          : related.shortDefinition}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ── FAQ ── */}
        <section className="ts-content py-10 lg:py-14">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="ts-eyebrow" style={{ marginBottom: 14 }}>
                <Sparkles className="w-3.5 h-3.5" />
                Questions fréquentes
              </div>
              <h2
                style={{
                  fontSize: 'clamp(20px, 2vw, 28px)',
                  fontWeight: 600,
                  lineHeight: 1.2,
                  letterSpacing: '-0.02em',
                  marginBottom: 20,
                }}
              >
                FAQ — {term.term}
              </h2>
              <Accordion type="single" collapsible className="w-full">
                {faq.map((item, i) => (
                  <AccordionItem
                    key={i}
                    value={`item-${i}`}
                    className="ts-glass"
                    style={{ marginBottom: 10, padding: '4px 18px' }}
                  >
                    <AccordionTrigger className="text-left">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent>
                      <p
                        style={{
                          color: 'var(--ts-ink-muted)',
                          lineHeight: 1.65,
                          fontSize: 15,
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

        {/* ── CTA final ── */}
        <section className="ts-content py-14 lg:py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className="ts-glass max-w-2xl mx-auto text-center"
              style={{ padding: 'clamp(28px, 4vw, 48px)' }}
            >
              <h2
                style={{
                  fontSize: 'clamp(20px, 2.2vw, 28px)',
                  fontWeight: 600,
                  letterSpacing: '-0.02em',
                  marginBottom: 12,
                }}
              >
                Besoin d&apos;aide pour {ctaLabel.toLowerCase()} ?
              </h2>
              <p
                style={{
                  fontSize: 15,
                  lineHeight: 1.65,
                  color: 'var(--ts-ink-muted)',
                  marginBottom: 24,
                  maxWidth: '46ch',
                  margin: '0 auto 24px',
                }}
              >
                Trinity Studio vous accompagne de la stratégie à la mise en
                production. Devis gratuit sous 24 h, sans engagement.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <Link to="/contact" className="ts-btn ts-btn-primary">
                  Discutons de votre projet
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
                <Link to="/glossaire" className="ts-btn ts-btn-ghost">
                  Retour au glossaire
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default GlossaryPage;
