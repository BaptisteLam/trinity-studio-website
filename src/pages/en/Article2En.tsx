import Article2 from '@/pages/blog/Article2';
import SEOHead from '@/components/SEOHead';
import { useEnglish } from './withEnglish';

const ORIGIN = 'https://trinitystudio.fr';

const Article2En = () => {
  useEnglish();
  return (
    <>
      <SEOHead
        title="How Much Does a Website Cost in 2026? Detailed Pricing + Comparison | Trinity Studio"
        description="Discover the real prices in 2026, what affects the cost, and the best value for money for your website."
        canonicalUrl={`${ORIGIN}/en/blog/how-much-does-website-cost`}
        language="en"
        hreflangAlternates={[
          { lang: 'fr', href: `${ORIGIN}/blog/combien-coute-site-web` },
          { lang: 'x-default', href: `${ORIGIN}/blog/combien-coute-site-web` },
        ]}
      />
      <Article2 />
    </>
  );
};

export default Article2En;
