/**
 * Trinity Studio — Template unique pour les ~20 pages Use Cases.
 *
 * URL : /use-case/site-web-[slug]
 * Indexable (noIndex=false) car contenu substantiel (intro, fonctionnalités,
 * exemples, budget, FAQ, AI snippet).
 *
 * Design aligné sur la D.A. globale : ts-glass, ts-eyebrow, ts-btn,
 * ts-gradient-text, AISnippet.
 */
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Euro,
  List,
  Sparkles,
  Tag,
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
import { UseCase } from '@/data/useCases';
import {
  aiUseCaseSnippet,
  useCaseBreadcrumb,
  useCaseCanonical,
  useCaseFAQ,
  useCaseFAQSchema,
  useCaseIntro,
  useCaseMetaDescription,
  useCaseTitle,
} from '@/lib/useCaseContent';

export interface UseCasePageProps {
  useCase: UseCase;
}

const CATEGORY_LABELS: Record<string, string> = {
  evenement: 'Événement',
  professionnel: 'Professionnel',
  communautaire: 'Communautaire',
  commercial: 'Commercial',
};

const UseCasePage = ({ useCase }: UseCasePageProps) => {
  const canonical = useCaseCanonical(useCase);
  const intro = useCaseIntro(useCase);
  const faq = useCaseFAQ(useCase);
  const aiSnippet = aiUseCaseSnippet(useCase);

  const breadcrumbItems = [
    { name: 'Accueil', url: 'https://trinitystudio.fr/' },
    { name: 'Use Cases', url: 'https://trinitystudio.fr/use-cases' },
    { name: useCase.title, url: canonical },
  ];

  return (
    <div className="min-h-screen">
      <SEOHead
        title={useCaseTitle(useCase)}
        description={useCaseMetaDescription(useCase)}
        canonicalUrl={canonical}
        // Pivot juin 2026 : use-case « site web » déréférencé (hors cible PME/ETI).
        noIndex={true}
        structuredData={[useCaseFAQSchema(useCase), useCaseBreadcrumb(useCase)]}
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
                  <Link to="/use-cases">Use Cases</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{useCase.title}</BreadcrumbPage>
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
                {CATEGORY_LABELS[useCase.category] ?? useCase.category}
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
                {useCase.headline}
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
                {useCase.description}
              </p>

              <div className="flex flex-wrap gap-3 items-center">
                <Link to="/contact" className="ts-btn ts-btn-primary">
                  Demander un devis
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
                <Link to="/booking" className="ts-btn ts-btn-ghost">
                  Réserver un appel
                </Link>
                <span
                  className="ts-eyebrow"
                  style={{ marginLeft: 8, color: 'var(--ts-ink-muted)' }}
                >
                  Budget indicatif : {useCase.priceRange}
                </span>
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

        {/* FONCTIONNALITÉS CLÉS */}
        <section className="ts-content py-12 lg:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <div className="ts-eyebrow" style={{ marginBottom: 16 }}>
                <List className="w-3.5 h-3.5" />
                Fonctionnalités incluses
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
                Ce que votre site {useCase.title.toLowerCase()} doit intégrer
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {useCase.features.map((feature, i) => (
                  <div key={i} className="ts-glass" style={{ padding: 22 }}>
                    <CheckCircle2
                      className="w-5 h-5 mb-3"
                      style={{ color: 'var(--ts-blue, #2563eb)' }}
                    />
                    <p style={{ fontSize: 15, lineHeight: 1.55, color: 'var(--ts-ink)' }}>
                      {feature}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* EXEMPLES / SOUS-TYPES */}
        <section className="ts-content py-12 lg:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <div className="ts-eyebrow" style={{ marginBottom: 16 }}>
                <Sparkles className="w-3.5 h-3.5" />
                Déclinaisons fréquentes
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
                Exemples de projets {useCase.title.toLowerCase()}
              </h2>
              <div className="grid sm:grid-cols-3 gap-5">
                {useCase.examples.map((example, i) => (
                  <div
                    key={i}
                    className="ts-glass text-center"
                    style={{ padding: 28 }}
                  >
                    <p
                      style={{
                        fontSize: 16,
                        fontWeight: 500,
                        lineHeight: 1.4,
                        color: 'var(--ts-ink)',
                      }}
                    >
                      {example}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* BUDGET + DÉLAI */}
        <section className="ts-content py-12 lg:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <div className="ts-eyebrow" style={{ marginBottom: 16 }}>
                <Euro className="w-3.5 h-3.5" />
                Budget et délai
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
                Combien coûte un site web {useCase.title.toLowerCase()} ?
              </h2>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="ts-glass" style={{ padding: 28 }}>
                  <div className="flex items-center gap-3 mb-4">
                    <Euro
                      className="w-6 h-6"
                      style={{ color: 'var(--ts-blue, #2563eb)' }}
                    />
                    <span style={{ fontSize: 14, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                      Budget indicatif
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: 'clamp(22px, 2.5vw, 30px)',
                      fontWeight: 700,
                      color: 'var(--ts-ink)',
                      marginBottom: 8,
                    }}
                  >
                    {useCase.priceRange}
                  </p>
                  <p style={{ fontSize: 14, color: 'var(--ts-ink-muted)', lineHeight: 1.5 }}>
                    Selon le périmètre fonctionnel. Devis personnalisé sous 24 h.
                  </p>
                </div>
                <div className="ts-glass" style={{ padding: 28 }}>
                  <div className="flex items-center gap-3 mb-4">
                    <Clock
                      className="w-6 h-6"
                      style={{ color: 'var(--ts-blue, #2563eb)' }}
                    />
                    <span style={{ fontSize: 14, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                      Délai de livraison
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: 'clamp(22px, 2.5vw, 30px)',
                      fontWeight: 700,
                      color: 'var(--ts-ink)',
                      marginBottom: 8,
                    }}
                  >
                    {useCase.timeline}
                  </p>
                  <p style={{ fontSize: 14, color: 'var(--ts-ink-muted)', lineHeight: 1.5 }}>
                    À compter du brief validé, en flux agile avec points hebdomadaires.
                  </p>
                </div>
              </div>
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
                FAQ — Site web {useCase.title.toLowerCase()}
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
                Prêt à lancer votre site {useCase.title.toLowerCase()} ?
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
                Devis personnalisé sous 24 h — budget {useCase.priceRange}, livraison en {useCase.timeline}.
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
                  to="/services"
                  style={{ color: 'var(--ts-blue, #2563eb)', textDecoration: 'underline' }}
                >
                  Tous nos services
                </Link>
                {' '}·{' '}
                <Link
                  to="/use-cases"
                  style={{ color: 'var(--ts-blue, #2563eb)', textDecoration: 'underline' }}
                >
                  Tous les use cases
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

export default UseCasePage;
