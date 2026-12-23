import { useNavigate } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SEOHead from '@/components/SEOHead';
import { Button } from '@/components/ui/button';
import {
  Globe,
  Laptop,
  Check,
  ArrowRight,
  Zap,
  Users,
  Shield,
  Clock,
  Target,
} from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import { useReveal } from '@/hooks/useReveal';
import saasDashboardMockup from '@/assets/saas-dashboard-mockup.png';
import landingPageMockup from '@/assets/landing-page-mockup.png';
import websiteProMockup from '@/assets/website-pro-mockup.png';

const Services = () => {
  const { t } = useTranslation();
  useReveal();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Services Web - Trinity Studio 2026",
    "description": "Création de landing pages, sites web professionnels et applications SaaS avec automations et IA. Solutions web complètes avec SEO inclus pour TPE, PME et startups.",
    "provider": {
      "@type": "Organization",
      "name": "Trinity Studio"
    },
    "serviceType": "Web Development",
    "areaServed": "France"
  };

  const services = [
    {
      icon: Globe,
      badge: 'TPE · PME',
      title: t('services.website.title'),
      description: t('services.website.description'),
      duration: '10 jours',
      visual: websiteProMockup,
      visualAlt: "Aperçu d'un site web d'entreprise",
      iconBg: 'linear-gradient(135deg, #0B5FFF, #22D3EE)',
      longDescription: "Un site web complet et professionnel qui reflète le sérieux de votre entreprise. Plusieurs pages structurées (accueil, services, à propos, contact, blog), un design premium aligné à votre marque, et une stratégie SEO avancée pour vous positionner sur vos mots-clés stratégiques. Conçu pour asseoir votre crédibilité, générer des leads qualifiés en continu et convertir vos visiteurs en clients.",
      features: [
        'Design premium sur-mesure aligné à votre charte',
        'Architecture multi-pages optimisée parcours utilisateur',
        'SEO avancé : mots-clés, balises, maillage interne',
        'Optimisation des performances (Core Web Vitals)',
        'Formulaires multi-étapes & automations',
        'Espace blog/actualités prêt à publier',
        'Analytics avancé & tracking conversions Google / Meta',
        'Hébergement inclus 1 an + support post-livraison 30 jours',
        'Formation à la prise en main du back-office',
      ],
      process: [
        'Audit & stratégie digitale (J1-J2)',
        'Wireframes & maquettes design (J3-J4)',
        'Développement front & intégration contenus (J5-J8)',
        'SEO, tests cross-device & mise en ligne (J9-J10)',
      ],
      technologies: ['Next.js', 'CMS Headless', 'Tailwind', 'SEO avancé'],
    },
    {
      icon: Users,
      badge: 'PME · ETI',
      title: t('services.webapp.title'),
      description: t('services.webapp.description'),
      duration: '3–4 semaines',
      visual: saasDashboardMockup,
      visualAlt: "Aperçu d'un CRM sur-mesure",
      iconBg: 'linear-gradient(135deg, #0B5FFF, #1E7BFF)',
      longDescription: "Un outil métier 100% sur-mesure pour centraliser vos clients, vos équipes et vos processus internes. Fini les tableurs Excel et les outils génériques inadaptés : votre CRM ou intranet est construit autour de votre workflow réel. Gestion des contacts, pipeline de ventes, suivi des projets, accès multi-rôles — tout ce dont vos équipes ont besoin dans un seul espace.",
      features: [
        'CRM personnalisé avec pipeline de ventes & devis',
        'Gestion des contacts, entreprises & historique',
        'Dashboard & KPIs temps réel',
        'Multi-utilisateurs, rôles & permissions d\'accès',
        'Automatisations & notifications intelligentes',
        'Intégrations email, agenda & outils tiers (Slack, Notion…)',
        'Export données & reporting avancé',
        'Hébergement sécurisé, RGPD & sauvegardes automatiques',
      ],
      process: [
        'Atelier de cadrage & cartographie des processus (S1)',
        'Maquettes UX/UI & validation fonctionnelle (S1-S2)',
        'Développement par sprints avec démos hebdo (S2-S3)',
        'Tests, formation équipe & mise en production (S4)',
      ],
      technologies: ['Next.js', 'Node.js', 'PostgreSQL', 'Prisma', 'React'],
    },
    {
      icon: Laptop,
      badge: 'Startup tech · PME',
      title: t('services.saas.title'),
      description: t('services.saas.description'),
      duration: '3 à 6 semaines',
      visual: landingPageMockup,
      visualAlt: "Aperçu d'une application web ou SaaS",
      iconBg: 'linear-gradient(135deg, #0B5FFF, #7C3AED)',
      longDescription: "Une application web sur-mesure ou un MVP SaaS prêt à être commercialisé. Nous concevons l'architecture, l'interface utilisateur et la logique métier de votre produit : authentification sécurisée, base de données scalable, dashboard administrateur, intégrations IA. Idéal pour valider une idée de startup, automatiser un processus complexe ou lancer un produit numérique.",
      features: [
        'MVP fonctionnel prêt à être testé par vos utilisateurs',
        'Architecture scalable (gère la croissance sans refonte)',
        'Dashboard utilisateur & back-office admin complet',
        'Authentification multi-rôles & sécurité grade entreprise',
        'Base de données PostgreSQL & API REST sécurisée',
        'Intégrations IA : chatbot, automations, recommandations',
        'Paiements en ligne (Stripe) & gestion abonnements',
        'Stockage cloud, emails transactionnels & monitoring',
      ],
      process: [
        'Atelier de cadrage produit & spécifications (S1)',
        'Design UX/UI & prototypage interactif (S1-S2)',
        'Développement par sprints avec démos hebdo (S2-S5)',
        'Tests, déploiement, formation & lancement (S5-S6)',
      ],
      technologies: ['Next.js', 'Node.js', 'PostgreSQL', 'Stripe', 'OpenAI'],
    },
  ];

  // Les CTA pointaient vers un #footer-form qui n'existe plus : ils menaient nulle part.
  const navigate = useNavigate();
  const scrollToForm = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate('/contact');
  };

  return (
    <div className="min-h-screen">
      <SEOHead
        title="Services — Développement web sur-mesure PME & ETI | Trinity Studio"
        description="Applications métier, SaaS B2B, CRM, intranet, portails B2B et automatisation IA sur-mesure pour PME et ETI. Stack Next.js, code source livré, hébergement France. Devis sous 24h."
        keywords="développement web sur-mesure, application métier sur-mesure, SaaS B2B, CRM sur-mesure, intranet entreprise, portail client B2B, automatisation métier, agence développement PME ETI"
        canonicalUrl="https://trinitystudio.fr/services"
        structuredData={structuredData}
        breadcrumbs={[
          { name: 'Accueil', url: 'https://trinitystudio.fr/' },
          { name: 'Services', url: 'https://trinitystudio.fr/services' }
        ]}
      />
      <Header />

      <main>
        {/* Hero */}
        <section className="pt-28 pb-16 lg:pt-40 lg:pb-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <span className="ts-reveal inline-flex items-center gap-2 text-sm font-semibold text-trinity-blue bg-trinity-blue-soft px-4 py-2 rounded-full mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-trinity-blue" />
                3 offres claires
              </span>
              <h1
                className="ts-reveal ts-reveal-d1 font-bold mb-6"
                style={{
                  fontSize: 'clamp(48px, 8vw, 96px)',
                  letterSpacing: '-0.025em',
                  lineHeight: 1.02,
                  color: 'var(--ts-ink)',
                }}
              >
                {t('services.page.title.lead')}{' '}
                <span className="ts-serif ts-gradient-text italic">
                  {t('services.page.title.accent')}
                </span>
              </h1>
              <p className="ts-reveal ts-reveal-d2 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                {t('services.page.subtitle')}
              </p>
              <div className="ts-reveal ts-reveal-d3 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-trinity-blue" />
                  <span>Site web en <strong className="text-trinity-blue font-semibold">10 jours</strong></span>
                </div>
                <span className="hidden sm:block w-1 h-1 rounded-full bg-muted-foreground/40" />
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-trinity-blue" />
                  <span>Devis gratuit <strong className="text-trinity-blue font-semibold">sous 24h</strong></span>
                </div>
                <span className="hidden sm:block w-1 h-1 rounded-full bg-muted-foreground/40" />
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-trinity-blue" />
                  <span>Sans engagement</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Offers */}
        <section className="py-12 lg:py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-24 lg:space-y-32">
              {services.map((service, index) => {
                const Icon = service.icon;
                const reverse = index % 2 === 1;

                return (
                  <div
                    key={service.title}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
                  >
                    {/* Mockup column */}
                    <div className={`ts-reveal lg:col-span-5 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}>
                      <div
                        className="relative rounded-3xl overflow-hidden p-3 sm:p-4"
                        style={{
                          background: 'linear-gradient(135deg, #E8F2FF, #F4F9FF)',
                          border: '1px solid rgba(255,255,255,0.7)',
                          boxShadow: '0 30px 60px -20px rgba(11,95,255,0.25), inset 0 1px 0 rgba(255,255,255,0.6)',
                          backdropFilter: 'blur(20px)',
                        }}
                      >
                        <img
                          src={service.visual}
                          alt={`${service.visualAlt} — ${service.title}`}
                          loading="lazy"
                          className="w-full h-auto rounded-2xl"
                        />
                      </div>
                      <div className="mt-4 grid grid-cols-2 gap-3">
                        <div
                          className="rounded-2xl px-4 py-3 text-center"
                          style={{
                            background: 'rgba(255,255,255,0.6)',
                            border: '1px solid rgba(255,255,255,0.7)',
                            backdropFilter: 'blur(14px)',
                          }}
                        >
                          <div className="flex items-center justify-center gap-1.5 text-[11px] uppercase tracking-wider text-muted-foreground mb-1">
                            <Clock className="w-3 h-3 text-trinity-blue" />
                            Livraison
                          </div>
                          <div className="text-base font-semibold" style={{ color: 'var(--ts-ink)' }}>{service.duration}</div>
                        </div>
                        <div
                          className="rounded-2xl px-4 py-3 text-center"
                          style={{
                            background: 'rgba(255,255,255,0.6)',
                            border: '1px solid rgba(255,255,255,0.7)',
                            backdropFilter: 'blur(14px)',
                          }}
                        >
                          <div className="flex items-center justify-center gap-1.5 text-[11px] uppercase tracking-wider text-muted-foreground mb-1">
                            <Target className="w-3 h-3 text-trinity-blue" />
                            Cible
                          </div>
                          <div className="text-base font-semibold" style={{ color: 'var(--ts-ink)' }}>{service.badge}</div>
                        </div>
                      </div>
                    </div>

                    {/* Content column */}
                    <div className={`ts-reveal ts-reveal-d2 lg:col-span-7 ${reverse ? 'lg:order-1' : 'lg:order-2'}`}>
                      <span className="inline-block text-[11px] font-medium uppercase tracking-[0.06em] text-trinity-blue bg-trinity-blue-soft px-3 py-1 rounded-full mb-4">
                        {service.badge}
                      </span>

                      <div
                        className="w-14 h-14 rounded-2xl grid place-items-center text-white mb-4"
                        style={{ background: service.iconBg, boxShadow: '0 8px 20px -8px rgba(11,95,255,0.5)' }}
                      >
                        <Icon className="w-6 h-6" />
                      </div>

                      <h2
                        className="font-semibold mb-3"
                        style={{ fontSize: 'clamp(28px, 3.4vw, 36px)', letterSpacing: '-0.025em', color: 'var(--ts-ink)' }}
                      >
                        {service.title}
                      </h2>

                      <p className="text-base md:text-lg text-foreground/80 leading-relaxed mb-3 font-medium">
                        {service.description}
                      </p>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                        {service.longDescription}
                      </p>

                      <div
                        className="grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-7 p-5 md:p-6 rounded-2xl"
                        style={{
                          background: 'rgba(255,255,255,0.45)',
                          border: '1px solid rgba(255,255,255,0.6)',
                          backdropFilter: 'blur(14px)',
                        }}
                      >
                        <div>
                          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-trinity-blue mb-3">
                            <Check className="w-3.5 h-3.5" />
                            Ce qui est inclus
                          </div>
                          <ul className="flex flex-col gap-2.5">
                            {service.features.map((f, i) => (
                              <li key={i} className="flex gap-2 text-[13px] text-muted-foreground leading-snug">
                                <span className="text-trinity-blue font-bold flex-shrink-0">✓</span>
                                <span>{f}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-trinity-blue mb-3">
                            <ArrowRight className="w-3.5 h-3.5" />
                            Notre processus
                          </div>
                          <ol className="flex flex-col gap-3">
                            {service.process.map((s, i) => (
                              <li key={i} className="flex gap-2.5 items-start text-[13px] text-muted-foreground leading-snug">
                                <span
                                  className="w-[22px] h-[22px] rounded-full text-white text-[11px] font-semibold grid place-items-center flex-shrink-0"
                                  style={{ background: 'linear-gradient(135deg, #0B5FFF, #22D3EE)' }}
                                >
                                  {i + 1}
                                </span>
                                <span>{s}</span>
                              </li>
                            ))}
                          </ol>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 mt-6">
                        <span className="text-xs text-muted-foreground">
                          <strong className="text-foreground/80 font-medium">{t('services.technologies')} :</strong>{' '}
                          {service.technologies.join(', ')}
                        </span>
                        <span className="flex-1" />
                        <Button onClick={scrollToForm} className="btn-trinity-hero group">
                          Demander un devis
                          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Why Trinity */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="ts-reveal inline-flex items-center gap-2 text-sm font-semibold text-trinity-blue bg-trinity-blue-soft px-4 py-2 rounded-full mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-trinity-blue" />
                Pourquoi nous
              </span>
              <h2
                className="ts-reveal ts-reveal-d1 font-bold mb-4"
                style={{ fontSize: 'clamp(32px, 4.5vw, 52px)', letterSpacing: '-0.025em', lineHeight: 1.05, color: 'var(--ts-ink)' }}
              >
                Pourquoi choisir
                <br />
                <span className="ts-serif ts-gradient-text italic">Trinity Studio ?</span>
              </h2>
              <p className="ts-reveal ts-reveal-d2 text-lg text-muted-foreground">
                Des solutions digitales rapides, abordables et de qualité pour développer votre activité.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                { icon: Zap, title: 'Livraison rapide', desc: 'Site web en 10 jours, CRM en 3–4 semaines. Nous allons vite sans sacrifier la qualité.' },
                { icon: Users, title: 'Spécialistes PME & ETI', desc: 'Des solutions adaptées à votre budget et vos besoins, avec un accompagnement personnalisé.' },
                { icon: Shield, title: 'Qualité & support', desc: 'Code propre, SEO intégré, hébergement inclus et support réactif après livraison.' },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div
                    key={i}
                    className={`ts-reveal ts-reveal-d${i + 1} p-7 rounded-3xl`}
                    style={{
                      background: 'rgba(255,255,255,0.55)',
                      border: '1px solid rgba(255,255,255,0.7)',
                      backdropFilter: 'blur(14px)',
                      boxShadow: '0 8px 24px -10px rgba(11,95,255,0.12)',
                    }}
                  >
                    <div
                      className="w-12 h-12 rounded-2xl grid place-items-center mb-4 text-trinity-blue"
                      style={{
                        background: 'linear-gradient(135deg, rgba(11,95,255,0.1), rgba(34,211,238,0.15))',
                        border: '1px solid rgba(11,95,255,0.2)',
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--ts-ink)' }}>{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="pt-4 pb-20 lg:pb-28">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className="ts-reveal relative overflow-hidden rounded-[32px] px-8 py-16 sm:px-14 sm:py-20"
              style={{
                background: 'linear-gradient(135deg, #0B5FFF 0%, #1E7BFF 50%, #22D3EE 100%)',
                boxShadow: '0 30px 80px -20px rgba(11,95,255,0.4)',
              }}
            >
              {/* Grid pattern */}
              <div className="absolute inset-0 opacity-[0.18] pointer-events-none">
                <svg width="100%" height="100%">
                  <defs>
                    <pattern id="cta-grid-services" width="50" height="50" patternUnits="userSpaceOnUse">
                      <path d="M0 25h50M25 0v50" stroke="white" strokeWidth="0.6" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#cta-grid-services)" />
                </svg>
              </div>
              {/* Glow */}
              <div
                className="absolute pointer-events-none"
                style={{
                  top: -100,
                  right: -50,
                  width: 400,
                  height: 400,
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(255,255,255,0.3), transparent 60%)',
                  filter: 'blur(40px)',
                }}
              />
              <div className="relative text-center max-w-2xl mx-auto">
                <h2
                  className="font-bold mb-4 text-white"
                  style={{ fontSize: 'clamp(30px, 4.2vw, 48px)', letterSpacing: '-0.025em', lineHeight: 1.08 }}
                >
                  Prêt à lancer
                  <br />
                  <span className="ts-serif italic" style={{ color: '#7CC4FF' }}>votre projet ?</span>
                </h2>
                <p className="text-white/85 text-base md:text-lg max-w-lg mx-auto mb-8">
                  {t('services.cta.subtitle')}
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button
                    onClick={scrollToForm}
                    className="bg-white text-trinity-blue hover:bg-white/90 font-semibold px-7 py-6 rounded-xl"
                  >
                    {t('services.cta.quote')}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                  <a
                    href="/portfolio"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl font-semibold text-white transition-all"
                    style={{
                      background: 'rgba(255,255,255,0.15)',
                      border: '1px solid rgba(255,255,255,0.3)',
                    }}
                  >
                    {t('services.cta.portfolio')}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Services;
