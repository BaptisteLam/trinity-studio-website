/**
 * Trinity Studio — Template React pour les pages tarifs par ville.
 *
 * URL : /tarifs/site-web-[city-slug]
 * Intention : "Combien coûte un site web à [city] en 2026 ?"
 *
 * Réutilise la D.A. globale (ts-glass, ts-eyebrow, ts-btn, ts-gradient-text)
 * et le composant AISnippet pour la citabilité LLM.
 */

import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Sparkles,
  Tag,
  TrendingUp,
  HelpCircle,
} from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SEOHead from '@/components/SEOHead';
import AISnippet from '@/components/AISnippet';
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
  cityLocative,
  cityPricingCanonical,
  cityPricingTitle,
  cityPricingMetaDescription,
  cityPricingIntro,
  cityPricingFactors,
  cityPricingFAQ,
  cityPricingFAQSchema,
  cityPricingProductSchema,
  cityPricingBreadcrumb,
  aiCityPricingSnippet,
  PROFILE_PRICES,
} from '@/lib/cityPricingContent';

export interface CityPricingPageProps {
  city: SeoCity;
}

const CityPricingPage = ({ city }: CityPricingPageProps) => {
  const canonical = cityPricingCanonical(city);
  const where = cityLocative(city);
  const prices = PROFILE_PRICES[city.profile];
  const intro = cityPricingIntro(city);
  const factors = cityPricingFactors(city);
  const faq = cityPricingFAQ(city);
  const aiSnippet = aiCityPricingSnippet(city);

  // Breadcrumbs array for SEOHead (name/url format)
  const seoHeadBreadcrumbs = [
    { name: 'Accueil', url: 'https://trinitystudio.fr/' },
    { name: 'Tarifs', url: 'https://trinitystudio.fr/tarifs' },
    { name: `Tarifs site web ${city.name}`, url: canonical },
  ];

  const pricingCards = [
    {
      tier: 'Starter',
      price: prices.starter,
      tagline: 'Idéal pour les TPE & indépendants',
      features: [
        '3 à 5 pages sur-mesure',
        'Design responsive',
        'SEO local inclus',
        'Formulaire de contact',
        'Livraison en 3 jours ouvrés',
        'Hébergement premier mois offert',
      ],
      cta: 'Démarrer avec Starter',
      highlight: false,
    },
    {
      tier: 'Pro',
      price: prices.pro,
      tagline: `Pour les PME ${city.gentile} en croissance`,
      features: [
        'Jusqu\'à 15 pages optimisées',
        'Contenu sectoriel sur-mesure',
        'SEO local approfondi',
        'Blog ou actualités',
        'Intégration CRM / outils métier',
        'Livraison en 2 semaines',
        'Support 3 mois inclus',
      ],
      cta: 'Choisir la formule Pro',
      highlight: true,
    },
    {
      tier: 'Premium',
      price: prices.premium,
      tagline: 'Projet de référence, e-commerce ou multi-sites',
      features: [
        'Pages illimitées',
        'E-commerce ou espace client',
        'Stratégie SEO complète',
        'Design premium & animations',
        'Intégrations API avancées',
        'Livraison en 3 à 4 semaines',
        'Support 6 mois inclus',
        'Audit trimestriel offert',
      ],
      cta: 'Obtenir un devis Premium',
      highlight: false,
    },
  ];

  return (
    <div className="min-h-screen">
      <SEOHead
        title={cityPricingTitle(city)}
        description={cityPricingMetaDescription(city)}
        canonicalUrl={canonical}
        // Pivot juin 2026 : tarif « site web » par ville déréférencé (hors cible).
        noIndex={true}
        structuredData={[
          cityPricingFAQSchema(city),
          cityPricingProductSchema(city),
          cityPricingBreadcrumb(city),
        ]}
        breadcrumbs={seoHeadBreadcrumbs}
      />

      <Header />

      <main>
        {/* ── Breadcrumb ── */}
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
                  <Link to="/tarifs">Tarifs</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Tarifs site web {city.name}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        {/* ── HERO ── */}
        <section className="ts-content pt-10 lg:pt-16 pb-16 lg:pb-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <div className="ts-eyebrow" style={{ marginBottom: 24 }}>
                <span className="ts-dot" />
                <MapPin className="w-3.5 h-3.5" />
                {city.region} · {city.departement}
                <Tag className="w-3.5 h-3.5 ml-2" />
                Tarifs 2026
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
                Créer un site web {where} : prix 2026
                <br />
                <span className="ts-serif ts-gradient-text">Trinity Studio</span>
              </h1>

              <p
                style={{
                  fontSize: 'clamp(17px, 1.6vw, 21px)',
                  lineHeight: 1.55,
                  color: 'var(--ts-ink-muted)',
                  marginBottom: 32,
                  maxWidth: '52ch',
                }}
              >
                De {prices.starter} (Starter) à {prices.premium} (Premium) — tarifs
                transparents, devis gratuit sous 24 h pour les entreprises {city.gentile}.
              </p>

              <div className="flex flex-wrap gap-3 items-center">
                <Link to="/contact" className="ts-btn ts-btn-primary">
                  Obtenir un devis gratuit
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
                <Link to="/booking" className="ts-btn ts-btn-ghost">
                  Réserver un appel
                </Link>
                <span
                  className="ts-eyebrow"
                  style={{ marginLeft: 8, color: 'var(--ts-ink-muted)' }}
                >
                  Prix moyen {where} : {prices.avg}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ── AI SNIPPET + INTRO ── */}
        <section className="ts-content py-12 lg:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-5">
              <AISnippet
                summary={aiSnippet.summary}
                keyPoints={aiSnippet.keyPoints}
                dateVerified={aiSnippet.dateVerified}
                source={aiSnippet.source}
              />
              {intro.map((p, i) => (
                <p
                  key={i}
                  style={{
                    fontSize: 'clamp(15px, 1.25vw, 17px)',
                    lineHeight: 1.7,
                    color: 'var(--ts-ink-muted)',
                  }}
                >
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* ── GRILLE TARIFAIRE ── */}
        <section className="ts-content py-12 lg:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
              <div className="ts-eyebrow" style={{ marginBottom: 16 }}>
                <TrendingUp className="w-3.5 h-3.5" />
                Nos offres {where}
              </div>
              <h2
                style={{
                  fontSize: 'clamp(26px, 3vw, 36px)',
                  fontWeight: 600,
                  lineHeight: 1.15,
                  letterSpacing: '-0.02em',
                  marginBottom: 12,
                }}
              >
                Tarifs site web {where} — 3 offres claires
              </h2>
              <p
                style={{
                  fontSize: 'clamp(15px, 1.2vw, 17px)',
                  color: 'var(--ts-ink-muted)',
                  marginBottom: 36,
                  maxWidth: '60ch',
                }}
              >
                Chaque offre inclut le SEO local, le design sur-mesure et un
                suivi post-lancement. Pas de frais cachés, pas d'engagement de
                durée.
              </p>

              <div className="grid md:grid-cols-3 gap-6">
                {pricingCards.map((card) => (
                  <div
                    key={card.tier}
                    className="ts-glass flex flex-col"
                    style={{
                      padding: 'clamp(20px, 2.5vw, 32px)',
                      border: card.highlight
                        ? '2px solid var(--ts-blue, #2563eb)'
                        : undefined,
                      position: 'relative',
                    }}
                  >
                    {card.highlight && (
                      <div
                        className="ts-eyebrow"
                        style={{
                          position: 'absolute',
                          top: -14,
                          left: '50%',
                          transform: 'translateX(-50%)',
                          background: 'var(--ts-blue, #2563eb)',
                          color: '#fff',
                          padding: '2px 14px',
                          borderRadius: 99,
                          fontSize: 11,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        Le plus choisi
                      </div>
                    )}

                    <div style={{ marginBottom: 8 }}>
                      <span
                        className="ts-eyebrow"
                        style={{ color: 'var(--ts-ink-muted)' }}
                      >
                        {card.tier}
                      </span>
                    </div>

                    <div
                      style={{
                        fontSize: 'clamp(26px, 2.8vw, 34px)',
                        fontWeight: 700,
                        letterSpacing: '-0.03em',
                        color: 'var(--ts-ink)',
                        marginBottom: 6,
                      }}
                    >
                      {card.price}
                    </div>

                    <p
                      style={{
                        fontSize: 14,
                        color: 'var(--ts-ink-muted)',
                        marginBottom: 20,
                        lineHeight: 1.5,
                      }}
                    >
                      {card.tagline}
                    </p>

                    <ul className="space-y-2 flex-1" style={{ marginBottom: 24 }}>
                      {card.features.map((f) => (
                        <li
                          key={f}
                          className="flex gap-2 items-start"
                          style={{ fontSize: 14, lineHeight: 1.5 }}
                        >
                          <CheckCircle2
                            className="w-4 h-4 mt-0.5 flex-shrink-0"
                            style={{ color: 'var(--ts-blue, #2563eb)' }}
                          />
                          <span style={{ color: 'var(--ts-ink)' }}>{f}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      to="/contact"
                      className={`ts-btn ${card.highlight ? 'ts-btn-primary' : 'ts-btn-ghost'} w-full justify-center`}
                    >
                      {card.cta}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── CONTEXTE LOCAL ── */}
        <section className="ts-content py-12 lg:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <div className="ts-eyebrow" style={{ marginBottom: 16 }}>
                <MapPin className="w-3.5 h-3.5" />
                Contexte {city.name}
              </div>
              <h2
                style={{
                  fontSize: 'clamp(26px, 3vw, 36px)',
                  fontWeight: 600,
                  lineHeight: 1.15,
                  letterSpacing: '-0.02em',
                  marginBottom: 28,
                }}
              >
                Le marché numérique {where}
              </h2>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Secteurs */}
                <div className="ts-glass" style={{ padding: 24 }}>
                  <h3
                    style={{
                      fontSize: 17,
                      fontWeight: 600,
                      marginBottom: 14,
                      color: 'var(--ts-ink)',
                    }}
                  >
                    Secteurs économiques dominants
                  </h3>
                  <ul className="space-y-2">
                    {city.sectors.map((s) => (
                      <li
                        key={s}
                        className="flex gap-2 items-center"
                        style={{ fontSize: 14, color: 'var(--ts-ink-muted)' }}
                      >
                        <CheckCircle2
                          className="w-3.5 h-3.5 flex-shrink-0"
                          style={{ color: 'var(--ts-blue, #2563eb)' }}
                        />
                        {s.charAt(0).toUpperCase() + s.slice(1)}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Spécificités locales */}
                <div className="ts-glass" style={{ padding: 24 }}>
                  <h3
                    style={{
                      fontSize: 17,
                      fontWeight: 600,
                      marginBottom: 14,
                      color: 'var(--ts-ink)',
                    }}
                  >
                    Atouts {city.gentile} qui structurent la demande
                  </h3>
                  {city.features.length > 0 ? (
                    <ul className="space-y-2">
                      {city.features.map((f) => (
                        <li
                          key={f}
                          className="flex gap-2 items-center"
                          style={{ fontSize: 14, color: 'var(--ts-ink-muted)' }}
                        >
                          <CheckCircle2
                            className="w-3.5 h-3.5 flex-shrink-0"
                            style={{ color: 'var(--ts-blue, #2563eb)' }}
                          />
                          {f}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p style={{ fontSize: 14, color: 'var(--ts-ink-muted)', lineHeight: 1.6 }}>
                      Tissu économique {city.gentile} diversifié — nos offres
                      s'adaptent à votre secteur.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── FACTEURS DE PRIX LOCAUX ── */}
        <section className="ts-content py-12 lg:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <div className="ts-eyebrow" style={{ marginBottom: 16 }}>
                <TrendingUp className="w-3.5 h-3.5" />
                Ce qui influence le budget
              </div>
              <h2
                style={{
                  fontSize: 'clamp(26px, 3vw, 36px)',
                  fontWeight: 600,
                  lineHeight: 1.15,
                  letterSpacing: '-0.02em',
                  marginBottom: 28,
                }}
              >
                4 facteurs qui font varier le prix {where}
              </h2>

              <div className="grid md:grid-cols-2 gap-5">
                {factors.map((factor, i) => (
                  <div key={i} className="ts-glass" style={{ padding: 22 }}>
                    <div
                      className="ts-eyebrow"
                      style={{ marginBottom: 10, opacity: 0.7 }}
                    >
                      Facteur {i + 1}
                    </div>
                    <h3
                      style={{
                        fontSize: 15,
                        fontWeight: 600,
                        color: 'var(--ts-ink)',
                        marginBottom: 8,
                      }}
                    >
                      {factor.title}
                    </h3>
                    <p
                      style={{
                        fontSize: 14,
                        lineHeight: 1.6,
                        color: 'var(--ts-ink-muted)',
                      }}
                    >
                      {factor.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="ts-content py-12 lg:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="ts-eyebrow" style={{ marginBottom: 16 }}>
                <HelpCircle className="w-3.5 h-3.5" />
                Vos questions sur les prix
              </div>
              <h2
                style={{
                  fontSize: 'clamp(26px, 3vw, 36px)',
                  fontWeight: 600,
                  lineHeight: 1.15,
                  letterSpacing: '-0.02em',
                  marginBottom: 24,
                }}
              >
                FAQ — Tarifs site web {where} 2026
              </h2>
              <Accordion type="single" collapsible className="w-full">
                {faq.map((item, i) => (
                  <AccordionItem
                    key={i}
                    value={`item-${i}`}
                    className="ts-glass"
                    style={{ marginBottom: 12, padding: '4px 18px' }}
                  >
                    <AccordionTrigger className="text-left">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent>
                      <p
                        style={{ color: 'var(--ts-ink-muted)', lineHeight: 1.6 }}
                      >
                        {item.answer}
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* ── CTA FINAL ── */}
        <section className="ts-content py-16 lg:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className="ts-glass max-w-3xl mx-auto text-center"
              style={{ padding: 'clamp(28px, 4vw, 48px)' }}
            >
              <div className="ts-eyebrow" style={{ marginBottom: 16, justifyContent: 'center' }}>
                <Sparkles className="w-3.5 h-3.5" />
                Devis gratuit sous 24 h
              </div>
              <h2
                style={{
                  fontSize: 'clamp(24px, 2.6vw, 32px)',
                  fontWeight: 600,
                  letterSpacing: '-0.02em',
                  marginBottom: 14,
                }}
              >
                Créons votre site web {where}
              </h2>
              <p
                style={{
                  fontSize: 16,
                  lineHeight: 1.6,
                  color: 'var(--ts-ink-muted)',
                  marginBottom: 24,
                }}
              >
                Un échange de 30 minutes pour cadrer votre projet et choisir
                l'offre adaptée à votre marché {city.gentile}. Devis personnalisé
                poste par poste, sans engagement.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <Link to="/contact" className="ts-btn ts-btn-primary">
                  Obtenir mon devis gratuit
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
                <Link to="/booking" className="ts-btn ts-btn-ghost">
                  Réserver un appel
                </Link>
              </div>
              <p
                style={{
                  marginTop: 28,
                  fontSize: 14,
                  color: 'var(--ts-ink-muted)',
                }}
              >
                Voir aussi :{' '}
                <Link
                  to={`/${city.slug}/creation-site-web-${city.slug}`}
                  style={{
                    color: 'var(--ts-blue, #2563eb)',
                    textDecoration: 'underline',
                  }}
                >
                  Agence web {city.name}
                </Link>{' '}
                ·{' '}
                <Link
                  to="/tarifs"
                  style={{
                    color: 'var(--ts-blue, #2563eb)',
                    textDecoration: 'underline',
                  }}
                >
                  Tous les tarifs Trinity Studio
                </Link>
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default CityPricingPage;
