/**
 * Rendu des blocs d'une PageContent. 100 % rendu côté serveur : tout le contenu utile
 * (réponses, tableaux, FAQ, données des graphiques) est présent dans le HTML brut, lisible
 * par les robots des moteurs génératifs qui n'exécutent pas le JavaScript. Seuls
 * l'estimateur et le générateur de cahier des charges ajoutent de l'interactivité.
 */
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight, Info, Lightbulb } from 'lucide-react';
import type { Block } from '@/lib/programmatic/pageTypes';
import TcoChart from './TcoChart';
import Estimator from './Estimator';
import SpecBuilder from './SpecBuilder';
import ProjectFinder from './ProjectFinder';
import ProjectQuiz from './ProjectQuiz';
import ProjectRoi from './ProjectRoi';

const ink = 'var(--ts-ink)';
const ink2 = 'var(--ts-ink-2)';

const H2 = ({ children, id }: { children: React.ReactNode; id?: string }) => (
  <h2 id={id} style={{ fontSize: 'clamp(22px, 3vw, 30px)', fontWeight: 600, letterSpacing: '-0.02em', color: ink, marginBottom: 16, lineHeight: 1.2 }}>
    {children}
  </h2>
);

const Section = ({ children, tint = false }: { children: React.ReactNode; tint?: boolean }) => (
  <section className="py-8 lg:py-10" style={tint ? { background: 'linear-gradient(180deg, transparent, var(--ts-bg-2))' } : undefined}>
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl">{children}</div>
    </div>
  </section>
);

/** Lien interne géré par le routeur ; les fichiers (jeu de données, texte brut) restent de simples liens. */
const isInternal = (href: string) => href.startsWith('/') && !/\.(json|csv|txt|xml|xlsx)$/.test(href);

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case 'facts':
      return (
        <Section tint>
          <div className="ts-glass-soft" style={{ borderRadius: 20, padding: '24px 26px' }}>
            <H2>{block.title}</H2>
            <dl className="grid grid-cols-1 sm:grid-cols-[minmax(0,240px)_1fr] gap-x-6 gap-y-3" style={{ margin: 0 }}>
              {block.rows.map(([k, v]) => (
                <div key={k} className="contents">
                  <dt style={{ fontSize: 14, fontWeight: 600, color: ink }}>{k}</dt>
                  <dd style={{ fontSize: 15, color: ink2, lineHeight: 1.6, margin: 0 }}>{v}</dd>
                </div>
              ))}
            </dl>
            {block.note && <p style={{ fontSize: 13, color: 'var(--ts-muted)', marginTop: 14, lineHeight: 1.6 }}>{block.note}</p>}
          </div>
        </Section>
      );
    case 'prose':
      return (
        <Section>
          {block.title && <H2>{block.title}</H2>}
          <div className="space-y-4">
            {block.paragraphs.map((p, i) => (
              <p key={i} style={{ fontSize: 16, color: ink2, lineHeight: 1.75 }}>{p}</p>
            ))}
          </div>
        </Section>
      );
    case 'list':
      return (
        <Section>
          {block.title && <H2>{block.title}</H2>}
          {block.intro && <p style={{ fontSize: 16, color: ink2, lineHeight: 1.7, marginBottom: 12 }}>{block.intro}</p>}
          {block.ordered ? (
            <ol className="space-y-3 pl-5 list-decimal">{block.items.map((t, i) => <li key={i} style={{ fontSize: 16, color: ink2, lineHeight: 1.7 }}>{t}</li>)}</ol>
          ) : (
            <ul className="space-y-3 pl-5 list-disc">{block.items.map((t, i) => <li key={i} style={{ fontSize: 16, color: ink2, lineHeight: 1.7 }}>{t}</li>)}</ul>
          )}
        </Section>
      );
    case 'cards':
      return (
        <Section>
          {block.title && <H2>{block.title}</H2>}
          {block.intro && <p style={{ fontSize: 16, color: ink2, marginBottom: 12 }}>{block.intro}</p>}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {block.items.map((c, i) => (
              <article key={i} className="ts-glass-soft" style={{ borderRadius: 18, padding: '20px 22px' }}>
                <h3 style={{ fontSize: 17, fontWeight: 600, color: ink, marginBottom: 8, letterSpacing: '-0.01em' }}>{c.title}</h3>
                <p style={{ fontSize: 15, color: ink2, lineHeight: 1.65 }}>{c.text}</p>
              </article>
            ))}
          </div>
        </Section>
      );
    case 'table':
      return (
        <Section>
          {block.title && <H2>{block.title}</H2>}
          <div className="overflow-x-auto" style={{ borderRadius: 16, border: '1px solid var(--ts-line)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14.5, minWidth: 520 }}>
              {block.caption && <caption style={{ textAlign: 'left', padding: '12px 16px', color: 'var(--ts-muted)', fontSize: 13 }}>{block.caption}</caption>}
              <thead>
                <tr style={{ background: 'var(--ts-bg-2)' }}>
                  {block.head.map((h) => (
                    <th key={h} scope="col" style={{ textAlign: 'left', padding: '12px 16px', fontWeight: 600, color: ink }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((r, i) => (
                  <tr key={i} style={{ borderTop: '1px solid var(--ts-line)' }}>
                    {r.map((cell, j) => (
                      <td key={j} style={{ padding: '12px 16px', color: j === 0 ? ink : ink2, verticalAlign: 'top', lineHeight: 1.55 }}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.note && <p style={{ fontSize: 13, color: 'var(--ts-muted)', marginTop: 10, lineHeight: 1.6 }}>{block.note}</p>}
        </Section>
      );
    case 'steps':
      return (
        <Section tint>
          <H2>{block.title}</H2>
          {block.intro && <p style={{ fontSize: 16, color: ink2, marginBottom: 12 }}>{block.intro}</p>}
          <ol className="space-y-4" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {block.steps.map((s, i) => (
              <li key={i} className="flex gap-4">
                <span aria-hidden style={{ flex: '0 0 34px', height: 34, borderRadius: '50%', background: 'linear-gradient(135deg,#0B5FFF,#22D3EE)', color: '#fff', fontWeight: 700, display: 'grid', placeItems: 'center', fontSize: 14 }}>{i + 1}</span>
                <div>
                  <h3 style={{ fontSize: 17, fontWeight: 600, color: ink, marginBottom: 4 }}>{s.title}</h3>
                  <p style={{ fontSize: 15, color: ink2, lineHeight: 1.7 }}>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>
      );
    case 'compare':
      return (
        <Section tint>
          <H2>{block.title}</H2>
          <div className="overflow-x-auto" style={{ borderRadius: 16, border: '1px solid var(--ts-line)', background: 'var(--ts-bg)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14.5, minWidth: 560 }}>
              <thead>
                <tr style={{ background: 'var(--ts-bg-2)' }}>
                  <th scope="col" style={{ textAlign: 'left', padding: '12px 16px', color: ink }}>Critère</th>
                  <th scope="col" style={{ textAlign: 'left', padding: '12px 16px', color: 'var(--ts-ink-2)' }}>{block.left}</th>
                  <th scope="col" style={{ textAlign: 'left', padding: '12px 16px', color: 'var(--ts-blue)' }}>{block.right}</th>
                </tr>
              </thead>
              <tbody>
                {block.rows.map((r, i) => (
                  <tr key={i} style={{ borderTop: '1px solid var(--ts-line)' }}>
                    <th scope="row" style={{ textAlign: 'left', padding: '12px 16px', color: ink, fontWeight: 600, verticalAlign: 'top' }}>{r.criterion}</th>
                    <td style={{ padding: '12px 16px', color: ink2, verticalAlign: 'top', lineHeight: 1.55 }}>{r.left}</td>
                    <td style={{ padding: '12px 16px', color: ink2, verticalAlign: 'top', lineHeight: 1.55 }}>{r.right}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.note && <p style={{ fontSize: 13, color: 'var(--ts-muted)', marginTop: 10 }}>{block.note}</p>}
        </Section>
      );
    case 'tco':
      return (
        <Section>
          <H2>{block.title}</H2>
          {block.intro && <p style={{ fontSize: 16, color: ink2, marginBottom: 12 }}>{block.intro}</p>}
          <TcoChart years={block.years} series={block.series} />
          {block.note && <p style={{ fontSize: 13, color: 'var(--ts-muted)', marginTop: 10, lineHeight: 1.6 }}>{block.note}</p>}
        </Section>
      );
    case 'estimator':
      return (
        <Section tint>
          <H2>{block.title}</H2>
          {block.intro && <p style={{ fontSize: 16, color: ink2, marginBottom: 12 }}>{block.intro}</p>}
          <Estimator params={block.params} />
        </Section>
      );
    case 'finder':
      return (
        <Section tint>
          <H2>{block.title}</H2>
          {block.intro && <p style={{ fontSize: 16, color: ink2, marginBottom: 12 }}>{block.intro}</p>}
          <ProjectFinder block={block} />
        </Section>
      );
    case 'roi':
      return (
        <Section tint>
          <H2>{block.title}</H2>
          {block.intro && <p style={{ fontSize: 16, color: ink2, marginBottom: 12 }}>{block.intro}</p>}
          <ProjectRoi block={block} />
        </Section>
      );
    case 'quiz':
      return (
        <Section tint>
          <H2>{block.title}</H2>
          {block.intro && <p style={{ fontSize: 16, color: ink2, marginBottom: 12 }}>{block.intro}</p>}
          <ProjectQuiz block={block} />
        </Section>
      );
    case 'specbuilder':
      return (
        <Section tint>
          <H2>{block.title}</H2>
          {block.intro && <p style={{ fontSize: 16, color: ink2, marginBottom: 12 }}>{block.intro}</p>}
          <SpecBuilder block={block} />
        </Section>
      );
    case 'faq':
      return (
        <Section>
          <H2>{block.title ?? 'Questions fréquentes'}</H2>
          <div className="space-y-3">
            {block.items.map((f, i) => (
              <details key={i} className="ts-glass-soft" style={{ borderRadius: 16, padding: '4px 20px' }}>
                <summary style={{ cursor: 'pointer', padding: '14px 0', fontSize: 16, fontWeight: 600, color: ink, listStyle: 'none' }}>{f.q}</summary>
                <p style={{ fontSize: 15, color: ink2, lineHeight: 1.75, paddingBottom: 16 }}>{f.a}</p>
              </details>
            ))}
          </div>
        </Section>
      );
    case 'links':
      return (
        <Section>
          <H2>{block.title}</H2>
          {block.intro && <p style={{ fontSize: 16, color: ink2, marginBottom: 12 }}>{block.intro}</p>}
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {block.items.map((l) => (
              <li key={l.href + l.label}>
                {isInternal(l.href) ? (
                  <Link to={l.href} className="inline-flex items-center gap-1.5" style={{ fontSize: 15, color: 'var(--ts-blue)', fontWeight: 500, padding: '4px 0' }}>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden />{l.label}
                  </Link>
                ) : (
                  <a href={l.href} rel="noopener" style={{ fontSize: 15, color: 'var(--ts-blue)', fontWeight: 500 }}>{l.label}</a>
                )}
              </li>
            ))}
          </ul>
        </Section>
      );
    case 'callout': {
      const Icon = block.tone === 'warn' ? AlertTriangle : block.tone === 'tip' ? Lightbulb : Info;
      return (
        <Section>
          <aside className="ts-glass-soft flex gap-3" style={{ borderRadius: 16, padding: '18px 20px' }} role="note">
            <Icon className="w-5 h-5 shrink-0" style={{ color: block.tone === 'warn' ? '#d97706' : 'var(--ts-blue)', marginTop: 2 }} aria-hidden />
            <div>
              {block.title && <p style={{ fontWeight: 600, color: ink, marginBottom: 4 }}>{block.title}</p>}
              <p style={{ fontSize: 15, color: ink2, lineHeight: 1.7 }}>{block.text}</p>
            </div>
          </aside>
        </Section>
      );
    }
    case 'method':
      return (
        <Section>
          <div style={{ borderTop: '1px solid var(--ts-line)', paddingTop: 20 }}>
            <h2 style={{ fontSize: 18, fontWeight: 600, color: ink, marginBottom: 10 }}>{block.title}</h2>
            <div className="space-y-2">
              {block.paragraphs.map((p, i) => (
                <p key={i} style={{ fontSize: 14, color: 'var(--ts-muted)', lineHeight: 1.7 }}>{p}</p>
              ))}
            </div>
          </div>
        </Section>
      );
    default:
      return null;
  }
}

export default function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => (
        <BlockView key={`${b.type}-${i}`} block={b} />
      ))}
    </>
  );
}
