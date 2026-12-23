/**
 * Trinity Studio — Template PAA × Ville (~2 000 pages).
 *
 * URL : /faq/[question-slug]-[city-slug]
 * Indexable. Intent informatif fort + CTA conversion.
 * Schema : FAQPage + BreadcrumbList.
 */
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  HelpCircle,
  MapPin,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SEOHead from '@/components/SEOHead';
import AISnippet from '@/components/AISnippet';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { PAAQuestion } from '@/data/paaQuestions';
import { SeoCity } from '@/data/seoCities';
import {
  paaAnswer,
  paaBreadcrumb,
  paaCanonical,
  paaFAQSchema,
  paaMetaDescription,
  paaPath,
  paaTitle,
  aiPAASnippet,
} from '@/lib/paaContent';

export interface PAALandingPageProps {
  question: PAAQuestion;
  city: SeoCity;
}

const CATEGORY_LABELS: Record<string, string> = {
  prix:     'Prix & Budget',
  delai:    'Délais & Process',
  technique:'Technique',
  agence:   'Choisir son Agence',
  seo:      'Référencement SEO',
  conseil:  'Conseils Stratégiques',
};

const PAALandingPage = ({ question, city }: PAALandingPageProps) => {
  const canonical   = paaCanonical(question, city);
  const title       = paaTitle(question, city);
  const metaDesc    = paaMetaDescription(question, city);
  const paragraphs  = paaAnswer(question, city);
  const faqSchema   = paaFAQSchema(question, city);
  const breadcrumb  = paaBreadcrumb(question, city);
  const aiSnippet   = aiPAASnippet(question, city);
  const catLabel    = CATEGORY_LABELS[question.category] ?? 'FAQ';

  const cityLocative = (() => {
    switch (city.prep) {
      case 'au':   return `au ${city.name.replace(/^Le\s+/, '')}`;
      case 'aux':  return `aux ${city.name.replace(/^Les\s+/, '')}`;
      case "à L'": return `à L'${city.name.replace(/^L['']/, '')}`;
      case 'à La': return `à ${city.name}`;
      default:     return `à ${city.name}`;
    }
  })();

  return (
    <>
      <SEOHead
        title={title}
        description={metaDesc}
        canonical={canonical}
        // Pivot juin 2026 : FAQ « site web » × ville déréférencée (doorway, hors cible).
        noIndex={true}
        structuredData={[faqSchema, breadcrumb]}
      />
      <Header />
      <main className="min-h-screen bg-background">

        {/* ── Breadcrumb ── */}
        <div className="container mx-auto px-4 pt-6 pb-2">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem><BreadcrumbLink asChild><Link to="/">Accueil</Link></BreadcrumbLink></BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem><BreadcrumbLink asChild><Link to="/blog">FAQ</Link></BreadcrumbLink></BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem><BreadcrumbLink asChild><Link to={`/blog?cat=${question.category}`}>{catLabel}</Link></BreadcrumbLink></BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem><BreadcrumbPage>{question.question}</BreadcrumbPage></BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        {/* ── Hero ── */}
        <section className="relative py-16 px-4 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10 pointer-events-none" />
          <div className="container mx-auto relative z-10 max-w-4xl">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="w-4 h-4 text-primary" />
              <span className="ts-eyebrow">{city.name} · {city.region}</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-4">
              <span className="ts-gradient-text">{question.question}</span>
              <span className="block text-xl md:text-2xl font-normal text-muted-foreground mt-2">
                Réponse pour {cityLocative} en 2026
              </span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              {question.shortAnswer}
            </p>
          </div>
        </section>

        {/* ── AI Snippet ── */}
        <section className="container mx-auto px-4 max-w-4xl">
          <AISnippet
            summary={aiSnippet.summary}
            keyPoints={aiSnippet.keyPoints}
            dateVerified={aiSnippet.dateVerified}
            source={aiSnippet.source}
          />
        </section>

        {/* ── Answer ── */}
        <section className="container mx-auto px-4 py-10 max-w-4xl">
          <div className="ts-glass rounded-2xl p-8 space-y-5">
            <div className="flex items-center gap-2 mb-2">
              <HelpCircle className="w-5 h-5 text-primary" />
              <h2 className="text-xl font-semibold">Réponse détaillée</h2>
            </div>
            {paragraphs.map((para, i) => (
              <p key={i} className="text-muted-foreground leading-relaxed">
                {para}
              </p>
            ))}
          </div>
        </section>

        {/* ── Related pages ── */}
        <section className="container mx-auto px-4 pb-10 max-w-4xl">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="ts-glass rounded-xl p-6">
              <div className="flex items-center gap-2 mb-3">
                <MapPin className="w-4 h-4 text-primary" />
                <h3 className="font-semibold">Agence Web {cityLocative}</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Découvrez notre offre de création de site web pour les {city.gentile}.
              </p>
              <Link
                to={`/creation-site-web-${city.slug}`}
                className="ts-btn text-sm inline-flex items-center gap-1"
              >
                Voir nos services <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="ts-glass rounded-xl p-6">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-primary" />
                <h3 className="font-semibold">Tarifs site web {cityLocative}</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Consultez nos grilles tarifaires détaillées pour {city.name}.
              </p>
              <Link
                to={`/tarifs/site-web-${city.slug}`}
                className="ts-btn text-sm inline-flex items-center gap-1"
              >
                Voir les tarifs <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-16 px-4 bg-gradient-to-r from-primary/10 to-secondary/10">
          <div className="container mx-auto max-w-2xl text-center">
            <MessageCircle className="w-10 h-10 text-primary mx-auto mb-4" />
            <h2 className="text-2xl md:text-3xl font-bold mb-3">
              Une question spécifique {cityLocative} ?
            </h2>
            <p className="text-muted-foreground mb-6">
              Notre équipe répond en moins de 2 h aux demandes des professionnels {city.gentile}.
            </p>
            <Link
              to="/contact"
              className="ts-btn inline-flex items-center gap-2 px-6 py-3 text-base"
            >
              Parler à un expert <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
};

export default PAALandingPage;
