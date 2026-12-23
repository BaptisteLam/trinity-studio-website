import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CASE_STUDIES } from '@/data/caseStudies';

/**
 * Études de cas sur la home (remplace les témoignages « site web », hors cible) :
 * un décideur PME/ETI veut voir des projets d’application web comparables, leur budget et leur délai.
 */
const HomeCaseStudies = () => (
  <section id="cas-clients" className="ts-content py-16 lg:py-24">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mb-10">
        <div className="ts-eyebrow w-fit mb-4"><span className="ts-dot" /> Études de cas</div>
        <h2 style={{ fontSize: 'clamp(28px, 3.6vw, 44px)', fontWeight: 600, letterSpacing: '-0.025em', color: 'var(--ts-ink)', lineHeight: 1.1 }}>
          Des projets d’application web comparables au vôtre
        </h2>
        <p className="mt-3" style={{ color: 'var(--ts-ink-2)', fontSize: 17 }}>
          Contexte, budget, délai et résultats : de quoi juger sur pièces avant de nous contacter.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {CASE_STUDIES.map((c) => (
          <Link key={c.slug} to={`/cas-client/${c.slug}`} className="ts-glass block rounded-3xl p-6 hover:shadow-lg transition-shadow" style={{ textDecoration: 'none' }}>
            <div className="text-xs uppercase font-medium mb-2" style={{ letterSpacing: '0.08em', color: 'var(--ts-blue)' }}>{c.typeLabel}</div>
            <div className="text-sm mb-3" style={{ color: 'var(--ts-muted)' }}>{c.sector}</div>
            <h3 className="mb-4" style={{ fontSize: 19, fontWeight: 600, color: 'var(--ts-ink)', lineHeight: 1.3 }}>{c.title}</h3>
            <dl className="grid grid-cols-2 gap-2 text-sm mb-4">
              <div><dt style={{ color: 'var(--ts-muted)' }}>Budget</dt><dd style={{ color: 'var(--ts-ink)', fontWeight: 600 }}>{c.budgetRange}</dd></div>
              <div><dt style={{ color: 'var(--ts-muted)' }}>Délai</dt><dd style={{ color: 'var(--ts-ink)', fontWeight: 600 }}>{c.duration}</dd></div>
            </dl>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium" style={{ color: 'var(--ts-blue)' }}>Lire l'étude de cas <ArrowRight className="w-3.5 h-3.5" /></span>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default HomeCaseStudies;
