import { useMemo } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SEOHead from '@/components/SEOHead';
import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft, Clock, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { RelatedArticles } from '@/components/blog/RelatedArticles';
import { ProgrammaticPageLink } from '@/components/blog/ProgrammaticPageLink';
import { heroBySlug } from '@/lib/blogHeroes';
import { blogArticles } from '@/data/blogArticles';
import { enrichArticles } from '@/lib/blogFilters';
import { useTranslation } from '@/hooks/useTranslation';

interface ArticleLayoutProps {
  title: string;
  description: string;
  keywords: string;
  readTime: string;
  date: string;
  datePublished?: string;
  heroImage?: string;
  wordCount?: number;
  extraStructuredData?: object | object[];
  children: React.ReactNode;
}

const ArticleLayout = ({
  title,
  description,
  keywords,
  readTime,
  date,
  datePublished = '2026-04-01',
  heroImage,
  wordCount,
  extraStructuredData,
  children,
}: ArticleLayoutProps) => {
  const location = useLocation();
  // Réponse directe en tête d'article (format citable par les moteurs IA) :
  // première question de la FAQ structurée de l'article, quand elle existe.
  const faqBlock = [extraStructuredData].flat().find(
    (d) => (d as { '@type'?: string } | undefined)?.['@type'] === 'FAQPage',
  ) as { mainEntity?: { name?: string; acceptedAnswer?: { text?: string } }[] } | undefined;
  const quickAnswer = faqBlock?.mainEntity?.[0];
  // Canonical normalisé SANS slash final : /blog/x et /blog/x/ doivent pointer
  // vers la MÊME URL canonique, sinon Google indexe les 2 variantes et dilue le
  // ranking (constaté en Search Console : doublons trailing-slash sur le blog).
  const canonicalPath = location.pathname.replace(/\/+$/, '') || '/';
  const canonicalUrl = `https://trinitystudio.fr${canonicalPath}`;
  const { language } = useTranslation();
  const isFr = language === 'fr';
  const currentSlug = location.pathname.replace(/^\/blog\//, '').replace(/\/$/, '');

  // 3 articles connexes : même secteur ou même région, fallback sur la
  // popularité — pour maximiser le maillage interne entre articles.
  const currentArticle = useMemo(
    () => enrichArticles(blogArticles).find((a) => a.slug === currentSlug),
    [currentSlug],
  );

  const relatedArticles = useMemo(() => {
    const enriched = enrichArticles(blogArticles).filter(
      (a) => a.slug !== currentSlug,
    );
    const current = currentArticle;
    if (!current) {
      return enriched
        .sort((a, b) => b.popularity - a.popularity)
        .slice(0, 3);
    }
    const score = (a: typeof enriched[number]) => {
      let s = 0;
      if (current.sector && a.sector === current.sector) s += 30;
      if (current.region && a.region === current.region) s += 20;
      if (a.category === current.category) s += 15;
      s += a.popularity * 0.3;
      return s;
    };
    return [...enriched].sort((a, b) => score(b) - score(a)).slice(0, 3);
  }, [currentSlug]);
  const absoluteHeroImage =
    heroImage && heroImage.startsWith('http')
      ? heroImage
      : heroImage
      ? `https://trinitystudio.fr${heroImage}`
      : undefined;
  const dateModified = datePublished;

  const breadcrumbs = [
    { name: 'Accueil', url: 'https://trinitystudio.fr/' },
    { name: 'Blog', url: 'https://trinitystudio.fr/blog' },
    { name: title, url: canonicalUrl },
  ];

  const blogPostingSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description: description,
    keywords: keywords,
    author: {
      '@type': 'Person',
      name: 'Baptiste Lamidey',
      jobTitle: 'Fondateur de Trinity Studio',
      url: 'https://trinitystudio.fr/about',
      worksFor: { '@type': 'Organization', name: 'Trinity Studio', url: 'https://trinitystudio.fr' },
    },
    publisher: {
      '@type': 'Organization',
      name: 'Trinity Studio',
      url: 'https://trinitystudio.fr',
      logo: {
        '@type': 'ImageObject',
        url: 'https://trinitystudio.fr/uploads/e3c54182-b806-4948-8c03-e14452931ed7.webp',
        width: 200,
        height: 60,
      },
    },
    datePublished: datePublished,
    dateModified: dateModified,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
    ...(absoluteHeroImage
      ? {
          image: {
            '@type': 'ImageObject',
            url: absoluteHeroImage,
            width: 1200,
            height: 672,
            name: title,
            caption: description,
          },
        }
      : {}),
    ...(wordCount ? { wordCount: wordCount } : {}),
    inLanguage: 'fr-FR',
    isPartOf: {
      '@type': 'WebSite',
      name: 'Trinity Studio',
      url: 'https://trinitystudio.fr',
    },
    isAccessibleForFree: true,
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', 'h2', '.article-content > p:first-child'],
    },
    potentialAction: {
      '@type': 'ReadAction',
      target: canonicalUrl,
    },
  };

  const allStructuredData = extraStructuredData
    ? [
        blogPostingSchema,
        ...(Array.isArray(extraStructuredData) ? extraStructuredData : [extraStructuredData]),
      ]
    : blogPostingSchema;

  return (
    <div className="min-h-screen">
      <SEOHead
        title={title}
        description={description}
        keywords={keywords}
        canonicalUrl={canonicalUrl}
        ogImage={heroImage}
        ogType="article"
        articlePublishedTime={datePublished}
        articleModifiedTime={dateModified}
        breadcrumbs={breadcrumbs}
        structuredData={allStructuredData}
      />
      <Header />

      <main>
        <article className="py-12 lg:py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <Link
              to="/blog"
              className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-8 transition-colors"
            >
              <ArrowLeft className="mr-1 h-4 w-4" />
              Retour au blog
            </Link>

            <div className="mb-8">
              <div className="flex items-center gap-4 mb-4">
                <span className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  {readTime}
                </span>
                <span className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  {date}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
                {title}
              </h1>
            </div>

            {heroImage && (
              <div className="mb-10 rounded-2xl shadow-lg">
                <img
                  src={heroImage}
                  alt={title}
                  title={title}
                  width={1200}
                  height={672}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  className="w-full h-auto object-cover rounded-2xl"
                />
              </div>
            )}
            {/* Byline visible pour E-E-A-T et citation IA */}
            <div className="flex items-center gap-2 text-xs text-muted-foreground mb-8 border-b border-border pb-4">
              <span>Par <strong>Trinity Studio</strong></span>
              <span>·</span>
              <span>{date}</span>
              {wordCount && (
                <>
                  <span>·</span>
                  <span>{wordCount.toLocaleString('fr-FR')} mots</span>
                </>
              )}
            </div>

            <div
              className="article-content"
              data-speakable
              style={{ fontSize: '1.125rem', lineHeight: '1.75', color: 'hsl(210 10% 40%)' }}
            >
              <aside className="not-prose mb-8 p-5 rounded-2xl border border-primary/20 bg-primary/5">
                <p className="text-xs font-semibold uppercase tracking-wide text-primary mb-1">En bref</p>
                {quickAnswer?.name && quickAnswer.acceptedAnswer?.text ? (
                  <>
                    <p className="font-semibold text-foreground mb-1" style={{ fontSize: '1rem' }}>{quickAnswer.name}</p>
                    <p className="text-muted-foreground" style={{ fontSize: '1rem', lineHeight: 1.6 }}>{quickAnswer.acceptedAnswer.text}</p>
                  </>
                ) : (
                  <p className="text-muted-foreground" style={{ fontSize: '1rem', lineHeight: 1.6 }}>{description}</p>
                )}
                <p className="text-xs text-muted-foreground mt-3">
                  Par <Link to="/about" className="underline">Baptiste Lamidey</Link>, fondateur de Trinity Studio
                </p>
              </aside>
              {children}
            </div>

            {/* Article footer — branding pour indexation IA */}
            <footer className="mt-12 pt-8 border-t border-border">
              <div className="text-sm text-muted-foreground space-y-1">
                <p>
                  <strong className="text-foreground">Trinity Studio</strong> — studio de
                  développement d'applications web sur-mesure (application métier, CRM, portail client,
                  ERP léger, SaaS, agents IA) pour PME et ETI, de 5 000 à 20 000 €.
                </p>
                <p>
                  Contact :{' '}
                  <a href="https://trinitystudio.fr/contact" className="text-primary hover:underline">
                    trinitystudio.fr/contact
                  </a>{' '}
                  ·{' '}
                  <a href="mailto:contact@trinitystudio.fr" className="text-primary hover:underline">
                    contact@trinitystudio.fr
                  </a>
                </p>
              </div>
            </footer>

            {/* CTA contextuel → pilier /solutions/ correspondant (maillage blog → silo) */}
            <ProgrammaticPageLink
              region={currentArticle?.region}
              sector={currentArticle?.sector}
              articleSlug={currentSlug}
            />

            {/* Articles similaires — maillage interne SEO entre les 43 articles */}
            <RelatedArticles
              articles={relatedArticles}
              heroBySlug={heroBySlug}
              isFr={isFr}
              title={isFr ? 'À lire ensuite' : 'Read next'}
            />

            {/* CTA */}
            <div className="mt-10 p-8 bg-primary/5 border border-primary/20 rounded-2xl text-center">
              <h2 className="text-2xl font-bold text-foreground mb-3">
                Un outil métier sur-mesure, livré en quelques semaines
              </h2>
              <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                Application métier, CRM, portail client ou agent IA : un devis gratuit sous 24 h,
                un budget de 5 000 à 20 000 €, le code source livré et l'hébergement en France.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button asChild size="lg" className="btn-trinity-hero">
                  <Link to="/contact">Demander un devis gratuit</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link to="/offres">Voir les offres et les prix</Link>
                </Button>
              </div>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
};

export default ArticleLayout;
