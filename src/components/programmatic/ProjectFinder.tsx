/**
 * Assistant d'estimation en trois réglages (besoin, taille, intégrations) pour /offres/estimateur.
 * Le calcul est celui du modèle de chiffrage publié (estimateFromParams) : la page rendue côté
 * serveur affiche déjà le résultat du premier besoin, lisible sans JavaScript. Le résultat mène
 * à une capture par e-mail (QuickLeadForm) ou au formulaire complet pré-rempli.
 */
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import type { CompanySize } from '@/lib/programmatic/dataTypes';
import type { Block } from '@/lib/programmatic/pageTypes';
import { crossingSentence, estimateFromParams, tco } from '@/lib/programmatic/costModel';
import { eur, eurRange, weeksRange } from '@/lib/programmatic/format';
import { buildContactHref } from '@/lib/leadContext';
import { trackEvent } from '@/lib/analytics';
import QuickLeadForm from '@/components/lead/QuickLeadForm';

type FinderBlock = Extract<Block, { type: 'finder' }>;

const SIZES: { slug: CompanySize; label: string }[] = [
  { slug: '10-49-salaries', label: '10 à 49 salariés' },
  { slug: '50-249-salaries', label: '50 à 249 salariés' },
  { slug: '250-salaries-et-plus', label: '250 salariés et plus' },
];

const chip = (on: boolean): React.CSSProperties => ({
  textAlign: 'left', padding: '11px 14px', borderRadius: 12, fontSize: 14.5, cursor: 'pointer', lineHeight: 1.35,
  border: on ? '2px solid var(--ts-blue)' : '1px solid var(--ts-line)',
  background: on ? 'rgba(11,95,255,0.08)' : 'transparent', color: 'var(--ts-ink)', fontWeight: on ? 600 : 400,
});

export default function ProjectFinder({ block }: { block: FinderBlock }) {
  const [needId, setNeedId] = useState(block.needs[0].id);
  const [size, setSize] = useState<CompanySize>('50-249-salaries');
  const [integrations, setIntegrations] = useState(2);
  const need = block.needs.find((x) => x.id === needId) ?? block.needs[0];
  const est = useMemo(() => estimateFromParams(need.params.cost, size, integrations), [need, size, integrations]);
  const cmp = useMemo(() => tco(est, need.params.saas.map((s) => ({ ...s, pricingModel: '', note: '' })), 5), [est, need]);
  const sizeLabel = SIZES.find((s) => s.slug === size)!.label;
  const mid = Math.round((est.eur.min + est.eur.max) / 2);
  const range = eurRange(est.eur);
  const href = buildContactHref({ solution: need.id, budget: mid, family: 'estimator:offer-finder', estimate: range });

  return (
    <div className="ts-glass" style={{ borderRadius: 24, padding: '26px 26px 24px' }}>
      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-8">
        <div>
          <fieldset style={{ border: 0, padding: 0, margin: '0 0 20px' }}>
            <legend style={{ fontSize: 14, fontWeight: 600, color: 'var(--ts-ink)', marginBottom: 10 }}>1. Votre besoin</legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {block.needs.map((x) => (
                <button key={x.id} type="button" aria-pressed={needId === x.id} style={chip(needId === x.id)} onClick={() => { setNeedId(x.id); trackEvent('finder_change', { field: 'need', value: x.id }); }}>
                  {x.label}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset style={{ border: 0, padding: 0, margin: '0 0 20px' }}>
            <legend style={{ fontSize: 14, fontWeight: 600, color: 'var(--ts-ink)', marginBottom: 10 }}>2. La taille de votre entreprise</legend>
            <div className="flex flex-col sm:flex-row gap-2">
              {SIZES.map((s) => (
                <button key={s.slug} type="button" aria-pressed={size === s.slug} style={{ ...chip(size === s.slug), flex: 1 }} onClick={() => { setSize(s.slug); trackEvent('finder_change', { field: 'size', value: s.slug }); }}>
                  {s.label}
                </button>
              ))}
            </div>
          </fieldset>
          <label htmlFor="finder-int" style={{ display: 'block', fontSize: 14, fontWeight: 600, color: 'var(--ts-ink)', marginBottom: 8 }}>
            3. Outils à relier (comptabilité, ERP, messagerie…) : {integrations}
          </label>
          <input id="finder-int" type="range" min={0} max={8} value={integrations} onChange={(e) => setIntegrations(Number(e.target.value))} onMouseUp={() => trackEvent('finder_change', { field: 'integrations', value: integrations })} style={{ width: '100%' }} />
        </div>

        <div className="ts-glass-soft" style={{ borderRadius: 20, padding: '22px 22px 20px', alignSelf: 'start' }}>
          <p className="inline-flex items-center gap-1.5" style={{ fontSize: 13, color: 'var(--ts-muted)', margin: '0 0 4px' }}><Sparkles className="w-3.5 h-3.5" aria-hidden />{need.label}</p>
          <p aria-live="polite" style={{ fontSize: 'clamp(30px, 4.4vw, 42px)', fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--ts-ink)', margin: '0 0 12px', lineHeight: 1.1 }}>{range}</p>
          <dl className="grid grid-cols-2 gap-3" style={{ margin: '0 0 14px' }}>
            <div><dt style={{ fontSize: 12.5, color: 'var(--ts-muted)' }}>Délai</dt><dd style={{ margin: 0, fontWeight: 600, color: 'var(--ts-ink)' }}>{weeksRange(est.weeks)}</dd></div>
            <div><dt style={{ fontSize: 12.5, color: 'var(--ts-muted)' }}>Maintenance / an</dt><dd style={{ margin: 0, fontWeight: 600, color: 'var(--ts-ink)' }}>{eurRange(est.maintenanceYearEur)}</dd></div>
            <div><dt style={{ fontSize: 12.5, color: 'var(--ts-muted)' }}>Coût sur-mesure à 5 ans</dt><dd style={{ margin: 0, fontWeight: 600, color: 'var(--ts-ink)' }}>{eur(cmp.custom[4])}</dd></div>
            <div><dt style={{ fontSize: 12.5, color: 'var(--ts-muted)' }}>Livré avec</dt><dd style={{ margin: 0, fontWeight: 600, color: 'var(--ts-ink)' }}>Code source</dd></div>
          </dl>
          <p style={{ fontSize: 13.5, color: 'var(--ts-ink-2)', lineHeight: 1.6, marginBottom: 16 }}>{crossingSentence(cmp.crossing, sizeLabel)}</p>

          <div style={{ borderRadius: 16, padding: '16px 16px 14px', background: 'linear-gradient(135deg, #0B5FFF 0%, #1E7BFF 55%, #22D3EE 100%)' }}>
            <p style={{ fontSize: 15.5, fontWeight: 600, color: '#fff', margin: '0 0 10px', lineHeight: 1.35 }}>Recevez ce chiffrage détaillé, relu par le fondateur</p>
            <QuickLeadForm
              tone="dark"
              placement="estimateur"
              value={mid}
              submitLabel="Recevoir mon estimation détaillée"
              messageLabel=""
              context={{ fam: 'estimator:offer-finder', sol: need.id, est: `${range} · ${sizeLabel} · ${integrations} intégrations` }}
              reassurance="Sans engagement. Réponse sous 24 h ouvrées."
            />
          </div>
          <p style={{ fontSize: 13, marginTop: 12 }}>
            <Link to={href} onClick={() => trackEvent('finder_full_form_click', { solution: need.id, budget: mid })} className="inline-flex items-center gap-1.5" style={{ color: 'var(--ts-blue)', fontWeight: 600 }}>
              Préférez-vous décrire votre projet en 5 questions ? <ArrowRight className="w-3.5 h-3.5" aria-hidden />
            </Link>
          </p>
          <p style={{ fontSize: 12, color: 'var(--ts-muted)', marginTop: 8 }}>Estimation indicative issue du modèle de chiffrage publié, pas un devis.</p>
        </div>
      </div>
    </div>
  );
}
