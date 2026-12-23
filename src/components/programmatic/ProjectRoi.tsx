/**
 * Calculateur « combien coûte votre outil actuel ? » : le temps perdu chaque semaine, converti en coût
 * annuel, rapproché du budget du modèle de chiffrage publié pour obtenir un délai de retour indicatif.
 * Toutes les valeurs chiffrées de départ (coût horaire, part de temps récupérée) sont des hypothèses
 * affichées et modifiables ; seul le budget vient du modèle de chiffrage.
 */
import { useMemo, useState } from 'react';
import type { CompanySize } from '@/lib/programmatic/dataTypes';
import type { Block } from '@/lib/programmatic/pageTypes';
import { estimateFromParams } from '@/lib/programmatic/costModel';
import { eur, eurRange } from '@/lib/programmatic/format';
import { trackEvent } from '@/lib/analytics';
import QuickLeadForm from '@/components/lead/QuickLeadForm';

type RoiBlock = Extract<Block, { type: 'roi' }>;

const WORK_WEEKS = 46;

const input: React.CSSProperties = { width: '100%', padding: '10px 12px', borderRadius: 10, fontSize: 15, border: '1px solid var(--ts-line)', background: '#fff', color: '#0B1020' };
const label: React.CSSProperties = { display: 'block', fontSize: 14, fontWeight: 600, color: 'var(--ts-ink)', marginBottom: 6 };

const sizeOf = (people: number): CompanySize => (people >= 50 ? '250-salaries-et-plus' : people >= 20 ? '50-249-salaries' : '10-49-salaries');

const months = (n: number) => (n < 1 ? 'moins d’un mois' : n > 60 ? 'plus de 5 ans' : `${Math.round(n)} mois`);

export default function ProjectRoi({ block }: { block: RoiBlock }) {
  const [needId, setNeedId] = useState(block.needs[0].id);
  const [people, setPeople] = useState(5);
  const [hours, setHours] = useState(3);
  const [rate, setRate] = useState(35);
  const [recovery, setRecovery] = useState(50);
  const need = block.needs.find((x) => x.id === needId) ?? block.needs[0];

  const r = useMemo(() => {
    const est = estimateFromParams(need.params.cost, sizeOf(people), 2);
    const yearly = people * hours * rate * WORK_WEEKS;
    const saved = (yearly * recovery) / 100;
    const mo = (budget: number) => (saved > 0 ? (budget / saved) * 12 : Infinity);
    return { est, yearly, saved, moMin: mo(est.eur.min), moMax: mo(est.eur.max), mid: Math.round((est.eur.min + est.eur.max) / 2) };
  }, [need, people, hours, rate, recovery]);

  const num = (set: (n: number) => void, max: number) => (e: React.ChangeEvent<HTMLInputElement>) => set(Math.max(0, Math.min(max, Number(e.target.value) || 0)));
  const range = eurRange(r.est.eur);
  const verdict = r.saved <= 0 ? 'Renseignez un temps perdu pour calculer.' : r.moMin > 36 ? 'Au rythme saisi, l’investissement ne se rembourse pas vite : un outil du marché ou un meilleur usage de l’outil actuel est probablement plus adapté.' : 'Le temps perdu justifie d’étudier un cadrage.';

  return (
    <div className="ts-glass" style={{ borderRadius: 24, padding: '26px 26px 24px' }}>
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" style={{ alignContent: 'start' }}>
          <div className="sm:col-span-2">
            <label htmlFor="roi-need" style={label}>Le besoin à résoudre</label>
            <select id="roi-need" value={needId} onChange={(e) => { setNeedId(e.target.value); trackEvent('roi_change', { field: 'need', value: e.target.value }); }} style={input}>
              {block.needs.map((x) => <option key={x.id} value={x.id}>{x.label}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="roi-people" style={label}>Personnes concernées</label>
            <input id="roi-people" type="number" inputMode="numeric" min={1} max={500} value={people} onChange={num(setPeople, 500)} style={input} />
          </div>
          <div>
            <label htmlFor="roi-hours" style={label}>Heures perdues par personne et par semaine</label>
            <input id="roi-hours" type="number" inputMode="decimal" min={0} max={40} step={0.5} value={hours} onChange={num(setHours, 40)} style={input} />
          </div>
          <div>
            <label htmlFor="roi-rate" style={label}>Coût horaire chargé (€), hypothèse</label>
            <input id="roi-rate" type="number" inputMode="numeric" min={0} max={300} value={rate} onChange={num(setRate, 300)} style={input} />
          </div>
          <div>
            <label htmlFor="roi-rec" style={label}>Part du temps récupérée (%), hypothèse</label>
            <input id="roi-rec" type="number" inputMode="numeric" min={0} max={100} value={recovery} onChange={num(setRecovery, 100)} style={input} />
          </div>
          <p className="sm:col-span-2" style={{ fontSize: 12.5, color: 'var(--ts-muted)', margin: 0 }}>Les deux hypothèses sont modifiables : retenez celles de votre entreprise. Calcul sur {WORK_WEEKS} semaines travaillées par an.</p>
        </div>

        <div className="ts-glass-soft" style={{ borderRadius: 20, padding: '22px 22px 20px', alignSelf: 'start' }}>
          <p style={{ fontSize: 13, color: 'var(--ts-muted)', margin: '0 0 4px' }}>Temps perdu, converti en coût par an</p>
          <p aria-live="polite" style={{ fontSize: 'clamp(28px, 4.2vw, 40px)', fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--ts-ink)', margin: '0 0 12px', lineHeight: 1.1 }}>{eur(r.yearly)}</p>
          <dl className="grid grid-cols-2 gap-3" style={{ margin: '0 0 12px' }}>
            <div><dt style={{ fontSize: 12.5, color: 'var(--ts-muted)' }}>Budget du projet</dt><dd style={{ margin: 0, fontWeight: 600, color: 'var(--ts-ink)' }}>{range}</dd></div>
            <div><dt style={{ fontSize: 12.5, color: 'var(--ts-muted)' }}>Retour sur investissement</dt><dd style={{ margin: 0, fontWeight: 600, color: 'var(--ts-ink)' }}>{r.saved > 0 ? `${months(r.moMin)} à ${months(r.moMax)}` : '—'}</dd></div>
          </dl>
          <p style={{ fontSize: 14, color: 'var(--ts-ink-2)', lineHeight: 1.6, marginBottom: 14 }}>{verdict}</p>
          <div style={{ borderRadius: 16, padding: '16px 16px 14px', background: 'linear-gradient(135deg, #0B5FFF 0%, #1E7BFF 55%, #22D3EE 100%)' }}>
            <p style={{ fontSize: 15.5, fontWeight: 600, color: '#fff', margin: '0 0 10px', lineHeight: 1.35 }}>Faites vérifier ce calcul par le fondateur</p>
            <QuickLeadForm
              tone="dark"
              placement="calculateur_roi"
              value={r.mid}
              submitLabel="Recevoir ma vérification"
              messageLabel=""
              context={{ fam: 'roi:offer-roi', sol: need.id, est: `${range} · ${people} pers. × ${hours} h · coût perdu ${eur(r.yearly)}/an · retour ${r.saved > 0 ? `${months(r.moMin)} à ${months(r.moMax)}` : 'n.c.'}` }}
              reassurance="Sans engagement. Réponse sous 24 h ouvrées."
            />
          </div>
          <p style={{ fontSize: 12, color: 'var(--ts-muted)', marginTop: 10 }}>Estimation indicative : budget issu du modèle de chiffrage publié, gains selon vos hypothèses. Pas un engagement de résultat.</p>
        </div>
      </div>
    </div>
  );
}
