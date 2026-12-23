/**
 * Générateur de cahier des charges : cochez les modules, le document se construit sous
 * vos yeux (copie, téléchargement) et peut être envoyé pour chiffrage. Rendu serveur avec
 * tous les modules cochés : le modèle complet est présent dans le HTML.
 */
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Copy, Download } from 'lucide-react';
import type { Block } from '@/lib/programmatic/pageTypes';
import { buildContactHref } from '@/lib/leadContext';
import { trackEvent } from '@/lib/analytics';
import { usePageLead } from './leadContext';

type SpecBlock = Extract<Block, { type: 'specbuilder' }>;

function makeSpec(b: SpecBlock, selected: Set<string>): string {
  const mods = b.modules.filter((m) => selected.has(m.name));
  const days = mods.reduce((n, m) => n + m.days, 0);
  const L: string[] = [];
  L.push(`# Cahier des charges — ${b.solutionName}${b.industryName ? ` (${b.industryName})` : ''}`);
  L.push('', '## 1. Contexte et objectifs', '- Situation actuelle et irritants : à compléter', '- Objectif mesurable : à compléter');
  L.push('', '## 2. Utilisateurs et rôles', '- Profils utilisateurs, droits, volumes : à compléter');
  L.push('', '## 3. Périmètre fonctionnel');
  for (const m of mods) L.push(`- **${m.name}** — ${m.desc} (≈ ${m.days} j-h)`);
  if (!mods.length) L.push('- (aucun module sélectionné)');
  if (b.entities.length) L.push('', '### Objets métier à modéliser', ...b.entities.map((e) => `- ${e}`));
  L.push('', '## 4. Données et intégrations');
  if (b.integrations.length) L.push(...b.integrations.map((i) => `- ${i} : sens des flux, fréquence, propriétaire de la donnée`));
  else L.push('- Systèmes existants (ERP, annuaire, messagerie) : à compléter');
  L.push('', '## 5. Contraintes et conformité');
  if (b.compliance.length) L.push(...b.compliance.map((c) => `- ${c}`));
  L.push('- Hébergement, RGPD, sauvegardes, journalisation, niveaux de service : à compléter');
  L.push('', '## 6. Planning', `- Délai indicatif : ${b.weeks}`, '- Première version utilisable avant la moitié du planning ; point de pilotage hebdomadaire');
  L.push('', '## 7. Budget et contrat', `- Budget indicatif : ${b.budget} (effort sélectionné : ≈ ${days} jours-homme)`, '- Exiger : code source livré, réversibilité, devis par lot');
  L.push('', '## 8. Critères de sélection du prestataire', '- Références comparables, qualité du cadrage, transparence du chiffrage, sécurité, transfert de compétences');
  return L.join('\n');
}

export default function SpecBuilder({ block }: { block: SpecBlock }) {
  const lead = usePageLead();
  const [selected, setSelected] = useState<Set<string>>(() => new Set(block.modules.map((m) => m.name)));
  const [copied, setCopied] = useState(false);
  const spec = useMemo(() => makeSpec(block, selected), [block, selected]);
  const days = block.modules.filter((m) => selected.has(m.name)).reduce((n, m) => n + m.days, 0);

  const toggle = (name: string) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(spec);
      setCopied(true);
      trackEvent('spec_copy', { solution: lead.solution });
      window.setTimeout(() => setCopied(false), 2000);
    } catch { /* presse-papiers indisponible */ }
  };
  const download = () => {
    const url = URL.createObjectURL(new Blob([spec], { type: 'text/markdown;charset=utf-8' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cahier-des-charges.md';
    a.click();
    URL.revokeObjectURL(url);
    trackEvent('spec_download', { solution: lead.solution, family: lead.family });
  };
  const href = buildContactHref({ solution: lead.solution, industry: lead.industry, family: `spec:${lead.family}`, estimate: block.budget });

  return (
    <div className="ts-glass" style={{ borderRadius: 24, padding: 24 }}>
      <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-6">
        <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
          <legend style={{ fontSize: 14, fontWeight: 600, color: 'var(--ts-ink)', marginBottom: 10 }}>Modules à cadrer ({days} j-h)</legend>
          <div className="flex flex-col gap-2">
            {block.modules.map((m) => (
              <label key={m.name} className="flex gap-3 items-start" style={{ fontSize: 14.5, color: 'var(--ts-ink-2)', cursor: 'pointer', lineHeight: 1.5 }}>
                <input type="checkbox" checked={selected.has(m.name)} onChange={() => toggle(m.name)} style={{ marginTop: 4 }} />
                <span><strong style={{ color: 'var(--ts-ink)' }}>{m.name}</strong> — {m.desc}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div>
          <pre aria-label="Cahier des charges généré" style={{ whiteSpace: 'pre-wrap', fontSize: 12.5, lineHeight: 1.6, maxHeight: 360, overflow: 'auto', padding: 16, borderRadius: 14, background: 'var(--ts-bg-2)', border: '1px solid var(--ts-line)', color: 'var(--ts-ink-2)', fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' }}>{spec}</pre>
          <div className="flex flex-wrap gap-2 mt-3">
            <button type="button" onClick={copy} className="ts-btn ts-btn-ghost" style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}><Copy className="w-3.5 h-3.5" />{copied ? 'Copié' : 'Copier'}</button>
            <button type="button" onClick={download} className="ts-btn ts-btn-ghost" style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}><Download className="w-3.5 h-3.5" />Télécharger (.md)</button>
            <Link to={href} className="ts-btn ts-btn-primary" style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>Envoyer pour chiffrage <ArrowRight className="w-3.5 h-3.5" /></Link>
          </div>
        </div>
      </div>
    </div>
  );
}
