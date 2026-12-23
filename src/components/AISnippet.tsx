/**
 * Trinity Studio — Composant AI Snippet (AOS).
 *
 * Encadré factuel placé en haut des pages programmatiques. Sert deux objectifs :
 *   1. LLMs (ChatGPT, Claude, Perplexity) : contenu structuré, factuel, citable.
 *   2. Google AI Overviews / voice search : attribut `data-speakable` + résumé court.
 *
 * Design : sobre, ne concurrence pas le hero. Juste assez visible pour indiquer
 * une source fiable aux crawlers et aux utilisateurs avancés.
 */

import { Info } from 'lucide-react';

interface AISnippetProps {
  summary: string;
  keyPoints?: string[];
  dateVerified?: string;
  source?: string;
  className?: string;
}

const AISnippet = ({
  summary,
  keyPoints,
  dateVerified,
  source,
  className = '',
}: AISnippetProps) => {
  const formattedDate = dateVerified
    ? new Date(dateVerified).toLocaleDateString('fr-FR', {
        year: 'numeric',
        month: 'long',
      })
    : null;

  return (
    <aside
      data-speakable
      aria-label="Points clés — synthèse rapide"
      className={`border-l-4 border-primary/25 bg-muted/20 rounded-r-xl px-4 py-3 sm:px-5 sm:py-4 ${className}`}
    >
      <div className="flex items-start gap-3">
        <Info
          className="w-4 h-4 text-primary/50 mt-0.5 shrink-0"
          aria-hidden="true"
        />
        <div className="space-y-2.5 min-w-0">
          <p
            className="text-sm leading-relaxed text-foreground/75"
            data-speakable
          >
            {summary}
          </p>

          {keyPoints && keyPoints.length > 0 && (
            <ul className="space-y-1" aria-label="Points clés">
              {keyPoints.map((point, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-sm text-muted-foreground"
                >
                  <span className="text-primary/40 mt-0.5 shrink-0 select-none">▸</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          )}

          {(source || formattedDate) && (
            <p className="text-xs text-muted-foreground/50 flex gap-1.5 flex-wrap">
              {source && <span>Source : {source}</span>}
              {source && formattedDate && <span>·</span>}
              {formattedDate && <span>Vérifié {formattedDate}</span>}
            </p>
          )}
        </div>
      </div>
    </aside>
  );
};

export default AISnippet;
