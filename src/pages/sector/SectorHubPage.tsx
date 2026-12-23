import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, MapPin, Star, Zap, Tag } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SEOHead from '@/components/SEOHead';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { SEO_SECTORS, isCityEligibleForSector } from '@/data/seoSectors';
import { SEO_CITIES } from '@/data/seoCities';
import { getRelatedArticles } from '@/lib/blogFilters';
import { heroBySlug } from '@/lib/blogHeroes';
import { RelatedArticles } from '@/components/blog/RelatedArticles';

const ORIGIN = 'https://trinitystudio.fr';

interface SectorHubPageProps {
  sectorSlug: string;
}

const SectorHubPage = ({ sectorSlug }: SectorHubPageProps) => {
  const sector = useMemo(
    () => SEO_SECTORS.find((s) => s.slug === sectorSlug),
    [sectorSlug],
  );

  const topCities = useMemo(() => {
    if (!sector) return [];
    return SEO_CITIES
      .filter((c) => isCityEligibleForSector(c.population, sector.cityTier))
      .slice(0, 12);
  }, [sector]);

  const relatedPosts = useMemo(
    () => getRelatedArticles(undefined, sector?.name, 3),
    [sector?.name],
  );

  if (!sector) return null;

  const canonicalUrl = `${ORIGIN}/${sector.slug}/creation-site-web`;
  const title = `Création site web ${sector.name} | Trinity Studio`;
  const description = `${sector.shortDesc} Devis gratuit, résultats mesurables.`;

  const faq = [
    {
      q: `Combien coûte un site web pour ${sector.profession} ?`,
      a: `Un site web professionnel pour ${sector.professionPlural} coûte entre ${sector.priceRange} selon la complexité du projet. Ce tarif inclut la conception, le développement, l'optimisation SEO et la mise en ligne. Trinity Studio propose des devis gratuits et personnalisés.`,
    },
    {
      q: `Quelles fonctionnalités inclure sur un site pour ${sector.professionPlural} ?`,
      a: `Les fonctionnalités essentielles sont : ${sector.keyFeatures.join(', ')}. Trinity Studio les intègre selon votre activité et vos objectifs.`,
    },
    {
      q: `Combien de temps faut-il pour créer un site web pour ${sector.profession} ?`,
      a: `La création d'un site web pour ${sector.professionPlural} prend généralement 3 à 6 semaines, de la maquette à la mise en ligne. Ce délai varie selon la complexité du projet et la rapidité de vos retours.`,
    },
    {
      q: `Trinity Studio est-il spécialisé dans les sites web pour ${sector.professionPlural} ?`,
      a: `Oui. Trinity Studio conçoit des sites web pour ${sector.typicalClients.join(', ')}. Chaque site est adapté aux enjeux spécifiques du secteur : ${sector.challenges.slice(0, 2).join(' et ')}.`,
    },
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Création de site web pour ${sector.name}`,
    description: sector.shortDesc,
    provider: {
      '@type': 'Organization',
      name: 'Trinity Studio',
      url: ORIGIN,
    },
    areaServed: 'FR',
    serviceType: 'Web Design',
    url: canonicalUrl,
  };

  return (
    <div className="min-h-screen">
      <SEOHead
        title={title}
        description={description}
        keywords={`site web ${sector.name.toLowerCase()}, création site ${sector.name.toLowerCase()}, ${sector.extraKeywords.join(', ')}`}
        canonicalUrl={canonicalUrl}
        // Pivot juin 2026 : hub secteur « création site web » déréférencé (hors cible PME/ETI).
        noIndex={true}
        breadcrumbs={[
          { name: 'Accueil', url: `${ORIGIN}/` },
          { name: sector.name, url: canonicalUrl },
        ]}
        structuredData={[faqSchema, serviceSchema]}
      />
      <Header />

      <main>
        {/* Hero */}
        <section className="py-16 lg:py-24 bg-gradient-to-br from-background via-background to-primary/5">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <div className="max-w-3xl">
              <p className="ts-eyebrow mb-4">Agence web spécialisée</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6" style={{ letterSpacing: '-0.02em', lineHeight: 1.05 }}>
                Création de site web pour{' '}
                <span className="ts-gradient-text ts-serif">{sector.name}</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                {sector.shortDesc} Trinity Studio conçoit des sites web sur-mesure pour {sector.professionPlural}, optimisés pour convertir vos visiteurs en clients.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="btn-trinity-hero">
                  <Link to="/contact">Demander un devis gratuit</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link to="/portfolio">Voir nos réalisations</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Price + highlights */}
        <section className="py-12 bg-primary/5 border-y border-primary/10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="p-6">
                <Tag className="h-7 w-7 text-primary mx-auto mb-3" />
                <p className="text-sm text-muted-foreground mb-1">Tarif</p>
                <p className="text-2xl font-bold text-foreground">{sector.priceRange}</p>
              </div>
              <div className="p-6">
                <Zap className="h-7 w-7 text-primary mx-auto mb-3" />
                <p className="text-sm text-muted-foreground mb-1">Délai moyen</p>
                <p className="text-2xl font-bold text-foreground">3 – 6 semaines</p>
              </div>
              <div className="p-6">
                <Star className="h-7 w-7 text-primary mx-auto mb-3" />
                <p className="text-sm text-muted-foreground mb-1">Satisfaction client</p>
                <p className="text-2xl font-bold text-foreground">4,9 / 5</p>
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div>
                <h2 className="text-3xl font-bold mb-4">
                  Nos services pour <span className="ts-gradient-text">{sector.professionPlural}</span>
                </h2>
                <p className="text-muted-foreground mb-6">
                  Des solutions web adaptées aux enjeux spécifiques de {sector.profession} : {sector.challenges.slice(0, 2).join(', ')}.
                </p>
                <ul className="space-y-3">
                  {sector.services.map((s) => (
                    <li key={s} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-foreground">{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-3xl font-bold mb-4">Fonctionnalités clés</h2>
                <p className="text-muted-foreground mb-6">
                  Les modules incontournables d'un site web performant pour {sector.professionPlural}.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {sector.keyFeatures.map((f) => (
                    <div key={f} className="flex items-start gap-2 p-3 rounded-lg bg-muted/50 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Top cities grid */}
        {topCities.length > 0 && (
          <section className="py-16 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
              <div className="text-center mb-10">
                <MapPin className="h-7 w-7 text-primary mx-auto mb-3" />
                <h2 className="text-3xl font-bold mb-3">
                  Site web {sector.name} par ville
                </h2>
                <p className="text-muted-foreground max-w-xl mx-auto">
                  Trinity Studio accompagne des {sector.professionPlural} dans toute la France. Découvrez notre offre dans votre ville.
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {topCities.map((city) => (
                  <Link
                    key={city.slug}
                    to={`/${sector.slug}/creation-site-web-${sector.slug}-${city.slug}`}
                    className="group flex items-center justify-between p-3 rounded-lg border bg-background hover:border-primary/50 hover:bg-primary/5 transition-all text-sm font-medium"
                  >
                    <span>{city.name}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Challenges */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <h2 className="text-3xl font-bold mb-4 text-center">
              Les enjeux d'un site web pour {sector.professionPlural}
            </h2>
            <p className="text-muted-foreground text-center mb-10 max-w-2xl mx-auto">
              Comprendre les défis de votre secteur est notre premier travail avant de concevoir votre site.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {sector.challenges.map((challenge, i) => (
                <Card key={i} className="border-primary/10">
                  <CardContent className="p-5">
                    <div className="flex items-start gap-3">
                      <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-bold text-sm shrink-0">
                        {i + 1}
                      </span>
                      <p className="text-sm text-foreground leading-relaxed">{challenge}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
            <h2 className="text-3xl font-bold mb-8 text-center">
              Questions fréquentes
            </h2>
            <Accordion type="single" collapsible className="w-full">
              {faq.map((item, i) => (
                <AccordionItem key={i} value={`faq-${i}`}>
                  <AccordionTrigger className="text-left font-semibold">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* Related blog articles */}
        {relatedPosts.length > 0 && (
          <section className="py-14">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
              <RelatedArticles
                articles={relatedPosts}
                heroBySlug={heroBySlug}
                isFr={true}
                title={`Guides & conseils ${sector.name.toLowerCase()}`}
              />
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="py-16 bg-primary/5 border-t border-primary/10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl text-center">
            <h2 className="text-3xl font-bold mb-4">
              Prêt à créer votre site web ?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Recevez un devis gratuit et personnalisé pour votre projet de site web {sector.name.toLowerCase()}. Réponse sous 24h.
            </p>
            <Button asChild size="lg" className="btn-trinity-hero">
              <Link to="/contact">Obtenir mon devis gratuit</Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default SectorHubPage;
