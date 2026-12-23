/**
 * Diagnostic en six questions (« une application web sur-mesure est-elle pertinente pour vous ? »).
 * Le score ne promet rien : il oriente vers un outil du marché quand c'est le bon choix, vers un cadrage
 * quand le sur-mesure se justifie. Les réponses sont transmises avec la demande (QuickLeadForm).
 */
import { useMemo, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import type { Block } from '@/lib/programmatic/pageTypes';
import { trackEvent } from '@/lib/analytics';
import QuickLeadForm from '@/components/lead/QuickLeadForm';

type QuizBlock = Extract<Block, { type: 'quiz' }>;

const chip = (on: boolean): React.CSSProperties => ({
  textAlign: 'left', padding: '12px 14px', borderRadius: 12, fontSize: 15, cursor: 'pointer', lineHeight: 1.35, width: '100%',
  border: on ? '2px solid var(--ts-blue)' : '1px solid var(--ts-line)',
  background: on ? 'rgba(11,95,255,0.08)' : 'transparent', color: 'var(--ts-ink)', fontWeight: on ? 600 : 400,
});

export default function ProjectQuiz({ block }: { block: QuizBlock }) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const total = block.questions.length;
  const step = block.questions.findIndex((q) => answers[q.id] === undefined);
  const done = step === -1;
  const max = useMemo(() => block.questions.reduce((n, q) => n + Math.max(...q.options.map((o) => o.points)), 0), [block]);
  const score = useMemo(() => block.questions.reduce((n, q) => n + (block.questions.length && answers[q.id] !== undefined ? q.options[answers[q.id]].points : 0), 0), [block, answers]);
  const tier = [...block.tiers].sort((a, b) => b.min - a.min).find((t) => score >= t.min) ?? block.tiers[0];

  const pick = (qid: string, idx: number) => {
    setAnswers((a) => ({ ...a, [qid]: idx }));
    trackEvent('quiz_answer', { question: qid, option: idx });
    if (Object.keys(answers).length + 1 === total) trackEvent('quiz_complete', { score });
  };
  const back = () => {
    const last = [...block.questions].reverse().find((q) => answers[q.id] !== undefined);
    if (!last) return;
    setAnswers((a) => { const n = { ...a }; delete n[last.id]; return n; });
  };
  const summary = block.questions.map((q) => `${q.id}=${answers[q.id] !== undefined ? q.options[answers[q.id]].label : '-'}`).join(' | ');

  return (
    <div className="ts-glass" style={{ borderRadius: 24, padding: '26px 26px 24px' }}>
      {!done ? (
        <div>
          <p aria-live="polite" style={{ fontSize: 13, color: 'var(--ts-muted)', margin: '0 0 6px' }}>Question {step + 1} sur {total}</p>
          <div role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={step} style={{ height: 6, borderRadius: 999, background: 'var(--ts-line)', marginBottom: 18 }}>
            <div style={{ width: `${(step / total) * 100}%`, height: '100%', borderRadius: 999, background: 'var(--ts-blue)', transition: 'width .2s' }} />
          </div>
          <p style={{ fontSize: 18, fontWeight: 600, color: 'var(--ts-ink)', margin: '0 0 14px' }}>{block.questions[step].text}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {block.questions[step].options.map((o, i) => (
              <button key={o.label} type="button" style={chip(false)} onClick={() => pick(block.questions[step].id, i)}>{o.label}</button>
            ))}
          </div>
          {step > 0 && (
            <button type="button" onClick={back} className="inline-flex items-center gap-1.5" style={{ marginTop: 16, fontSize: 14, color: 'var(--ts-muted)', background: 'none', border: 0, cursor: 'pointer' }}>
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden /> Question précédente
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-8">
          <div>
            <p style={{ fontSize: 13, color: 'var(--ts-muted)', margin: '0 0 4px' }}>Votre résultat : {score} sur {max}</p>
            <p aria-live="polite" style={{ fontSize: 'clamp(22px, 3.4vw, 30px)', fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--ts-ink)', margin: '0 0 10px', lineHeight: 1.2 }}>{tier.title}</p>
            <p style={{ fontSize: 15.5, color: 'var(--ts-ink-2)', lineHeight: 1.65, margin: '0 0 12px' }}>{tier.text}</p>
            <p style={{ fontSize: 15, color: 'var(--ts-ink)', fontWeight: 600, margin: '0 0 14px' }}>{tier.next}</p>
            <button type="button" onClick={() => setAnswers({})} style={{ fontSize: 14, color: 'var(--ts-blue)', background: 'none', border: 0, cursor: 'pointer', padding: 0 }}>Refaire le diagnostic</button>
          </div>
          <div style={{ borderRadius: 16, padding: '16px 16px 14px', background: 'linear-gradient(135deg, #0B5FFF 0%, #1E7BFF 55%, #22D3EE 100%)', alignSelf: 'start' }}>
            <p style={{ fontSize: 15.5, fontWeight: 600, color: '#fff', margin: '0 0 10px', lineHeight: 1.35 }}>Recevez un avis franc du fondateur sur votre cas</p>
            <QuickLeadForm
              tone="dark"
              placement="diagnostic"
              value={score >= 5 ? 10000 : 3000}
              submitLabel="Recevoir mon avis sous 24 h"
              messageLabel="Votre besoin en une phrase (facultatif)"
              context={{ fam: 'quiz:offer-quiz', est: `score ${score}/${max} · ${tier.title} · ${summary}` }}
              reassurance="Sans engagement. Réponse du fondateur sous 24 h ouvrées."
            />
          </div>
        </div>
      )}
    </div>
  );
}
