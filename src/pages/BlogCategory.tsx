import { useMemo } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SEOHead from '@/components/SEOHead';
import { ArrowLeft, Clock, Calendar } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useTranslation } from '@/hooks/useTranslation';
import { blogArticles } from '@/data/blogArticles';
import { enrichArticles } from '@/lib/blogFilters';
import { heroBySlug } from '@/lib/blogHeroes';

// Converts a category name to a URL-friendly slug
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

const ORIGIN = 'https://trinitystudio.fr';

const BlogCategory = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language } = useTranslation();
  const isFr = language === 'fr';

  const enriched = useMemo(() => enrichArticles(blogArticles), []);

  // Build slug→category map from the actual data
  const categories = useMemo(
    () => Array.from(new Set(enriched.map((a) => a.category))),
    [enriched],
  );
  const categoryBySlug = useMemo(
    () => Object.fromEntries(categories.map((c) => [categoryToSlug(c), c])),
    [categories],
  );

  const categoryName = slug ? categoryBySlug[slug] : undefined;

  // 404 redirect for unknown category slugs
  if (!categoryName) return <Navigate to="/blog" replace />;

  const articles = useMemo(
    () =>
      enriched
        .filter((a) => a.category === categoryName)
        .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)),
    [enriched, categoryName],
  );

  const canonicalUrl = `${ORIGIN}/blog/categorie/${slug}`;
  const pageTitle = `${categoryName} — Blog Trinity Studio`;
  const pageDesc = `Articles et guides sur le thème "${categoryName}" : conseils pratiques, études de cas et stratégies pour votre site internet.`;

  return (
    <div className="min-h-screen">
      <SEOHead
        title={pageTitle}
        description={pageDesc}
        keywords={`${categoryName.toLowerCase()}, création site web, blog agence web, Trinity Studio`}
        canonicalUrl={canonicalUrl}
        breadcrumbs={[
          { name: 'Accueil', url: `${ORIGIN}/` },
          { name: 'Blog', url: `${ORIGIN}/blog` },
          { name: categoryName, url: canonicalUrl },
        ]}
        structuredData={[
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            '@id': `${canonicalUrl}#collectionpage`,
            url: canonicalUrl,
            name: pageTitle,
            description: pageDesc,
            inLanguage: 'fr-FR',
            isPartOf: { '@id': `${ORIGIN}/#website` },
            breadcrumb: {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Accueil', item: `${ORIGIN}/` },
                { '@type': 'ListItem', position: 2, name: 'Blog', item: `${ORIGIN}/blog` },
                { '@type': 'ListItem', position: 3, name: categoryName, item: canonicalUrl },
              ],
            },
            mainEntity: {
              '@type': 'ItemList',
              numberOfItems: articles.length,
              itemListOrder: 'https://schema.org/ItemListOrderDescending',
              itemListElement: articles.map((a, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                url: `${ORIGIN}/blog/${a.slug}`,
                name: isFr ? a.title : a.titleEn,
              })),
            },
          },
        ]}
      />
      <Header />

      <main>
        <section className="py-12 lg:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">

            {/* Breadcrumb */}
            <nav className="mb-8 text-sm text-muted-foreground flex items-center gap-2">
              <Link to="/" className="hover:text-primary transition-colors">Accueil</Link>
              <span>/</span>
              <Link to="/blog" className="hover:text-primary transition-colors">Blog</Link>
              <span>/</span>
              <span className="text-foreground font-medium">{categoryName}</span>
            </nav>

            {/* Header */}
            <div className="mb-10">
              <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-4">
                <ArrowLeft className="h-4 w-4" />
                Tous les articles
              </Link>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-2" style={{ letterSpacing: '-0.02em', lineHeight: 1.05 }}>
                <span className="ts-serif ts-gradient-text">{categoryName}</span>
              </h1>
              <p className="text-lg text-muted-foreground mt-3">
                {articles.length} article{articles.length > 1 ? 's' : ''} dans cette catégorie
              </p>
            </div>

            {/* Category links */}
            <div className="flex flex-wrap gap-2 mb-10">
              {categories.map((cat) => (
                <Link
                  key={cat}
                  to={`/blog/categorie/${categoryToSlug(cat)}`}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-full transition-colors ${
                    cat === categoryName
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-primary/10 text-primary hover:bg-primary/20'
                  }`}
                >
                  {cat}
                </Link>
              ))}
            </div>

            {/* Articles grid */}
            {articles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {articles.map((article) => (
                  <Link key={article.slug} to={`/blog/${article.slug}`} className="group">
                    <Card className="h-full transition-all duration-300 hover:shadow-lg hover:border-primary/30 group-hover:-translate-y-1">
                      <CardContent className="p-0 flex flex-col h-full">
                        <div className="overflow-hidden rounded-t-lg">
                          <img
                            src={heroBySlug[article.slug]}
                            alt={isFr ? article.title : article.titleEn}
                            loading="lazy"
                            decoding="async"
                            width={1200}
                            height={672}
                            className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        <div className="p-5 flex flex-col flex-1">
                          <div className="flex items-center gap-2 mb-3 flex-wrap">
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
                          <span className="text-sm font-semibold text-primary group-hover:underline">
                            Lire l'article →
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground">Aucun article dans cette catégorie pour le moment.</p>
            )}

          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default BlogCategory;
