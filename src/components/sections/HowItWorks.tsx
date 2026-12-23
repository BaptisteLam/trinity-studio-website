const steps = [
  {
    n: '01',
    t: 'Brief & cadrage',
    sub: 'Un appel pour comprendre vos besoins',
    d: 'Appel de 30 min avec vos équipes pour saisir votre contexte, contraintes métier et objectifs. On cadre le périmètre et on prépare une maquette UX.',
    chip: 'Gratuit · 30 min',
  },
  {
    n: '02',
    t: 'Design & développement',
    sub: 'Maquettes UX en 3 jours, V1 en 1 mois',
    d: "Wireframes et maquettes UX livrées sous 3 jours. Vous itérez avec nous sur le design. Le développement démarre — code propre, performant, optimisé. Vous suivez en pré-prod.",
    chip: 'Itérations rapides',
  },
  {
    n: '03',
    t: 'Mise en ligne & support',
    sub: "30 jours d'accompagnement post-livraison",
    d: 'Déploiement en production, formation de vos équipes, documentation technique. Support pendant 30 jours offerts. Vous êtes autonome après.',
    chip: 'Clé en main',
  },
];

const HowItWorks = () => {
  return (
    <section id="process" className="py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="ts-eyebrow"><span className="ts-dot" />Comment ça marche</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[color:var(--ts-ink)] mt-5 mb-4" style={{ letterSpacing: '-0.02em', lineHeight: 1.05 }}>
            3 étapes simples
            <br />
            <span className="ts-serif ts-gradient-text">pour votre projet.</span>
          </h2>
          <p className="text-[color:var(--ts-ink-2)] text-lg">
            Du premier échange à la mise en ligne, un processus fluide et sans surprise.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {steps.map((s, i) => (
            <div key={s.n} className="ts-glass relative" style={{ padding: 28, borderRadius: 22 }}>
              <div className="flex items-center gap-2.5 mb-3.5">
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 14,
                    background: 'linear-gradient(135deg, rgba(11,95,255,0.1), rgba(34,211,238,0.15))',
                    border: '1px solid rgba(11,95,255,0.2)',
                    display: 'grid',
                    placeItems: 'center',
                    fontFamily: "'Instrument Serif', serif",
                    fontStyle: 'italic',
                    fontSize: 18,
                    color: '#0B5FFF',
                    fontWeight: 500,
                  }}
                >
                  {s.n}
                </div>
                {i < steps.length - 1 && (
                  <div
                    className="hidden md:block flex-1"
                    style={{
                      height: 1,
                      background: 'linear-gradient(90deg, rgba(11,95,255,0.3), transparent)',
                    }}
                  />
                )}
              </div>
              <h3 className="text-xl font-semibold mb-1 text-[color:var(--ts-ink)]">{s.t}</h3>
              <div className="text-sm font-medium mb-3" style={{ color: '#0B5FFF' }}>{s.sub}</div>
              <p className="text-sm text-[color:var(--ts-ink-2)] leading-relaxed mb-4">{s.d}</p>
              <span
                className="inline-block text-[11px] font-medium"
                style={{
                  padding: '5px 10px',
                  borderRadius: 999,
                  background: 'rgba(34,211,238,0.12)',
                  color: '#0B5FFF',
                  letterSpacing: '0.04em',
                }}
              >
                {s.chip}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
