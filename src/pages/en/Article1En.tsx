/**
 * EN meta wrapper for Article1.
 * Renders the French article content with English SEO head + hreflang.
 */
import Article1 from '@/pages/blog/Article1';
import SEOHead from '@/components/SEOHead';
import { useEnglish } from './withEnglish';

const ORIGIN = 'https://trinitystudio.fr';

const Article1En = () => {
  useEnglish();
  return (
    <>
      <SEOHead
        title="How to Create a Professional Website in 2026 (Complete Guide) | Trinity Studio"
        description="Complete guide to creating a professional website, even without technical skills. Steps, tools, and SEO tips."
        canonicalUrl={`${ORIGIN}/en/blog/how-to-create-professional-website`}
        language="en"
        hreflangAlternates={[
          { lang: 'fr', href: `${ORIGIN}/blog/comment-creer-site-web-professionnel` },
          { lang: 'x-default', href: `${ORIGIN}/blog/comment-creer-site-web-professionnel` },
        ]}
      />
      <Article1 />
    </>
  );
};

export default Article1En;
