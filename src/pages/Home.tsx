import { lazy, Suspense } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/sections/HeroSection';
import SEOHead from '@/components/SEOHead';
import QuoteFormSection from '@/components/sections/QuoteFormSection';
import HomeBudgetPaths from '@/components/sections/HomeBudgetPaths';
import { useTranslation } from '@/hooks/useTranslation';

// Lazy load below-fold sections
const ServicesSection = lazy(() => import('@/components/sections/ServicesSection'));
const HomeSolutions = lazy(() => import('@/components/sections/HomeSolutions'));
const HowItWorks = lazy(() => import('@/components/sections/HowItWorks'));
const UnderTheHood = lazy(() => import('@/components/sections/UnderTheHood'));
const HomeCaseStudies = lazy(() => import('@/components/sections/HomeCaseStudies'));
const LazyAccordion = lazy(() => import('@/components/sections/HomeFAQ'));


const SectionFallback = () => (
  <div className="py-12 flex items-center justify-center">
    <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
  </div>
);

const Home = () => {
  const { t } = useTranslation();

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": "https://trinitystudio.fr/#organization",
      "name": "Trinity Studio",
      "alternateName": "Trinity Studio — développement d’applications web sur-mesure",
      "description": "Agence de développement web sur-mesure pour PME et ETI françaises — SaaS B2B, CRM, applications métier et applications web d'entreprise. Stack React/Next.js, code source livré, hébergement souverain France. Budget 5 000 € – 20 000 €, devis en 24h.",
      "url": "https://trinitystudio.fr",
      "logo": {
        "@type": "ImageObject",
        "url": "https://trinitystudio.fr/logo.png",
        "width": 300,
        "height": 96
      },
      "foundingDate": "2022",
      "areaServed": {
        "@type": "Country",
        "name": "France"
      },
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+33648891550",
        "contactType": "customer service",
        "availableLanguage": ["French", "English"]
      },
      "knowsAbout": [
        "Développement d'applications web métier sur-mesure",
        "Création de SaaS B2B",
        "Développement CRM B2B sur-mesure",
        "Intranet, portail client B2B et extranet partenaires sur-mesure",
        "Outils de gestion et applications métier pour PME et ETI",
        "Automatisation des processus métier et workflows",
        "Dashboard BI et tableaux de bord décisionnels sur-mesure",
        "Outil logistique et plateforme RH sur-mesure",
        "Chatbot et agent IA d'entreprise (RAG souverain)",
        "Transformation digitale PME/ETI",
        "Développement React Next.js PostgreSQL",
        "Hébergement souverain France RGPD"
      ],
      "sameAs": [
        "https://fr.fiverr.com/s/ZmV0mZk",
        "https://www.linkedin.com/company/trinity-studio-fr",
        "https://www.instagram.com/trinitystudio.fr"
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Solutions d’application web sur-mesure Trinity Studio",
      "description": "Développement web sur-mesure pour PME et ETI : applications métier, SaaS B2B, CRM, intranet et portails",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "item": {
            "@type": "Service",
            "name": "Application web & outil métier sur-mesure",
            "description": "Application métier, outil de gestion, dashboard BI et automatisation des processus — taillés pour vos process, code source livré",
            "provider": { "@id": "https://trinitystudio.fr/#organization" }
          }
        },
        {
          "@type": "ListItem",
          "position": 2,
          "item": {
            "@type": "Service",
            "name": "CRM B2B, intranet & portail client sur-mesure",
            "description": "CRM B2B, intranet d'entreprise, portail client et extranet partenaires sur-mesure — multi-rôles, intégrés à votre SI, hébergement France",
            "provider": { "@id": "https://trinitystudio.fr/#organization" }
          }
        },
        {
          "@type": "ListItem",
          "position": 3,
          "item": {
            "@type": "Service",
            "name": "SaaS B2B & plateforme sur-mesure",
            "description": "Création de SaaS B2B et plateformes sur-mesure : MVP commercialisable, architecture multi-tenant scalable, intégrations IA",
            "provider": { "@id": "https://trinitystudio.fr/#organization" }
          }
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": "https://trinitystudio.fr/#webpage",
      "url": "https://trinitystudio.fr/",
      "name": "Trinity Studio | Développement web sur-mesure pour PME & ETI",
      "isPartOf": { "@id": "https://trinitystudio.fr/#website" },
      "about": { "@id": "https://trinitystudio.fr/#organization" },
      "inLanguage": "fr-FR",
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": ["h1", "h2", "[data-speakable]"]
      },
      "potentialAction": {
        "@type": "ReadAction",
        "target": ["https://trinitystudio.fr/"]
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": "https://trinitystudio.fr/#website",
      "url": "https://trinitystudio.fr",
      "name": "Trinity Studio",
      "description": "Agence française de développement web sur-mesure pour PME et ETI : applications métier, SaaS B2B, CRM, intranet et applications web d'entreprise.",
      "inLanguage": ["fr-FR", "en-US"],
      "publisher": { "@id": "https://trinitystudio.fr/#organization" },
      "potentialAction": {
        "@type": "SearchAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": "https://trinitystudio.fr/blog?q={search_term_string}"
        },
        "query-input": "required name=search_term_string"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "@id": "https://trinitystudio.fr/#service",
      "name": "Trinity Studio — Développement web sur-mesure PME & ETI",
      "provider": { "@id": "https://trinitystudio.fr/#organization" },
      "areaServed": { "@type": "Country", "name": "France" },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Offres Trinity Studio",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Application métier & application web de gestion sur-mesure",
              "description": "Application web métier, application web de gestion, dashboard BI, automatisation des processus — code source livré, hébergement France"
            },
            "priceSpecification": {
              "@type": "PriceSpecification",
              "minPrice": 5000,
              "maxPrice": 10000,
              "priceCurrency": "EUR"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "CRM B2B, intranet & portail client sur-mesure",
              "description": "CRM B2B, intranet d'entreprise, portail client et extranet partenaires sur-mesure, intégrés à votre SI, multi-rôles"
            },
            "priceSpecification": {
              "@type": "PriceSpecification",
              "minPrice": 10000,
              "maxPrice": 18000,
              "priceCurrency": "EUR"
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "SaaS B2B & plateforme sur-mesure",
              "description": "Création de SaaS B2B et plateformes sur-mesure : MVP commercialisable, architecture multi-tenant scalable, intégrations IA"
            },
            "priceSpecification": {
              "@type": "PriceSpecification",
              "minPrice": 5000,
              "maxPrice": 15000,
              "priceCurrency": "EUR"
            }
          }
        ]
      }
    }
  ];

  return (
    <div className="min-h-screen">
      <SEOHead
        title="Trinity Studio | Outils métier sur-mesure pour PME et ETI"
        description="Agence française de développement web sur-mesure pour PME et ETI : application métier, SaaS B2B, CRM, intranet et applications web d'entreprise. Stack Next.js, code source livré, hébergement France. Devis en 24h."
        keywords="développement web sur-mesure, application métier sur-mesure, création SaaS B2B, CRM sur-mesure, intranet entreprise, portail client B2B, application web de gestion sur-mesure, dashboard BI, automatisation métier, agence développement PME ETI"
        canonicalUrl="https://trinitystudio.fr"
        structuredData={structuredData}
      />
      <Header />
      
      <main>
        <HeroSection />

        <HomeBudgetPaths />

        <Suspense fallback={<SectionFallback />}>
          <ServicesSection />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <HomeSolutions />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <UnderTheHood />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <HowItWorks />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <HomeCaseStudies />
        </Suspense>

        <Suspense fallback={<SectionFallback />}>
          <LazyAccordion />
        </Suspense>

        {/* CTA Final avec formulaire mis en valeur */}
        <QuoteFormSection />

      </main>
      
      <Footer />
    </div>
  );
};

export default Home;
