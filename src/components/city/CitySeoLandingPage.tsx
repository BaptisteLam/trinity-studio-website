/**
 * Trinity Studio — Modèle (template) unique pour les 100 pages SEO villes.
 *
 * Cette page n'est PAS référencée dans le menu (Header.tsx). Elle reste
 * crawlable via le sitemap.xml et les liens internes.
 *
 * Tout le contenu textuel est dérivé du générateur `citySeoContent.ts` à
 * partir d'une entrée `SeoCity` (cf. `src/data/seoCities.ts`). Pour modifier
 * la mise en page de toutes les villes, il suffit de modifier ce fichier.
 *
 * D.A. : tokens Trinity Studio (--ts-blue, ts-glass, ts-eyebrow, ts-btn,
 * ts-gradient-text) — alignés sur la landing.
 */
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Sparkles,
  Building2,
  TrendingUp,
  Clock,
  Star,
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
import {
  cityBreadcrumbs,
  cityCanonical,
  cityCaseStudy,
  cityFAQ,
  cityFAQSchema,
  cityH1,
  cityHookline,
  cityImageAlts,
  cityIndustriesServed,
  cityIntroParagraphs,
  cityKeywords,
  cityLocalBusinessSchema,
  cityLocative,
  cityMetaDescription,
  cityNearbyCities,
  cityPriceIntro,
  cityPriceTable,
  cityServiceSchema,
  citySpecificServices,
  cityTitle,
  cityWhyChoose,
} from '@/lib/citySeoContent';
import { getCityImage } from '@/lib/seoImages';
import { useMemo } from 'react';
import { getRelatedArticles } from '@/lib/blogFilters';
import { heroBySlug } from '@/lib/blogHeroes';
import { RelatedArticles } from '@/components/blog/RelatedArticles';
import { getCitySectorLinks } from '@/lib/clusterLinks';
import AISnippet from '@/components/AISnippet';
import { aiCitySnippet } from '@/lib/aiOptimizedContent';

/**
 * Liens internes vers les pages principales Trinity (3 à 4 par page).
 * Aucun lien vers d'autres villes — chaque page reste isolée pour éviter
 * les redirections de jus SEO entre pages programmatiques.
 */
const INTERNAL_LINKS = [
  { label: 'Découvrir nos services', href: '/services' },
  { label: 'Voir notre portfolio', href: '/portfolio' },
  { label: 'Lire le blog', href: '/blog' },
  { label: 'Demander un devis gratuit', href: '/contact' },
];

const CitySeoLandingPage = ({ city }: { city: SeoCity }) => {
  const canonical = cityCanonical(city);
  const intro = cityIntroParagraphs(city);
  const advantages = cityWhyChoose(city);
  const services = citySpecificServices(city);
  const industries = cityIndustriesServed(city);
  const faq = cityFAQ(city);
  const caseStudy = cityCaseStudy(city);
  const breadcrumbs = cityBreadcrumbs(city);
  const alts = cityImageAlts(city);
  const locative = cityLocative(city);
  const priceTable = cityPriceTable(city);
  const priceIntro = cityPriceIntro(city);
  const nearby = cityNearbyCities(city);
  const relatedPosts = useMemo(() => getRelatedArticles(city.name, undefined, 3), [city.name]);
  const sectorLinks = useMemo(() => getCitySectorLinks(city.slug, 8), [city.slug]);
  const aiSnippet = aiCitySnippet(city);

  return (
    <div className="min-h-screen">
      <SEOHead
        title={cityTitle(city)}
        description={cityMetaDescription(city)}
        keywords={cityKeywords(city)}
        canonicalUrl={canonical}
        // Pivot juin 2026 : page ville « création site web » déréférencée (hors cible PME/ETI).
        noIndex={true}
        structuredData={[
          cityLocalBusinessSchema(city),
          cityServiceSchema(city),
          cityFAQSchema(city),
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
                <BreadcrumbPage>Création de site web {locative}</BreadcrumbPage>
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
                <MapPin className="w-3.5 h-3.5" />
                {city.region} · {city.departement}
              </div>

              <h1
                style={{
                  fontSize: 'clamp(34px, 5.2vw, 64px)',
                  fontWeight: 600,
                  lineHeight: 1.05,
                  letterSpacing: '-0.03em',
                  color: 'var(--ts-ink)',
                  marginBottom: 24,
                }}
              >
                Création de site web {locative}
                <br />
                <span className="ts-serif ts-gradient-text">
                  agence spécialisée Trinity Studio
                </span>
              </h1>

              <p
                style={{
                  fontSize: 19,
                  color: 'var(--ts-ink-2)',
                  lineHeight: 1.55,
                  maxWidth: 720,
                  marginBottom: 28,
                }}
              >
                {cityHookline(city)}
              </p>

              <div className="flex flex-wrap gap-3">
                <Link to="/contact" className="ts-btn ts-btn-primary">
                  Devis gratuit pour {city.name}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link to="/portfolio" className="ts-btn ts-btn-ghost">
                  Voir nos cas clients
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* INTRO ÉDITORIALE — placeholder image décoratif (alt SEO) */}
        <section className="py-12 lg:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-14 items-start">
              <div className="space-y-5 max-w-2xl">
                {/* AI Snippet — résumé factuel pour LLMs et AI Overviews */}
                <AISnippet
                  summary={aiSnippet.summary}
                  keyPoints={aiSnippet.keyPoints}
                  dateVerified={aiSnippet.dateVerified}
                  source={aiSnippet.source}
                  className="mb-1"
                />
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
                  src={getCityImage(city)}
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
                  Aperçu local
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
                  {city.name} en chiffres
                </h3>
                <ul className="space-y-3 text-sm" style={{ color: 'var(--ts-ink-2)' }}>
                  <li className="flex items-start gap-2">
                    <Building2 className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--ts-blue)' }} />
                    <span><strong>{new Intl.NumberFormat('fr-FR').format(city.population)}</strong> habitants</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--ts-blue)' }} />
                    <span>{city.region} — {city.departement}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Sparkles className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--ts-blue)' }} />
                    <span>Secteurs clés : {city.sectors.slice(0, 3).join(', ')}</span>
                  </li>
                  {city.features.length > 0 && (
                    <li className="flex items-start gap-2">
                      <TrendingUp className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--ts-blue)' }} />
                      <span>Atouts locaux : {city.features.join(' · ')}</span>
                    </li>
                  )}
                </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* POURQUOI TRINITY À [VILLE] */}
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
                Pourquoi choisir Trinity Studio
                <br />
                <span className="ts-serif ts-gradient-text">{locative} ?</span>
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
                  <p
                    style={{
                      fontSize: 15,
                      color: 'var(--ts-ink-2)',
                      lineHeight: 1.6,
                    }}
                  >
                    {adv}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* NOS SERVICES POUR [VILLE] */}
        <section className="py-16 lg:py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mb-10">
              <div className="ts-eyebrow" style={{ marginBottom: 20 }}>
                <span className="ts-dot" />
                Nos services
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
                Nos services de création web
                <br />
                <span className="ts-serif ts-gradient-text">{locative}</span>
              </h2>
              <p
                className="mt-4"
                style={{ fontSize: 16, color: 'var(--ts-muted)', maxWidth: 640 }}
              >
                Des prestations adaptées au tissu économique {city.gentile} : du site
                vitrine pour TPE à l'application web métier pour PME structurées.
              </p>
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
                  <p
                    style={{
                      fontSize: 14,
                      color: 'var(--ts-ink-2)',
                      lineHeight: 1.6,
                    }}
                  >
                    {s.desc}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              {INTERNAL_LINKS.map((l) => (
                <Link key={l.href} to={l.href} className="ts-btn ts-btn-ghost">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* SECTEURS ACCOMPAGNÉS */}
        <section
          className="py-16 lg:py-20"
          style={{ background: 'linear-gradient(180deg, var(--ts-bg-2), transparent)' }}
        >
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mb-10">
              <div className="ts-eyebrow" style={{ marginBottom: 20 }}>
                <span className="ts-dot" />
                Secteurs accompagnés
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
                Secteurs accompagnés
                <br />
                <span className="ts-serif ts-gradient-text">{locative}</span>
              </h2>
            </div>

            <div role="img" aria-label={alts.industries} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {industries.map((sector) => (
                <div
                  key={sector}
                  className="ts-glass"
                  style={{
                    borderRadius: 14,
                    padding: '14px 16px',
                    fontSize: 14,
                    color: 'var(--ts-ink-2)',
                    fontWeight: 500,
                  }}
                >
                  <span
                    className="inline-block mr-2"
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      background: 'var(--ts-blue)',
                      verticalAlign: 'middle',
                    }}
                  />
                  {sector}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CAS CLIENT (anonymisé) */}
        <section className="py-16 lg:py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
              <div
                role="img"
                aria-label={alts.caseStudy}
                className="ts-glass overflow-hidden relative"
                style={{
                  borderRadius: 28,
                  padding: '40px 32px',
                  background:
                    'linear-gradient(135deg, rgba(11,95,255,0.07), rgba(34,211,238,0.06))',
                }}
              >
                <div className="ts-eyebrow" style={{ marginBottom: 18 }}>
                  <span className="ts-dot" />
                  Cas client {city.gentile}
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
                  retours observés sur des projets comparables Trinity Studio.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* COMBIEN COÛTE UN SITE WEB À [VILLE] */}
        <section className="py-16 lg:py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mb-10">
              <div className="ts-eyebrow" style={{ marginBottom: 20 }}>
                <span className="ts-dot" />
                Tarifs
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
                Combien coûte un site web
                <br />
                <span className="ts-serif ts-gradient-text">{locative} ?</span>
              </h2>
              <p
                className="mt-4"
                style={{ fontSize: 16, color: 'var(--ts-muted)', maxWidth: 680 }}
              >
                {priceIntro}
              </p>
            </div>

            <div
              className="ts-glass overflow-hidden"
              style={{ borderRadius: 20, border: '1px solid var(--ts-line)' }}
            >
              <table className="w-full" style={{ borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ background: 'var(--ts-bg-2)' }}>
                    <th
                      className="text-left"
                      style={{ padding: '14px 18px', fontSize: 13, fontWeight: 600, color: 'var(--ts-ink)' }}
                    >
                      Prestation
                    </th>
                    <th
                      className="text-left"
                      style={{ padding: '14px 18px', fontSize: 13, fontWeight: 600, color: 'var(--ts-ink)', whiteSpace: 'nowrap' }}
                    >
                      Fourchette {locative}
                    </th>
                    <th
                      className="text-left hidden md:table-cell"
                      style={{ padding: '14px 18px', fontSize: 13, fontWeight: 600, color: 'var(--ts-ink)' }}
                    >
                      Détail
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {priceTable.map((row, i) => (
                    <tr
                      key={i}
                      style={{ borderTop: '1px solid var(--ts-line)' }}
                    >
                      <td style={{ padding: '14px 18px', fontSize: 14, color: 'var(--ts-ink)', fontWeight: 500 }}>
                        {row.label}
                      </td>
                      <td style={{ padding: '14px 18px', fontSize: 14, color: 'var(--ts-blue)', fontWeight: 600, whiteSpace: 'nowrap' }}>
                        {row.range}
                      </td>
                      <td className="hidden md:table-cell" style={{ padding: '14px 18px', fontSize: 13, color: 'var(--ts-ink-2)', lineHeight: 1.5 }}>
                        {row.detail}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p
              className="mt-4"
              style={{ fontSize: 12, color: 'var(--ts-muted)', fontStyle: 'italic' }}
            >
              Fourchettes indicatives ajustées au marché local — devis détaillé
              et définitif après cadrage, sans frais cachés ni engagement de durée.
            </p>
          </div>
        </section>

        {/* FAQ LOCALE */}
        <section className="py-16 lg:py-20" style={{ background: 'var(--ts-bg-2)' }}>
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
                  FAQ — création de site web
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

        {/* MAILLAGE INTERNE — VILLES À PROXIMITÉ */}
        {nearby.length > 0 && (
          <section className="py-16 lg:py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-4xl mb-8">
                <div className="ts-eyebrow" style={{ marginBottom: 20 }}>
                  <span className="ts-dot" />
                  À proximité
                </div>
                <h2
                  style={{
                    fontSize: 'clamp(24px, 3.2vw, 36px)',
                    fontWeight: 600,
                    letterSpacing: '-0.025em',
                    color: 'var(--ts-ink)',
                    lineHeight: 1.15,
                  }}
                >
                  Sites web créés par Trinity Studio
                  <br />
                  <span className="ts-serif ts-gradient-text">
                    autour de {city.name}
                  </span>
                </h2>
                <p
                  className="mt-4"
                  style={{ fontSize: 15, color: 'var(--ts-muted)', maxWidth: 620 }}
                >
                  Nous accompagnons aussi les entreprises des villes voisines
                  en {city.region}. Découvrez nos pages dédiées :
                </p>
              </div>

              <nav
                aria-label={`Création de site web — villes proches de ${city.name}`}
                className="flex flex-wrap gap-3"
              >
                {nearby.map((n) => (
                  <Link
                    key={n.href}
                    to={n.href}
                    className="ts-glass"
                    style={{
                      borderRadius: 14,
                      padding: '12px 18px',
                      fontSize: 14,
                      fontWeight: 500,
                      color: 'var(--ts-ink-2)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 8,
                    }}
                  >
                    <MapPin
                      className="w-3.5 h-3.5"
                      style={{ color: 'var(--ts-blue)' }}
                    />
                    Création de site web à {n.name}
                  </Link>
                ))}
              </nav>
            </div>
          </section>
        )}

        {/* CTA FINAL */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className="relative overflow-hidden"
              style={{
                borderRadius: 32,
                padding: '72px 40px',
                background:
                  'linear-gradient(135deg, #0B5FFF 0%, #1E7BFF 50%, #22D3EE 100%)',
                boxShadow: '0 30px 80px -20px rgba(11,95,255,0.4)',
              }}
            >
              <div className="absolute inset-0" style={{ opacity: 0.18 }}>
                <svg width="100%" height="100%">
                  <defs>
                    <pattern id={`cta-grid-${city.slug}`} width="50" height="50" patternUnits="userSpaceOnUse">
                      <path d="M0 25h50M25 0v50" stroke="white" strokeWidth="0.6" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill={`url(#cta-grid-${city.slug})`} />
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
                      {locative} ?
                    </span>
                  </h2>
                  <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 17, maxWidth: 540 }}>
                    Discutons de votre projet et construisons ensemble la solution digitale
                    adaptée à votre secteur ({city.sectors[0] || 'PME'}) et à votre marché {city.gentile}.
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
                    Devis gratuit pour {city.name}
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

        {/* Cluster sectoriel — maillage interne villes ↔ secteurs */}
        {sectorLinks.length > 0 && (
          <section className="py-12 border-t border-border">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
              <h2 className="text-xl font-bold mb-2">
                Spécialités {locative} — Votre secteur d'activité
              </h2>
              <p className="text-sm text-muted-foreground mb-5">
                Trinity Studio accompagne les professionnels de tous secteurs {locative}. Découvrez notre expertise sur-mesure pour votre métier.
              </p>
              <div className="flex flex-wrap gap-2">
                {sectorLinks.map((s) => (
                  <Link
                    key={s.sectorSlug}
                    to={s.href}
                    className="text-xs font-medium px-3 py-1.5 rounded-full bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                  >
                    {s.sectorName}
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Articles de blog liés — maillage interne blog ↔ villes */}
        {relatedPosts.length > 0 && (
          <section className="py-14 bg-muted/30">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
              <RelatedArticles
                articles={relatedPosts}
                heroBySlug={heroBySlug}
                isFr={true}
                title={`Guides & conseils pour votre site web ${cityLocative(city)}`}
              />
            </div>
          </section>
        )}

        {/* Bandeau ville (footer interne) */}
        <section className="py-10" style={{ background: 'var(--ts-ink)' }}>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h3
                className="text-white"
                style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}
              >
                Trinity Studio — {city.name}
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13, marginBottom: 6 }}>
                Agence web spécialisée dans la création de sites internet professionnels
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

export default CitySeoLandingPage;
