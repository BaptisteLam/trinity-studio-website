/**
 * Trinity Studio — Calculateur de coût indicatif (pages piliers /solutions/).
 *
 * Actif « à vraie valeur » (Phase 2) : répond à l'intention « combien coûte … »
 * directement dans la page, augmente le temps de session et constitue un aimant
 * à backlinks. Estimation DÉTERMINISTE à partir de la fourchette de la solution
 * (parsePriceRange) modulée par taille d'entreprise, périmètre, intégrations et
 * délai. SSR-safe : état initial rendu côté serveur, formatage déterministe
 * (pas de toLocaleString → 0 risque de divergence d'hydratation selon l'ICU).
 */
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calculator, ArrowRight, Info } from 'lucide-react';
import { parsePriceRange } from '@/lib/enterpriseSolutionContent';
import type { EnterpriseSolution } from '@/data/seoEnterpriseSolutions';

const SIZES = [
  { label: 'TPE · < 20', mult: 0.72 },
  { label: 'PME · 20-250', mult: 1 },
  { label: 'ETI · 250-5000', mult: 1.35 },
  { label: 'Grand compte', mult: 1.7 },
];
const SCOPES = [
  { label: 'MVP / essentiel', mult: 0.7 },
  { label: 'Standard', mult: 1 },
  { label: 'Complet / avancé', mult: 1.4 },
];
const URGENCIES = [
  { label: 'Normale', mult: 1 },
  { label: 'Accélérée', mult: 1.2 },
];
const INTEGRATIONS = [{ label: '0' }, { label: '1' }, { label: '2' }, { label: '3' }, { label: '4' }, { label: '5+' }];

const fmtEUR = (n: number) =>
  String(Math.round(n / 1000) * 1000).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' €';

const Choice = ({
  options,
  value,
  onChange,
  ariaLabel,
}: {
  options: { label: string }[];
  value: number;
  onChange: (i: number) => void;
  ariaLabel: string;
}) => (
  <div className="flex flex-wrap gap-2" role="group" aria-label={ariaLabel}>
    {options.map((o, i) => (
      <button
        key={o.label}
        type="button"
        onClick={() => onChange(i)}
        aria-pressed={i === value}
        style={{
          padding: '8px 14px',
          borderRadius: 999,
          fontSize: 14,
          fontWeight: 500,
          cursor: 'pointer',
          border: i === value ? '1px solid var(--ts-blue)' : '1px solid var(--ts-line)',
          background: i === value ? 'var(--ts-blue)' : 'transparent',
          color: i === value ? '#fff' : 'var(--ts-ink-2)',
          transition: 'all .15s ease',
        }}
      >
        {o.label}
      </button>
    ))}
  </div>
);

const SolutionCostCalculator = ({ solution }: { solution: EnterpriseSolution }) => {
  const base = parsePriceRange(solution.priceRange) ?? { min: 15000, max: 50000 };
  const [size, setSize] = useState(1);
  const [scope, setScope] = useState(1);
  const [integrations, setIntegrations] = useState(1);
  const [urgency, setUrgency] = useState(0);

  const { lo, hi } = useMemo(() => {
    const m =
      SIZES[size].mult * SCOPES[scope].mult * URGENCIES[urgency].mult * (1 + integrations * 0.08);
    return { lo: base.min * m, hi: base.max * m };
  }, [size, scope, integrations, urgency, base.min, base.max]);

  const sl = solution.shortName.toLowerCase();

  return (
    <section className="py-16 lg:py-20" style={{ background: 'linear-gradient(180deg, transparent, var(--ts-bg-2))' }}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="ts-eyebrow" style={{ marginBottom: 14 }}>
          <span className="ts-dot" />
          <Calculator className="w-3.5 h-3.5" />
          Estimateur de budget
        </div>
        <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 700, letterSpacing: '-0.02em', marginBottom: 8 }}>
          Combien coûte un projet {sl} ?
        </h2>
        <p style={{ fontSize: 16, color: 'var(--ts-ink-2)', lineHeight: 1.7, maxWidth: 720, marginBottom: 24 }}>
          Une estimation indicative en quelques clics, calibrée sur des projets réels. Le devis précis
          est établi après un cadrage gratuit.
        </p>

        <div className="ts-glass-soft" style={{ borderRadius: 20, padding: '24px 26px', display: 'grid', gap: 20 }}>
          <div style={{ display: 'grid', gap: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--ts-ink)' }}>Taille de l'entreprise</span>
            <Choice options={SIZES} value={size} onChange={setSize} ariaLabel="Taille de l'entreprise" />
          </div>
          <div style={{ display: 'grid', gap: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--ts-ink)' }}>Périmètre du projet</span>
            <Choice options={SCOPES} value={scope} onChange={setScope} ariaLabel="Périmètre du projet" />
          </div>
          <div style={{ display: 'grid', gap: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--ts-ink)' }}>
              Intégrations au SI (ERP, CRM, SSO…)
            </span>
            <Choice options={INTEGRATIONS} value={integrations} onChange={setIntegrations} ariaLabel="Nombre d'intégrations" />
          </div>
          <div style={{ display: 'grid', gap: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--ts-ink)' }}>Délai souhaité</span>
            <Choice options={URGENCIES} value={urgency} onChange={setUrgency} ariaLabel="Délai souhaité" />
          </div>

          <div
            style={{
              borderTop: '1px solid var(--ts-line)',
              paddingTop: 18,
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 16,
            }}
          >
            <div>
              <div style={{ fontSize: 13, color: 'var(--ts-muted)', marginBottom: 4 }}>Budget estimé</div>
              <div style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.4rem)', fontWeight: 700, color: 'var(--ts-blue)', letterSpacing: '-0.02em' }}>
                {fmtEUR(lo)} – {fmtEUR(hi)}
              </div>
              <div style={{ fontSize: 13, color: 'var(--ts-muted)' }}>Livraison estimée : {solution.duration}</div>
            </div>
            <Link
              to="/contact"
              className="ts-btn"
              style={{ background: 'var(--ts-blue)', color: '#fff', fontWeight: 600, justifyContent: 'center' }}
            >
              Obtenir un devis précis <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <p style={{ fontSize: 12.5, color: 'var(--ts-muted)', display: 'flex', alignItems: 'flex-start', gap: 6, lineHeight: 1.55 }}>
            <Info className="w-3.5 h-3.5" style={{ flexShrink: 0, marginTop: 2 }} />
            Estimation indicative basée sur la fourchette {solution.priceRange} et les paramètres ci-dessus.
            Le prix final dépend du périmètre fonctionnel exact, défini lors du cadrage. Trinity Studio livre
            un devis détaillé sous 24h, sans engagement.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SolutionCostCalculator;
