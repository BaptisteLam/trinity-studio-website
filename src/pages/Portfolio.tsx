import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SEOHead from '@/components/SEOHead';

import bnciaImg from '@/assets/portfolio/bncia.png';
import magellanImg from '@/assets/portfolio/magellan.png';
import ametraImg from '@/assets/portfolio/ametra.png';
import msCreationImg from '@/assets/portfolio/ms-creation.png';
import telegrapheImg from '@/assets/portfolio/telegraphe.png';

import './Portfolio.css';

type Category = 'landing' | 'site' | 'saas';

type Project = {
  id: number;
  title: string;
  category: Category;
  type: string;
  description: string;
  image: string;
  link: string;
  year: string;
  span: number;
};

const PROJECTS: Project[] = [
  {
    id: 10,
    title: 'France Courtage',
    category: 'site',
    type: 'Site web professionnel',
    description:
      "Site web pour un courtier d'assurances international et multi-spécialiste : présentation des expertises, solutions personnalisées et positionnement sur l'indépendance et le conseil.",
    image: '/uploads/france-courtage.webp',
    link: 'https://francecourtage.trinitystudio.fr',
    year: '2025',
    span: 5,
  },
  {
    id: 9,
    title: 'Maison Vendôme',
    category: 'site',
    type: 'Site web professionnel',
    description:
      "Site corporate haut de gamme pour un cabinet conseil dédié aux dirigeants et conseils d'administration des plus grandes entreprises françaises et internationales depuis 2008.",
    image: '/uploads/maison-vendome.jpg',
    link: 'https://agent-69fd29aba8684b59dfe3375b--maison-vendom.netlify.app',
    year: '2025',
    span: 7,
  },
  {
    id: 6,
    title: 'BNCIA',
    category: 'saas',
    type: 'Application web',
    description:
      "Plateforme SaaS pour expert-comptables : import de liasses fiscales, tableau de bord, gestion d'utilisateurs, paiements en ligne et espace administrateur sécurisé.",
    image: bnciaImg,
    link: 'https://bncia.fr',
    year: '2026',
    span: 5,
  },
  {
    id: 5,
    title: 'AMETRA Group',
    category: 'site',
    type: 'Site web professionnel',
    description:
      "Refonte complète du site d'une ETI de 750 collaborateurs (57 M€ de CA) spécialisée en conseil en ingénierie. Architecture multi-pages, expertises, références, blog et carrières.",
    image: ametraImg,
    link: 'https://ametra.pages.dev',
    year: '2025',
    span: 5,
  },
  {
    id: 7,
    title: 'Magellan',
    category: 'saas',
    type: 'Application web',
    description:
      "SaaS de création de sites web : interface conversationnelle, génération de pages, gestion de projets utilisateurs et espace compte sécurisé.",
    image: magellanImg,
    link: 'https://www.builtbymagellan.com/',
    year: '2025',
    span: 7,
  },
  {
    id: 1,
    title: "CM RENOV'",
    category: 'landing',
    type: 'Landing page',
    description:
      "Landing page de génération de leads pour une entreprise de rénovation. Design impactant, formulaire de devis optimisé et SEO local pour capter les demandes au quotidien.",
    image: '/uploads/0be633c5-8575-4bbe-b2cb-d253687c885f.webp',
    link: 'https://cm-renov.fr',
    year: '2024',
    span: 4,
  },
  {
    id: 2,
    title: 'MS Création',
    category: 'landing',
    type: 'Landing page',
    description:
      "Site vitrine pour MS Création, spécialiste de la rénovation d'intérieur : présentation des prestations, mise en avant du savoir-faire, demande de devis et bouton d'appel direct.",
    image: msCreationImg,
    link: 'https://ms-creation.fr/',
    year: '2024',
    span: 4,
  },
  {
    id: 8,
    title: 'Les Maisons du Télégraphe',
    category: 'landing',
    type: 'Landing page',
    description:
      "Landing page immobilière pour un programme neuf à Chambray-lès-Tours : présentation du programme, grille des prix, localisation, réservation de visite et demande de rappel.",
    image: telegrapheImg,
    link: 'https://www.letelegraphe-chambray.fr',
    year: '2025',
    span: 4,
  },
  {
    id: 3,
    title: 'Restaurant Le Buerehoft',
    category: 'site',
    type: 'Site web professionnel',
    description:
      "Site web complet pour un restaurant alsacien : présentation de la carte, système de réservation en ligne, vente de cartes cadeaux et galerie photos.",
    image: '/uploads/b487a657-0552-4b37-97fa-5a1ead071037.webp',
    link: 'https://www.buerehoft.fr/',
    year: '2024',
    span: 6,
  },
  {
    id: 4,
    title: "Drag'eau Iberica",
    category: 'site',
    type: 'Site web professionnel',
    description:
      "Site web professionnel multi-pages pour une entreprise de services : présentation des prestations, références clients, formulaire de contact et SEO optimisé.",
    image: '/uploads/0f5743a2-5d18-470c-b453-dafc0252ce77.webp',
    link: 'https://drageauiberica.com',
    year: '2024',
    span: 6,
  },
];

const FILTERS: { id: 'all' | Category; label: string }[] = [
  { id: 'all', label: 'Tous' },
  { id: 'landing', label: 'Landing page' },
  { id: 'site', label: 'Site web professionnel' },
  { id: 'saas', label: 'Application web' },
];

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState<'all' | Category>('all');
  const filtersRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);

  const counts = {
    all: PROJECTS.length,
    landing: PROJECTS.filter((p) => p.category === 'landing').length,
    site: PROJECTS.filter((p) => p.category === 'site').length,
    saas: PROJECTS.filter((p) => p.category === 'saas').length,
  };

  const moveIndicator = () => {
    const wrap = filtersRef.current;
    const indicator = indicatorRef.current;
    if (!wrap || !indicator) return;
    const active = wrap.querySelector<HTMLButtonElement>(
      '.pf-filter-pill[aria-pressed="true"]',
    );
    if (!active) return;
    const r = active.getBoundingClientRect();
    const parentR = wrap.getBoundingClientRect();
    indicator.style.transform = `translateX(${r.left - parentR.left - 8}px)`;
    indicator.style.width = `${r.width}px`;
  };

  useLayoutEffect(() => {
    moveIndicator();
  }, [activeFilter]);

  useEffect(() => {
    const onResize = () => moveIndicator();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const visible = PROJECTS.filter(
    (p) => activeFilter === 'all' || p.category === activeFilter,
  );

  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: 'Portfolio Trinity Studio - Sites web, web apps & SaaS',
    description:
      "Découvrez nos cas clients réels : landing pages, sites web professionnels et applications web / SaaS pour TPE, PME, ETI et startups.",
    creator: { '@type': 'Organization', name: 'Trinity Studio' },
    genre: 'Web Development Portfolio',
  };

  return (
    <div className="min-h-screen ts-page-grid">
      <SEOHead
        title="Portfolio Trinity Studio | Sites Web, Landing Pages & SaaS"
        description="Découvrez nos cas clients : landing pages, sites web professionnels et applications web / SaaS pour TPE, PME, ETI et startups. Résultats concrets et sites livrés clé en main."
        keywords="portfolio, cas clients, création site web, landing page, application web, SaaS, références"
        canonicalUrl="https://trinitystudio.fr/portfolio"
        breadcrumbs={[
          { name: 'Accueil', url: 'https://trinitystudio.fr/' },
          { name: 'Portfolio', url: 'https://trinitystudio.fr/portfolio' },
        ]}
        structuredData={structuredData}
      />
      <Header />

      <main className="pf-page">
        <div className="pf-grid" aria-hidden />
        <div className="pf-aurora" aria-hidden>
          <div className="pf-blob" />
        </div>

        <div className="pf-content">
          {/* Hero */}
          <section className="pf-hero">
            <div className="pf-container" style={{ textAlign: 'center', maxWidth: 980 }}>
              <div className="pf-eyebrow" style={{ marginBottom: 24 }}>
                <span className="pf-eyebrow-dot" />
                Portfolio · Trinity Studio
              </div>
              <h1>
                <span>Nos réalisations</span>
                <br />
                <span className="pf-serif pf-gradient-text">qui parlent d'elles-mêmes.</span>
              </h1>
              <p className="pf-lede">
                Plus de <strong style={{ color: 'var(--ink)', fontWeight: 600 }}>50 projets livrés</strong> pour des TPE, PME et startups : landing pages qui convertissent, sites web professionnels et applications web sur-mesure.
              </p>
            </div>
          </section>

          {/* Grid */}
          <section className="pf-section" style={{ paddingTop: 0 }}>
            <div className="pf-container">
              <div className="pf-grid">
                {PROJECTS.map((p) => {
                  const hidden =
                    activeFilter !== 'all' && p.category !== activeFilter;
                  return (
                    <a
                      key={p.id}
                      href={p.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visiter ${p.title}`}
                      className={`pf-card${hidden ? ' pf-hidden' : ''}`}
                      style={{ gridColumn: `span ${p.span}` }}
                    >
                      <div className="pf-preview">
                        <span className="pf-label-overlay">{p.type}</span>
                        <img
                          src={p.image}
                          alt={`${p.title} — ${p.type} réalisé par Trinity Studio`}
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                      <div className="pf-meta">
                        <div className="pf-tag-row">
                          <span className="pf-tag">{p.type}</span>
                          <span className="pf-yr">· {p.year}</span>
                        </div>
                        <h3>{p.title}</h3>
                        <p className="pf-desc">{p.description}</p>
                      </div>
                      <div className="pf-arrow" aria-hidden>
                        <ArrowUpRight size={16} strokeWidth={1.8} />
                      </div>
                    </a>
                  );
                })}

                {visible.length === 0 && (
                  <div className="pf-empty">
                    Aucun projet ne correspond à ce filtre pour l'instant.
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Marquee */}
          <section style={{ padding: '40px 0' }}>
            <div className="pf-marquee-wrap">
              <div className="pf-marquee-track">
                {[...PROJECTS, ...PROJECTS].map((p, i) => (
                  <span className="pf-marquee-item" key={`mq-${i}`}>
                    {p.title}
                    <span className="pf-mqdot" />
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* Case study 01 — Maison Vendôme */}
          <section className="pf-section" style={{ paddingTop: 60 }}>
            <div className="pf-container">
              <div className="pf-section-head">
                <div className="pf-eyebrow">
                  <span className="pf-eyebrow-dot" />
                  Étude de cas · n°01
                </div>
                <h2>
                  Maison Vendôme,
                  <br />
                  <span className="pf-serif pf-gradient-text">l'élégance d'un cabinet conseil d'élite.</span>
                </h2>
              </div>

              <div className="pf-case">
                <div className="pf-case-grid">
                  <div className="pf-case-content">
                    <div className="pf-case-eyebrow">
                      <span className="pf-num">01</span> Site corporate · Design premium · SEO
                    </div>
                    <h3>Un site à la hauteur de leurs clients : dirigeants et conseils d'administration.</h3>
                    <p className="pf-sub">
                      Maison Vendôme accompagne depuis 2008 les dirigeants et conseils d'administration des plus grandes entreprises françaises et internationales. Nous avons conçu un site corporate haut de gamme qui reflète cette exigence rare et cette intimité de travail : typographies éditoriales, parcours sobre, prise de rendez-vous fluide.
                    </p>

                    <div className="pf-meta-row">
                      <div className="pf-item">
                        <span className="pf-l">Client</span>
                        <span className="pf-v">Maison Vendôme</span>
                      </div>
                      <div className="pf-item">
                        <span className="pf-l">Durée</span>
                        <span className="pf-v">3 semaines</span>
                      </div>
                      <div className="pf-item">
                        <span className="pf-l">Stack</span>
                        <span className="pf-v">React · Tailwind</span>
                      </div>
                    </div>

                    <div className="pf-results">
                      <div className="pf-result">
                        <div className="pf-rv">×3,5</div>
                        <div className="pf-rl">Demandes qualifiées</div>
                      </div>
                      <div className="pf-result">
                        <div className="pf-rv">100&nbsp;%</div>
                        <div className="pf-rl">Mobile & accessible</div>
                      </div>
                      <div className="pf-result">
                        <div className="pf-rv">A+</div>
                        <div className="pf-rl">Performance Lighthouse</div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: 12, marginTop: 8, flexWrap: 'wrap' }}>
                      <Link to="/contact" className="pf-btn pf-btn-primary">
                        Démarrer un projet similaire
                      </Link>
                      <a
                        href="https://agent-69fd29aba8684b59dfe3375b--maison-vendom.netlify.app"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pf-btn pf-btn-ghost"
                      >
                        Voir le site
                      </a>
                    </div>
                  </div>

                  <div className="pf-case-visual pf-v1">
                    <div className="pf-device">
                      <div className="pf-device-window">
                        <div className="pf-device-bar">
                          <span className="pf-dot" />
                          <span className="pf-dot pf-y" />
                          <span className="pf-dot pf-g" />
                          <span className="pf-url-pill">maison-vendome.fr</span>
                        </div>
                        <img
                          src="/uploads/maison-vendome.jpg"
                          alt="Aperçu du site Maison Vendôme"
                          className="pf-device-shot"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                    </div>
                    <div className="pf-vchip" style={{ top: 60, left: 30 }}>
                      <span className="pf-ic" style={{ background: 'linear-gradient(135deg, #16A34A, #22C55E)' }}>↗</span>
                      ×3,5 demandes
                    </div>
                    <div className="pf-vchip" style={{ bottom: 60, right: 30, animationDelay: '-2s' }}>
                      <span className="pf-ic" style={{ background: 'linear-gradient(135deg, #0B5FFF, #22D3EE)' }}>✓</span>
                      Site premium
                    </div>
                    <div className="pf-vchip" style={{ bottom: 110, left: 40, animationDelay: '-3.5s' }}>
                      <span className="pf-ic" style={{ background: 'linear-gradient(135deg, #F59E0B, #F97316)' }}>★</span>
                      Conseil d'élite
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Case study 02 — AMETRA */}
          <section className="pf-section" style={{ paddingTop: 60 }}>
            <div className="pf-container">
              <div className="pf-section-head">
                <div className="pf-eyebrow">
                  <span className="pf-eyebrow-dot" />
                  Étude de cas · n°02
                </div>
                <h2>
                  AMETRA Group,
                  <br />
                  <span className="pf-serif pf-gradient-text">refonte d'une ETI de 750 collaborateurs.</span>
                </h2>
              </div>

              <div className="pf-case">
                <div className="pf-case-grid pf-reverse">
                  <div className="pf-case-visual pf-v2">
                    <div className="pf-device">
                      <div className="pf-device-window" style={{ width: '100%' }}>
                        <div className="pf-device-bar">
                          <span className="pf-dot" />
                          <span className="pf-dot pf-y" />
                          <span className="pf-dot pf-g" />
                          <span className="pf-url-pill">ametra-group.com</span>
                        </div>
                        <img
                          src={ametraImg}
                          alt="Aperçu du site AMETRA Group"
                          className="pf-device-shot"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                    </div>

                    <div className="pf-vchip" style={{ top: 80, right: 20 }}>
                      <span className="pf-ic" style={{ background: 'linear-gradient(135deg, #0B5FFF, #22D3EE)' }}>●</span>
                      57 M€ de CA
                    </div>
                    <div className="pf-vchip" style={{ bottom: 50, left: 30, animationDelay: '-2.5s' }}>
                      <span className="pf-ic" style={{ background: 'linear-gradient(135deg, #16A34A, #22C55E)' }}>↗</span>
                      750 collaborateurs
                    </div>
                    <div className="pf-vchip" style={{ top: 200, left: 24, animationDelay: '-1s' }}>
                      <span className="pf-ic" style={{ background: 'linear-gradient(135deg, #7C3AED, #C4B5FD)' }}>⚡</span>
                      Multi-pages SEO
                    </div>
                  </div>

                  <div className="pf-case-content">
                    <div className="pf-case-eyebrow">
                      <span className="pf-num">02</span> Site corporate · CMS · Performance
                    </div>
                    <h3>Une vitrine corporate à la hauteur d'une ETI leader du conseil en ingénierie.</h3>
                    <p className="pf-sub">
                      AMETRA Group cherchait à moderniser sa présence digitale pour refléter son positionnement d'ETI de 750 collaborateurs. Nous avons livré une refonte complète : architecture multi-pages claire, espaces expertises et références, blog éditorial, espace carrières, le tout pensé pour la performance et le SEO.
                    </p>

                    <div className="pf-meta-row">
                      <div className="pf-item">
                        <span className="pf-l">Client</span>
                        <span className="pf-v">AMETRA Group</span>
                      </div>
                      <div className="pf-item">
                        <span className="pf-l">Durée</span>
                        <span className="pf-v">8 semaines</span>
                      </div>
                      <div className="pf-item">
                        <span className="pf-l">Stack</span>
                        <span className="pf-v">React · CMS · SEO</span>
                      </div>
                    </div>

                    <div className="pf-results">
                      <div className="pf-result">
                        <div className="pf-rv">+180&nbsp;%</div>
                        <div className="pf-rl">Trafic organique</div>
                      </div>
                      <div className="pf-result">
                        <div className="pf-rv">×4</div>
                        <div className="pf-rl">Candidatures carrières</div>
                      </div>
                      <div className="pf-result">
                        <div className="pf-rv">98</div>
                        <div className="pf-rl">Score Lighthouse</div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: 12, marginTop: 8, flexWrap: 'wrap' }}>
                      <Link to="/contact" className="pf-btn pf-btn-primary">
                        Discuter d'une refonte
                      </Link>
                      <a
                        href="https://ametra.pages.dev"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pf-btn pf-btn-ghost"
                      >
                        Voir le site
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Process */}
          <section className="pf-section" style={{ paddingTop: 60 }}>
            <div className="pf-container">
              <div className="pf-section-head">
                <div className="pf-eyebrow">
                  <span className="pf-eyebrow-dot" />
                  Notre approche
                </div>
                <h2>
                  Comment on transforme
                  <br />
                  <span className="pf-serif pf-gradient-text">une idée en projet livré.</span>
                </h2>
              </div>

              <div className="pf-process">
                <div className="pf-step">
                  <div className="pf-step-num">01</div>
                  <h4>Brief & cadrage</h4>
                  <p>Un appel de 30 min pour comprendre votre besoin, votre cible, vos contraintes et vos objectifs business.</p>
                </div>
                <div className="pf-step">
                  <div className="pf-step-num">02</div>
                  <h4>Design & prototypes</h4>
                  <p>Wireframes, design UI sur-mesure et prototype interactif. On itère ensemble jusqu'à l'alignement parfait.</p>
                </div>
                <div className="pf-step">
                  <div className="pf-step-num">03</div>
                  <h4>Développement</h4>
                  <p>Code propre, performant, optimisé SEO. Vous suivez l'avancement en temps réel sur un environnement de pré-prod.</p>
                </div>
                <div className="pf-step">
                  <div className="pf-step-num">04</div>
                  <h4>Mise en ligne</h4>
                  <p>Déploiement, formation à la prise en main, et accompagnement post-livraison sur 30 jours offerts.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Stats */}
          <section className="pf-section" style={{ paddingTop: 20 }}>
            <div className="pf-container">
              <div className="pf-stats">
                <div className="pf-stat-cell">
                  <div className="pf-sv">50+</div>
                  <div className="pf-sl">Projets livrés</div>
                </div>
                <div className="pf-stat-cell">
                  <div className="pf-sv">98%</div>
                  <div className="pf-sl">Clients satisfaits</div>
                </div>
                <div className="pf-stat-cell">
                  <div className="pf-sv">×3,2</div>
                  <div className="pf-sl">ROI moyen 6 mois</div>
                </div>
                <div className="pf-stat-cell">
                  <div className="pf-sv">24h</div>
                  <div className="pf-sl">Temps de réponse</div>
                </div>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="pf-section" style={{ paddingTop: 40 }}>
            <div className="pf-container">
              <div className="pf-cta-card">
                <h2>
                  Votre projet sera
                  <br />
                  <span className="pf-serif pf-gradient-text">le prochain&nbsp;?</span>
                </h2>
                <p>Parlez-nous de votre idée. On revient vers vous sous 24h avec une première proposition.</p>
                <Link
                  to="/contact"
                  className="pf-btn pf-btn-primary"
                  style={{ fontSize: 16, padding: '16px 28px' }}
                >
                  Démarrer un projet
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Portfolio;
