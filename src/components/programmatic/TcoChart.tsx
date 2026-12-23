/**
 * Coût cumulé sur N années : courbes SVG + tableau de données visible.
 * Le tableau est la source citable par les moteurs génératifs ; le graphique en est
 * l'illustration. Rendu identique serveur / client (aucun état).
 */
import { num } from '@/lib/programmatic/format';

interface Series {
  label: string;
  kind: 'custom' | 'saas';
  values: number[];
}

const W = 640;
const H = 260;
const PAD = { l: 64, r: 16, t: 16, b: 34 };

const COLORS = ['#0B5FFF', '#f97316', '#0ea5a4', '#a855f7', '#e11d48'];

export default function TcoChart({ years, series }: { years: number; series: Series[] }) {
  const max = Math.max(...series.flatMap((s) => s.values)) * 1.08 || 1;
  const x = (i: number) => PAD.l + ((W - PAD.l - PAD.r) * i) / Math.max(1, years - 1);
  const y = (v: number) => PAD.t + (H - PAD.t - PAD.b) * (1 - v / max);
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => Math.round((max * t) / 1000) * 1000);
  return (
    <figure style={{ margin: 0 }}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Coût cumulé sur plusieurs années : sur-mesure et licences SaaS" style={{ width: '100%', height: 'auto', display: 'block' }}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={PAD.l} x2={W - PAD.r} y1={y(t)} y2={y(t)} stroke="var(--ts-line)" strokeWidth={1} />
            <text x={PAD.l - 8} y={y(t) + 4} textAnchor="end" fontSize={11} fill="var(--ts-muted)">{num(t / 1000)} k€</text>
          </g>
        ))}
        {Array.from({ length: years }, (_, i) => (
          <text key={i} x={x(i)} y={H - 10} textAnchor="middle" fontSize={11} fill="var(--ts-muted)">Année {i + 1}</text>
        ))}
        {series.map((s, si) => (
          <g key={s.label}>
            <polyline
              fill="none"
              stroke={s.kind === 'custom' ? COLORS[0] : COLORS[(si % (COLORS.length - 1)) + 1]}
              strokeWidth={s.kind === 'custom' ? 3 : 2}
              strokeDasharray={s.kind === 'custom' ? undefined : '6 4'}
              points={s.values.map((v, i) => `${x(i)},${y(v)}`).join(' ')}
            />
            {s.values.map((v, i) => (
              <circle key={i} cx={x(i)} cy={y(v)} r={3.2} fill={s.kind === 'custom' ? COLORS[0] : COLORS[(si % (COLORS.length - 1)) + 1]} />
            ))}
          </g>
        ))}
      </svg>
      <figcaption style={{ marginTop: 12 }}>
        <div className="overflow-x-auto" style={{ borderRadius: 14, border: '1px solid var(--ts-line)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5, minWidth: 460 }}>
            <thead>
              <tr style={{ background: 'var(--ts-bg-2)' }}>
                <th scope="col" style={{ textAlign: 'left', padding: '10px 14px' }}>Coût cumulé</th>
                {Array.from({ length: years }, (_, i) => (
                  <th key={i} scope="col" style={{ textAlign: 'right', padding: '10px 14px' }}>Année {i + 1}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {series.map((s, si) => (
                <tr key={s.label} style={{ borderTop: '1px solid var(--ts-line)' }}>
                  <th scope="row" style={{ textAlign: 'left', padding: '10px 14px', fontWeight: 600, color: s.kind === 'custom' ? COLORS[0] : 'var(--ts-ink)' }}>
                    <span aria-hidden style={{ display: 'inline-block', width: 10, height: 10, borderRadius: 999, background: s.kind === 'custom' ? COLORS[0] : COLORS[(si % (COLORS.length - 1)) + 1], marginRight: 8 }} />
                    {s.label}
                  </th>
                  {s.values.map((v, i) => (
                    <td key={i} style={{ textAlign: 'right', padding: '10px 14px', color: 'var(--ts-ink-2)', whiteSpace: 'nowrap' }}>{num(v)}&nbsp;€</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </figcaption>
    </figure>
  );
}
