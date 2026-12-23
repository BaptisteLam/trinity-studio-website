/**
 * Bibliothèque commune des builders : assemblage d'une page, titres/descriptions
 * calibrés pour la SERP, données structurées schema.org, blocs GEO réutilisables.
 */
import type { Block, Crumb, LeadContext, PageContent } from './pageTypes';
import { DATASET_CSV, DATASET_JSON, SITE, UPDATED, UPDATED_LABEL } from './format';

const BRAND = ' | Trinity Studio';

/** Coupe proprement à un mot près sous `max` caractères. */
export function clip(s: string, max: number): string {
  if (s.length <= max) return s;
  const cut = s.slice(0, max - 1);
  const k = cut.lastIndexOf(' ');
  return `${(k > max * 0.6 ? cut.slice(0, k) : cut).replace(/[\s,;:–-]+$/, '')}…`;
}

/** Titre ≤ 60 caractères : ajoute la marque seulement si elle tient. */
export function fitTitle(main: string): string {
  return main.length + BRAND.length <= 60 ? main + BRAND : clip(main, 60 - BRAND.length) + BRAND;
}

/**
 * Titre SERP sans troncature : premier candidat qui tient avec la marque (≤ 60),
 * sinon premier candidat qui tient seul (Google affiche déjà le nom du site),
 * en dernier recours le plus court coupé proprement. Ordonner du plus riche au plus court.
 */
export function bestTitle(...cands: string[]): string {
  for (const c of cands) if (c.length + BRAND.length <= 60) return c + BRAND;
  for (const c of cands) if (c.length <= 60) return c;
  // Dernier recours : coupe au mot, sans « … », en retirant les mots-outils pendants (« de », « et », « & »…).
  const last = cands[cands.length - 1];
  const cut = last.slice(0, 60);
  const base = last.length <= 60 || last[60] === ' ' ? cut : cut.slice(0, Math.max(cut.lastIndexOf(' '), 1));
  return base.replace(/(?:\s+(?:de|des|du|d['’]|la|le|les|l['’]|et|&|pour|en|au|aux|sur))+$/i, '').replace(/[\s,;:–(-]+$/, '');
}
/** Coupe une phrase à sa dernière proposition (virgule, deux-points…) qui tient dans `room` caractères. */
function clauseCut(x: string, room: number): string | null {
  const head = x.slice(0, room);
  const k = Math.max(head.lastIndexOf(', '), head.lastIndexOf(' : '), head.lastIndexOf(' ; '), head.lastIndexOf(' – '), head.lastIndexOf(' ('));
  if (k < 25) return null;
  return `${head.slice(0, k).trim().replace(/[.,;:–-]+$/, '')}.`;
}

/**
 * Description ≤ 158 caractères sans phrase coupée : on garde les phrases entières qui
 * tiennent ; la première qui dépasse est raccourcie à sa dernière proposition (virgule,
 * deux-points…) et terminée par un point ; en dernier recours, coupure au mot.
 */
export function fitDesc(raw: string): string {
  const s = raw.replace(/\s+/g, ' ').trim();
  if (s.length <= 158) return s;
  // Coupe aux fins de phrase uniquement (point suivi d'une espace) : « Node.js », « 3.5 » restent entiers.
  const sentences = s.split(/(?<=[.!?])\s+/);
  let out = '';
  for (const x of sentences) {
    const next = out ? `${out} ${x}` : x;
    if (next.length <= 158) { out = next; continue; }
    const part = clauseCut(x, 158 - (out ? out.length + 1 : 0));
    if (part && (out ? out.length + 1 + part.length : part.length) >= 70) out = out ? `${out} ${part}` : part;
    break;
  }
  return out.length >= 50 ? out : clip(s, 158);
}

/** Première description qui tient en 158 caractères (du plus riche au plus court), sinon la dernière raccourcie. */
export function bestDesc(...cands: string[]): string {
  for (const c of cands) if (c.length <= 158) return c;
  return fitDesc(cands[cands.length - 1]);
}

/* ─────────────────────────  données structurées  ─────────────────────────── */

const ORG_REF = { '@id': `${SITE}/#organization` };
const AUTHOR = {
  '@type': 'Person',
  '@id': `${SITE}/#founder`,
  name: 'Baptiste Lamidey',
  jobTitle: 'Fondateur & Lead Developer',
  url: `${SITE}/about`,
};

const abs = (p: string) => (p.startsWith('http') ? p : `${SITE}${p}`);

/** Jeu de données ouvert des prix : éligible à Google Dataset Search et repris par les assistants IA. */
export function datasetSchema(): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: 'Prix d’une application web sur-mesure en France : fourchettes 2026 par solution et taille d’entreprise',
    description:
      'Estimations indicatives de budget (euros hors taxes), de délai et de maintenance annuelle pour 22 types d’applications web sur-mesure destinés aux PME et ETI françaises, par taille d’entreprise. Le modèle de chiffrage et ses hypothèses sont publiés ; ce ne sont ni des devis ni des statistiques de marché.',
    url: `${SITE}/cout`,
    license: 'https://creativecommons.org/licenses/by/4.0/',
    isAccessibleForFree: true,
    inLanguage: 'fr',
    creator: AUTHOR,
    publisher: ORG_REF,
    dateModified: UPDATED,
    temporalCoverage: '2026',
    spatialCoverage: { '@type': 'Country', name: 'France' },
    keywords: ['prix application web sur-mesure', 'coût développement application métier', 'budget CRM sur-mesure', 'prix intranet', 'TCO outil PME'],
    variableMeasured: ['Budget de développement (EUR HT)', 'Délai de réalisation (semaines)', 'Maintenance annuelle (EUR HT)'],
    distribution: [
      { '@type': 'DataDownload', encodingFormat: 'application/json', contentUrl: `${SITE}${DATASET_JSON}` },
      { '@type': 'DataDownload', encodingFormat: 'text/csv', contentUrl: `${SITE}${DATASET_CSV}` },
    ],
  };
}

export function breadcrumbSchema(crumbs: Crumb[]): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.url) })),
  };
}

export function faqSchema(items: { q: string; a: string }[]): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function articleSchema(o: { url: string; headline: string; description: string; about?: string[] }): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${o.url}#article`,
    mainEntityOfPage: o.url,
    headline: o.headline,
    description: o.description,
    inLanguage: 'fr-FR',
    datePublished: '2026-09-30',
    dateModified: UPDATED,
    author: AUTHOR,
    publisher: ORG_REF,
    ...(o.about?.length ? { about: o.about.map((name) => ({ '@type': 'Thing', name })) } : {}),
  };
}

export function serviceSchema(o: { url: string; name: string; description: string; areaServed?: string; priceRange?: string }): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${o.url}#service`,
    name: o.name,
    description: o.description,
    provider: ORG_REF,
    areaServed: o.areaServed ?? 'France',
    serviceType: 'Développement application web sur-mesure',
    ...(o.priceRange ? { offers: { '@type': 'Offer', priceCurrency: 'EUR', description: o.priceRange } } : {}),
  };
}

export function definedTermSchema(o: { url: string; term: string; definition: string }): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'DefinedTerm',
    '@id': `${o.url}#term`,
    name: o.term,
    description: o.definition,
    inDefinedTermSet: `${SITE}/glossaire`,
    url: o.url,
  };
}

export function howToSchema(o: { url: string; name: string; steps: { title: string; text: string }[] }): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    '@id': `${o.url}#howto`,
    name: o.name,
    step: o.steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.title, text: s.text })),
  };
}

/* ───────────────────────────  assemblage de page  ─────────────────────────── */

export interface PageInit {
  family: string;
  path: string;
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  answer: string;
  breadcrumbs: Crumb[];
  blocks: Block[];
  lead: LeadContext;
  keywords: string[];
  /** Schémas additionnels (Service, HowTo, DefinedTerm…). Article, FAQ et fil d'Ariane sont ajoutés automatiquement. */
  schemas?: object[];
  noIndex?: boolean;
}

export function makePage(init: PageInit): PageContent {
  const canonical = abs(init.path);
  const faqs = init.blocks.flatMap((b) => (b.type === 'faq' ? b.items : []));
  const schemas: object[] = [
    articleSchema({ url: canonical, headline: init.h1, description: init.answer, about: init.keywords.slice(0, 3) }),
    breadcrumbSchema(init.breadcrumbs),
    ...(init.schemas ?? []),
  ];
  if (faqs.length) schemas.push(faqSchema(faqs));
  return {
    family: init.family,
    path: init.path,
    canonical,
    title: init.title,
    description: fitDesc(init.description),
    h1: init.h1,
    eyebrow: init.eyebrow,
    answer: init.answer,
    updated: UPDATED,
    breadcrumbs: init.breadcrumbs,
    blocks: init.blocks,
    schemas,
    lead: init.lead,
    keywords: init.keywords,
    ...(init.noIndex ? { noIndex: true } : {}),
  };
}

/* ─────────────────────────────  blocs GEO  ────────────────────────────────── */

/** Bloc « Méthode et sources » : transparence sur l'origine des chiffres (signal E-E-A-T et GEO). */
export function methodBlock(paragraphs: string[]): Block {
  return {
    type: 'method',
    title: 'Méthode et sources',
    asOf: UPDATED_LABEL,
    paragraphs: [
      ...paragraphs,
      `Mise à jour : ${UPDATED_LABEL}. Auteur : Baptiste Lamidey, fondateur de Trinity Studio. Ces valeurs sont des estimations indicatives destinées à cadrer un budget, pas un devis : un chiffrage ferme demande un cadrage du périmètre.`,
    ],
  };
}

/** Fil d'Ariane standard : Accueil > racine de famille > … */
export const crumbs = (...items: [string, string][]): Crumb[] => [
  { name: 'Accueil', url: '/' },
  ...items.map(([name, url]) => ({ name, url })),
];
