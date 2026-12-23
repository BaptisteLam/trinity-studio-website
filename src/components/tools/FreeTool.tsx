import { ReactNode, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SEOHead from '@/components/SEOHead';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import LeadForm from '@/components/lead/LeadForm';
import type { LeadPrefill } from '@/lib/leadContext';

const ORIGIN = 'https://trinitystudio.fr';

export interface Faq { q: string; a: string }

export interface FreeToolShellProps {
  path: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string;
  crumb: string;
  h1: string;
  intro: string;
  children: ReactNode;
  formTitle: string;
  formText: string;
  prefill: LeadPrefill;
  faqs: Faq[];
  related: { to: string; label: string }[];
}

/** Gabarit commun des outils gratuits : données structurées (WebApplication + FAQPage), outil, formulaire préqualifié, FAQ. */
export const FreeToolShell = (p: FreeToolShellProps) => {
  const url = `${ORIGIN}${p.path}`;
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: p.h1,
      url,
      description: p.seoDescription,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      inLanguage: 'fr',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
      provider: { '@id': `${ORIGIN}/#organization` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: p.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ];
  return (
    <div className="min-h-screen">
      <SEOHead
        title={p.seoTitle}
        description={p.seoDescription}
        keywords={p.keywords}
        canonicalUrl={url}
        breadcrumbs={[{ name: 'Accueil', url: `${ORIGIN}/` }, { name: p.crumb, url }]}
        structuredData={schemas}
      />
      <Header />
      <main>
        <section className="py-16 lg:py-24 bg-gradient-to-br from-background via-background to-primary/5">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold mb-5" style={{ letterSpacing: '-0.02em', lineHeight: 1.1 }}>{p.h1}</h1>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">{p.intro}</p>
            {p.children}
          </div>
        </section>
        <section className="py-14">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
            <h2 className="text-2xl font-bold mb-2 text-center">{p.formTitle}</h2>
            <p className="text-muted-foreground text-center mb-6">{p.formText}</p>
            <LeadForm prefill={p.prefill} forceFr />
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              {p.related.map((r) => (
                <Button key={r.to} asChild variant="outline"><Link to={r.to}>{r.label} <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
              ))}
            </div>
          </div>
        </section>
        <section className="py-14 bg-gray-950/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
            <h2 className="text-2xl font-bold mb-6 text-center">Questions fréquentes</h2>
            <Accordion type="single" collapsible className="space-y-3">
              {p.faqs.map((f, i) => (
                <AccordionItem key={i} value={`f-${i}`} className="border border-border/60 rounded-xl px-5 bg-card/40">
                  <AccordionTrigger className="text-left font-semibold hover:no-underline">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed text-sm">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export interface Verdict { title: string; text: string }

/** Outil « cochez ce qui est vrai » : score immédiat, sans e-mail. */
export const Checklist = ({ questions, verdict, onScore, unit }: { questions: string[]; verdict: (score: number) => Verdict; onScore: (n: number) => void; unit: [string, string] }) => {
  const [checked, setChecked] = useStateArray(questions.length, onScore);
  const score = checked.filter(Boolean).length;
  const v = verdict(score);
  return (
    <>
      <div className="space-y-3">
        {questions.map((q, i) => (
          <label key={q} className={`flex items-start gap-3 border rounded-xl p-4 cursor-pointer transition-colors ${checked[i] ? 'border-primary/60 bg-primary/5' : 'border-border/60 bg-card/40'}`}>
            <input type="checkbox" checked={checked[i]} onChange={() => setChecked(i)} className="mt-1 h-4 w-4 accent-current" />
            <span className="text-sm leading-relaxed">{q}</span>
          </label>
        ))}
      </div>
      <div className="mt-8 border border-border/60 rounded-2xl p-6 bg-card/60" aria-live="polite">
        <p className="text-sm text-muted-foreground mb-1">{score} {score > 1 ? unit[1] : unit[0]} sur {questions.length}</p>
        <h2 className="text-2xl font-bold mb-2">{v.title}</h2>
        <p className="text-muted-foreground leading-relaxed">{v.text}</p>
      </div>
    </>
  );
};

function useStateArray(n: number, onScore: (s: number) => void): [boolean[], (i: number) => void] {
  const [a, setA] = useState<boolean[]>(() => Array.from({ length: n }, () => false));
  const toggle = (i: number) => {
    const next = a.map((x, k) => (k === i ? !x : x));
    setA(next);
    onScore(next.filter(Boolean).length);
  };
  return [a, toggle];
}

const nf = new Intl.NumberFormat('fr-FR');
export const eur = (n: number) => `${nf.format(Math.round(n))} €`;

/** Champ numérique d'un calculateur (valeur d'exemple à remplacer par la sienne). */
export const NumberField = ({ label, value, onChange, min = 0, max, step = 1, suffix, help }: { label: string; value: number; onChange: (v: number) => void; min?: number; max?: number; step?: number; suffix?: string; help?: string }) => (
  <label className="block">
    <span className="block text-sm font-medium mb-1">{label}</span>
    <span className="flex items-center gap-2">
      <input
        type="number"
        inputMode="decimal"
        value={Number.isFinite(value) ? value : ''}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(Math.min(max ?? Infinity, Math.max(min, Number(e.target.value) || 0)))}
        className="w-full rounded-lg border border-border/60 bg-card/60 px-3 py-2 text-base"
      />
      {suffix && <span className="text-sm text-muted-foreground whitespace-nowrap">{suffix}</span>}
    </span>
    {help && <span className="block text-xs text-muted-foreground mt-1">{help}</span>}
  </label>
);
