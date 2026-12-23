/**
 * Trinity Studio — Modèle unique pour les pages combinées ville × secteur
 * (ex: /immobilier/creation-site-web-immobilier-paris).
 *
 * Réutilise la D.A. du template ville (--ts-blue, ts-glass, ts-eyebrow,
 * ts-btn, ts-gradient-text). Le contenu est entièrement dérivé du
 * générateur `citySectorSeoContent.ts` à partir d'un couple SeoCity ×
 * SeoSector.
 *
 * Pages crawlables (sitemap), invisibles dans le menu. Liens internes vers
 * la page ville mère et la page secteur mère pour transmettre l'autorité
 * SEO sans cannibaliser.
 */
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Sparkles,
  Building2,
  Star,
  Clock,
  Tag,
  Users,
} from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SEOHead from '@/components/SEOHead';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { SeoCity } from '@/data/seoCities';
import { SeoSector } from '@/data/seoSectors';
import { cityLocative } from '@/lib/citySeoContent';
import {
  sectorCityBreadcrumbs,
  sectorCityCanonical,
  sectorCityCaseStudy,
  sectorCityFAQ,
  sectorCityFAQSchema,
  sectorCityH1,
  sectorCityHookline,
  sectorCityImageAlts,
  sectorCityIntro,
  sectorCityInternalLinks,
  sectorCityKeywords,
  sectorCityLocalBusinessSchema,
  sectorCityMetaDescription,
  sectorCityServiceSchema,
  sectorCityServices,
  sectorCityTitle,
  sectorCityWhyChoose,
} from '@/lib/citySectorSeoContent';
import { getSectorImage } from '@/lib/seoImages';
import { useMemo } from 'react';
import { getRelatedArticles } from '@/lib/blogFilters';
import { heroBySlug } from '@/lib/blogHeroes';
import { RelatedArticles } from '@/components/blog/RelatedArticles';
import { getSectorCityLinks } from '@/lib/clusterLinks';

const CitySectorSeoLandingPage = ({
  city,
  sector,
}: {
  city: SeoCity;
  sector: SeoSector;
}) => {
  const canonical = sectorCityCanonical(sector, city);
  const locative = cityLocative(city);
  const intro = sectorCityIntro(sector, city);
  const advantages = sectorCityWhyChoose(sector, city);
  const services = sectorCityServices(sector, city);
  const faq = sectorCityFAQ(sector, city);
  const caseStudy = sectorCityCaseStudy(sector, city);
  const breadcrumbs = sectorCityBreadcrumbs(sector, city);
  const internalLinks = sectorCityInternalLinks(sector, city);
  const alts = sectorCityImageAlts(sector, city);
  const sectorLower = sector.name.toLowerCase();
  const relatedPosts = useMemo(
    () => getRelatedArticles(city.name, sector.name, 3),
    [city.name, sector.name],
  );
  const cityLinks = useMemo(() => getSectorCityLinks(sector.slug, 10), [sector.slug]);

  return (
    <div className="min-h-screen">
      <SEOHead
        title={sectorCityTitle(sector, city)}
        description={sectorCityMetaDescription(sector, city)}
        keywords={sectorCityKeywords(sector, city)}
        canonicalUrl={canonical}
        // Pivot juin 2026 : secteur × ville « site web » déréférencée (hors cible PME/ETI).
        noIndex={true}
        structuredData={[
          sectorCityLocalBusinessSchema(sector, city),
          sectorCityServiceSchema(sector, city),
          sectorCityFAQSchema(sector, city),
        ]}
        breadcrumbs={breadcrumbs}
      />

      <Header />

      <main>
        {/* Breadcrumb */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-6">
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
                  <Link to={`/${city.slug}/creation-site-web-${city.slug}`}>{city.name}</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Site web {sectorLower}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        {/* HERO */}
        <section className="ts-content pt-10 lg:pt-16 pb-16 lg:pb-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <div className="ts-eyebrow" style={{ marginBottom: 24 }}>
                <span className="ts-dot" />
                <Tag className="w-3.5 h-3.5" />
                {sector.name} · {city.name} · {city.region}
              </div>

              <h1
                style={{
                  fontSize: 'clamp(32px, 5vw, 60px)',
                  fontWeight: 600,
                  lineHeight: 1.05,
                  letterSpacing: '-0.03em',
                  color: 'var(--ts-ink)',
                  marginBottom: 24,
                }}
              >
                Création de site web {sectorLower} {locative}
                <br />
                <span className="ts-serif ts-gradient-text">
                  Trinity Studio
                </span>
              </h1>

              <p
                style={{
                  fontSize: 18,
                  color: 'var(--ts-ink-2)',
                  lineHeight: 1.55,
                  maxWidth: 720,
                  marginBottom: 28,
                }}
              >
                {sectorCityHookline(sector, city)}
              </p>

              <div className="flex flex-wrap gap-3">
                <Link to="/contact" className="ts-btn ts-btn-primary">
                  Devis gratuit {sector.name.toLowerCase()} {city.name}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link to="/portfolio" className="ts-btn ts-btn-ghost">
                  Voir nos cas clients
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* INTRO ÉDITORIALE + carte info */}
        <section className="py-12 lg:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-14 items-start">
              <div className="space-y-5 max-w-2xl">
                {intro.map((p, i) => (
                  <p
                    key={i}
                    style={{
                      fontSize: 16,
                      color: 'var(--ts-ink-2)',
                      lineHeight: 1.7,
                    }}
                  >
                    {p}
                  </p>
                ))}
              </div>

              <div className="space-y-5">
                <img
                  src={getSectorImage(sector)}
                  alt={alts.hero}
                  width={800}
                  height={500}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="w-full object-cover"
                  style={{ borderRadius: 20, height: 220 }}
                />
                <div
                  className="ts-glass relative overflow-hidden"
                  style={{
                    borderRadius: 24,
                    padding: 32,
                    background:
                      'linear-gradient(135deg, rgba(11,95,255,0.08), rgba(34,211,238,0.10) 60%, rgba(124,196,255,0.18))',
                  }}
                >
                <div className="ts-eyebrow" style={{ marginBottom: 20 }}>
                  <span className="ts-dot" />
                  Aperçu
                </div>
                <h3
                  style={{
                    fontSize: 22,
                    fontWeight: 600,
                    color: 'var(--ts-ink)',
                    marginBottom: 12,
                    letterSpacing: '-0.02em',
                  }}
                >
                  {sector.name} {locative}
                </h3>
                <ul className="space-y-3 text-sm" style={{ color: 'var(--ts-ink-2)' }}>
                  <li className="flex items-start gap-2">
                    <Building2 className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--ts-blue)' }} />
                    <span><strong>{new Intl.NumberFormat('fr-FR').format(city.population)}</strong> habitants à {city.name}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Tag className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--ts-blue)' }} />
                    <span>Tarif : {sector.priceRange}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Clock className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--ts-blue)' }} />
                    <span>Délai : 2 à 4 semaines</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Sparkles className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--ts-blue)' }} />
                    <span>Clients typiques : {sector.typicalClients.slice(0, 2).join(', ')}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--ts-blue)' }} />
                    <span>Couverture {city.region}</span>
                  </li>
                </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* POURQUOI TRINITY */}
        <section
          className="py-16 lg:py-20"
          style={{ background: 'linear-gradient(180deg, transparent, var(--ts-bg-2))' }}
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mb-10">
              <div className="ts-eyebrow" style={{ marginBottom: 20 }}>
                <span className="ts-dot" />
                Pourquoi Trinity Studio
              </div>
              <h2
                style={{
                  fontSize: 'clamp(28px, 3.8vw, 44px)',
                  fontWeight: 600,
                  letterSpacing: '-0.025em',
                  color: 'var(--ts-ink)',
                  lineHeight: 1.1,
                }}
              >
                Pourquoi nous choisir pour
                <br />
                <span className="ts-serif ts-gradient-text">
                  votre site {sectorLower} {locative}
                </span>
              </h2>
            </div>

            <div
              role="img"
              aria-label={alts.why}
              className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6"
            >
              {advantages.map((adv, i) => (
                <div
                  key={i}
                  className="ts-glass"
                  style={{ borderRadius: 20, padding: 26 }}
                >
                  <div
                    className="grid place-items-center rounded-full mb-3"
                    style={{
                      width: 36,
                      height: 36,
                      background: 'linear-gradient(135deg, #0B5FFF, #22D3EE)',
                    }}
                  >
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                  <p style={{ fontSize: 15, color: 'var(--ts-ink-2)', lineHeight: 1.6 }}>
                    {adv}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="py-16 lg:py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mb-10">
              <div className="ts-eyebrow" style={{ marginBottom: 20 }}>
                <span className="ts-dot" />
                Services {sector.name}
              </div>
              <h2
                style={{
                  fontSize: 'clamp(28px, 3.8vw, 44px)',
                  fontWeight: 600,
                  letterSpacing: '-0.025em',
                  color: 'var(--ts-ink)',
                  lineHeight: 1.1,
                }}
              >
                Nos services pour {sector.professionPlural}
                <br />
                <span className="ts-serif ts-gradient-text">{locative}</span>
              </h2>
            </div>

            <div
              role="img"
              aria-label={alts.services}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6"
            >
              {services.map((s, i) => (
                <article
                  key={i}
                  className="ts-glass-soft"
                  style={{ borderRadius: 20, padding: 24 }}
                >
                  <h3
                    style={{
                      fontSize: 17,
                      fontWeight: 600,
                      color: 'var(--ts-ink)',
                      marginBottom: 10,
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {s.title}
                  </h3>
                  <p style={{ fontSize: 14, color: 'var(--ts-ink-2)', lineHeight: 1.6 }}>
                    {s.desc}
                  </p>
                </article>
              ))}
            </div>

            {/* Liens internes (autorité distribuée vers ville mère + secteur mère + main pages) */}
            <div className="mt-10 flex flex-wrap gap-3">
              {internalLinks.map((l) => (
                <Link key={l.href} to={l.href} className="ts-btn ts-btn-ghost">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CAS CLIENT */}
        <section
          className="py-16 lg:py-20"
          style={{ background: 'linear-gradient(180deg, var(--ts-bg-2), transparent)' }}
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
              <div
                role="img"
                aria-label={alts.caseStudy}
                className="ts-glass overflow-hidden relative"
                style={{
                  borderRadius: 28,
                  padding: '40px 32px',
                  background: 'linear-gradient(135deg, rgba(11,95,255,0.07), rgba(34,211,238,0.06))',
                }}
              >
                <div className="ts-eyebrow" style={{ marginBottom: 18 }}>
                  <span className="ts-dot" />
                  <Users className="w-3.5 h-3.5" />
                  Cas client {sector.name.toLowerCase()}
                </div>
                <h3
                  style={{
                    fontSize: 'clamp(22px, 2.6vw, 28px)',
                    fontWeight: 600,
                    color: 'var(--ts-ink)',
                    marginBottom: 8,
                    letterSpacing: '-0.02em',
                  }}
                >
                  {caseStudy.industry}
                </h3>
                <p
                  style={{
                    fontSize: 15,
                    color: 'var(--ts-ink-2)',
                    lineHeight: 1.7,
                    marginBottom: 22,
                    maxWidth: 760,
                  }}
                >
                  {caseStudy.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {caseStudy.results.map((r, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3"
                      style={{
                        borderRadius: 14,
                        background: 'rgba(255,255,255,0.55)',
                        padding: '12px 16px',
                        border: '1px solid var(--ts-line)',
                      }}
                    >
                      <Star className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--ts-blue)' }} />
                      <span style={{ fontSize: 14, color: 'var(--ts-ink-2)' }}>{r}</span>
                    </div>
                  ))}
                </div>

                <p
                  className="mt-5"
                  style={{
                    fontSize: 12,
                    color: 'var(--ts-muted)',
                    fontStyle: 'italic',
                  }}
                >
                  Cas client anonymisé — résultats sectoriels représentatifs des
                  retours observés sur des projets {sectorLower} comparables.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 lg:py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-10">
                <div className="ts-eyebrow inline-flex" style={{ marginBottom: 20 }}>
                  <span className="ts-dot" />
                  Questions fréquentes
                </div>
                <h2
                  style={{
                    fontSize: 'clamp(28px, 3.8vw, 44px)',
                    fontWeight: 600,
                    letterSpacing: '-0.025em',
                    color: 'var(--ts-ink)',
                    lineHeight: 1.1,
                  }}
                >
                  FAQ {sector.name}
                  <br />
                  <span className="ts-serif ts-gradient-text">{locative}</span>
                </h2>
              </div>

              <Accordion type="single" collapsible className="space-y-3">
                {faq.map((item, index) => (
                  <AccordionItem
                    key={index}
                    value={`faq-${index}`}
                    className="ts-glass-soft border-none"
                    style={{ borderRadius: 16, paddingLeft: 20, paddingRight: 20 }}
                  >
                    <AccordionTrigger
                      className="text-left hover:no-underline"
                      style={{ color: 'var(--ts-ink)', fontWeight: 600 }}
                    >
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent
                      style={{ color: 'var(--ts-ink-2)', lineHeight: 1.7, fontSize: 15 }}
                    >
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className="relative overflow-hidden"
              style={{
                borderRadius: 32,
                padding: '72px 40px',
                background: 'linear-gradient(135deg, #0B5FFF 0%, #1E7BFF 50%, #22D3EE 100%)',
                boxShadow: '0 30px 80px -20px rgba(11,95,255,0.4)',
              }}
            >
              <div className="absolute inset-0" style={{ opacity: 0.18 }}>
                <svg width="100%" height="100%">
                  <defs>
                    <pattern
                      id={`cta-grid-${sector.slug}-${city.slug}`}
                      width="50"
                      height="50"
                      patternUnits="userSpaceOnUse"
                    >
                      <path d="M0 25h50M25 0v50" stroke="white" strokeWidth="0.6" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill={`url(#cta-grid-${sector.slug}-${city.slug})`} />
                </svg>
              </div>

              <div className="relative flex flex-wrap items-center justify-between gap-8">
                <div style={{ maxWidth: 640 }}>
                  <div
                    className="inline-flex items-center gap-2 mb-5"
                    style={{
                      padding: '6px 12px',
                      borderRadius: 999,
                      background: 'rgba(255,255,255,0.18)',
                      border: '1px solid rgba(255,255,255,0.3)',
                      color: 'white',
                      fontSize: 12,
                      fontWeight: 500,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                    }}
                  >
                    <Clock className="w-3 h-3" />
                    Devis gratuit · réponse sous 24h
                  </div>
                  <h2
                    className="text-white mb-4"
                    style={{
                      fontSize: 'clamp(2rem, 4vw, 3rem)',
                      fontWeight: 700,
                      letterSpacing: '-0.02em',
                      lineHeight: 1.1,
                    }}
                  >
                    Prêt à lancer votre site
                    <br />
                    <span className="ts-serif" style={{ color: '#7CC4FF' }}>
                      {sectorLower} {locative} ?
                    </span>
                  </h2>
                  <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 17, maxWidth: 540 }}>
                    Trinity Studio accompagne les {sector.professionPlural} {city.gentile} avec
                    un site web pensé pour convertir. Devis détaillé, pas d'engagement.
                  </p>
                </div>

                <div className="flex flex-col gap-2.5" style={{ minWidth: 280 }}>
                  <Link
                    to="/contact"
                    className="ts-btn"
                    style={{
                      background: 'white',
                      color: '#0B5FFF',
                      fontWeight: 600,
                      justifyContent: 'center',
                    }}
                  >
                    Devis gratuit {sector.name.toLowerCase()} {city.name}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    to="/booking"
                    className="ts-btn"
                    style={{
                      background: 'rgba(255,255,255,0.15)',
                      color: 'white',
                      border: '1px solid rgba(255,255,255,0.3)',
                      justifyContent: 'center',
                    }}
                  >
                    Réserver un appel découverte
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Cluster géographique — maillage interne secteur ↔ villes */}
        {cityLinks.length > 0 && (
          <section className="py-12 border-t border-border">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
              <h2 className="text-xl font-bold mb-2">
                Site web {sectorLower} — Nos zones d'intervention
              </h2>
              <p className="text-sm text-muted-foreground mb-5">
                Trinity Studio accompagne les {sector.professionPlural} dans toute la France. Découvrez notre offre dans votre ville.
              </p>
              <div className="flex flex-wrap gap-2">
                {cityLinks.map((c) => (
                  <Link
                    key={c.citySlug}
                    to={c.href}
                    className={`text-xs font-medium px-3 py-1.5 rounded-full transition-colors ${
                      c.citySlug === city.slug
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-primary/10 text-primary hover:bg-primary/20'
                    }`}
                  >
                    {c.cityName}
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Articles de blog liés — maillage interne blog ↔ secteurs/villes */}
        {relatedPosts.length > 0 && (
          <section className="py-14 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
              <RelatedArticles
                articles={relatedPosts}
                heroBySlug={heroBySlug}
                isFr={true}
                title={`Guides ${sectorLower} & création de site web`}
              />
            </div>
          </section>
        )}

        {/* Bandeau footer interne */}
        <section className="py-10" style={{ background: 'var(--ts-ink)' }}>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h3
                className="text-white"
                style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}
              >
                Trinity Studio — {sector.name} {locative}
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13, marginBottom: 6 }}>
                Agence web spécialisée création de sites internet pour {sector.professionPlural}
                {' '}{locative} et en {city.region}.
              </p>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12 }}>
                <a href="mailto:contact@trinitystudio.fr" className="hover:text-white transition-colors">
                  contact@trinitystudio.fr
                </a>
                {' · '}
                <a href="tel:+33648891550" className="hover:text-white transition-colors">
                  06 48 89 15 50
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default CitySectorSeoLandingPage;
