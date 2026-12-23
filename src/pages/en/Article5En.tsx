import Article5 from '@/pages/blog/Article5';
import SEOHead from '@/components/SEOHead';
import { useEnglish } from './withEnglish';

const ORIGIN = 'https://trinitystudio.fr';

const Article5En = () => {
  useEnglish();
  return (
    <>
      <SEOHead
        title="How to Get Your First 10 Freelance Clients | Trinity Studio"
        description="Complete guide for freelancers: proven strategy to attract your first 10 clients and launch your business."
        canonicalUrl={`${ORIGIN}/en/blog/how-to-get-first-freelance-clients`}
        language="en"
        hreflangAlternates={[
          { lang: 'fr', href: `${ORIGIN}/blog/freelance-obtenir-premiers-clients` },
          { lang: 'x-default', href: `${ORIGIN}/blog/freelance-obtenir-premiers-clients` },
        ]}
      />
      <Article5 />
    </>
  );
};

export default Article5En;
