/**
 * Trinity Studio — Page combinée profil × secteur × ville
 *   /[secteur]/site-web-pme-[secteur]-[ville]
 *   /[secteur]/site-web-eti-[secteur]-[ville]
 *
 * D.A. identique au template city/CitySectorSeoLandingPage (--ts-blue,
 * ts-glass, ts-eyebrow, ts-btn, ts-gradient-text, ts-serif).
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
  Briefcase,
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
import { BusinessProfile } from '@/data/seoBusinessProfiles';
import { getSectorImage } from '@/lib/seoImages';
import { cityLocative } from '@/lib/citySeoContent';
import {
  profileSectorCityBreadcrumbs,
  profileSectorCityCanonical,
  profileSectorCityCaseStudy,
  profileSectorCityFAQ,
  profileSectorCityFAQSchema,
  profileSectorCityH1,
  profileSectorCityHookline,
  profileSectorCityImageAlts,
  profileSectorCityIntro,
  profileSectorCityInternalLinks,
  profileSectorCityKeywords,
  profileSectorCityMetaDescription,
  profileSectorCityServiceSchema,
  profileSectorCityServices,
  profileSectorCityTitle,
  profileSectorCityWhyChoose,
} from '@/lib/profileSectorCityContent';

const ProfileSectorCityLandingPage = ({
  profile,
  sector,
  city,
}: {
  profile: BusinessProfile;
  sector: SeoSector;
  city: SeoCity;
}) => {
  const canonical = profileSectorCityCanonical(profile, sector, city);
  const locative = cityLocative(city);
  const intro = profileSectorCityIntro(profile, sector, city);
  const advantages = profileSectorCityWhyChoose(profile, sector, city);
  const services = profileSectorCityServices(profile, sector);
  const faq = profileSectorCityFAQ(profile, sector, city);
  const caseStudy = profileSectorCityCaseStudy(profile, sector, city);
  const breadcrumbs = profileSectorCityBreadcrumbs(profile, sector, city);
  const internalLinks = profileSectorCityInternalLinks(profile, sector, city);
  const alts = profileSectorCityImageAlts(profile, sector, city);
  const sectorLower = sector.name.toLowerCase();

  return (
    <div className="min-h-screen">
      <SEOHead
        title={profileSectorCityTitle(profile, sector, city)}
        description={profileSectorCityMetaDescription(profile, sector, city)}
        keywords={profileSectorCityKeywords(profile, sector, city)}
        canonicalUrl={canonical}
        noIndex
        structuredData={[
          profileSectorCityServiceSchema(profile, sector, city),
          profileSectorCityFAQSchema(profile, sector, city),
        ]}
        breadcrumbs={breadcrumbs}
      />
      <Header />
      <main>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild><Link to="/">Accueil</Link></BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink asChild><Link to={`/${sector.slug}/creation-site-web-${sector.slug}-${city.slug}`}>{sector.name} {city.name}</Link></BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Offre {profile.name}</BreadcrumbPage>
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
                <Briefcase className="w-3.5 h-3.5" />
                {profile.name} · {sector.name} · {city.name}
              </div>
              <h1 style={{ fontSize: 'clamp(32px, 5vw, 60px)', fontWeight: 600, lineHeight: 1.05, letterSpacing: '-0.03em', color: 'var(--ts-ink)', marginBottom: 24 }}>
                {profileSectorCityH1(profile, sector, city)}
                <br />
                <span className="ts-serif ts-gradient-text">Trinity Studio</span>
              </h1>
              <p style={{ fontSize: 18, color: 'var(--ts-ink-2)', lineHeight: 1.55, maxWidth: 720, marginBottom: 28 }}>
                {profileSectorCityHookline(profile, sector, city)}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/contact" className="ts-btn ts-btn-primary">
                  {profile.ctaPrimary} <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link to="/booking" className="ts-btn ts-btn-ghost">{profile.ctaSecondary}</Link>
              </div>
            </div>
          </div>
        </section>

        {/* INTRO + carte */}
        <section className="py-12 lg:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-14 items-start">
              <div className="space-y-5 max-w-2xl">
                {intro.map((p, i) => (
                  <p key={i} style={{ fontSize: 16, color: 'var(--ts-ink-2)', lineHeight: 1.7 }}>{p}</p>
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
                <div className="ts-glass" style={{ borderRadius: 24, padding: 32, background: 'linear-gradient(135deg, rgba(11,95,255,0.08), rgba(34,211,238,0.10) 60%, rgba(124,196,255,0.18))' }}>
                  <div className="ts-eyebrow" style={{ marginBottom: 20 }}>
                    <span className="ts-dot" />Profil {profile.name}
                  </div>
                  <h3 style={{ fontSize: 22, fontWeight: 600, color: 'var(--ts-ink)', marginBottom: 12, letterSpacing: '-0.02em' }}>
                    {profile.fullName}
                  </h3>
                  <ul className="space-y-3 text-sm" style={{ color: 'var(--ts-ink-2)' }}>
                    <li className="flex items-start gap-2"><Tag className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--ts-blue)' }} /><span>Tarif : {profile.priceRange}</span></li>
                    <li className="flex items-start gap-2"><Clock className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--ts-blue)' }} /><span>Délai : {profile.duration}</span></li>
                    <li className="flex items-start gap-2"><Users className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--ts-blue)' }} /><span>Cible : {profile.teamSize}</span></li>
                    <li className="flex items-start gap-2"><Building2 className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--ts-blue)' }} /><span>CA cible : {profile.revenue}</span></li>
                    <li className="flex items-start gap-2"><MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--ts-blue)' }} /><span>{city.name}, {city.region}</span></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WHY CHOOSE */}
        <section className="py-16 lg:py-20" style={{ background: 'linear-gradient(180deg, transparent, var(--ts-bg-2))' }}>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mb-10">
              <div className="ts-eyebrow" style={{ marginBottom: 20 }}>
                <span className="ts-dot" />Pourquoi cette offre {profile.name}
              </div>
              <h2 style={{ fontSize: 'clamp(28px, 3.8vw, 44px)', fontWeight: 600, letterSpacing: '-0.025em', color: 'var(--ts-ink)', lineHeight: 1.1 }}>
                4 raisons de choisir l'offre {profile.name}
                <br />
                <span className="ts-serif ts-gradient-text">{sectorLower} {locative}</span>
              </h2>
            </div>
            <div role="img" aria-label={alts.why} className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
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

        {/* DELIVERABLES / SERVICES */}
        <section className="py-16 lg:py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mb-10">
              <div className="ts-eyebrow" style={{ marginBottom: 20 }}>
                <span className="ts-dot" />Périmètre {profile.name}
              </div>
              <h2 style={{ fontSize: 'clamp(28px, 3.8vw, 44px)', fontWeight: 600, letterSpacing: '-0.025em', color: 'var(--ts-ink)', lineHeight: 1.1 }}>
                Ce qui est inclus dans l'offre {profile.name}
                <br />
                <span className="ts-serif ts-gradient-text">{locative}</span>
              </h2>
            </div>
            <div role="img" aria-label={alts.services} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
              {services.map((s, i) => (
                <article key={i} className="ts-glass-soft" style={{ borderRadius: 20, padding: 24 }}>
                  <h3 style={{ fontSize: 17, fontWeight: 600, color: 'var(--ts-ink)', marginBottom: 10, letterSpacing: '-0.01em' }}>{s.title}</h3>
                  <p style={{ fontSize: 14, color: 'var(--ts-ink-2)', lineHeight: 1.6 }}>{s.desc}</p>
                </article>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              {internalLinks.map((l) => (
                <Link key={l.href} to={l.href} className="ts-btn ts-btn-ghost">{l.label}</Link>
              ))}
            </div>
          </div>
        </section>

        {/* CAS CLIENT */}
        <section className="py-16 lg:py-20" style={{ background: 'linear-gradient(180deg, var(--ts-bg-2), transparent)' }}>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
              <div role="img" aria-label={alts.caseStudy} className="ts-glass overflow-hidden relative" style={{ borderRadius: 28, padding: '40px 32px', background: 'linear-gradient(135deg, rgba(11,95,255,0.07), rgba(34,211,238,0.06))' }}>
                <div className="ts-eyebrow" style={{ marginBottom: 18 }}>
                  <span className="ts-dot" /><Users className="w-3.5 h-3.5" />Cas client {profile.name}
                </div>
                <h3 style={{ fontSize: 'clamp(22px, 2.6vw, 28px)', fontWeight: 600, color: 'var(--ts-ink)', marginBottom: 8, letterSpacing: '-0.02em' }}>{caseStudy.industry}</h3>
                <p style={{ fontSize: 15, color: 'var(--ts-ink-2)', lineHeight: 1.7, marginBottom: 22, maxWidth: 760 }}>{caseStudy.description}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {caseStudy.results.map((r, i) => (
                    <div key={i} className="flex items-start gap-3" style={{ borderRadius: 14, background: 'rgba(255,255,255,0.55)', padding: '12px 16px', border: '1px solid var(--ts-line)' }}>
                      <Star className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: 'var(--ts-blue)' }} />
                      <span style={{ fontSize: 14, color: 'var(--ts-ink-2)' }}>{r}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-5" style={{ fontSize: 12, color: 'var(--ts-muted)', fontStyle: 'italic' }}>
                  Cas client anonymisé — résultats représentatifs sur des projets {profile.name} {sectorLower} comparables.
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
                  <span className="ts-dot" />Questions {profile.name}
                </div>
                <h2 style={{ fontSize: 'clamp(28px, 3.8vw, 44px)', fontWeight: 600, letterSpacing: '-0.025em', color: 'var(--ts-ink)', lineHeight: 1.1 }}>
                  FAQ {profile.name} {sector.name}
                  <br />
                  <span className="ts-serif ts-gradient-text">{locative}</span>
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
              <div className="absolute inset-0" style={{ opacity: 0.18 }}>
                <svg width="100%" height="100%">
                  <defs>
                    <pattern id={`cta-${profile.slug}-${sector.slug}-${city.slug}`} width="50" height="50" patternUnits="userSpaceOnUse">
                      <path d="M0 25h50M25 0v50" stroke="white" strokeWidth="0.6" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill={`url(#cta-${profile.slug}-${sector.slug}-${city.slug})`} />
                </svg>
              </div>
              <div className="relative flex flex-wrap items-center justify-between gap-8">
                <div style={{ maxWidth: 640 }}>
                  <div className="inline-flex items-center gap-2 mb-5" style={{ padding: '6px 12px', borderRadius: 999, background: 'rgba(255,255,255,0.18)', border: '1px solid rgba(255,255,255,0.3)', color: 'white', fontSize: 12, fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                    <Sparkles className="w-3 h-3" />Offre {profile.name} · {profile.priceRange}
                  </div>
                  <h2 className="text-white mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.1 }}>
                    Prêt à lancer votre projet
                    <br />
                    <span className="ts-serif" style={{ color: '#7CC4FF' }}>{profile.name} {sectorLower} {locative} ?</span>
                  </h2>
                  <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 17, maxWidth: 540 }}>
                    {profile.slug === 'pme'
                      ? `Forfait verrouillé, livraison ${profile.duration}, autonomie back-office. Devis sous 24h.`
                      : `Cadrage stratégique 1h, conformité RGAA/EAA, intégration SI. Échange initial sans engagement.`}
                  </p>
                </div>
                <div className="flex flex-col gap-2.5" style={{ minWidth: 280 }}>
                  <Link to="/contact" className="ts-btn" style={{ background: 'white', color: '#0B5FFF', fontWeight: 600, justifyContent: 'center' }}>
                    {profile.ctaPrimary} <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link to="/booking" className="ts-btn" style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.3)', justifyContent: 'center' }}>
                    {profile.ctaSecondary}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Bandeau footer interne */}
        <section className="py-10" style={{ background: 'var(--ts-ink)' }}>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h3 className="text-white" style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>Trinity Studio — {profile.name} {sector.name} {locative}</h3>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 13, marginBottom: 6 }}>
                Agence web pour {profile.fullName.toLowerCase()} {sector.professionPlural} {locative} et en {city.region}.
              </p>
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

export default ProfileSectorCityLandingPage;
