import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SEOHead from '@/components/SEOHead';
import { Button } from '@/components/ui/button';
import type { Faq } from './FreeTool';

const ORIGIN = 'https://trinitystudio.fr';

/** Page éditoriale pensée pour être citée par les IA : réponse courte en tête, contenu sourcé, FAQ, données structurées. */
export const InfoPage = (p: {
  path: string; seoTitle: string; seoDescription: string; keywords: string; crumb: string;
  h1: string; answer: string; updated: string; faqs: Faq[]; extraSchemas?: object[]; children: ReactNode;
}) => {
  const url = `${ORIGIN}${p.path}`;
  const schemas = [
    {
      '@context': 'https://schema.org', '@type': 'Article', headline: p.h1, description: p.seoDescription,
      dateModified: p.updated, datePublished: p.updated, inLanguage: 'fr', mainEntityOfPage: url,
      author: { '@type': 'Person', name: 'Baptiste Lamidey' }, publisher: { '@id': `${ORIGIN}/#organization` },
    },
    { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: p.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ...(p.extraSchemas ?? []),
  ];
  return (
    <div className="min-h-screen">
      <SEOHead title={p.seoTitle} description={p.seoDescription} keywords={p.keywords} canonicalUrl={url}
        breadcrumbs={[{ name: 'Accueil', url: `${ORIGIN}/` }, { name: p.crumb, url }]} structuredData={schemas} />
      <Header />
      <main>
        <section className="py-16 lg:py-24 bg-gradient-to-br from-background via-background to-primary/5">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold mb-5" style={{ letterSpacing: '-0.02em', lineHeight: 1.1 }}>{p.h1}</h1>
            <p className="text-lg leading-relaxed border-l-4 border-primary/60 pl-4 mb-3">{p.answer}</p>
            <p className="text-xs text-muted-foreground">Mis à jour le {new Date(p.updated).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}.</p>
          </div>
        </section>
        <section className="py-10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-10">{p.children}</div>
        </section>
        <section className="py-10 bg-gray-950/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-6">
            <h2 className="text-2xl font-bold">Questions fréquentes</h2>
            {p.faqs.map((f) => (
              <div key={f.q}>
                <h3 className="font-semibold mb-1">{f.q}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="py-14">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl text-center">
            <h2 className="text-2xl font-bold mb-3">Un projet à cadrer ?</h2>
            <p className="text-muted-foreground mb-6">Cadrage gratuit et sans engagement, réponse sous 24 h ouvrées.</p>
            <Button asChild size="lg" className="btn-trinity-hero"><Link to="/contact">Décrire mon projet <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export const SourceLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-2">{children}</a>
);
