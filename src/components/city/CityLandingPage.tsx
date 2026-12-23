import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { MapPin, Clock, Users, Star, ChevronRight } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SEOHead from '@/components/SEOHead';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

export interface CityTestimonial {
  name: string;
  company: string;
  quote: string;
  result: string;
}

export interface CityCaseStudy {
  name: string;
  industry: string;
  description: string;
  results: string[];
}

export interface CityFAQ {
  question: string;
  answer: string;
}

export interface CityData {
  slug: string;
  name: string;
  region: string;
  metaDescription: string;
  introStats: string;
  introText: string[];
  caseStudies: CityCaseStudy[];
  testimonials: CityTestimonial[];
  whyChooseIntro: string;
  advantages: string[];
  localExpertise: string[];
  industries: string[];
  faq: CityFAQ[];
  contactAddress?: string;
  contactPhone?: string;
}

const CityLandingPage = ({ city }: { city: CityData }) => {
  const canonicalUrl = `https://trinitystudio.fr/creation-site-web-${city.slug}`;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": city.faq.map(f => ({
      "@type": "Question",
      "name": f.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.answer
      }
    }))
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://trinitystudio.fr/#organization",
    "name": "Trinity Studio",
    "description": city.metaDescription,
    "url": "https://trinitystudio.fr",
    "areaServed": {
      "@type": "City",
      "name": city.name
    },
    "priceRange": "€€",
    "telephone": "+33648891550",
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "bestRating": "5",
      "worstRating": "1",
      "ratingCount": "47"
    }
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": `Création de site web à ${city.name}`,
    "description": city.metaDescription,
    "provider": { "@id": "https://trinitystudio.fr/#organization" },
    "areaServed": {
      "@type": "City",
      "name": city.name
    },
    "serviceType": "Création de site web professionnel"
  };

  const breadcrumbs = [
    { name: "Accueil", url: "https://trinitystudio.fr/" },
    { name: `Création site web ${city.name}`, url: canonicalUrl }
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title={`Créer un site web professionnel à ${city.name} | Trinity Studio`}
        description={city.metaDescription}
        keywords={`création site web ${city.name}, agence web ${city.name}, site internet professionnel ${city.name}, développeur web ${city.name}, Trinity Studio ${city.name}`}
        canonicalUrl={canonicalUrl}
        // Pivot juin 2026 : page ville « site web » (redirigée + déréférencée, hors cible).
        noIndex={true}
        structuredData={[localBusinessSchema, serviceSchema, faqSchema]}
        breadcrumbs={breadcrumbs}
      />

      <Header />

      <main className="pt-20">
        {/* Breadcrumb */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link to="/">Accueil</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link to={`/creation-site-web-${city.slug}`}>{city.name}</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Création site web</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        {/* Hero / Intro Section */}
        <section className="py-12 lg:py-20 bg-gradient-to-br from-trinity-blue to-primary-light text-primary-foreground">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex items-center justify-center gap-2 mb-4">
                <MapPin className="w-5 h-5" />
                <span className="text-sm font-medium uppercase tracking-wider opacity-80">{city.region}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
                Créer un site web professionnel à {city.name}
              </h1>
              <p className="text-lg sm:text-xl opacity-90 mb-4">{city.introStats}</p>
              <div className="space-y-4 text-left max-w-3xl mx-auto mt-8">
                {city.introText.map((paragraph, i) => (
                  <p key={i} className="text-base opacity-85 leading-relaxed">{paragraph}</p>
                ))}
              </div>
              <div className="mt-8">
                <Button asChild size="lg" className="bg-background text-primary hover:bg-background/90 font-semibold text-base px-8">
                  <a href="#footer-form" onClick={(e) => { e.preventDefault(); document.getElementById('footer-form')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); }}>Demander un devis pour {city.name}</a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Case Studies Section */}
        <section className="py-16 lg:py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-4 text-center">
                Nos clients à {city.name}
              </h2>
              <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
                Découvrez comment nous avons aidé des entreprises de {city.name} à développer leur présence en ligne avec des résultats concrets et mesurables.
              </p>

              <div className="space-y-10">
                {city.caseStudies.map((cs, i) => (
                  <div key={i} className="bg-secondary rounded-2xl p-6 sm:p-8 border border-trinity-blue-muted">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="bg-primary/10 p-3 rounded-xl">
                        <Users className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-primary">{cs.name}</h3>
                        <span className="text-sm text-muted-foreground">{cs.industry} — {city.name}</span>
                      </div>
                    </div>
                    <p className="text-foreground/80 mb-4 leading-relaxed">{cs.description}</p>
                    <div className="space-y-2">
                      {cs.results.map((result, j) => (
                        <div key={j} className="flex items-center gap-2">
                          <ChevronRight className="w-4 h-4 text-primary flex-shrink-0" />
                          <span className="text-sm font-medium text-foreground">{result}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Testimonials */}
              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
                {city.testimonials.map((t, i) => (
                  <div key={i} className="bg-trinity-blue-soft rounded-xl p-6">
                    <div className="flex gap-1 mb-3">
                      {[...Array(5)].map((_, s) => (
                        <Star key={s} className="w-4 h-4 fill-primary text-primary" />
                      ))}
                    </div>
                    <p className="text-foreground/80 italic mb-4">"{t.quote}"</p>
                    <div>
                      <p className="font-semibold text-primary">{t.name}</p>
                      <p className="text-sm text-muted-foreground">{t.company} — {city.name}</p>
                    </div>
                    <p className="text-xs text-primary/70 mt-2 font-medium">{t.result}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Trinity Section */}
        <section className="py-16 lg:py-20 bg-trinity-blue-soft">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-4 text-center">
                Pourquoi choisir Trinity Studio pour {city.name}
              </h2>
              <p className="text-muted-foreground text-center mb-10 max-w-2xl mx-auto">
                {city.whyChooseIntro}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                {city.advantages.map((adv, i) => (
                  <div key={i} className="bg-background rounded-xl p-5 border border-trinity-blue-muted">
                    <div className="flex items-start gap-3">
                      <Clock className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <p className="text-foreground/80 leading-relaxed">{adv}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-background rounded-2xl p-6 sm:p-8 border border-trinity-blue-muted">
                <h3 className="text-lg font-bold text-primary mb-4">Expertise des industries locales à {city.name}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {city.industries.map((ind, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                      <span className="text-foreground/80">{ind}</span>
                    </div>
                  ))}
                </div>
                {city.localExpertise.length > 0 && (
                  <div className="mt-6 pt-6 border-t border-trinity-blue-muted">
                    {city.localExpertise.map((exp, i) => (
                      <p key={i} className="text-foreground/70 text-sm leading-relaxed mb-2">{exp}</p>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 lg:py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-8 text-center">
                Questions fréquentes — {city.name}
              </h2>
              <Accordion type="single" collapsible className="space-y-3">
                {city.faq.map((item, index) => (
                  <AccordionItem
                    key={index}
                    value={`faq-${index}`}
                    className="bg-trinity-blue-soft rounded-xl px-6 border-none shadow-sm"
                  >
                    <AccordionTrigger className="text-left text-primary font-semibold hover:no-underline">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>

              <div className="mt-10 text-center">
                <Button asChild size="lg" className="font-semibold text-base px-8">
                  <a href="#footer-form" onClick={(e) => { e.preventDefault(); document.getElementById('footer-form')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); }}>Demander un devis gratuit pour {city.name}</a>
                </Button>
              </div>
            </div>
          </div>

          {/* FAQ Schema */}
          
        </section>

        {/* City-specific footer block */}
        <section className="py-10 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h3 className="text-xl font-bold mb-3">Trinity Studio — {city.name}</h3>
              <p className="opacity-80 text-sm mb-2">
                Agence web spécialisée en création de sites internet professionnels à {city.name} et en {city.region}.
              </p>
              {city.contactAddress && (
                <p className="opacity-60 text-xs flex items-center justify-center gap-1">
                  <MapPin className="w-3 h-3" /> {city.contactAddress}
                </p>
              )}
              <p className="opacity-60 text-xs mt-1">
                <a href="mailto:contact@trinitystudio.fr" className="hover:opacity-100 transition-opacity">contact@trinitystudio.fr</a>
                {city.contactPhone && (
                  <> · <a href={`tel:${city.contactPhone}`} className="hover:opacity-100 transition-opacity">{city.contactPhone}</a></>
                )}
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default CityLandingPage;
