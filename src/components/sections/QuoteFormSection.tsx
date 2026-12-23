import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const QuoteFormSection = () => {
  return (
    <section id="contact" className="py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className="relative overflow-hidden"
          style={{
            borderRadius: 32,
            padding: '80px 56px',
            background: 'linear-gradient(135deg, #0B5FFF 0%, #1E7BFF 50%, #22D3EE 100%)',
            boxShadow: '0 30px 80px -20px rgba(11,95,255,0.4)',
          }}
        >
          {/* Grid pattern */}
          <div className="absolute inset-0" style={{ opacity: 0.18 }}>
            <svg width="100%" height="100%">
              <defs>
                <pattern id="cta-grid" width="50" height="50" patternUnits="userSpaceOnUse">
                  <path d="M0 25h50M25 0v50" stroke="white" strokeWidth="0.6" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#cta-grid)" />
            </svg>
          </div>

          {/* Glow */}
          <div
            style={{
              position: 'absolute',
              top: -100,
              right: -50,
              width: 400,
              height: 400,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(255,255,255,0.3), transparent 60%)',
              filter: 'blur(40px)',
            }}
          />

          <div className="relative flex flex-wrap justify-between items-center gap-10">
            <div style={{ maxWidth: 620 }}>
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
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#fff' }} />
                Sans engagement · Réponse sous 24h
              </div>
              <h2
                className="text-white mb-4"
                style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.1 }}
              >
                Prêt à lancer votre
                <br />
                <span className="ts-serif" style={{ color: '#7CC4FF' }}>projet digital ?</span>
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 17, maxWidth: 540 }}>
                Discutons de vos besoins et créons ensemble la solution idéale pour votre entreprise.
              </p>
            </div>

            <div className="flex flex-col gap-2.5" style={{ minWidth: 260 }}>
              <Link
                to="/contact"
                className="ts-btn"
                style={{ background: 'white', color: '#0B5FFF', fontWeight: 600, justifyContent: 'center' }}
              >
                Demander un devis gratuit
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <a
                href="mailto:contact@trinitystudio.fr"
                className="ts-btn"
                style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.3)', justifyContent: 'center' }}
              >
                Écrire par e-mail
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuoteFormSection;
