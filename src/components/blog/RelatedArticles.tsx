import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { EnrichedArticle } from '@/lib/blogFilters';

interface RelatedArticlesProps {
  articles: EnrichedArticle[];
  heroBySlug: Record<string, string>;
  isFr: boolean;
  title?: string;
}

/** Section "Articles populaires" / "Articles similaires" — boost SEO via maillage interne. */
export const RelatedArticles = ({ articles, heroBySlug, isFr, title }: RelatedArticlesProps) => {
  if (articles.length === 0) return null;

  return (
    <section
      aria-labelledby="related-heading"
      className="border-t border-border pt-12 mt-12"
    >
      <h2 id="related-heading" className="text-2xl sm:text-3xl font-bold mb-2">
        {title ?? (isFr ? 'Articles les plus lus' : 'Most popular articles')}
      </h2>
      <p className="text-sm text-muted-foreground mb-6">
        {isFr
          ? 'Notre sélection des guides les plus consultés par les dirigeants et entrepreneurs.'
          : 'Our most-read guides for leaders and entrepreneurs.'}
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {articles.map((a) => (
          <Link key={a.slug} to={`/blog/${a.slug}`} className="group">
            <Card className="h-full transition-all duration-300 hover:shadow-md hover:border-primary/30 group-hover:-translate-y-0.5">
              <CardContent className="p-0 flex flex-col h-full">
                {heroBySlug[a.slug] && (
                  <div className="overflow-hidden rounded-t-lg">
                    <img
                      src={heroBySlug[a.slug]}
                      alt={isFr ? a.title : a.titleEn}
                      loading="lazy"
                      decoding="async"
                      width={600}
                      height={336}
                      className="w-full h-36 object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="p-4 flex flex-col flex-1">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                      {a.category}
                    </span>
                    <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {a.readTime}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold leading-snug mb-2 group-hover:text-primary transition-colors">
                    {isFr ? a.title : a.titleEn}
                  </h3>
                  <div className="mt-auto flex items-center text-primary text-xs font-medium">
                    {isFr ? "Lire" : 'Read'}
                    <ArrowRight className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
};
