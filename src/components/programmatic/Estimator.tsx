/**
 * Estimateur de budget interactif. Le calcul est celui du modèle de chiffrage publié
 * (estimateFromParams) : la page rendue côté serveur affiche déjà le résultat par défaut,
 * lisible sans JavaScript ; le navigateur le recalcule quand on change la taille ou le
 * nombre d'intégrations. Chaque résultat mène à une demande de chiffrage pré-remplie.
 */
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calculator } from 'lucide-react';
import type { CompanySize } from '@/lib/programmatic/dataTypes';
import type { EstimatorParams } from '@/lib/programmatic/pageTypes';
import { crossingSentence, estimateFromParams, tco } from '@/lib/programmatic/costModel';
import { eur, eurRange, weeksRange } from '@/lib/programmatic/format';
import { buildContactHref } from '@/lib/leadContext';
import { trackEvent } from '@/lib/analytics';
import { usePageLead } from './leadContext';

const SIZES: { slug: CompanySize; label: string }[] = [
  { slug: '10-49-salaries', label: '10 à 49 salariés' },
  { slug: '50-249-salaries', label: '50 à 249 salariés' },
  { slug: '250-salaries-et-plus', label: '250 salariés et plus' },
];

export default function Estimator({ params }: { params: EstimatorParams }) {
  const lead = usePageLead();
  const [size, setSize] = useState<CompanySize>(params.size);
  const [integrations, setIntegrations] = useState(params.defaultIntegrations);
  const est = useMemo(() => estimateFromParams(params.cost, size, integrations), [params.cost, size, integrations]);
  const cmp = useMemo(
    () => tco(est, params.saas.map((s) => ({ ...s, pricingModel: '', note: '' })), 5),
    [est, params.saas],
  );
  const sizeLabel = SIZES.find((s) => s.slug === size)!.label;
  const mid = Math.round((est.eur.min + est.eur.max) / 2);
  const href = buildContactHref({
    solution: params.solution,
    budget: mid,
    industry: params.industry ?? lead.industry,
    city: lead.city,
    metier: lead.metier,
    family: `estimator:${lead.family}`,
    estimate: eurRange(est.eur),
  });

  return (
    <div className="ts-glass" style={{ borderRadius: 24, padding: '26px 26px 22px' }}>
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-8">
        <div>
          <div className="ts-eyebrow" style={{ marginBottom: 14 }}><span className="ts-dot" /><Calculator className="w-3.5 h-3.5" />{params.solutionName}</div>
          <fieldset style={{ border: 0, padding: 0, margin: '0 0 20px' }}>
            <legend style={{ fontSize: 14, fontWeight: 600, color: 'var(--ts-ink)', marginBottom: 10 }}>Taille de l’entreprise</legend>
            <div className="flex flex-col gap-2">
              {SIZES.map((s) => (
                <button
                  key={s.slug}
                  type="button"
                  onClick={() => { setSize(s.slug); trackEvent('estimator_change', { field: 'size', value: s.slug }); }}
                  aria-pressed={size === s.slug}
                  style={{
                    textAlign: 'left', padding: '10px 14px', borderRadius: 12, fontSize: 14.5, cursor: 'pointer',
                    border: size === s.slug ? '2px solid var(--ts-blue)' : '1px solid var(--ts-line)',
                    background: size === s.slug ? 'rgba(11,95,255,0.08)' : 'transparent', color: 'var(--ts-ink)', fontWeight: size === s.slug ? 600 : 400,
                  }}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </fieldset>
          <label htmlFor="est-int" style={{ display: 'block', fontSize: 14, fontWeight: 600, color: 'var(--ts-ink)', marginBottom: 8 }}>
            Intégrations à prévoir : {integrations}
          </label>
          <input
            id="est-int"
            type="range"
            min={0}
            max={10}
            value={integrations}
            onChange={(e) => setIntegrations(Number(e.target.value))}
            onMouseUp={() => trackEvent('estimator_change', { field: 'integrations', value: integrations })}
            style={{ width: '100%' }}
          />
          {params.integrationsHint.length > 0 && (
            <p style={{ fontSize: 13, color: 'var(--ts-muted)', marginTop: 8, lineHeight: 1.6 }}>Exemples : {params.integrationsHint.slice(0, 4).join(', ')}.</p>
          )}
        </div>
        <div>
          <p style={{ fontSize: 13, color: 'var(--ts-muted)', margin: '0 0 4px' }}>Budget estimé pour {sizeLabel}</p>
          <p aria-live="polite" style={{ fontSize: 'clamp(28px, 4vw, 38px)', fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--ts-ink)', margin: '0 0 14px', lineHeight: 1.1 }}>{eurRange(est.eur)}</p>
          <dl className="grid grid-cols-2 gap-3" style={{ margin: '0 0 16px' }}>
            <div><dt style={{ fontSize: 12.5, color: 'var(--ts-muted)' }}>Délai</dt><dd style={{ margin: 0, fontWeight: 600, color: 'var(--ts-ink)' }}>{weeksRange(est.weeks)}</dd></div>
            <div><dt style={{ fontSize: 12.5, color: 'var(--ts-muted)' }}>Maintenance / an</dt><dd style={{ margin: 0, fontWeight: 600, color: 'var(--ts-ink)' }}>{eurRange(est.maintenanceYearEur)}</dd></div>
            <div><dt style={{ fontSize: 12.5, color: 'var(--ts-muted)' }}>Utilisateurs</dt><dd style={{ margin: 0, fontWeight: 600, color: 'var(--ts-ink)' }}>≈ {est.users}</dd></div>
            <div><dt style={{ fontSize: 12.5, color: 'var(--ts-muted)' }}>Coût sur-mesure à 5 ans</dt><dd style={{ margin: 0, fontWeight: 600, color: 'var(--ts-ink)' }}>{eur(cmp.custom[4])}</dd></div>
          </dl>
          <p style={{ fontSize: 14, color: 'var(--ts-ink-2)', lineHeight: 1.6, marginBottom: 16 }}>{crossingSentence(cmp.crossing, sizeLabel)}</p>
          <Link
            to={href}
            onClick={() => trackEvent('estimator_cta_click', { solution: params.solution, budget: mid, family: lead.family })}
            className="ts-btn ts-btn-primary"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
          >
            Recevoir ce chiffrage détaillé <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <p style={{ fontSize: 12, color: 'var(--ts-muted)', marginTop: 10 }}>Estimation indicative issue du modèle de chiffrage publié, pas un devis.</p>
        </div>
      </div>
    </div>
  );
}
