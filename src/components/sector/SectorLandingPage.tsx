import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { CheckCircle, Users, Star, ChevronRight, Smartphone, Camera, FileText, Map, MessageSquare, Brain } from 'lucide-react';
import { getSectorImageBySlug } from '@/lib/seoImages';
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

export interface SectorCaseStudy {
  name: string;
  city: string;
  description: string;
  results: string[];
  testimonial?: { quote: string; author: string };
}

export interface SectorFeature {
  title: string;
  description: string;
  icon: 'camera' | 'filetext' | 'map' | 'message' | 'smartphone' | 'brain';
}

export interface SectorFAQ {
  question: string;
  answer: string;
}

export interface SectorCrossLink {
  label: string;
  href: string;
}

export interface SectorData {
  slug: string;
  sectorName: string;
  sectorNameShort: string;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  heroStat: string;
  introText: string[];
  caseStudies: SectorCaseStudy[];
  whyChooseIntro: string;
  advantages: string[];
  aiUseCase: string;
  features: SectorFeature[];
  faq: SectorFAQ[];
  ctaText: string;
  crossLinks: SectorCrossLink[];
}

const iconMap = {
  camera: Camera,
  filetext: FileText,
  map: Map,
  message: MessageSquare,
  smartphone: Smartphone,
  brain: Brain,
};

const SectorLandingPage = ({ sector }: { sector: SectorData }) => {
  const canonicalUrl = `https://trinitystudio.fr/${sector.slug}/creation-site-web`;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": sector.faq.map(f => ({
      "@type": "Question",
      "name": f.question,
      "acceptedAnswer": { "@type": "Answer", "text": f.answer }
    }))
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://trinitystudio.fr/#organization",
    "name": "Trinity Studio",
    "serviceArea": sector.sectorName,
    "areaServed": "FR",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Paris",
      "addressRegion": "Île-de-France",
      "addressCountry": "FR"
    },
    "url": "https://trinitystudio.fr",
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
    "name": `Création de site web pour ${sector.sectorName}`,
    "description": sector.metaDescription,
    "provider": { "@id": "https://trinitystudio.fr/#organization" },
    "areaServed": {
      "@type": "Country",
      "name": "France"
    },
    "serviceType": "Création de site web",
    "audience": {
      "@type": "Audience",
      "audienceType": sector.sectorName
    }
  };

  const breadcrumbs = [
    { name: "Accueil", url: "https://trinitystudio.fr/" },
    { name: `Création site web ${sector.sectorName}`, url: canonicalUrl }
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title={sector.metaTitle}
        description={sector.metaDescription}
        keywords={sector.metaKeywords}
        canonicalUrl={canonicalUrl}
        // Pivot juin 2026 : page secteur « site web » déréférencée (hors cible PME/ETI).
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
                <BreadcrumbLink asChild><Link to="/">Accueil</Link></BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link to={`/${sector.slug}/creation-site-web`}>{sector.sectorName}</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Création site web</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        {/* Hero */}
        <section className="py-12 lg:py-20 bg-gradient-to-br from-trinity-blue to-primary-light text-primary-foreground">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <span className="inline-block bg-background/10 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm font-medium mb-6">
                {sector.sectorName}
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
                Créer un site web pour {sector.sectorNameShort} en 2026
              </h1>
              <p className="text-lg sm:text-xl opacity-90 mb-8 max-w-2xl mx-auto">{sector.heroStat}</p>
              <Button asChild size="lg" className="bg-background text-primary hover:bg-background/90 font-semibold text-base px-8">
                <a href="#footer-form" onClick={(e) => { e.preventDefault(); document.getElementById('footer-form')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); }}>Créer mon site {sector.sectorNameShort}</a>
              </Button>
            </div>
          </div>
        </section>

        {/* Sector image */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-8 mb-4">
          <img
            src={getSectorImageBySlug(sector.slug)}
            alt={`Site web pour ${sector.sectorName} — Trinity Studio`}
            width={1200}
            height={500}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="w-full object-cover rounded-2xl shadow-lg"
            style={{ maxHeight: 400 }}
          />
        </div>

        {/* Intro — Pourquoi votre secteur a besoin d'un site */}
        <section className="py-16 lg:py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-6 text-center">
                Pourquoi votre {sector.sectorNameShort} a besoin d'un site web
              </h2>
              <div className="space-y-4">
                {sector.introText.map((p, i) => (
                  <p key={i} className="text-foreground/80 leading-relaxed">{p}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Case Studies */}
        <section className="py-16 lg:py-20 bg-trinity-blue-soft">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-4 text-center">
                Nos clients {sector.sectorNameShort} qui ont réussi
              </h2>
              <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
                Des résultats concrets et mesurables pour des entreprises du secteur {sector.sectorNameShort}.
              </p>

              <div className="space-y-8">
                {sector.caseStudies.map((cs, i) => (
                  <div key={i} className="bg-background rounded-2xl p-6 sm:p-8 border border-trinity-blue-muted">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="bg-primary/10 p-3 rounded-xl">
                        <Users className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-primary">{cs.name}</h3>
                        <span className="text-sm text-muted-foreground">{sector.sectorName} — {cs.city}</span>
                      </div>
                    </div>
                    <p className="text-foreground/80 mb-4 leading-relaxed">{cs.description}</p>
                    <div className="space-y-2 mb-4">
                      {cs.results.map((r, j) => (
                        <div key={j} className="flex items-center gap-2">
                          <ChevronRight className="w-4 h-4 text-primary flex-shrink-0" />
                          <span className="text-sm font-medium text-foreground">{r}</span>
                        </div>
                      ))}
                    </div>
                    {cs.testimonial && (
                      <div className="bg-trinity-blue-soft rounded-xl p-4 mt-4">
                        <div className="flex gap-1 mb-2">
                          {[...Array(5)].map((_, s) => (
                            <Star key={s} className="w-3.5 h-3.5 fill-primary text-primary" />
                          ))}
                        </div>
                        <p className="text-foreground/70 italic text-sm">"{cs.testimonial.quote}"</p>
                        <p className="text-xs font-semibold text-primary mt-2">— {cs.testimonial.author}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Trinity */}
        <section className="py-16 lg:py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-4 text-center">
                Pourquoi choisir Trinity Studio pour votre site {sector.sectorNameShort}
              </h2>
              <p className="text-muted-foreground text-center mb-10 max-w-2xl mx-auto">{sector.whyChooseIntro}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {sector.advantages.map((adv, i) => (
                  <div key={i} className="bg-trinity-blue-soft rounded-xl p-5 border border-trinity-blue-muted">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <p className="text-foreground/80 leading-relaxed">{adv}</p>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </section>

        {/* Essential Features */}
        <section className="py-16 lg:py-20 bg-trinity-blue-soft">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-10 text-center">
                Features essentielles pour un site {sector.sectorNameShort}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {sector.features.map((feat, i) => {
                  const Icon = iconMap[feat.icon];
                  return (
                    <div key={i} className="bg-background rounded-xl p-6 border border-trinity-blue-muted">
                      <Icon className="w-8 h-8 text-primary mb-3" />
                      <h3 className="font-bold text-primary mb-2">{feat.title}</h3>
                      <p className="text-foreground/70 text-sm leading-relaxed">{feat.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 lg:py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-8 text-center">
                FAQ : Site web pour {sector.sectorNameShort}
              </h2>
              <Accordion type="single" collapsible className="space-y-3">
                {sector.faq.map((item, index) => (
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
            </div>
          </div>
          
        </section>

        {/* CTA Final */}
        <section className="py-16 lg:py-20 bg-gradient-to-br from-trinity-blue to-primary-light text-primary-foreground">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                Prêt à créer votre site {sector.sectorNameShort} ?
              </h2>
              <p className="text-lg opacity-90 mb-8">{sector.ctaText}</p>
              <Button asChild size="lg" className="bg-background text-primary hover:bg-background/90 font-semibold text-base px-8">
                <a href="#footer-form" onClick={(e) => { e.preventDefault(); document.getElementById('footer-form')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); }}>Créer mon site {sector.sectorNameShort}</a>
              </Button>
            </div>
          </div>
        </section>

        {/* Cross-links */}
        {sector.crossLinks.length > 0 && (
          <section className="py-10 bg-secondary">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl mx-auto">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4 text-center">
                  Découvrez aussi nos sites pour d'autres secteurs
                </h3>
                <div className="flex flex-wrap justify-center gap-3">
                  {sector.crossLinks.map((link, i) => (
                    <Link
                      key={i}
                      to={link.href}
                      className="bg-background text-primary border border-trinity-blue-muted rounded-full px-4 py-2 text-sm font-medium hover:bg-trinity-blue-soft transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default SectorLandingPage;
