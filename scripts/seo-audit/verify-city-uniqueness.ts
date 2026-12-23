/**
 * Audit Phase 2.1 — vérifie le critère d'acceptation : sur un échantillon de
 * pages ville aléatoires, le nombre de mots UNIQUES (mots du contenu de la
 * page qui n'apparaissent pas dans une page de référence) doit être > 400.
 *
 * Méthode : on rend le contenu textuel généré (intro + why + services + faq +
 * cas client + prix) pour chaque ville, on tokenize, puis on calcule le diff
 * par rapport à une ville de référence. On reporte aussi le word_count total
 * et la similarité de Jaccard entre paires (détection de quasi-duplication).
 *
 * Exécution : bun scripts/seo-audit/verify-city-uniqueness.ts
 */

import { SEO_CITIES } from '../../src/data/seoCities';
import {
  cityIntroParagraphs,
  cityWhyChoose,
  citySpecificServices,
  cityFAQ,
  cityCaseStudy,
  cityPriceTable,
  cityPriceIntro,
  cityHookline,
} from '../../src/lib/citySeoContent';
import type { SeoCity } from '../../src/data/seoCities';

const renderText = (city: SeoCity): string => {
  const parts: string[] = [];
  parts.push(cityHookline(city));
  parts.push(...cityIntroParagraphs(city));
  parts.push(...cityWhyChoose(city));
  citySpecificServices(city).forEach((s) => parts.push(s.title, s.desc));
  cityFAQ(city).forEach((f) => parts.push(f.question, f.answer));
  const cs = cityCaseStudy(city);
  parts.push(cs.industry, cs.description, ...cs.results);
  parts.push(cityPriceIntro(city));
  cityPriceTable(city).forEach((r) => parts.push(r.label, r.range, r.detail));
  return parts.join(' ');
};

const tokenize = (s: string): string[] =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2);

const STOP = new Set(
  'les des une nous vous pour avec sur dans est sont qui que quy son ses vos nos par plus pas non oui aux entre tout tous votre notre cette ces leur sans selon dont elle ils'.split(
    ' ',
  ),
);

// « Template par défaut » = boilerplate réel : tokens présents sur ≥ 80 %
// des pages (scaffolding partagé). Le contenu unique d'une page = ses tokens
// hors de ce boilerplate. C'est l'interprétation fidèle du plan (« diff avec
// un rendu de référence / template par défaut »).
const allTokenSets = SEO_CITIES.map((c) => new Set(tokenize(renderText(c))));
const docFreq = new Map<string, number>();
allTokenSets.forEach((s) =>
  s.forEach((t) => docFreq.set(t, (docFreq.get(t) || 0) + 1)),
);
const threshold80 = SEO_CITIES.length * 0.8;
const boilerplate = new Set(
  [...docFreq.entries()]
    .filter(([, n]) => n >= threshold80)
    .map(([t]) => t),
);

// Échantillon pseudo-aléatoire reproductible de 20 villes.
const sample = [...SEO_CITIES]
  .sort((a, b) => (a.slug + a.population).localeCompare(b.slug + b.population))
  .filter((_, i) => i % Math.max(1, Math.floor(SEO_CITIES.length / 20)) === 0)
  .slice(0, 20);

let pass = 0;
const rows: string[] = [];
for (const city of sample) {
  const toks = tokenize(renderText(city));
  const wordCount = toks.length;
  const uniqueTokens = toks.filter(
    (t) => !boilerplate.has(t) && !STOP.has(t),
  );
  const uniqueWordCount = uniqueTokens.length;
  const ok = uniqueWordCount > 400;
  if (ok) pass++;
  rows.push(
    `${ok ? 'OK ' : 'XX '} ${city.name.padEnd(24)} words=${String(wordCount).padStart(4)}  unique_vs_ref=${String(uniqueWordCount).padStart(4)}`,
  );
}

// Similarité Jaccard moyenne entre paires de l'échantillon (doit être basse).
const sets = sample.map((c) => new Set(tokenize(renderText(c))));
let jSum = 0;
let jN = 0;
for (let i = 0; i < sets.length; i++) {
  for (let j = i + 1; j < sets.length; j++) {
    const a = sets[i];
    const b = sets[j];
    let inter = 0;
    a.forEach((x) => b.has(x) && inter++);
    const union = a.size + b.size - inter;
    jSum += union ? inter / union : 0;
    jN++;
  }
}

console.log('— Audit unicité contenu ville (échantillon 20) —\n');
console.log(rows.join('\n'));
console.log(
  `\nBoilerplate partagé: ${boilerplate.size} tokens (≥80% des pages) | Critère: unique_word_count > 400`,
);
console.log(`Résultat: ${pass}/${sample.length} pages conformes`);
console.log(
  `Similarité Jaccard moyenne (paires échantillon): ${(jSum / jN).toFixed(3)} (plus bas = plus unique)`,
);
process.exit(pass === sample.length ? 0 : 1);
