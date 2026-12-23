/**
 * Trinity Studio — Hub régional /agence-web-[region]
 *
 * Page « hub » qui :
 *  - capte la requête « agence web [région] »
 *  - liste TOUTES les villes de la région avec liens internes
 *  - liste les secteurs forts régionaux
 *  - distribue le PageRank vers les pages programmatiques enfants
 */
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Sparkles,
  Building2,
  Users,
  Tag,
  Map as MapIcon,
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
import { SeoRegion } from '@/data/seoRegions';
import {
  regionCities,
  regionHubBreadcrumbs,
  regionHubCanonical,
  regionHubFAQ,
  regionHubFAQSchema,
  regionHubH1,
  regionHubHookline,
  regionHubImageAlts,
  regionHubIntro,
  regionHubKeywords,
  regionHubMetaDescription,
  regionHubServiceSchema,
  regionHubTitle,
  regionHubWhyChoose,
} from '@/lib/regionHubContent';
import { getRegionImage } from '@/lib/seoImages';

const RegionHubLandingPage = ({ region }: { region: SeoRegion }) => {
  const canonical = regionHubCanonical(region);
  const intro = regionHubIntro(region);
  const advantages = regionHubWhyChoose(region);
  const faq = regionHubFAQ(region);
  const breadcrumbs = regionHubBreadcrumbs(region);
  const cities = regionCities(region);
  const alts = regionHubImageAlts(region);

  return (
    <div className="min-h-screen">
      <SEOHead
        title={regionHubTitle(region)}
        description={regionHubMetaDescription(region)}
        keywords={regionHubKeywords(region)}
        canonicalUrl={canonical}
        // Pivot juin 2026 : hub régional « agence web » déréférencé (hors cible PME/ETI).
        noIndex={true}
        structuredData={[regionHubServiceSchema(region), regionHubFAQSchema(region)]}
        breadcrumbs={breadcrumbs}
      />
      <Header />
      <main>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem><BreadcrumbLink asChild><Link to="/">Accueil</Link></BreadcrumbLink></BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem><BreadcrumbPage>{region.name}</BreadcrumbPage></BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        {/* HERO */}
        <section className="ts-content pt-10 lg:pt-16 pb-16 lg:pb-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <div className="ts-eyebrow" style={{ marginBottom: 24 }}>
                <span className="ts-dot" /><MapIcon className="w-3.5 h-3.5" />Hub régional · {region.name}
              </div>
              <h1 style={{ fontSize: 'clamp(32px, 5vw, 60px)', fontWeight: 600, lineHeight: 1.05, letterSpacing: '-0.03em', color: 'var(--ts-ink)', marginBottom: 24 }}>
                {regionHubH1(region)}
                <br />
                <span className="ts-serif ts-gradient-text">{cities.length} villes couvertes</span>
              </h1>
              <p style={{ fontSize: 18, color: 'var(--ts-ink-2)', lineHeight: 1.55, maxWidth: 720, marginBottom: 28 }}>
                {regionHubHookline(region)}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/contact" className="ts-btn ts-btn-primary">Devis gratuit {region.name} <ArrowRight className="w-3.5 h-3.5" /></Link>
                <Link to="/portfolio" className="ts-btn ts-btn-ghost">Voir nos cas clients</Link>
              </div>
            </div>
          </div>
        </section>

        {/* INTRO + carte */}
        <section className="py-12 lg:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-14 items-start">
              <div className="space-y-5 max-w-2xl">
                {intro.map((p, i) => <p key={i} style={{ fontSize: 16, color: 'var(--ts-ink-2)', lineHeight: 1.7 }}>{p}</p>)}
              </div>
              <div className="space-y-5">
                <img
                  src={getRegionImage(region.slug)}
                  alt={alts.hero}
                  width={800}
                  height={500}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="w-full object-cover"
                  style={{ borderRadius: 20, height: 220 }}
                />
                <div className="ts-glass" style={{ borderRadius: 24, padding: 32, background: 'linear-gradient(135deg, rgba(11,95,255,0.08), rgba(34,211,238,0.10) 60%, rgba(124,196,255,0.18))' }}>
                  <div className="ts-eyebrow" style={{ marginBottom: 20 }}><span className="ts-dot" />Aperçu région</div>
                  <h3 style={{ fontSize: 22, fontWeight: 600, color: 'var(--ts-ink)', marginBottom: 12, letterSpacing: '-0.02em' }}>{region.name}</h3>
                  <ul className="space-y-3 text-sm" style={{ color: 'var(--ts-ink-2)' }}>
                    <li className="flex items-start gap-2"><Users className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--ts-blue)' }} /><span><strong>{region.populationM} M</strong> d'habitants</span></li>
                    <li className="flex items-start gap-2"><Building2 className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--ts-blue)' }} /><span>Capitale : {region.capital}</span></li>
                    <li className="flex items-start gap-2"><MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--ts-blue)' }} /><span>{cities.length} villes couvertes</span></li>
                    <li className="flex items-start gap-2"><Tag className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--ts-blue)' }} /><span>Secteurs forts : {region.topSectors.slice(0, 3).join(', ')}</span></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WHY */}
        <section className="py-16 lg:py-20" style={{ background: 'linear-gradient(180deg, transparent, var(--ts-bg-2))' }}>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mb-10">
              <div className="ts-eyebrow" style={{ marginBottom: 20 }}><span className="ts-dot" />Pourquoi Trinity Studio</div>
              <h2 style={{ fontSize: 'clamp(28px, 3.8vw, 44px)', fontWeight: 600, letterSpacing: '-0.025em', color: 'var(--ts-ink)', lineHeight: 1.1 }}>
                Pourquoi nous choisir
                <br />
                <span className="ts-serif ts-gradient-text">en {region.name}</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
              {advantages.map((adv, i) => (
                <div key={i} className="ts-glass" style={{ borderRadius: 20, padding: 26 }}>
                  <div className="grid place-items-center rounded-full mb-3" style={{ width: 36, height: 36, background: 'linear-gradient(135deg, #0B5FFF, #22D3EE)' }}>
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                  <p style={{ fontSize: 15, color: 'var(--ts-ink-2)', lineHeight: 1.6 }}>{adv}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* VILLES (le coeur du hub - liens internes) */}
        <section className="py-16 lg:py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mb-10">
              <div className="ts-eyebrow" style={{ marginBottom: 20 }}><span className="ts-dot" />Villes couvertes</div>
              <h2 style={{ fontSize: 'clamp(28px, 3.8vw, 44px)', fontWeight: 600, letterSpacing: '-0.025em', color: 'var(--ts-ink)', lineHeight: 1.1 }}>
                Trinity Studio en {region.name}
                <br />
                <span className="ts-serif ts-gradient-text">{cities.length} villes</span>
              </h2>
            </div>
            <div role="img" aria-label={alts.cities} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {cities.map((c) => (
                <Link
                  key={c.slug}
                  to={`/${c.slug}/creation-site-web-${c.slug}`}
                  className="ts-glass-soft hover:ts-glass transition-all"
                  style={{ borderRadius: 14, padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 10 }}
                >
                  <MapPin className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--ts-blue)' }} />
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--ts-ink)' }}>{c.name}</div>
                    <div style={{ fontSize: 11, color: 'var(--ts-muted)' }}>{c.departement}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* SECTEURS FORTS RÉGIONAUX */}
        <section className="py-16 lg:py-20" style={{ background: 'linear-gradient(180deg, var(--ts-bg-2), transparent)' }}>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mb-10">
              <div className="ts-eyebrow" style={{ marginBottom: 20 }}><span className="ts-dot" />Secteurs forts en {region.name}</div>
              <h2 style={{ fontSize: 'clamp(28px, 3.8vw, 44px)', fontWeight: 600, letterSpacing: '-0.025em', color: 'var(--ts-ink)', lineHeight: 1.1 }}>
                Notre expertise sectorielle
                <br />
                <span className="ts-serif ts-gradient-text">{region.gentile}</span>
              </h2>
            </div>
            <div role="img" aria-label={alts.sectors} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
              {region.topSectors.map((s, i) => (
                <article key={i} className="ts-glass-soft" style={{ borderRadius: 20, padding: 24 }}>
                  <h3 style={{ fontSize: 17, fontWeight: 600, color: 'var(--ts-ink)', marginBottom: 10, letterSpacing: '-0.01em' }}>{s}</h3>
                  <p style={{ fontSize: 14, color: 'var(--ts-ink-2)', lineHeight: 1.6 }}>
                    Trinity Studio accompagne les acteurs du secteur {s.toLowerCase()} en {region.name} avec des sites adaptés au contexte métier et au SEO local.
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 lg:py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-10">
                <div className="ts-eyebrow inline-flex" style={{ marginBottom: 20 }}><span className="ts-dot" />Questions fréquentes</div>
                <h2 style={{ fontSize: 'clamp(28px, 3.8vw, 44px)', fontWeight: 600, letterSpacing: '-0.025em', color: 'var(--ts-ink)', lineHeight: 1.1 }}>
                  FAQ {region.name}
                </h2>
              </div>
              <Accordion type="single" collapsible className="space-y-3">
                {faq.map((item, index) => (
                  <AccordionItem key={index} value={`faq-${index}`} className="ts-glass-soft border-none" style={{ borderRadius: 16, paddingLeft: 20, paddingRight: 20 }}>
                    <AccordionTrigger className="text-left hover:no-underline" style={{ color: 'var(--ts-ink)', fontWeight: 600 }}>{item.question}</AccordionTrigger>
                    <AccordionContent style={{ color: 'var(--ts-ink-2)', lineHeight: 1.7, fontSize: 15 }}>{item.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden" style={{ borderRadius: 32, padding: '72px 40px', background: 'linear-gradient(135deg, #0B5FFF 0%, #1E7BFF 50%, #22D3EE 100%)', boxShadow: '0 30px 80px -20px rgba(11,95,255,0.4)' }}>
              <div className="relative flex flex-wrap items-center justify-between gap-8">
                <div style={{ maxWidth: 640 }}>
                  <div className="inline-flex items-center gap-2 mb-5" style={{ padding: '6px 12px', borderRadius: 999, background: 'rgba(255,255,255,0.18)', border: '1px solid rgba(255,255,255,0.3)', color: 'white', fontSize: 12, fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                    <Sparkles className="w-3 h-3" />Devis 24h · {region.name}
                  </div>
                  <h2 className="text-white mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.1 }}>
                    Votre projet web en
                    <br />
                    <span className="ts-serif" style={{ color: '#7CC4FF' }}>{region.name}</span>
                  </h2>
                  <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 17, maxWidth: 540 }}>
                    Trinity Studio accompagne les PME et ETI {region.gentile}. Devis détaillé sous 24h, pas d'engagement.
                  </p>
                </div>
                <div className="flex flex-col gap-2.5" style={{ minWidth: 280 }}>
                  <Link to="/contact" className="ts-btn" style={{ background: 'white', color: '#0B5FFF', fontWeight: 600, justifyContent: 'center' }}>Devis gratuit {region.name} <ArrowRight className="w-3.5 h-3.5" /></Link>
                  <Link to="/booking" className="ts-btn" style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.3)', justifyContent: 'center' }}>Réserver un appel</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bandeau footer */}
        <section className="py-10" style={{ background: 'var(--ts-ink)' }}>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h3 className="text-white" style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>Trinity Studio — Agence web {region.name}</h3>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13, marginBottom: 6 }}>{cities.length} villes couvertes en {region.name}.</p>
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12 }}>
                <a href="mailto:contact@trinitystudio.fr" className="hover:text-white transition-colors">contact@trinitystudio.fr</a>
                {' · '}
                <a href="tel:+33648891550" className="hover:text-white transition-colors">06 48 89 15 50</a>
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default RegionHubLandingPage;
