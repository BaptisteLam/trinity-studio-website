import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';
import { useMediaQuery } from '@/hooks/useMediaQuery';

/* ─── Visuel hero : modules outils reliés autour d'un noyau ──────────────
   Illustration purement graphique (aucune fausse interface) aux couleurs du site. */

const MODULES = [
  { label: 'CRM', x: 260, y: 62, d: '0s' },
  { label: 'Intranet', x: 452, y: 168, d: '.6s' },
  { label: 'Portail client', x: 452, y: 352, d: '1.2s' },
  { label: 'Facturation', x: 260, y: 458, d: '1.8s' },
  { label: 'Agent IA', x: 68, y: 352, d: '2.4s' },
  { label: 'ERP léger', x: 68, y: 168, d: '3s' },
] as const;

const HeroVisual = () => {
  useEffect(() => {
    const id = 'hero-visual-styles';
    if (document.getElementById(id)) return;
    const el = document.createElement('style');
    el.id = id;
    el.textContent = `
      @keyframes hv-flow { to { stroke-dashoffset: -28; } }
      @keyframes hv-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
      @keyframes hv-ring { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      @keyframes hv-pulse { 0%,100% { opacity:.55; transform: scale(1); } 50% { opacity:1; transform: scale(1.06); } }
    `;
    document.head.appendChild(el);
  }, []);

  return (
    <svg viewBox="0 0 520 520" role="img" aria-label="Modules d’application web sur-mesure reliés entre eux" style={{ width: '100%', height: '100%', maxWidth: 560, margin: '0 auto', display: 'block', overflow: 'visible' }}>
      <defs>
        <linearGradient id="hv-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0B5FFF" />
          <stop offset="1" stopColor="#22D3EE" />
        </linearGradient>
        <radialGradient id="hv-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#22D3EE" stopOpacity=".35" />
          <stop offset="1" stopColor="#22D3EE" stopOpacity="0" />
        </radialGradient>
        <filter id="hv-shadow" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#0B5FFF" floodOpacity=".18" />
        </filter>
      </defs>

      <circle cx="260" cy="260" r="250" fill="url(#hv-halo)" />
      <g style={{ transformOrigin: '260px 260px', animation: 'hv-ring 60s linear infinite' }}>
        <circle cx="260" cy="260" r="200" fill="none" stroke="#0B5FFF" strokeOpacity=".14" strokeWidth="1.2" strokeDasharray="2 9" />
      </g>
      <circle cx="260" cy="260" r="120" fill="none" stroke="#0B5FFF" strokeOpacity=".10" strokeWidth="1.2" />

      {MODULES.map((m) => (
        <line key={m.label} x1="260" y1="260" x2={m.x} y2={m.y} stroke="url(#hv-g)" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="6 8" style={{ animation: 'hv-flow 1.4s linear infinite' }} opacity=".75" />
      ))}

      <g style={{ transformOrigin: '260px 260px', animation: 'hv-pulse 3.2s ease-in-out infinite' }}>
        <circle cx="260" cy="260" r="58" fill="url(#hv-g)" filter="url(#hv-shadow)" />
        <circle cx="260" cy="260" r="58" fill="none" stroke="white" strokeOpacity=".5" strokeWidth="1.5" />
        <text x="260" y="256" textAnchor="middle" fill="white" fontSize="17" fontWeight="700" fontFamily="inherit" letterSpacing="-.3">Votre</text>
        <text x="260" y="278" textAnchor="middle" fill="white" fontSize="17" fontWeight="700" fontFamily="inherit" letterSpacing="-.3">outil</text>
      </g>

      {MODULES.map((m) => {
        const w = m.label.length * 8.2 + 44;
        return (
          <g key={m.label} style={{ animation: 'hv-float 5s ease-in-out infinite', animationDelay: m.d }}>
            <rect x={m.x - w / 2} y={m.y - 20} width={w} height="40" rx="20" fill="white" stroke="#0B5FFF" strokeOpacity=".18" filter="url(#hv-shadow)" />
            <circle cx={m.x - w / 2 + 18} cy={m.y} r="5" fill="url(#hv-g)" />
            <text x={m.x - w / 2 + 31} y={m.y + 4.5} fill="#0B1020" fontSize="13" fontWeight="600" fontFamily="inherit">{m.label}</text>
          </g>
        );
      })}

      {[[150, 112], [388, 112], [470, 260], [388, 408], [150, 408], [50, 260]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3.2" fill="#22D3EE" style={{ animation: 'hv-pulse 2.8s ease-in-out infinite', animationDelay: `${i * 0.4}s`, transformOrigin: `${x}px ${y}px` }} />
      ))}
    </svg>
  );
};

/* ─── HeroSection ───────────────────────────────────────────────────────── */

const HeroSection = () => {
  useReveal();
  const heroRef = useRef<HTMLDivElement | null>(null);
  // L'animation hero (DOM lourd + injection de styles) est purement décorative
  // et cachée sur mobile (hidden md:block). On ne la MONTE donc que sur desktop
  // → 0 coût d'hydratation/JS sur mobile. SSR-safe (false au 1er rendu).
  const isDesktop = useMediaQuery('(min-width: 768px)');

  useEffect(() => {
    if (!isDesktop) return; // parallaxe souris inutile sur mobile/tactile
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      if (heroRef.current) {
        heroRef.current.style.setProperty('--mx', String(x));
        heroRef.current.style.setProperty('--my', String(y));
      }
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [isDesktop]);

  return (
    <section ref={heroRef} className="relative ts-content pt-12 lg:pt-20 pb-16 lg:pb-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-14 items-center">

          {/* ── Content side ─────────────────────────────── */}
          <div>
            <div className="ts-eyebrow ts-reveal" style={{ marginBottom: 24 }}>
              <span className="ts-dot" />
              Développement d’applications web sur-mesure — PME &amp; ETI françaises
            </div>

            <h1
              className="ts-reveal ts-reveal-d1"
              style={{
                fontSize: 'clamp(40px, 6.5vw, 84px)',
                fontWeight: 600,
                lineHeight: 0.98,
                letterSpacing: '-0.035em',
                color: 'var(--ts-ink)',
                marginBottom: 28,
              }}
            >
              Outils métier
              <br />
              <span className="ts-serif ts-gradient-text">sur-mesure</span>
              <span className="lg:hidden">
                <br />
                pour PME et{' '}
                <span className="ts-serif ts-gradient-text">ETI.</span>
              </span>
            </h1>

            <p
              className="ts-reveal ts-reveal-d2"
              style={{
                fontSize: 19,
                color: 'var(--ts-ink-2)',
                lineHeight: 1.55,
                maxWidth: 580,
                marginBottom: 36,
              }}
            >
              Applications métier, CRM &amp; intranet, portails B2B et SaaS sur-mesure. Du
              cadrage à la mise en production : code source livré, hébergement en France,
              sans surprise.
            </p>

            <div className="ts-reveal ts-reveal-d3 flex flex-wrap gap-3 mb-10">
              <Link to="/contact" className="ts-btn ts-btn-primary">
                Demander un devis gratuit
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link to="/#cas-clients" className="ts-btn ts-btn-ghost">
                <span
                  className="grid place-items-center w-6 h-6 rounded-full"
                  style={{ background: 'linear-gradient(135deg, #0B5FFF, #22D3EE)' }}
                >
                  <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                    <path d="M2 1l4 3-4 3z" fill="white" />
                  </svg>
                </span>
                Voir nos cas clients
              </Link>
              <Link to="/offres/estimateur" className="ts-btn ts-btn-ghost">
                Estimer mon budget en 2 min
              </Link>
            </div>

            <div className="ts-reveal ts-reveal-d4 flex flex-wrap items-center gap-x-8 gap-y-4">
              <div>
                <div className="ts-serif ts-gradient-text" style={{ fontSize: 44, fontWeight: 400, lineHeight: 1, letterSpacing: '-0.02em' }}>5–20 k€</div>
                <div style={{ fontSize: 12, color: 'var(--ts-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginTop: 6 }}>Budget type d’un projet</div>
              </div>
              <span className="ts-divider-dot" />
              <div>
                <div className="ts-serif ts-gradient-text" style={{ fontSize: 44, fontWeight: 400, lineHeight: 1, letterSpacing: '-0.02em' }}>100%</div>
                <div style={{ fontSize: 12, color: 'var(--ts-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginTop: 6 }}>Code source livré</div>
              </div>
              <span className="ts-divider-dot" />
              <div>
                <div className="ts-serif ts-gradient-text" style={{ fontSize: 44, fontWeight: 400, lineHeight: 1, letterSpacing: '-0.02em' }}>24h</div>
                <div style={{ fontSize: 12, color: 'var(--ts-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginTop: 6 }}>Temps de réponse</div>
              </div>
            </div>
          </div>

          {/* ── Visual side – modules reliés (desktop uniquement) ──────────────
              Espace réservé par la hauteur du conteneur (0 CLS) ; l'animation
              n'est montée qu'après hydratation sur desktop, jamais sur mobile. */}
          <div className="relative h-[480px] lg:h-[560px] hidden md:block">
            {isDesktop && (
              <div
                className="absolute inset-0 p-1"
                style={{
                  transform: 'translate(calc(var(--mx,0)*-6px),calc(var(--my,0)*-6px))',
                  transition: 'transform 0.2s ease-out',
                }}
              >
                <HeroVisual />
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
