import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SEOHead from '@/components/SEOHead';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Users, Shield, Linkedin } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import { useReveal } from '@/hooks/useReveal';

/* ── shared styles ── */
const GRID_BG: React.CSSProperties = {
  background: 'linear-gradient(160deg, #E6EEFF 0%, #F4F8FF 45%, #E8F2FF 100%)',
  backgroundImage: [
    'repeating-linear-gradient(0deg, rgba(11,95,255,0.045) 0px, rgba(11,95,255,0.045) 1px, transparent 1px, transparent 44px)',
    'repeating-linear-gradient(90deg, rgba(11,95,255,0.045) 0px, rgba(11,95,255,0.045) 1px, transparent 1px, transparent 44px)',
  ].join(', '),
};

const Pill = ({ children }: { children: React.ReactNode }) => (
  <div
    className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-6"
    style={{
      background: 'rgba(255,255,255,0.75)',
      border: '1px solid rgba(11,95,255,0.15)',
      color: '#2A3447',
      letterSpacing: '0.06em',
      backdropFilter: 'blur(6px)',
    }}
  >
    <span
      style={{
        width: 6,
        height: 6,
        borderRadius: '50%',
        background: '#0B5FFF',
        display: 'inline-block',
        flexShrink: 0,
      }}
    />
    {children}
  </div>
);

const GradientItalic = ({ children }: { children: React.ReactNode }) => (
  <span
    className="ts-serif"
    style={{
      fontStyle: 'italic',
      background: 'linear-gradient(135deg, #0B5FFF 0%, #22D3EE 100%)',
      WebkitBackgroundClip: 'text',
      backgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
    }}
  >
    {children}
  </span>
);

const About = () => {
  const { t } = useTranslation();
  useReveal();

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    mainEntity: {
      '@type': 'Organization',
      '@id': 'https://trinitystudio.fr/#organization',
      name: 'Trinity Studio',
      url: 'https://trinitystudio.fr',
      description: 'Studio parisien de développement d’applications web sur-mesure pour PME et ETI : applications métier, SaaS B2B, CRM, intranets et portails clients.',
      foundingDate: '2022',
      logo: { '@type': 'ImageObject', url: 'https://trinitystudio.fr/logo.png', width: 300, height: 96 },
      founder: [
        {
          '@type': 'Person',
          name: 'Guillaume',
          jobTitle: 'Responsable Commercial',
          worksFor: { '@id': 'https://trinitystudio.fr/#organization' },
          sameAs: 'https://www.linkedin.com/company/trinity-studio-fr',
        },
        {
          '@type': 'Person',
          name: 'Baptiste Lamidey',
          jobTitle: 'CEO & Directeur Stratégique, Trinity Studio',
          worksFor: { '@id': 'https://trinitystudio.fr/#organization' },
          url: 'https://trinitystudio.fr/about',
          image: 'https://trinitystudio.fr/team/baptiste-lamidey.jpg',
          sameAs: 'https://www.linkedin.com/company/trinity-studio-fr',
        },
        {
          '@type': 'Person',
          name: 'Dylan',
          jobTitle: 'Lead Développeur',
          worksFor: { '@id': 'https://trinitystudio.fr/#organization' },
        },
      ],
      employee: [
        {
          '@type': 'Person',
          name: 'Maxime',
          jobTitle: 'Développeur Full-Stack (React / Next.js)',
          worksFor: { '@id': 'https://trinitystudio.fr/#organization' },
        },
        {
          '@type': 'Person',
          name: 'Hugo',
          jobTitle: 'Développeur Back-end (Node.js / PostgreSQL)',
          worksFor: { '@id': 'https://trinitystudio.fr/#organization' },
        },
        {
          '@type': 'Person',
          name: 'Léa',
          jobTitle: 'Développeuse IA & automatisation',
          worksFor: { '@id': 'https://trinitystudio.fr/#organization' },
        },
      ],
      sameAs: [
        'https://www.linkedin.com/company/trinity-studio-fr',
        'https://www.instagram.com/trinitystudio.fr',
        'https://fr.fiverr.com/s/ZmV0mZk',
      ],
    },
  };

  const team = [
    {
      name: 'Guillaume',
      role: 'Responsable Commercial',
      description: "Expert en relation client, Guillaume identifie vos besoins et conçoit la solution adaptée.",
      photo: '/team/guillaume.jpg',
      altText: 'Guillaume – Responsable Commercial, Trinity Studio',
      linkedin: 'https://www.linkedin.com/in/guillaume-tavien-873730410/',
    },
    {
      name: 'Baptiste',
      role: 'CEO & Directeur Stratégique',
      description: "Fondateur et visionnaire, Baptiste pilote la stratégie et l'innovation de l'agence.",
      photo: '/team/baptiste-lamidey.jpg',
      altText: 'Baptiste Lamidey – CEO & Directeur Stratégique, Trinity Studio',
      linkedin: 'https://www.linkedin.com/company/trinity-studio-fr',
    },
    {
      name: 'Dylan',
      role: 'Lead Développeur',
      description: "Expert technique, Dylan conçoit les applications web et solutions digitales.",
      photo: '/team/dylan.jpg',
      altText: 'Dylan – Lead Développeur, Trinity Studio',
      linkedin: null,
    },
    {
      name: 'Maxime',
      role: 'Développeur Full-Stack',
      description: "Spécialiste React & Next.js, Maxime développe des applications web et plateformes SaaS performantes et scalables.",
      photo: '/team/maxime.jpg',
      altText: 'Maxime – Développeur Full-Stack (React / Next.js), Trinity Studio',
      linkedin: null,
    },
    {
      name: 'Hugo',
      role: 'Développeur Back-end',
      description: "Expert Node.js, PostgreSQL et API sécurisées, Hugo bâtit des architectures robustes pour les applications métier et la logistique.",
      photo: '/team/hugo.jpg',
      altText: 'Hugo – Développeur Back-end (Node.js / PostgreSQL), Trinity Studio',
      linkedin: null,
    },
    {
      name: 'Léa',
      role: 'Développeuse IA',
      description: "Spécialiste intégration IA (agents, RAG) et automatisation, Léa connecte vos outils métier à l'intelligence artificielle.",
      photo: '/team/lea.jpg',
      altText: 'Léa – Développeuse IA & automatisation, Trinity Studio',
      linkedin: null,
    },
  ];

  const freelancers = [
    { initial: 'V', name: 'Victor', role: 'Développeur freelance · back-end' },
    { initial: 'L', name: 'Lydia', role: 'Développeuse freelance · front-end' },
  ];

  const values = [
    { icon: Zap, num: '01', title: 'Innovation', description: 'Nous explorons les dernières avancées technologiques pour créer des solutions à fort impact.' },
    { icon: Users, num: '02', title: 'Proximité', description: 'Un accompagnement personnalisé et pragmatique, adapté à votre contexte métier.' },
    { icon: Shield, num: '03', title: 'Fiabilité', description: 'Des solutions robustes, testées et un support réactif pour assurer votre sérénité.' },
  ];

  const timeline = [
    { year: '2022', short: '22', title: 'Les débuts', description: 'Création de Trinity Studio. Nous commençons par la création de sites web et le développement de SaaS pour des entreprises locales et startups.' },
    { year: '2023', short: '23', title: 'Expansion & expertise', description: 'Approfondissement des compétences en automatisation et intégrations. Premiers projets complexes pour nos clients.' },
    { year: '2024', short: '24', title: 'Spécialisation web', description: 'Lancement de notre offre complète : landing pages, sites web professionnels, applications web. Plus de 50 projets livrés.' },
    { year: '2025', short: '25', title: 'Accélération', description: 'Expansion des services et solutions sur-mesure. Trinity Studio devient une référence en création digitale.' },
  ];

  const stats = [
    { value: '50+', label: 'PROJETS LIVRÉS' },
    { value: '96%', label: 'CLIENTS SATISFAITS' },
    { value: '3 ans', label: "D'EXPÉRIENCE" },
    { value: '24h', label: 'TEMPS DE RÉPONSE' },
  ];

  return (
    <div className="min-h-screen ts-page-grid" style={GRID_BG}>
      <SEOHead
        title="À propos | Trinity Studio — Studio de développement sur-mesure"
        description="Trinity Studio : studio de développement web sur-mesure à Paris, fondé en 2022. Applications métier, SaaS B2B, CRM et outils d'entreprise pour PME et ETI. 50+ projets livrés, code source livré, hébergement France."
        keywords="studio développement sur-mesure, agence développement PME ETI, Trinity Studio, application métier sur-mesure, SaaS B2B, outil entreprise sur-mesure, Paris France"
        canonicalUrl="https://trinitystudio.fr/about"
        structuredData={structuredData}
        breadcrumbs={[
          { name: 'Accueil', url: 'https://trinitystudio.fr/' },
          { name: 'À propos', url: 'https://trinitystudio.fr/about' },
        ]}
      />
      <Header />

      <main>
        {/* ── Hero ── */}
        <section className="pt-24 pb-16 lg:pt-28 lg:pb-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
            <div className="ts-reveal">
              <Pill>À PROPOS · TRINITY STUDIO</Pill>
              <h1
                style={{
                  fontSize: 'clamp(2.6rem, 7vw, 5.5rem)',
                  fontWeight: 800,
                  lineHeight: 1.05,
                  letterSpacing: '-0.03em',
                  color: '#0A1020',
                  marginBottom: '1.5rem',
                }}
              >
                Votre partenaire<br />
                <GradientItalic>digital de confiance.</GradientItalic>
              </h1>
              <p
                className="text-base md:text-lg max-w-2xl mx-auto"
                style={{ color: '#2A3447', lineHeight: 1.7 }}
              >
                Trinity Studio aide les <strong>TPE, PME et startups</strong> à se digitaliser grâce à la création de sites web et d'applications sur-mesure.
              </p>
            </div>
          </div>
        </section>

        {/* ── Équipe ── */}
        <section className="pb-16 lg:pb-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
            <div className="text-center mb-10 ts-reveal">
              <Pill>NOTRE ÉQUIPE</Pill>
              <h2
                style={{
                  fontSize: 'clamp(2rem, 5vw, 3.8rem)',
                  fontWeight: 800,
                  lineHeight: 1.08,
                  letterSpacing: '-0.03em',
                  color: '#0A1020',
                  marginBottom: '1rem',
                }}
              >
                Des experts au service<br />
                <GradientItalic>de vos projets.</GradientItalic>
              </h2>
              <p className="text-base" style={{ color: '#2A3447' }}>
                Une équipe resserrée, complémentaire, qui prend chaque projet à cœur.
              </p>
            </div>

            {/* Team cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {team.map((member, index) => (
                <div
                  key={member.name}
                  className="ts-reveal text-center rounded-3xl p-8"
                  style={{
                    background: 'rgba(255,255,255,0.85)',
                    border: '1px solid rgba(255,255,255,0.9)',
                    boxShadow: '0 4px 24px rgba(11,95,255,0.08)',
                    backdropFilter: 'blur(8px)',
                    animationDelay: `${index * 0.08}s`,
                  }}
                >
                  {/* Circular photo */}
                  <div
                    className="mx-auto mb-5"
                    style={{
                      width: 112,
                      height: 112,
                      borderRadius: '50%',
                      overflow: 'hidden',
                      border: '3px solid rgba(11,95,255,0.2)',
                      background: '#D6E4FF',
                    }}
                  >
                    <img
                      src={member.photo}
                      alt={member.altText}
                      title={member.altText}
                      className="w-full h-full object-cover object-top"
                      loading="lazy"
                      onError={e => {
                        const t = e.currentTarget;
                        t.style.display = 'none';
                        const p = t.parentElement;
                        if (p) {
                          p.style.display = 'flex';
                          p.style.alignItems = 'center';
                          p.style.justifyContent = 'center';
                          const span = document.createElement('span');
                          span.textContent = member.name[0];
                          span.style.cssText = 'font-size:2.5rem;font-weight:700;font-family:Georgia,serif;font-style:italic;color:#0B5FFF;opacity:0.5;';
                          p.appendChild(span);
                        }
                      }}
                    />
                  </div>

                  <h3
                    style={{
                      fontSize: '1.15rem',
                      fontWeight: 700,
                      color: '#0A1020',
                      marginBottom: 4,
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {member.name}
                  </h3>
                  <p
                    style={{
                      fontSize: '0.7rem',
                      fontWeight: 700,
                      color: '#0B5FFF',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      marginBottom: 12,
                    }}
                  >
                    {member.role}
                  </p>
                  <p style={{ fontSize: '0.875rem', color: '#2A3447', lineHeight: 1.6 }}>
                    {member.description}
                  </p>
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`LinkedIn de ${member.name}`}
                      className="inline-flex items-center gap-1.5 mt-4 text-xs font-medium"
                      style={{ color: '#0B5FFF', opacity: 0.7, textDecoration: 'none', transition: 'opacity 0.2s' }}
                      onMouseEnter={e => ((e.currentTarget as HTMLAnchorElement).style.opacity = '1')}
                      onMouseLeave={e => ((e.currentTarget as HTMLAnchorElement).style.opacity = '0.7')}
                    >
                      <Linkedin className="w-3.5 h-3.5" />
                      LinkedIn
                    </a>
                  )}
                </div>
              ))}
            </div>

            {/* Freelancers */}
            <div className="ts-reveal">
              <p
                className="text-center text-xs font-semibold mb-4"
                style={{ letterSpacing: '0.12em', color: '#6B7689' }}
              >
                RENFORTS FREELANCE RÉCURRENTS
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl mx-auto">
                {freelancers.map(f => (
                  <div
                    key={f.name}
                    className="flex items-center gap-3 rounded-2xl px-4 py-3"
                    style={{
                      background: 'rgba(255,255,255,0.8)',
                      border: '1px solid rgba(255,255,255,0.9)',
                      boxShadow: '0 2px 12px rgba(11,95,255,0.06)',
                    }}
                  >
                    <div
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: 10,
                        background: '#EEF3FF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontFamily: 'Georgia, serif',
                        fontStyle: 'italic',
                        fontWeight: 700,
                        fontSize: '1.1rem',
                        color: '#0B5FFF',
                        flexShrink: 0,
                      }}
                    >
                      {f.initial}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div style={{ fontWeight: 600, fontSize: '0.875rem', color: '#0A1020' }}>{f.name}</div>
                      <div style={{ fontSize: '0.75rem', color: '#6B7689' }}>{f.role}</div>
                    </div>
                    <span
                      style={{
                        fontSize: '0.65rem',
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                        color: '#0B5FFF',
                        background: '#EEF3FF',
                        padding: '3px 10px',
                        borderRadius: 20,
                        flexShrink: 0,
                      }}
                    >
                      RÉCURRENT
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Notre histoire ── */}
        <section className="py-16 lg:py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <div className="ts-reveal mb-14">
              <Pill>NOTRE HISTOIRE</Pill>
              <h2
                style={{
                  fontSize: 'clamp(2rem, 5vw, 3.8rem)',
                  fontWeight: 800,
                  lineHeight: 1.08,
                  letterSpacing: '-0.03em',
                  color: '#0A1020',
                }}
              >
                De la passion pour la tech<br />
                <GradientItalic>à l'expertise reconnue.</GradientItalic>
              </h2>
            </div>

            <div className="ts-reveal">
              {timeline.map((event, index) => (
                <div key={event.year} className="flex gap-5 mb-6 last:mb-0">
                  <div className="flex flex-col items-center shrink-0">
                    <div
                      className="flex items-center justify-center font-bold text-white text-xs shrink-0"
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: '50%',
                        background: '#EEF3FF',
                        border: '2px solid rgba(11,95,255,0.25)',
                        color: '#0B5FFF',
                        fontFamily: 'Georgia, serif',
                        fontStyle: 'italic',
                        fontSize: '0.8rem',
                      }}
                    >
                      {event.short}
                    </div>
                    {index < timeline.length - 1 && (
                      <div
                        style={{ width: 1, flex: 1, minHeight: 28, background: 'rgba(11,95,255,0.15)', margin: '4px 0' }}
                      />
                    )}
                  </div>
                  <div className="pt-1 pb-3">
                    <div className="flex items-center gap-2.5 mb-1">
                      <h3 style={{ fontWeight: 700, fontSize: '1rem', color: '#0A1020' }}>{event.title}</h3>
                      <span
                        style={{
                          fontSize: '0.7rem',
                          fontWeight: 600,
                          color: '#0B5FFF',
                          background: '#EEF3FF',
                          padding: '2px 8px',
                          borderRadius: 20,
                        }}
                      >
                        {event.year}
                      </span>
                    </div>
                    <p style={{ fontSize: '0.875rem', color: '#2A3447', lineHeight: 1.65 }}>
                      {event.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Nos valeurs ── */}
        <section className="py-16 lg:py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
            <div className="text-center mb-10 ts-reveal">
              <Pill>NOS VALEURS</Pill>
              <h2
                style={{
                  fontSize: 'clamp(2rem, 5vw, 3.8rem)',
                  fontWeight: 800,
                  lineHeight: 1.08,
                  letterSpacing: '-0.03em',
                  color: '#0A1020',
                }}
              >
                Les principes qui guident<br />
                <GradientItalic>notre approche.</GradientItalic>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <div
                    key={value.title}
                    className="ts-reveal rounded-3xl p-8 relative overflow-hidden"
                    style={{
                      background: 'rgba(255,255,255,0.8)',
                      border: '1px solid rgba(255,255,255,0.9)',
                      boxShadow: '0 4px 24px rgba(11,95,255,0.07)',
                      animationDelay: `${index * 0.08}s`,
                    }}
                  >
                    {/* Ghost number */}
                    <div
                      aria-hidden
                      style={{
                        position: 'absolute',
                        top: -8,
                        right: 16,
                        fontSize: '5.5rem',
                        fontWeight: 800,
                        color: 'rgba(11,95,255,0.06)',
                        lineHeight: 1,
                        userSelect: 'none',
                        pointerEvents: 'none',
                      }}
                    >
                      {value.num}
                    </div>
                    {/* Icon */}
                    <div
                      className="flex items-center justify-center mb-5"
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 12,
                        background: '#EEF3FF',
                      }}
                    >
                      <Icon className="w-5 h-5" style={{ color: '#0B5FFF' }} />
                    </div>
                    <h3 style={{ fontWeight: 700, fontSize: '1rem', color: '#0A1020', marginBottom: 8 }}>
                      {value.title}
                    </h3>
                    <p style={{ fontSize: '0.875rem', color: '#2A3447', lineHeight: 1.65 }}>
                      {value.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Stats ── */}
        <section className="py-16 lg:py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <div
              className="ts-reveal rounded-3xl p-10 md:p-14"
              style={{
                background: 'rgba(255,255,255,0.75)',
                border: '1px solid rgba(255,255,255,0.9)',
                boxShadow: '0 8px 40px rgba(11,95,255,0.1)',
                backdropFilter: 'blur(12px)',
              }}
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                {stats.map((stat, index) => (
                  <div key={stat.label} className="ts-reveal" style={{ animationDelay: `${index * 0.08}s` }}>
                    <div
                      className="ts-serif"
                      style={{
                        fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
                        fontStyle: 'italic',
                        background: 'linear-gradient(135deg, #0B5FFF 0%, #22D3EE 100%)',
                        WebkitBackgroundClip: 'text',
                        backgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        lineHeight: 1.1,
                        marginBottom: 6,
                      }}
                    >
                      {stat.value}
                    </div>
                    <div
                      style={{
                        fontSize: '0.65rem',
                        fontWeight: 700,
                        letterSpacing: '0.1em',
                        color: '#0A1020',
                        textTransform: 'uppercase',
                      }}
                    >
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="pb-16 lg:pb-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <div
              className="ts-reveal rounded-3xl p-12 md:p-16 text-center"
              style={{
                background: 'rgba(255,255,255,0.75)',
                border: '1px solid rgba(255,255,255,0.9)',
                boxShadow: '0 8px 40px rgba(11,95,255,0.1)',
                backdropFilter: 'blur(12px)',
              }}
            >
              <h2
                style={{
                  fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                  fontWeight: 800,
                  lineHeight: 1.08,
                  letterSpacing: '-0.03em',
                  color: '#0A1020',
                  marginBottom: '1rem',
                }}
              >
                Prêt à passer<br />
                <GradientItalic>à l'action ?</GradientItalic>
              </h2>
              <p className="text-base mb-8" style={{ color: '#2A3447' }}>
                Contactez-nous pour un audit gratuit de votre présence digitale.
              </p>
              <Button asChild size="lg" className="btn-trinity-hero group">
                <Link to="/contact">
                  Réserver un appel
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;
