import { useState, useMemo, useEffect } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SEOHead from '@/components/SEOHead';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useTranslation } from '@/hooks/useTranslation';
import { blogArticles } from '@/data/blogArticles';
import { enrichArticles, uniqueSorted } from '@/lib/blogFilters';
import {
  BlogToolbar,
  BlogSidebarFilters,
  BlogFilterState,
} from '@/components/blog/BlogToolbar';
import { RelatedArticles } from '@/components/blog/RelatedArticles';
import { heroBySlug } from '@/lib/blogHeroes';

const PAGE_SIZE = 12;

function categoryToSlug(cat: string): string {
  return cat
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[&\s]+/g, '-')
    .replace(/[^\w-]/g, '')
    .replace(/--+/g, '-')
    .replace(/^-|-$/g, '');
}
const DEFAULT_STATE: BlogFilterState = {
  query: '',
  category: null,
  region: null,
  sector: null,
  sort: 'recent',
};

const Blog = () => {
  const { language } = useTranslation();
  const isFr = language === 'fr';

  // Enrichissement (region/secteur/popularité) — mémoïsé une seule fois
  const enriched = useMemo(() => enrichArticles(blogArticles), []);

  const categories = useMemo(() => uniqueSorted(enriched.map((a) => a.category)), [enriched]);
  const regions = useMemo(() => uniqueSorted(enriched.map((a) => a.region)), [enriched]);
  const sectors = useMemo(() => uniqueSorted(enriched.map((a) => a.sector)), [enriched]);

  const [state, setState] = useState<BlogFilterState>(DEFAULT_STATE);
  const [page, setPage] = useState(1);

  // Reset pagination quand filtres changent
  useEffect(() => {
    setPage(1);
  }, [state]);

  // Top 3 populaires (toujours visibles, indépendant des filtres)
  const topPopular = useMemo(
    () => [...enriched].sort((a, b) => b.popularity - a.popularity).slice(0, 3),
    [enriched]
  );

  const filtered = useMemo(() => {
    const q = state.query.toLowerCase().trim();
    const tokens = q.split(/\s+/).filter(Boolean);

    const list = enriched.filter((a) => {
      if (state.category && a.category !== state.category) return false;
      if (state.region && a.region !== state.region) return false;
      if (state.sector && a.sector !== state.sector) return false;
      if (tokens.length === 0) return true;

      const haystack = [
        isFr ? a.title : a.titleEn,
        isFr ? a.description : a.descriptionEn,
        a.keywords,
        a.category,
        a.region ?? '',
        a.sector ?? '',
      ]
        .join(' ')
        .toLowerCase();
      return tokens.every((t) => haystack.includes(t));
    });

    switch (state.sort) {
      case 'popular':
        return list.sort((a, b) => b.popularity - a.popularity);
      case 'oldest':
        return list.sort((a, b) => a.publishedAt.localeCompare(b.publishedAt));
      case 'readtime':
        return list.sort((a, b) => parseInt(a.readTime, 10) - parseInt(b.readTime, 10));
      case 'recent':
      default:
        return list.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
    }
  }, [enriched, state, isFr]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const goToPage = (p: number) => {
    setPage(Math.min(Math.max(1, p), totalPages));
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen">
      <SEOHead
        title="Blog Trinity Studio — Guides SEO, Web, IA & ETI 2026"
        description="Articles experts sur la création de sites web, le SEO, l'IA, l'automatisation et les architectures headless. Guides pratiques pour PME, ETI, freelances et entrepreneurs."
        keywords="blog web agence Paris, guides création site, conseils SEO 2026, IA entreprise, ETI refonte site, MACH headless, NIS2, EAA accessibilité"
        canonicalUrl="https://trinitystudio.fr/blog"
        breadcrumbs={[
          { name: 'Accueil', url: 'https://trinitystudio.fr/' },
          { name: 'Blog', url: 'https://trinitystudio.fr/blog' },
        ]}
        structuredData={[
          {
            '@context': 'https://schema.org',
            '@type': 'Blog',
            name: 'Trinity Studio Blog',
            description:
              "Guides et conseils sur la création de sites web, le SEO, l'IA, l'automatisation et les architectures composables pour ETI et PME.",
            url: 'https://trinitystudio.fr/blog',
            inLanguage: 'fr-FR',
            publisher: {
              '@type': 'Organization',
              '@id': 'https://trinitystudio.fr/#organization',
              name: 'Trinity Studio',
              logo: {
                '@type': 'ImageObject',
                url: 'https://trinitystudio.fr/uploads/e3c54182-b806-4948-8c03-e14452931ed7.png',
                width: 200,
                height: 60,
              },
            },
            blogPost: enriched.map((a) => ({
              '@type': 'BlogPosting',
              headline: isFr ? a.title : a.titleEn,
              description: isFr ? a.description : a.descriptionEn,
              url: `https://trinitystudio.fr/blog/${a.slug}`,
              keywords: a.keywords,
              datePublished: a.publishedAt,
              inLanguage: 'fr-FR',
              author: { '@type': 'Organization', name: 'Trinity Studio' },
              image: heroBySlug[a.slug]
                ? {
                    '@type': 'ImageObject',
                    url: `https://trinitystudio.fr${heroBySlug[a.slug]}`,
                    width: 1200,
                    height: 672,
                    name: isFr ? a.title : a.titleEn,
                  }
                : undefined,
            })),
          },
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            '@id': 'https://trinitystudio.fr/blog#collectionpage',
            url: 'https://trinitystudio.fr/blog',
            name: 'Blog Trinity Studio — Guides SEO, Web, IA & ETI',
            description:
              "Collection d'articles experts sur la création de sites web, le SEO, l'IA, les ETI et les architectures composables.",
            inLanguage: 'fr-FR',
            isPartOf: { '@id': 'https://trinitystudio.fr/#website' },
            about: { '@id': 'https://trinitystudio.fr/#organization' },
            mainEntity: {
              '@type': 'ItemList',
              numberOfItems: enriched.length,
              itemListOrder: 'https://schema.org/ItemListOrderDescending',
              itemListElement: enriched.map((a, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                url: `https://trinitystudio.fr/blog/${a.slug}`,
                name: isFr ? a.title : a.titleEn,
              })),
            },
          },
        ]}
      />
      <Header />

      <main>
        <section className="py-12 lg:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            {/* Page header */}
            <div className="text-center mb-10 max-w-3xl mx-auto">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4" style={{ letterSpacing: '-0.02em', lineHeight: 1.05 }}>
                <span className="ts-serif ts-gradient-text">{isFr ? 'Notre Blog' : 'Our Blog'}</span>
              </h1>
              <p className="text-lg text-muted-foreground">
                {isFr
                  ? "Guides, conseils et stratégies pour créer un site web performant et exploiter l'IA dans votre entreprise."
                  : 'Guides, tips and strategies to build a high-performing website and leverage AI in your business.'}
              </p>
            </div>

            {/* Layout: sidebar + main */}
            <div className="flex gap-8 max-w-7xl mx-auto">
              <BlogSidebarFilters
                state={state}
                onChange={setState}
                categories={categories}
                regions={regions}
                sectors={sectors}
                isFr={isFr}
              />

              <div className="flex-1 min-w-0 space-y-6">
                <BlogToolbar
                  state={state}
                  onChange={setState}
                  categories={categories}
                  regions={regions}
                  sectors={sectors}
                  totalCount={enriched.length}
                  filteredCount={filtered.length}
                  isFr={isFr}
                />

                {/* Articles grid */}
                {paged.length > 0 ? (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                      {paged.map((article) => (
                        <Link key={article.slug} to={`/blog/${article.slug}`} className="group">
                          <Card className="h-full transition-all duration-300 hover:shadow-lg hover:border-primary/30 group-hover:-translate-y-1">
                            <CardContent className="p-0 flex flex-col h-full">
                              <div className="overflow-hidden rounded-t-lg">
                                <img
                                  src={heroBySlug[article.slug]}
                                  alt={isFr ? article.title : article.titleEn}
                                  title={isFr ? article.title : article.titleEn}
                                  loading="lazy"
                                  decoding="async"
                                  width={1200}
                                  height={672}
                                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                              </div>
                              <div className="p-5 flex flex-col flex-1">
                                <div className="flex items-center gap-2 mb-3 flex-wrap">
                                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-primary/10 text-primary">
                                    {article.category}
                                  </span>
                                  {article.region && (
                                    <span className="text-xs font-medium px-2 py-1 rounded-full bg-muted text-muted-foreground">
                                      📍 {article.region}
                                    </span>
                                  )}
                                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                                    <Clock className="h-3 w-3" />
                                    {article.readTime}
                                  </span>
                                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                                    <Calendar className="h-3 w-3" />
                                    {isFr ? article.date : article.dateEn}
                                  </span>
                                </div>
                                <h2 className="text-base font-bold text-foreground mb-2 group-hover:text-primary transition-colors leading-snug">
                                  {isFr ? article.title : article.titleEn}
                                </h2>
                                <p className="text-muted-foreground text-sm flex-1 mb-4 line-clamp-3">
                                  {isFr ? article.description : article.descriptionEn}
                                </p>
                                <div className="flex items-center text-primary font-medium text-sm">
                                  {isFr ? "Lire l'article" : 'Read article'}
                                  <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </Link>
                      ))}
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                      <nav
                        aria-label={isFr ? 'Pagination des articles' : 'Articles pagination'}
                        className="flex items-center justify-center gap-2 pt-4"
                      >
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => goToPage(page - 1)}
                          disabled={page === 1}
                          aria-label={isFr ? 'Page précédente' : 'Previous page'}
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </Button>
                        {Array.from({ length: totalPages }).map((_, i) => {
                          const p = i + 1;
                          // Compact: show first, last, current ±1
                          const showNumber =
                            p === 1 ||
                            p === totalPages ||
                            Math.abs(p - page) <= 1;
                          if (!showNumber) {
                            if (p === 2 || p === totalPages - 1) {
                              return (
                                <span key={p} className="px-1 text-muted-foreground">
                                  …
                                </span>
                              );
                            }
                            return null;
                          }
                          return (
                            <Button
                              key={p}
                              variant={page === p ? 'default' : 'outline'}
                              size="icon"
                              onClick={() => goToPage(p)}
                              aria-current={page === p ? 'page' : undefined}
                              aria-label={`${isFr ? 'Page' : 'Page'} ${p}`}
                            >
                              {p}
                            </Button>
                          );
                        })}
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => goToPage(page + 1)}
                          disabled={page === totalPages}
                          aria-label={isFr ? 'Page suivante' : 'Next page'}
                        >
                          <ChevronRight className="h-4 w-4" />
                        </Button>
                      </nav>
                    )}
                  </>
                ) : (
                  <div className="text-center py-20 text-muted-foreground border border-dashed border-border rounded-xl">
                    <p className="text-lg font-medium mb-2">
                      {isFr ? 'Aucun article trouvé' : 'No articles found'}
                    </p>
                    <p className="text-sm mb-6">
                      {isFr
                        ? 'Essayez un autre mot-clé ou réinitialisez les filtres.'
                        : 'Try a different keyword or reset filters.'}
                    </p>
                    <Button onClick={() => setState(DEFAULT_STATE)} variant="outline">
                      {isFr ? 'Réinitialiser les filtres' : 'Reset filters'}
                    </Button>
                  </div>
                )}

                {/* Articles populaires — boost SEO maillage interne */}
                <RelatedArticles
                  articles={topPopular}
                  heroBySlug={heroBySlug}
                  isFr={isFr}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Browse par catégorie — liens canoniques vers /blog/categorie/:slug */}
        <section className="py-12 bg-muted/30 border-t border-border">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <h2 className="text-xl font-bold mb-2">
              {isFr ? 'Parcourir par catégorie' : 'Browse by category'}
            </h2>
            <p className="text-sm text-muted-foreground mb-5">
              {isFr
                ? 'Accédez directement à tous nos guides et articles par thème.'
                : 'Access all our guides and articles by topic.'}
            </p>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <Link
                  key={cat}
                  to={`/blog/categorie/${categoryToSlug(cat)}`}
                  className="text-xs font-semibold px-3 py-1.5 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                >
                  {cat}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Blog;
