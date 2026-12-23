import { Helmet } from 'react-helmet';

interface SEOHeadProps {
  title: string;
  /** Titre déjà calibré pour la SERP (marque incluse ou volontairement omise) : aucun préfixe ajouté. */
  exactTitle?: boolean;
  description: string;
  keywords?: string;
  canonicalUrl?: string;
  ogImage?: string;
  ogType?: string;
  structuredData?: object | object[];
  breadcrumbs?: Array<{ name: string; url: string }>;
  noIndex?: boolean;
  articlePublishedTime?: string;
  articleModifiedTime?: string;
  /** Langue de la page — 'fr' par défaut. Passer 'en' pour les pages /en/. */
  language?: 'fr' | 'en';
  /** Liens hreflang alternatifs. Ex: [{lang:'en', href:'https://trinitystudio.fr/en/...'}, {lang:'x-default', href:'...'}] */
  hreflangAlternates?: Array<{ lang: string; href: string }>;
  /** Note d'agrégation (Reviews) — affichée en rich snippet sur SERP. */
  aggregateRating?: {
    ratingValue: number;
    reviewCount: number;
    bestRating?: number;
    worstRating?: number;
  };
  /** Avis individuels — chacun produira un schema Review attaché à l'organisation. */
  reviews?: Array<{
    author: string;
    rating: number;
    body: string;
    datePublished: string;
  }>;
}

const SEOHead = ({
  title,
  description,
  keywords = "agence web, création site internet, développement web, SEO, Trinity Studio",
  canonicalUrl,
  ogImage = "https://trinitystudio.fr/uploads/e3c54182-b806-4948-8c03-e14452931ed7.webp",
  ogType = "website",
  structuredData,
  breadcrumbs,
  noIndex = false,
  articlePublishedTime,
  articleModifiedTime,
  language = 'fr',
  hreflangAlternates,
  aggregateRating,
  reviews,
  exactTitle = false,
}: SEOHeadProps) => {
  // Date ISO courte pour dcterms.date
  const dcDate = articlePublishedTime
    ? articlePublishedTime.split('T')[0]
    : new Date().toISOString().split('T')[0];
  const fullTitle = exactTitle || title.includes('Trinity Studio') ? title : `${title} | Trinity Studio`;
  let currentUrl = canonicalUrl || '';
  if (!currentUrl && typeof window !== 'undefined') {
    const pathname = window.location.pathname;
    currentUrl = `https://trinitystudio.fr${pathname}`;
  }
  // Filet de sécurité global : canonical SANS slash final, pour qu'une URL et sa
  // variante avec « / » pointent vers la même page canonique (évite les doublons
  // d'index qui diluent le ranking). N'affecte pas la racine du domaine.
  if (currentUrl) currentUrl = currentUrl.replace(/\/+$/, '');

  const absoluteOgImage = ogImage.startsWith('http') ? ogImage : `https://trinitystudio.fr${ogImage}`;
  const robotsContent = noIndex
    ? 'noindex, nofollow'
    : 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1';

  const aggregateRatingSchema = aggregateRating
    ? {
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": "https://trinitystudio.fr/#organization",
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": aggregateRating.ratingValue.toFixed(1),
          "reviewCount": aggregateRating.reviewCount,
          "bestRating": aggregateRating.bestRating ?? 5,
          "worstRating": aggregateRating.worstRating ?? 1,
        },
      }
    : null;

  const reviewSchemas = reviews?.map((r) => ({
    "@context": "https://schema.org",
    "@type": "Review",
    "itemReviewed": { "@id": "https://trinitystudio.fr/#organization" },
    "author": { "@type": "Person", "name": r.author },
    "reviewRating": {
      "@type": "Rating",
      "ratingValue": r.rating,
      "bestRating": 5,
      "worstRating": 1,
    },
    "reviewBody": r.body,
    "datePublished": r.datePublished,
  }));

  const breadcrumbSchema = breadcrumbs ? {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": breadcrumbs.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  } : null;

  const ogLocale = language === 'en' ? 'en_US' : 'fr_FR';
  const ogLocaleAlt = language === 'en' ? 'fr_FR' : 'en_US';

  return (
    <Helmet>
      <html lang={language} />
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="robots" content={robotsContent} />
      <meta name="googlebot" content={robotsContent} />
      <meta name="googlebot-news" content="index, follow" />
      {/* Allow major AI crawlers to index content */}
      <meta name="GPTBot" content="index, follow" />
      <meta name="PerplexityBot" content="index, follow" />
      <meta name="Claude-Web" content="index, follow" />
      <meta name="author" content="Trinity Studio" />
      <meta name="revisit-after" content="7 days" />
      {/* Dublin Core — signaux E-E-A-T pour crawlers académiques et LLMs */}
      <meta name="dcterms.creator" content="Trinity Studio" />
      <meta name="dcterms.publisher" content="Trinity Studio" />
      <meta name="dcterms.language" content={language === 'en' ? 'en' : 'fr'} />
      <meta name="dcterms.rights" content="© 2026 Trinity Studio — trinitystudio.fr" />
      <meta name="dcterms.date" content={dcDate} />
      {/* Citation meta — discoverabilité Google Scholar / LLM crawlers */}
      <meta name="citation_author" content="Trinity Studio" />
      <meta name="citation_publisher" content="Trinity Studio" />
      {articlePublishedTime && <meta name="citation_publication_date" content={dcDate} />}
      {currentUrl && <meta name="citation_abstract_html_url" content={currentUrl} />}
      {/* Déclaration explicite pour les crawlers IA non couverts par robots.txt */}
      <meta name="Googlebot-Extended" content="index, follow" />
      <meta name="OAI-SearchBot" content="index, follow" />
      {currentUrl && <link rel="canonical" href={currentUrl} />}
      {/* hreflang self-referencing */}
      {currentUrl && <link rel="alternate" hrefLang={language === 'en' ? 'en' : 'fr'} href={currentUrl} />}
      {currentUrl && language === 'fr' && <link rel="alternate" hrefLang="fr-FR" href={currentUrl} />}
      {/* hreflang alternates (EN↔FR bidirectional) — only when EN version exists */}
      {hreflangAlternates?.map((alt) => (
        <link key={alt.lang} rel="alternate" hrefLang={alt.lang} href={alt.href} />
      ))}
      {/* x-default always points to FR canonical */}
      {currentUrl && !hreflangAlternates?.some((a) => a.lang === 'x-default') && language === 'fr' && (
        <link rel="alternate" hrefLang="x-default" href={currentUrl} />
      )}

      {/* Open Graph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      {currentUrl && <meta property="og:url" content={currentUrl} />}
      <meta property="og:image" content={absoluteOgImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={fullTitle} />
      <meta property="og:site_name" content="Trinity Studio" />
      <meta property="og:locale" content={ogLocale} />
      <meta property="og:locale:alternate" content={ogLocaleAlt} />
      {articlePublishedTime && <meta property="article:published_time" content={articlePublishedTime} />}
      {articleModifiedTime && <meta property="article:modified_time" content={articleModifiedTime} />}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={absoluteOgImage} />
      <meta name="twitter:image:alt" content={fullTitle} />

      {structuredData && (
        Array.isArray(structuredData) ? (
          structuredData.map((data, index) => (
            <script key={`sd-${index}`} type="application/ld+json">
              {JSON.stringify(data)}
            </script>
          ))
        ) : (
          <script type="application/ld+json">
            {JSON.stringify(structuredData)}
          </script>
        )
      )}
      {breadcrumbSchema && (
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      )}
      {aggregateRatingSchema && (
        <script type="application/ld+json">
          {JSON.stringify(aggregateRatingSchema)}
        </script>
      )}
      {reviewSchemas?.map((s, i) => (
        <script key={`review-${i}`} type="application/ld+json">
          {JSON.stringify(s)}
        </script>
      ))}
    </Helmet>
  );
};

export default SEOHead;