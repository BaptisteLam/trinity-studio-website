import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

import bnciaImg from '@/assets/portfolio/bncia.png';
import magellanImg from '@/assets/portfolio/magellan.png';
import ametraImg from '@/assets/portfolio/ametra.png';
import msCreationImg from '@/assets/portfolio/ms-creation.png';
import telegrapheImg from '@/assets/portfolio/telegraphe.png';

type Project = {
  name: string;
  type: string;
  metric: string;
  href: string;
  image: string;
  color1: string;
  color2: string;
};

const projects: Project[] = [
  {
    name: "CM RENOV'",
    type: 'Landing Page',
    metric: 'Demandes ×3',
    href: 'https://cm-renov.fr',
    image: '/uploads/0be633c5-8575-4bbe-b2cb-d253687c885f.webp',
    color1: '#0B5FFF',
    color2: '#7CC4FF',
  },
  {
    name: 'MS CREATION',
    type: 'Landing Page',
    metric: 'Lancement réussi',
    href: 'https://ms-creation.fr/',
    image: msCreationImg,
    color1: '#22D3EE',
    color2: '#0B5FFF',
  },
  {
    name: 'Les Maisons du Télégraphe',
    type: 'Landing Page',
    metric: 'Réservations en ligne',
    href: 'https://www.letelegraphe-chambray.fr',
    image: telegrapheImg,
    color1: '#7C3AED',
    color2: '#22D3EE',
  },
  {
    name: 'Le Buerehoft',
    type: 'Site Web Pro',
    metric: '+80% remplissage',
    href: 'https://www.buerehoft.fr/',
    image: '/uploads/b487a657-0552-4b37-97fa-5a1ead071037.webp',
    color1: '#0B5FFF',
    color2: '#22D3EE',
  },
  {
    name: "Drag'eau Iberica",
    type: 'Site Web Pro',
    metric: 'Image renforcée',
    href: 'https://drageauiberica.com',
    image: '/uploads/0f5743a2-5d18-470c-b453-dafc0252ce77.webp',
    color1: '#22D3EE',
    color2: '#7CC4FF',
  },
  {
    name: 'AMETRA Group',
    type: 'Refonte Corporate',
    metric: 'Site multilingue',
    href: 'https://ametra.pages.dev',
    image: ametraImg,
    color1: '#0033B5',
    color2: '#0B5FFF',
  },
  {
    name: 'BNCIA',
    type: 'SaaS',
    metric: 'MVP en 6 semaines',
    href: 'https://bncia.fr',
    image: bnciaImg,
    color1: '#7C3AED',
    color2: '#0B5FFF',
  },
  {
    name: 'Magellan',
    type: 'SaaS',
    metric: 'Dashboard & API',
    href: 'https://www.builtbymagellan.com/',
    image: magellanImg,
    color1: '#0B5FFF',
    color2: '#22D3EE',
  },
  {
    name: 'France Courtage',
    type: 'Site Web Pro',
    metric: 'Courtier en ligne',
    href: 'https://francecourtage.trinitystudio.fr',
    image: '/uploads/france-courtage.webp',
    color1: '#003087',
    color2: '#0B5FFF',
  },
];

const PortfolioCarousel = () => {
  useReveal();

  return (
    <section id="portfolio" className="ts-content py-20 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 mb-12 max-w-2xl">
          <div className="ts-eyebrow ts-reveal w-fit">
            <span className="ts-dot" /> Portfolio
          </div>
          <h2
            className="ts-reveal ts-reveal-d1"
            style={{
              fontSize: 'clamp(32px, 4.5vw, 56px)',
              fontWeight: 600,
              lineHeight: 1.04,
              letterSpacing: '-0.03em',
              color: 'var(--ts-ink)',
            }}
          >
            Quelques réalisations
            <br />
            <span className="ts-serif ts-gradient-text">récentes.</span>
          </h2>
          <p
            className="ts-reveal ts-reveal-d2"
            style={{ fontSize: 18, color: 'var(--ts-ink-2)', lineHeight: 1.55, maxWidth: 580 }}
          >
            Sites, landing pages et SaaS livrés pour nos clients PME, ETI et startups.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {projects.map((p, index) => (
            <a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visiter ${p.name}`}
              className={`ts-portfolio-card ts-reveal ts-reveal-d${(index % 4) + 1}`}
              style={{
                position: 'relative',
                borderRadius: 18,
                overflow: 'hidden',
                aspectRatio: '4 / 5',
                cursor: 'pointer',
                display: 'block',
                ['--c1' as string]: p.color1,
                ['--c2' as string]: p.color2,
              }}
            >
              {/* Image base layer (always faintly visible, brightens on hover) */}
              <img
                src={p.image}
                alt={`${p.name} — ${p.type} par Trinity Studio`}
                loading="lazy"
                decoding="async"
                className="ts-portfolio-img"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'opacity .5s cubic-bezier(.2,.7,.2,1), transform .8s cubic-bezier(.2,.7,.2,1), filter .5s ease',
                  opacity: 0.28,
                  filter: 'saturate(1.05)',
                  transform: 'scale(1.02)',
                }}
              />

              {/* Tinted gradient overlay - dominant on rest, eases out on hover */}
              <div
                className="ts-portfolio-tint"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: `linear-gradient(135deg, ${p.color1}, ${p.color2})`,
                  mixBlendMode: 'multiply',
                  opacity: 0.92,
                  transition: 'opacity .5s cubic-bezier(.2,.7,.2,1)',
                }}
              />

              {/* Subtle pattern lines */}
              <svg
                width="100%"
                height="100%"
                style={{ position: 'absolute', inset: 0, opacity: 0.15, pointerEvents: 'none' }}
              >
                <defs>
                  <pattern
                    id={`pp-${index}`}
                    width="36"
                    height="36"
                    patternUnits="userSpaceOnUse"
                  >
                    <path d="M0 18h36M18 0v36" stroke="white" strokeWidth="0.6" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill={`url(#pp-${index})`} />
              </svg>

              {/* Title */}
              <div
                style={{
                  position: 'absolute',
                  top: '40%',
                  left: 16,
                  right: 16,
                  transform: 'translateY(-50%)',
                  color: 'white',
                  pointerEvents: 'none',
                }}
              >
                <div
                  className="ts-mono"
                  style={{ fontSize: 10, opacity: 0.7, marginBottom: 6 }}
                >
                  // {String(index + 1).padStart(2, '0')}
                </div>
                <div
                  className="ts-serif"
                  style={{ fontSize: 22, letterSpacing: '-0.02em', lineHeight: 1.05 }}
                >
                  {p.name}
                </div>
              </div>

              {/* Bottom gradient + meta */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(180deg, transparent 50%, rgba(10,16,32,0.55))',
                  pointerEvents: 'none',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: 14,
                  left: 16,
                  right: 16,
                  color: 'white',
                  pointerEvents: 'none',
                }}
              >
                <div
                  style={{
                    fontSize: 10,
                    opacity: 0.85,
                    marginBottom: 4,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                  }}
                >
                  {p.type}
                </div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{p.metric}</div>
              </div>
            </a>
          ))}
        </div>

        <div className="ts-reveal flex justify-center mt-10">
          <Link to="/portfolio" className="ts-btn ts-btn-ghost">
            Voir tout le portfolio
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      <style>{`
        .ts-portfolio-card:hover .ts-portfolio-img {
          opacity: 0.95;
          transform: scale(1.06);
        }
        .ts-portfolio-card:hover .ts-portfolio-tint {
          opacity: 0.45;
        }
      `}</style>
    </section>
  );
};

export default PortfolioCarousel;
