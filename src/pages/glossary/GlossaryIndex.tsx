/**
 * Trinity Studio — Page index du Glossaire.
 *
 * URL : /glossaire
 * Liste tous les termes regroupés par catégorie avec liens vers chaque page.
 * Indexable — page hub pour le maillage interne du glossaire.
 */
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SEOHead from '@/components/SEOHead';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import {
  GLOSSARY_TERMS,
  GLOSSARY_CATEGORIES,
  type GlossaryCategory,
  type GlossaryTerm,
} from '@/data/glossary';
import { glossaryCategoryLabel } from '@/lib/glossaryContent';

const SITE_ORIGIN = 'https://trinitystudio.fr';

const indexBreadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${SITE_ORIGIN}/` },
    { '@type': 'ListItem', position: 2, name: 'Glossaire', item: `${SITE_ORIGIN}/glossaire` },
  ],
};

const GlossaryIndex = () => {
  const termsByCategory: Record<GlossaryCategory, GlossaryTerm[]> = Object.fromEntries(
    GLOSSARY_CATEGORIES.map((cat) => [
      cat,
      GLOSSARY_TERMS.filter((t) => t.category === cat),
    ]),
  ) as Record<GlossaryCategory, GlossaryTerm[]>;

  return (
    <div className="min-h-screen">
      <SEOHead
        title="Glossaire Web & SEO — Définitions Complètes | Trinity Studio"
        description="80 définitions clés du web, SEO, performance, e-commerce, CMS et marketing digital. Le glossaire de référence de Trinity Studio pour maîtriser le vocabulaire du digital."
        canonicalUrl={`${SITE_ORIGIN}/glossaire`}
        noIndex={false}
        structuredData={[
          indexBreadcrumb,
          {
            '@context': 'https://schema.org',
            '@type': 'DefinedTermSet',
            '@id': `${SITE_ORIGIN}/glossaire#termset`,
            name: 'Glossaire Web & SEO — Trinity Studio',
            url: `${SITE_ORIGIN}/glossaire`,
            description:
              'Glossaire de référence des termes web, SEO, performance, e-commerce, CMS, développement et marketing digital rédigé par Trinity Studio.',
          },
        ]}
        breadcrumbs={[
          { name: 'Accueil', url: `${SITE_ORIGIN}/` },
          { name: 'Glossaire', url: `${SITE_ORIGIN}/glossaire` },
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
                <BreadcrumbPage>Glossaire</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        {/* ── Hero ── */}
        <section className="ts-content pt-10 lg:pt-16 pb-12 lg:pb-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="ts-eyebrow" style={{ marginBottom: 20 }}>
                <span className="ts-dot" />
                <BookOpen className="w-3.5 h-3.5" />
                {GLOSSARY_TERMS.length} termes · {GLOSSARY_CATEGORIES.length} catégories
              </div>
              <h1
                style={{
                  fontSize: 'clamp(32px, 5vw, 58px)',
                  fontWeight: 600,
                  lineHeight: 1.06,
                  letterSpacing: '-0.03em',
                  color: 'var(--ts-ink)',
                  marginBottom: 20,
                }}
              >
                Glossaire{' '}
                <span className="ts-serif ts-gradient-text">Web & SEO</span>
              </h1>
              <p
                style={{
                  fontSize: 'clamp(16px, 1.5vw, 19px)',
                  lineHeight: 1.6,
                  color: 'var(--ts-ink-muted)',
                  maxWidth: '58ch',
                }}
              >
                Toutes les définitions du web, du référencement naturel,
                de la performance et du marketing digital — expliquées clairement
                par l&apos;équipe Trinity Studio.
              </p>
            </div>
          </div>
        </section>

        {/* ── Navigation par catégorie (ancres) ── */}
        <section className="ts-content py-4 lg:py-6">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap gap-2">
              {GLOSSARY_CATEGORIES.map((cat) => (
                <a
                  key={cat}
                  href={`#${cat}`}
                  className="ts-eyebrow ts-btn ts-btn-ghost"
                  style={{ fontSize: 12, padding: '6px 14px' }}
                >
                  {glossaryCategoryLabel(cat)}
                  <span
                    style={{
                      marginLeft: 6,
                      opacity: 0.55,
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {termsByCategory[cat].length}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ── Termes par catégorie ── */}
        {GLOSSARY_CATEGORIES.map((cat) => {
          const terms = termsByCategory[cat];
          if (!terms.length) return null;
          return (
            <section
              key={cat}
              id={cat}
              className="ts-content py-10 lg:py-14"
              style={{ scrollMarginTop: 80 }}
            >
              <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="ts-eyebrow" style={{ marginBottom: 12 }}>
                  <BookOpen className="w-3.5 h-3.5" />
                  {glossaryCategoryLabel(cat)}
                </div>
                <h2
                  style={{
                    fontSize: 'clamp(22px, 2.4vw, 32px)',
                    fontWeight: 600,
                    lineHeight: 1.2,
                    letterSpacing: '-0.02em',
                    marginBottom: 24,
                  }}
                >
                  {glossaryCategoryLabel(cat)}
                </h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {terms.map((term) => (
                    <Link
                      key={term.slug}
                      to={`/glossaire/${term.slug}`}
                      className="ts-glass group flex flex-col gap-2 no-underline"
                      style={{ padding: '18px 20px' }}
                    >
                      <span
                        style={{
                          fontWeight: 600,
                          fontSize: 15,
                          color: 'var(--ts-ink)',
                        }}
                        className="group-hover:text-[var(--ts-blue,#2563eb)] transition-colors"
                      >
                        {term.term}
                      </span>
                      <span
                        style={{
                          fontSize: 13,
                          lineHeight: 1.55,
                          color: 'var(--ts-ink-muted)',
                        }}
                      >
                        {term.shortDefinition.length > 80
                          ? term.shortDefinition.slice(0, 77) + '…'
                          : term.shortDefinition}
                      </span>
                      <span
                        className="ts-eyebrow mt-auto flex items-center gap-1"
                        style={{ fontSize: 11, opacity: 0.55, paddingTop: 4 }}
                      >
                        Lire la définition
                        <ArrowRight className="w-3 h-3" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          );
        })}

        {/* ── CTA bas de page ── */}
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
                Un projet web en tête ?
              </h2>
              <p
                style={{
                  fontSize: 15,
                  lineHeight: 1.65,
                  color: 'var(--ts-ink-muted)',
                  marginBottom: 24,
                  maxWidth: '44ch',
                  margin: '0 auto 24px',
                }}
              >
                Trinity Studio transforme vos objectifs digitaux en sites
                performants. Devis gratuit sous 24 h.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <Link to="/contact" className="ts-btn ts-btn-primary">
                  Discutons de votre projet
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
                <Link to="/services" className="ts-btn ts-btn-ghost">
                  Nos services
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

export default GlossaryIndex;
