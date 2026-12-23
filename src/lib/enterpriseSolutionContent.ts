/**
 * Trinity Studio — Générateur de contenu pour le silo /solutions/ (B2B high-ticket).
 *
 * Un seul builder `buildSolutionContent(solution, scope)` produit un objet
 * `SolutionPageContent` normalisé, consommé par un template unique
 * (<SolutionLandingPage />). Cela couvre toutes les familles de pages :
 *
 *   pillar          → /solutions/[solution]
 *   city            → /solutions/[solution]-[ville]
 *   industry        → /solutions/[solution]/[industrie]
 *   industry-city   → /solutions/[solution]/[industrie]-[ville]
 *   compare         → /solutions/[solution]/alternative-[concurrent]
 *   pricing-city    → /solutions/[solution]/prix-[ville]
 *   usecase         → /solutions/[solution]/cas-usage-[slug]
 *
 * Variation de contenu via `hookKey` (dérivé d'un hash) pour éviter le contenu
 * dupliqué à grande échelle — même garde-fou que le système niches existant.
 */

import { SOLUTION_RESOURCES } from './programmatic/data/solutionResources';
import pillarData from '@/data/programmatic/pillarData.json';
import { SeoCity } from '@/data/seoCities';
import {
  EnterpriseSolution,
  SolutionCompetitor,
  SolutionUseCase,
  ENTERPRISE_SOLUTIONS,
} from '@/data/seoEnterpriseSolutions';
import { B2bIndustry, B2B_INDUSTRIES } from '@/data/seoB2bIndustries';
import { cityLocative } from '@/lib/citySeoContent';

const SITE_ORIGIN = 'https://trinitystudio.fr';
const cap = (s: string): string => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
const fmt = (n: number) => new Intl.NumberFormat('fr-FR').format(n);

/** Extrait min/max numériques d'une fourchette « 15 000 € – 60 000 € ». */
export function parsePriceRange(range: string): { min: number; max: number } | null {
  const parts = range.split(/[–—-]/);
  const toNum = (str: string) => {
    const d = str.replace(/[^\d]/g, '');
    return d ? parseInt(d, 10) : NaN;
  };
  const min = toNum(parts[0] || '');
  const max = toNum(parts[1] || '');
  if (Number.isNaN(min) || Number.isNaN(max)) return null;
  return { min, max };
}
/** Ajoute « sur-mesure » sauf si le terme y figure déjà (évite « …sur-mesure sur-mesure »). */
const withSurMesure = (base: string): string =>
  /sur-?mesure/i.test(base) ? base : `${base} sur-mesure`;

// ─── Scope ──────────────────────────────────────────────────────────────────

export type SolutionScope =
  | { kind: 'pillar' }
  | { kind: 'city'; city: SeoCity }
  | { kind: 'industry'; industry: B2bIndustry }
  | { kind: 'industry-city'; industry: B2bIndustry; city: SeoCity }
  | { kind: 'compare'; competitor: SolutionCompetitor }
  | { kind: 'pricing-city'; city: SeoCity }
  | { kind: 'usecase'; useCase: SolutionUseCase };

export interface SolutionPageContent {
  scope: SolutionScope['kind'];
  path: string;
  canonical: string;
  title: string;
  description: string;
  keywords: string;
  eyebrow: string;
  h1: string;
  hookline: string;
  intro: string[];
  pills: { label: string; value: string }[];
  approachHeading: string;
  approach: string[];
  featuresHeading: string;
  features: { title: string; desc: string }[];
  caseStudy: { industry: string; description: string; results: string[] };
  faq: { question: string; answer: string }[];
  internalLinks: { label: string; href: string }[];
  breadcrumbs: { name: string; url: string }[];
  schemas: object[];
  noIndex: boolean;
  /** Tableau comparatif sur-mesure vs solution du marché (pages pilier). */
  comparison?: {
    heading: string;
    colCustom: string;
    colMarket: string;
    rows: { criterion: string; custom: string; market: string }[];
  };
  /** Méthodologie projet en étapes (pages pilier) — alimente un schema HowTo. */
  methodology?: {
    heading: string;
    intro: string;
    steps: { title: string; desc: string }[];
  };
  /** Articles du cluster éditorial lié à la solution (maillage descendant). */
  relatedReads?: { label: string; href: string }[];
  /** Bloc E-E-A-T : auteur + date de mise à jour (pages pilier). */
  expertise?: { author: string; role: string; blurb: string; updated: string };
  /** Lien vers une étude de cas client RÉELLE et chiffrée (/cas-client/...) — E-E-A-T. */
  realCase?: { href: string; label: string };
}

// ─── Hash → variante ─────────────────────────────────────────────────────────

const VARIANTS = ['A', 'B', 'C', 'D'] as const;
function variantKey(seed: string): (typeof VARIANTS)[number] {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) | 0;
  return VARIANTS[Math.abs(h) % VARIANTS.length];
}

// ─── URL ─────────────────────────────────────────────────────────────────────

export function solutionPath(s: EnterpriseSolution, scope: SolutionScope): string {
  switch (scope.kind) {
    case 'pillar':
      return `/solutions/${s.slug}`;
    case 'city':
      return `/solutions/${s.slug}-${scope.city.slug}`;
    case 'industry':
      return `/solutions/${s.slug}/${scope.industry.slug}`;
    case 'industry-city':
      return `/solutions/${s.slug}/${scope.industry.slug}-${scope.city.slug}`;
    case 'compare':
      return `/solutions/${s.slug}/alternative-${scope.competitor.slug}`;
    case 'pricing-city':
      return `/solutions/${s.slug}/prix-${scope.city.slug}`;
    case 'usecase':
      return `/solutions/${s.slug}/cas-usage-${scope.useCase.slug}`;
  }
}

// ─── Builder ─────────────────────────────────────────────────────────────────

export function buildSolutionContent(
  s: EnterpriseSolution,
  scope: SolutionScope,
): SolutionPageContent {
  const path = solutionPath(s, scope);
  const canonical = `${SITE_ORIGIN}${path}`;
  const v = variantKey(path);

  // Contexte localisé / sectoriel
  const where = 'city' in scope ? cityLocative(scope.city) : '';
  const cityName = 'city' in scope ? scope.city.name : '';
  const ind = 'industry' in scope ? scope.industry : null;

  // ── Meta ──
  let title: string;
  let h1: string;
  let eyebrow: string;
  switch (scope.kind) {
    case 'pillar': {
      // Titre commercial qui tient en 60 caractères (qualificatif « prix et délais » = requêtes d'achat).
      const base = withSurMesure(s.titleBase);
      const cands = [`${base} : prix et délais | Trinity Studio`, `${base} pour PME et ETI | Trinity Studio`, `${base} : prix et délais`, `${base} | Trinity Studio`];
      title = cands.find((c) => c.length <= 60) ?? cands[cands.length - 1];
      h1 = s.h1Base;
      eyebrow = s.category;
      break;
    }
    case 'city':
      title = `${s.titleBase} ${cityName} | Trinity Studio`;
      h1 = `${s.h1Base} ${where}`;
      eyebrow = `${s.shortName} · ${cityName}`;
      break;
    case 'industry':
      title = `${s.titleBase} ${ind!.name} | Trinity Studio`;
      h1 = `${s.h1Base} pour ${ind!.nameLong}`;
      eyebrow = `${s.shortName} · ${ind!.name}`;
      break;
    case 'industry-city':
      title = `${s.titleBase} ${ind!.name} ${cityName} | Trinity Studio`;
      h1 = `${s.h1Base} pour ${ind!.nameLong} ${where}`;
      eyebrow = `${s.shortName} · ${ind!.name} · ${cityName}`;
      break;
    case 'compare':
      title = `Alternative à ${scope.competitor.name} : ${withSurMesure(s.titleBase)}`;
      h1 = `Alternative à ${scope.competitor.name} : ${s.name}`;
      eyebrow = `Comparatif · ${scope.competitor.name}`;
      break;
    case 'pricing-city':
      title = `Prix ${s.titleBase} ${cityName} | Trinity Studio`;
      h1 = `Prix d'un projet ${s.shortName.toLowerCase()} ${where}`;
      eyebrow = `Tarifs · ${cityName}`;
      break;
    case 'usecase':
      title = `${s.titleBase} : ${scope.useCase.label} | Trinity Studio`;
      h1 = `${s.h1Base} : ${scope.useCase.label}`;
      eyebrow = `Cas d'usage · ${s.shortName}`;
      break;
  }

  // ── Description ──
  const description = buildDescription(s, scope, where);

  // ── Keywords ──
  const kwBase = [s.name.toLowerCase(), s.titleBase.toLowerCase(), ...s.extraKeywords];
  const kwCtx =
    scope.kind === 'city' || scope.kind === 'pricing-city'
      ? kwBase.map((k) => `${k} ${cityName}`)
      : scope.kind === 'industry'
        ? kwBase.map((k) => `${k} ${ind!.name.toLowerCase()}`)
        : scope.kind === 'industry-city'
          ? [`${s.titleBase.toLowerCase()} ${ind!.name.toLowerCase()} ${cityName}`, ...kwBase]
          : scope.kind === 'compare'
            ? [`alternative ${scope.competitor.name.toLowerCase()}`, `${scope.competitor.name.toLowerCase()} sur mesure`, ...kwBase]
            : kwBase;
  const keywords = [...new Set([...kwCtx, 'Trinity Studio'])].join(', ');

  // ── Hookline ──
  const hookline = buildHookline(s, scope, where, v);

  // ── Intro ──
  const intro = buildIntro(s, scope, where, v);

  // ── Pills ──
  const pills: { label: string; value: string }[] = [
    { label: 'Budget', value: s.priceRange },
    { label: 'Délai', value: s.duration },
    { label: 'Cible', value: s.audience },
    {
      label: 'Périmètre',
      value:
        scope.kind === 'city' || scope.kind === 'pricing-city'
          ? `${cityName}, ${scope.city.region}`
          : ind
            ? ind.name
            : 'France entière',
    },
  ];

  // ── Approche ──
  const approachHeading =
    scope.kind === 'compare'
      ? `Pourquoi du sur-mesure plutôt que ${scope.competitor.name}`
      : `Notre approche ${s.shortName.toLowerCase()}`;
  const approach =
    scope.kind === 'compare'
      ? buildCompareApproach(s, scope.competitor)
      : s.pillars.map((p) => cap(p));

  // ── Features ──
  const featuresHeading =
    scope.kind === 'usecase'
      ? `Ce que couvre « ${scope.useCase.label} »`
      : `Fonctionnalités ${s.shortName.toLowerCase()}`;
  const features = s.features.slice(0, 6).map((f) => ({
    title: f,
    desc: `Inclus dans nos projets ${s.shortName.toLowerCase()}${where ? ` ${where}` : ''} : qualité Trinity Studio, ${s.duration}, accompagnement et transfert de compétences.`,
  }));

  // ── Cas client ──
  const caseStudy = {
    industry: ind
      ? `${s.shortName} — ${ind.name}`
      : cityName
        ? `${s.shortName} — ${cap(where)}`
        : s.shortName,
    description: s.caseDescription,
    // Objectifs de pilotage (jamais des résultats « obtenus » chez un client identifié).
    results: (pillarData as Record<string, PillarData | undefined>)[s.slug]?.successMetrics ?? [],
  };

  // ── FAQ ──
  const faq = buildFaq(s, scope, where);

  // ── Liens internes ──
  const internalLinks = buildInternalLinks(s, scope);

  // ── Breadcrumbs ──
  const breadcrumbs = buildBreadcrumbs(s, scope, canonical, h1);

  // ── Enrichissements pilier (les 12 pages money) ──
  // Comparatif, méthodologie (HowTo), cluster éditorial et bloc E-E-A-T ne sont
  // rendus que sur les piliers : ce sont les pages prioritaires.
  // Les ~6 000 pages filles restent volontairement légères.
  const isPillar = scope.kind === 'pillar';
  const comparison = isPillar ? buildComparison(s) : undefined;
  const methodology = isPillar ? buildMethodology(s) : undefined;
  const relatedReads = isPillar ? SOLUTION_CLUSTER[s.slug] : undefined;
  const expertise = isPillar ? buildExpertise(s) : undefined;
  const realCase = isPillar ? SOLUTION_REAL_CASE[s.slug] : undefined;

  // ── Schemas ──
  const schemas: object[] = [
    softwareSchema(s, canonical, h1, description),
    faqSchema(canonical, faq),
  ];
  if (methodology) schemas.push(howToSchema(canonical, methodology));
  // E-E-A-T : auteur identifié (fondateur) sur les pages piliers.
  if (isPillar) schemas.push(authorSchema());

  return {
    scope: scope.kind,
    path,
    canonical,
    title,
    description,
    keywords,
    eyebrow,
    h1,
    hookline,
    intro,
    pills,
    approachHeading,
    approach,
    featuresHeading,
    features,
    caseStudy,
    faq,
    internalLinks,
    breadcrumbs,
    schemas,
    // Juin 2026 : « index tout » — l'ensemble du silo /solutions/ est indexé,
    // y compris la couche solution × industrie × ville (décision client, après
    // arbitrage du risque scaled-content). Réversible : remettre
    // `scope.kind === 'industry-city'` ici pour reparquer cette couche.
    noIndex: false,
    comparison,
    methodology,
    relatedReads,
    expertise,
    realCase,
  };
}

// ─── Sous-générateurs ────────────────────────────────────────────────────────

/**
 * Contraction française correcte de « de + article » devant un nom d'industrie.
 * « le BTP » → « du BTP », « les RH » → « des RH », « la logistique » et
 * « l'industrie » inchangés. Évite le « de le / de les » qui trahit un texte
 * généré (signal qualité négatif à l'échelle).
 */
function ofIndustry(nameLong: string): string {
  if (nameLong.startsWith('le ')) return `du ${nameLong.slice(3)}`;
  if (nameLong.startsWith('les ')) return `des ${nameLong.slice(4)}`;
  return `de ${nameLong}`;
}

function buildDescription(
  s: EnterpriseSolution,
  scope: SolutionScope,
  where: string,
): string {
  switch (scope.kind) {
    case 'pillar': {
      const cands = [
        `${s.h1Base} : ${s.priceRange}, ${s.duration}. Code source livré, hébergement en France, estimation sous 24 h.`,
        `${s.h1Base} : ${s.priceRange}, ${s.duration}. Code source livré, hébergement en France.`,
        `${s.h1Base} : ${s.priceRange}, ${s.duration}. Code source livré.`,
      ];
      return cands.find((c) => c.length <= 158) ?? cands[cands.length - 1];
    }
    case 'city':
      return `${s.h1Base} ${where} : ${s.priceRange}, ${s.duration}. Trinity Studio, agence française. ${s.audience}.`;
    case 'industry': {
      const i = scope.industry;
      return `${s.shortName} sur-mesure pour ${i.nameLong} : ${s.priceRange}, ${s.duration}. Intégration ${i.integrations[0]}, ${i.painPoints[0]}.`;
    }
    case 'industry-city': {
      const i = scope.industry;
      return `${s.shortName} pour ${i.nameLong} ${where} : ${s.priceRange}, ${s.duration}. Intégration ${i.integrations[0]}. Devis sous 24h, hébergement France.`;
    }
    case 'compare':
      return `Alternative sur-mesure à ${scope.competitor.name} : ${s.h1Base.toLowerCase()} taillé pour vos process, sans licence par utilisateur. ${s.priceRange}.`;
    case 'pricing-city':
      return `Combien coûte ${s.shortName.toLowerCase()} ${where} ? Fourchette ${s.priceRange}, ${s.duration}. Devis détaillé sous 24h par Trinity Studio.`;
    case 'usecase':
      return `${s.shortName} pour ${scope.useCase.scenario}. ${s.priceRange}, ${s.duration}. Trinity Studio, agence française. ${s.audience}.`;
  }
}

function buildHookline(
  s: EnterpriseSolution,
  scope: SolutionScope,
  where: string,
  v: string,
): string {
  switch (scope.kind) {
    case 'pillar':
      return s.tagline;
    case 'city':
      return `${cap(where)} (${fmt(scope.city.population)} habitants) : ${s.tagline}`;
    case 'industry': {
      const i = scope.industry;
      return `${s.tagline} Dans ${i.nameLong}, un projet démarre souvent sur un déclencheur précis : ${i.triggers[0]}.`;
    }
    case 'industry-city': {
      const i = scope.industry;
      return `${cap(where)}, pour ${i.nameLong} : ${s.tagline} Déclencheur fréquent — ${i.triggers[0]}.`;
    }
    case 'compare':
      return `${scope.competitor.name} ne colle pas à vos process ou son coût explose avec vos utilisateurs ? Trinity Studio développe une ${s.shortName.toLowerCase()} sur-mesure, à vous, sans licence récurrente par siège.`;
    case 'pricing-city':
      return `${cap(where)}, le budget d'un projet ${s.shortName.toLowerCase()} se situe entre ${s.priceRange}, selon le périmètre. Trinity Studio chiffre précisément après cadrage — devis sous 24h.`;
    case 'usecase':
      return `${cap(`${s.shortName.toLowerCase()}`)} pour ${scope.useCase.scenario} : Trinity Studio cadre, livre et accompagne en ${s.duration}.`;
  }
}

function buildIntro(
  s: EnterpriseSolution,
  scope: SolutionScope,
  where: string,
  v: string,
): string[] {
  const sl = s.shortName.toLowerCase();
  const ctx = 'city' in scope ? ` ${where}` : '';
  const base = [
    `Trinity Studio conçoit des projets de ${sl}${ctx} pour ${s.audience}. ${cap(s.pillars[0])}.`,
    `Les enjeux d'un projet ${sl} sont concrets : ${s.challenges.slice(0, 3).join(' ; ')}. Notre méthode adresse chacun de ces points avec un cadrage formalisé, des sprints et des livrables clairs.`,
    `Périmètre type d'une mission ${sl} : ${s.features.slice(0, 4).join(' · ')}. Budget ${s.priceRange}, livraison ${s.duration}, paiement échelonné possible.`,
  ];
  if (scope.kind === 'industry' || scope.kind === 'industry-city') {
    const i = scope.industry;
    base.push(
      `Pour ${i.nameLong} (${i.examples}), nous adaptons chaque livrable aux enjeux du secteur : ${i.painPoints.join(', ')}.`,
      `Concrètement, nous remplaçons ce qui vous freine aujourd'hui — ${i.legacyTools.join(', ')} — par un outil ${sl} qui s'intègre à votre système d'information (${i.integrations.join(', ')}), sans double saisie. La conformité propre au secteur est cadrée dès la conception : ${i.compliance.join(', ')}.`,
      `Nous pilotons le projet sur les indicateurs qui comptent pour ${i.name} : ${i.kpis.join(', ')}. Côté données, ${i.dataSensitivity} — hébergement souverain en France et conformité RGPD de bout en bout.`,
    );
  } else if (scope.kind === 'city') {
    base.push(
      `${scope.city.name} et son tissu économique (${scope.city.sectors.slice(0, 3).join(', ')}) constituent un terrain idéal pour un projet ${sl}. Hébergement souverain, accompagnement à distance et en présentiel selon le projet.`,
    );
  } else if (scope.kind === 'compare') {
    base.push(
      `Contrairement à ${scope.competitor.name}, une solution sur-mesure vous appartient : pas de licence par utilisateur qui s'envole avec la croissance, pas de fonctionnalités payées et inutilisées, et un outil qui épouse exactement vos process.`,
    );
  } else if (scope.kind === 'pricing-city') {
    base.push(
      `Le prix dépend du périmètre fonctionnel, des intégrations (ERP, CRM, SSO) et du niveau de sur-mesure. Nous chiffrons après un cadrage gratuit qui transforme votre besoin en périmètre précis et budgété.`,
    );
  } else if (scope.kind === 'usecase') {
    base.push(
      `Sur le cas « ${scope.useCase.label} », l'objectif est simple : ${scope.useCase.scenario}. Nous partons de votre existant et livrons une solution opérationnelle, pas une usine à gaz.`,
    );
  } else {
    // Pilier national : on densifie le contenu (page « money », cible ~1 800+
    // mots avec le reste de la page) sur 3 axes — méthode, technique, adoption.
    base.push(
      `Chaque projet démarre par un cadrage : nous transformons votre besoin en périmètre clair, budgété et planifié. Hébergement France, conformité RGPD et transfert de compétences inclus.`,
      `Côté technique, nous construisons sur une stack moderne et pérenne (React/Next.js, TypeScript, PostgreSQL), avec un code source qui vous est livré : pas de dépendance à un éditeur, pas de licence par utilisateur qui s'envole avec votre croissance. Vous pouvez reprendre la main en interne quand vous le souhaitez.`,
      `Un projet ${sl} réussi se mesure à son adoption. Nous soignons l'UX, intégrons l'outil à votre système d'information existant (ERP, CRM, SSO) pour éviter la double saisie, et accompagnons la conduite du changement. Après la mise en production, une TMA optionnelle assure corrections, supervision et évolutions.`,
    );
  }
  return base;
}

function buildCompareApproach(
  s: EnterpriseSolution,
  competitor: SolutionCompetitor,
): string[] {
  return [
    `Vous possédez l'outil : pas de licence mensuelle par utilisateur qui croît avec vos effectifs, contrairement à ${competitor.name}.`,
    `Couverture exacte de vos process : on développe ce que vous utilisez vraiment, sans modules superflus ni contournements.`,
    `Intégrations natives à votre SI (ERP, CRM, SSO) plutôt que des connecteurs génériques limités.`,
    `Données hébergées en France et conformité RGPD maîtrisée de bout en bout.`,
  ];
}

function buildFaq(
  s: EnterpriseSolution,
  scope: SolutionScope,
  where: string,
): { question: string; answer: string }[] {
  const sl = s.shortName.toLowerCase();
  const loc = where ? ` ${where}` : '';
  const faq: { question: string; answer: string }[] = [
    {
      question: `Combien coûte un projet ${sl}${loc} ?`,
      answer: `La fourchette est de ${s.priceRange} selon le périmètre, les intégrations et le niveau de sur-mesure. Tout est cadré et budgété avant le développement. Devis détaillé sous 24h.`,
    },
    {
      question: `Quel est le délai de livraison ?`,
      answer: `${s.duration}. Nous travaillons en sprints avec des livrables réguliers et un point de pilotage hebdomadaire. Vous voyez le produit avancer en continu.`,
    },
    {
      question: `Quelles fonctionnalités sont incluses ?`,
      answer: `${s.features.slice(0, 4).join(' · ')}, et plus selon votre brief. Le périmètre exact est défini lors du cadrage.`,
    },
    {
      question: `Les données sont-elles hébergées en France ?`,
      answer: `Oui. Nous privilégions un hébergement souverain (OVH, Scaleway) et une conformité RGPD complète — essentiel pour des données ${s.category.toLowerCase()} sensibles.`,
    },
  ];
  if (scope.kind === 'compare') {
    faq.push({
      question: `Pourquoi choisir du sur-mesure plutôt que ${scope.competitor.name} ?`,
      answer: `${scope.competitor.name} est pertinent pour des besoins standards. Le sur-mesure s'impose quand vos process sont spécifiques, quand le coût de licence par utilisateur devient prohibitif, ou quand vous voulez posséder votre outil et vos données.`,
    });
  } else if (scope.kind === 'industry' || scope.kind === 'industry-city') {
    const i = scope.industry;
    faq.push(
      {
        question: `Avez-vous l'expertise ${ofIndustry(i.nameLong)} ?`,
        answer: `Oui. Nous adaptons chaque projet aux enjeux du secteur : ${i.painPoints.join(', ')}. Le cadrage part de votre réalité métier, pas d'un modèle générique.`,
      },
      {
        question: `Le ${sl} s'intègre-t-il à nos outils ${i.name} existants ?`,
        answer: `Oui. Nous connectons votre ${sl} à votre écosystème : ${i.integrations.join(', ')}. L'objectif : éliminer la double saisie et remplacer les outils qui vous freinent (${i.legacyTools.join(', ')}).`,
      },
      {
        question: `Comment gérez-vous la conformité dans ${i.nameLong} ?`,
        answer: `Nous intégrons les exigences du secteur dès la conception : ${i.compliance.join(', ')}. ${cap(i.dataSensitivity)} — hébergement souverain en France et conformité RGPD de bout en bout.`,
      },
    );
  } else {
    faq.push({
      question: `Trinity Studio accompagne-t-elle après la livraison ?`,
      answer: `Oui : support, évolutions et transfert de compétences. Vous pouvez reprendre la main en interne ou nous confier la maintenance. La solution vous appartient.`,
    });
  }
  // FAQ enrichie sur les piliers (questions d'achat B2B → long-tail + rich snippets)
  if (scope.kind === 'pillar') {
    faq.push(
      {
        question: `À qui appartient le code source ?`,
        answer: `À vous. Le code source vous est livré à la fin du projet, sans dépendance à un éditeur ni licence par utilisateur. Vous restez libre de le faire évoluer en interne ou avec nous.`,
      },
      {
        question: `Quelle stack technique utilisez-vous pour un projet ${sl} ?`,
        answer: `React/Next.js et TypeScript côté applicatif, PostgreSQL côté données, hébergement OVH ou Scaleway en France. Des technologies pérennes, documentées et faciles à reprendre par une autre équipe.`,
      },
      {
        question: `Pouvez-vous intégrer notre ERP ou notre CRM existant ?`,
        answer: `Oui. Nous développons des intégrations natives (API, webhooks, SSO) avec votre système d'information : ERP (SAP, Sage, Cegid, Odoo, Dynamics), CRM, annuaire d'entreprise. L'objectif est zéro double saisie.`,
      },
      {
        question: `Comment se passe la maintenance après la mise en production ?`,
        answer: `Via un contrat de TMA (tierce maintenance applicative) optionnel : corrections, supervision et évolutions à la demande. Sans engagement de durée — vous pouvez aussi internaliser la maintenance grâce au transfert de compétences.`,
      },
    );
  }
  return faq;
}

/** Pages filles valides d'un pilier et indicateurs de succès (générés par scripts/programmatic/merge-data.mjs). */
export interface PillarData {
  successMetrics: string[];
  sectors: { slug: string; name: string }[];
  cities: { slug: string; name: string }[];
  competitors: { slug: string; name: string }[];
}

function buildInternalLinks(
  s: EnterpriseSolution,
  scope: SolutionScope,
): { label: string; href: string }[] {
  const links: { label: string; href: string }[] = [];
  // Remonte vers le pilier (toutes les pages filles).
  if (scope.kind !== 'pillar') {
    links.push({ label: `Solution : ${s.shortName}`, href: `/solutions/${s.slug}` });
  }
  // Pages filles du SEO programmatique v2 : uniquement des URLs qui existent (données publiées pour ce pilier).
  const pl = (pillarData as Record<string, PillarData | undefined>)[s.slug];
  links.push({ label: `Prix : ${s.shortName}`, href: `/cout/${s.slug}` });
  links.push({ label: `Cahier des charges : ${s.shortName}`, href: `/cahier-des-charges/${s.slug}` });
  for (const i of pl?.sectors ?? []) links.push({ label: `${s.shortName} · ${i.name}`, href: `/solutions/${s.slug}/${i.slug}` });
  for (const c of pl?.cities ?? []) links.push({ label: `${s.shortName} · ${c.name}`, href: `/solutions/${s.slug}-${c.slug}` });
  for (const c of pl?.competitors ?? []) links.push({ label: `Alternative à ${c.name}`, href: `/alternative/${c.slug}` });
  // Cluster : 2 solutions de la même catégorie (autorité thématique).
  const related = ENTERPRISE_SOLUTIONS.filter((o) => o.category === s.category && o.slug !== s.slug);
  related.slice(0, 2).forEach((o) => links.push({ label: o.shortName, href: `/solutions/${o.slug}` }));
  // Maillage retour depuis les pages piliers vers les réponses, checklists et comparatifs qui les citent.
  if (scope.kind === 'pillar') for (const r of SOLUTION_RESOURCES[s.slug] ?? []) links.push(r);
  links.push({ label: 'Toutes nos solutions entreprise', href: '/solutions' });
  links.push({ label: 'Demander un devis', href: '/contact' });
  return links;
}

function buildBreadcrumbs(
  s: EnterpriseSolution,
  scope: SolutionScope,
  canonical: string,
  h1: string,
): { name: string; url: string }[] {
  const crumbs = [
    { name: 'Accueil', url: `${SITE_ORIGIN}/` },
    { name: 'Solutions', url: `${SITE_ORIGIN}/solutions` },
  ];
  if (scope.kind !== 'pillar') {
    crumbs.push({ name: s.shortName, url: `${SITE_ORIGIN}/solutions/${s.slug}` });
  }
  crumbs.push({ name: h1.length > 60 ? s.shortName : h1, url: canonical });
  return crumbs;
}

// ─── Schemas ─────────────────────────────────────────────────────────────────

function softwareSchema(
  s: EnterpriseSolution,
  canonical: string,
  name: string,
  description: string,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${canonical}#service`,
    name,
    description,
    provider: { '@id': `${SITE_ORIGIN}/#organization` },
    serviceType: s.name,
    category: s.category,
    areaServed: { '@type': 'Country', name: 'France' },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'EUR',
      priceSpecification: (() => {
        const pr = parsePriceRange(s.priceRange);
        return pr
          ? {
              '@type': 'PriceSpecification',
              priceCurrency: 'EUR',
              minPrice: pr.min,
              maxPrice: pr.max,
              description: s.priceRange,
            }
          : { '@type': 'PriceSpecification', description: s.priceRange };
      })(),
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: s.name,
      itemListElement: s.features.slice(0, 6).map((f, i) => ({
        '@type': 'Offer',
        position: i + 1,
        itemOffered: { '@type': 'Service', name: f },
      })),
    },
  };
}

export function faqSchema(
  canonical: string,
  faq: { question: string; answer: string }[],
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${canonical}#faq`,
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

/** Schema Person du fondateur — signal E-E-A-T (auteur identifié, piliers). */
export function authorSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_ORIGIN}/#founder`,
    name: 'Baptiste Lamidey',
    jobTitle: 'Fondateur & Lead Developer',
    worksFor: { '@id': `${SITE_ORIGIN}/#organization` },
    url: `${SITE_ORIGIN}/about`,
  };
}

// ─── Enrichissements pilier ──────────────────────────────────────────────────

/** Date de dernière mise à jour éditoriale des piliers (signal E-E-A-T). */
export const SOLUTIONS_UPDATED_LABEL = 'juin 2026';

/**
 * Cluster éditorial : chaque pilier renvoie vers 3 articles de blog du même
 * sujet (maillage descendant pilier → blog, construction de l'autorité
 * thématique). Slugs alignés sur les routes réelles de App.tsx.
 */
export const SOLUTION_CLUSTER: Record<string, { label: string; href: string }[]> = {
  'intranet-entreprise': [
    { label: 'Intranet sur-mesure vs SharePoint : ROI et coûts', href: '/blog/intranet-entreprise-sur-mesure-roi-sharepoint' },
    { label: 'Application métier sur-mesure ou SaaS : comment choisir', href: '/blog/application-metier-sur-mesure-vs-saas' },
    { label: 'Bien choisir son agence de développement sur-mesure', href: '/blog/choisir-agence-developpement-web-sur-mesure' },
  ],
  'portail-client-b2b': [
    { label: 'Portail client & extranet B2B sur-mesure : le guide', href: '/blog/portail-client-extranet-b2b-sur-mesure' },
    { label: 'Espace client B2B sur-mesure : prix et ROI', href: '/blog/espace-client-b2b-sur-mesure-prix-roi' },
    { label: 'Intégration ERP : connecteurs, API et interopérabilité', href: '/blog/integration-erp-connecteurs-api-interoperabilite-si' },
  ],
  'extranet-partenaires': [
    { label: 'Portail client & extranet B2B sur-mesure : le guide', href: '/blog/portail-client-extranet-b2b-sur-mesure' },
    { label: 'Espace client B2B sur-mesure : prix et ROI', href: '/blog/espace-client-b2b-sur-mesure-prix-roi' },
    { label: 'Intégration ERP : connecteurs, API et interopérabilité', href: '/blog/integration-erp-connecteurs-api-interoperabilite-si' },
  ],
  'crm-b2b-sur-mesure': [
    { label: 'CRM sur-mesure vs SaaS : coût et ROI en 2026', href: '/blog/crm-sur-mesure-vs-saas-cout-roi-2026' },
    { label: 'Automatiser ses processus métier : workflow et API', href: '/blog/automatisation-processus-metier-sur-mesure-workflow-api' },
    { label: 'Bien choisir son agence de développement sur-mesure', href: '/blog/choisir-agence-developpement-web-sur-mesure' },
  ],
  'outil-automatisation-metier': [
    { label: 'Automatiser ses processus métier : workflow et API', href: '/blog/automatisation-processus-metier-sur-mesure-workflow-api' },
    { label: 'Automatiser son business avec l\'IA (PME, 2026)', href: '/blog/automatiser-business-ia-2026-pme' },
    { label: 'Intégration ERP : connecteurs, API et interopérabilité', href: '/blog/integration-erp-connecteurs-api-interoperabilite-si' },
  ],
  'dashboard-bi': [
    { label: 'Tableau de bord décisionnel (BI) sur-mesure pour PME', href: '/blog/tableau-de-bord-decisionnel-bi-sur-mesure-pme' },
    { label: 'Remplacer Excel par un back-office sur-mesure', href: '/blog/remplacer-excel-back-office-sur-mesure' },
    { label: 'Intégration ERP : connecteurs, API et interopérabilité', href: '/blog/integration-erp-connecteurs-api-interoperabilite-si' },
  ],
  'application-metier': [
    { label: 'Application métier sur-mesure ou SaaS : comment choisir', href: '/blog/application-metier-sur-mesure-vs-saas' },
    { label: 'Remplacer Excel par une application web sur-mesure', href: '/blog/remplacer-excel-application-web-sur-mesure' },
    { label: 'Moderniser un outil legacy / application métier', href: '/blog/refonte-application-web-legacy-modernisation-application-metier' },
  ],
  'application-logistique': [
    { label: 'Application mobile métier sur-mesure pour le terrain', href: '/blog/application-mobile-metier-sur-mesure-terrain' },
    { label: 'Remplacer Excel par un back-office sur-mesure', href: '/blog/remplacer-excel-back-office-sur-mesure' },
    { label: 'Intégration ERP : connecteurs, API et interopérabilité', href: '/blog/integration-erp-connecteurs-api-interoperabilite-si' },
  ],
  'application-gestion-metier': [
    { label: 'Remplacer Excel par un back-office sur-mesure', href: '/blog/remplacer-excel-back-office-sur-mesure' },
    { label: 'Moderniser un outil legacy / application métier', href: '/blog/refonte-application-web-legacy-modernisation-application-metier' },
    { label: 'TMA et coût total de possession d\'une application', href: '/blog/tma-cout-total-possession-application-sur-mesure' },
  ],
  'plateforme-rh': [
    { label: 'Application métier sur-mesure ou SaaS : comment choisir', href: '/blog/application-metier-sur-mesure-vs-saas' },
    { label: 'Transformation digitale PME/ETI : investir en 2026', href: '/blog/transformation-digitale-pme-eti-investissements-2026' },
    { label: 'Bien choisir son agence de développement sur-mesure', href: '/blog/choisir-agence-developpement-web-sur-mesure' },
  ],
  'plateforme-saas-abonnement': [
    { label: 'Développer son SaaS : lancer un outil rentable', href: '/blog/developper-son-saas-lancer-application-web-rentable' },
    { label: 'Créer un SaaS en 2026 : coût, stack et MVP', href: '/blog/creer-saas-2026-cout-stack-mvp' },
    { label: 'Coût d\'une application web sur-mesure en 2026', href: '/blog/cout-application-web-sur-mesure-2026' },
  ],
  'chatbot-ia-entreprise': [
    { label: 'Chatbot IA interne : assistant RAG souverain', href: '/blog/chatbot-ia-interne-rag-assistant-souverain' },
    { label: 'Agent IA, souveraineté des données, RGPD & AI Act', href: '/blog/agent-ia-souverainete-donnees-rgpd-ai-act' },
    { label: 'Automatiser son business avec l\'IA (PME, 2026)', href: '/blog/automatiser-business-ia-2026-pme' },
  ],
  // ── Nouvelles familles (juin 2026) — cluster vers les guides dev sur-mesure ──
  'saas-startup': [
    { label: 'Créer un SaaS en 2026 : coût, stack et MVP', href: '/blog/creer-saas-2026-cout-stack-mvp' },
    { label: 'Développer son SaaS : lancer un outil rentable', href: '/blog/developper-son-saas-lancer-application-web-rentable' },
    { label: 'Coût d\'une application web sur-mesure en 2026', href: '/blog/cout-application-web-sur-mesure-2026' },
  ],
  'plateforme-elearning': [
    { label: 'Application métier sur-mesure ou SaaS : comment choisir', href: '/blog/application-metier-sur-mesure-vs-saas' },
    { label: 'Coût d\'une application web sur-mesure en 2026', href: '/blog/cout-application-web-sur-mesure-2026' },
    { label: 'Bien choisir son agence de développement sur-mesure', href: '/blog/choisir-agence-developpement-web-sur-mesure' },
  ],
  'gestion-documentaire-ged': [
    { label: 'Intranet sur-mesure vs SharePoint : ROI et coûts', href: '/blog/intranet-entreprise-sur-mesure-roi-sharepoint' },
    { label: 'Remplacer Excel par un back-office sur-mesure', href: '/blog/remplacer-excel-back-office-sur-mesure' },
    { label: 'Intégration ERP : connecteurs, API et interopérabilité', href: '/blog/integration-erp-connecteurs-api-interoperabilite-si' },
  ],
  'marketplace-sur-mesure': [
    { label: 'Marketplace multi-vendeurs sur-mesure : le guide', href: '/blog/marketplace-multi-vendeurs-sur-mesure' },
    { label: 'E-commerce B2B sur-mesure vs Shopify / PrestaShop', href: '/blog/ecommerce-b2b-sur-mesure-vs-shopify-prestashop' },
    { label: 'Coût d\'une application web sur-mesure en 2026', href: '/blog/cout-application-web-sur-mesure-2026' },
  ],
  'plateforme-reservation': [
    { label: 'Application métier sur-mesure ou SaaS : comment choisir', href: '/blog/application-metier-sur-mesure-vs-saas' },
    { label: 'Automatiser ses processus métier : workflow et API', href: '/blog/automatisation-processus-metier-sur-mesure-workflow-api' },
    { label: 'Coût d\'une application web sur-mesure en 2026', href: '/blog/cout-application-web-sur-mesure-2026' },
  ],
  'application-mobile-metier': [
    { label: 'Application mobile métier sur-mesure pour le terrain', href: '/blog/application-mobile-metier-sur-mesure-terrain' },
    { label: 'Application métier sur-mesure ou SaaS : comment choisir', href: '/blog/application-metier-sur-mesure-vs-saas' },
    { label: 'Remplacer Excel par une application web sur-mesure', href: '/blog/remplacer-excel-application-web-sur-mesure' },
  ],
  'application-sav-ticketing': [
    { label: 'Espace client B2B sur-mesure : prix et ROI', href: '/blog/espace-client-b2b-sur-mesure-prix-roi' },
    { label: 'Automatiser ses processus métier : workflow et API', href: '/blog/automatisation-processus-metier-sur-mesure-workflow-api' },
    { label: 'Chatbot IA interne : assistant RAG souverain', href: '/blog/chatbot-ia-interne-rag-assistant-souverain' },
  ],
  'application-gestion-projet': [
    { label: 'Remplacer Excel par un back-office sur-mesure', href: '/blog/remplacer-excel-back-office-sur-mesure' },
    { label: 'Application métier sur-mesure ou SaaS : comment choisir', href: '/blog/application-metier-sur-mesure-vs-saas' },
    { label: 'TMA et coût total de possession d\'une application', href: '/blog/tma-cout-total-possession-application-sur-mesure' },
  ],
  'configurateur-cpq': [
    { label: 'Automatiser ses processus métier : workflow et API', href: '/blog/automatisation-processus-metier-sur-mesure-workflow-api' },
    { label: 'Intégration ERP : connecteurs, API et interopérabilité', href: '/blog/integration-erp-connecteurs-api-interoperabilite-si' },
    { label: 'E-commerce B2B sur-mesure vs Shopify / PrestaShop', href: '/blog/ecommerce-b2b-sur-mesure-vs-shopify-prestashop' },
  ],
  'application-facturation': [
    { label: 'Remplacer Excel par une application web sur-mesure', href: '/blog/remplacer-excel-application-web-sur-mesure' },
    { label: 'Application métier sur-mesure ou SaaS : comment choisir', href: '/blog/application-metier-sur-mesure-vs-saas' },
  ],
  'application-gestion-commerciale': [
    { label: 'Application métier sur-mesure ou SaaS : comment choisir', href: '/blog/application-metier-sur-mesure-vs-saas' },
    { label: 'Intégration ERP : connecteurs, API et interopérabilité', href: '/blog/integration-erp-connecteurs-api-interoperabilite-si' },
  ],
  'erp-sur-mesure': [
    { label: 'Intégration ERP : connecteurs, API et interopérabilité', href: '/blog/integration-erp-connecteurs-api-interoperabilite-si' },
    { label: "TMA et coût total de possession d'une application", href: '/blog/tma-cout-total-possession-application-sur-mesure' },
  ],
  'micro-crm-sur-mesure': [
    { label: 'CRM sur-mesure ou SaaS : coût et ROI', href: '/blog/crm-sur-mesure-vs-saas-cout-roi-2026' },
    { label: 'Remplacer Excel par une application web sur-mesure', href: '/blog/remplacer-excel-application-web-sur-mesure' },
  ],
  'application-chantier-btp': [
    { label: 'Application métier sur-mesure ou SaaS : comment choisir', href: '/blog/application-metier-sur-mesure-vs-saas' },
    { label: 'Remplacer Excel par une application web sur-mesure', href: '/blog/remplacer-excel-application-web-sur-mesure' },
  ],
  'portail-patient-sante': [
    { label: 'Portail client & extranet B2B sur-mesure : le guide', href: '/blog/portail-client-extranet-b2b-sur-mesure' },
    { label: 'Agent IA, souveraineté des données, RGPD & AI Act', href: '/blog/agent-ia-souverainete-donnees-rgpd-ai-act' },
    { label: 'Coût d\'une application web sur-mesure en 2026', href: '/blog/cout-application-web-sur-mesure-2026' },
  ],
};

/**
 * Études de cas RÉELLES et chiffrées (/cas-client/...) reliées aux piliers —
 * signal E-E-A-T fort (preuve concrète vs cas « anonymisé représentatif »).
 */
export const SOLUTION_REAL_CASE: Record<string, { href: string; label: string }> = {
  'saas-startup': { href: '/cas-client/saas-analytics-b2b-martech', label: 'SaaS analytics B2B lancé en 8 semaines, 18 clients payants à M+3' },
  'plateforme-saas-abonnement': { href: '/cas-client/saas-analytics-b2b-martech', label: 'SaaS analytics B2B lancé en 8 semaines, 18 clients payants à M+3' },
  'application-metier': { href: '/cas-client/application-metier-industrie-aeronautique', label: 'Application métier : 14 fichiers Excel remplacés, 6 h/semaine gagnées' },
  'application-gestion-metier': { href: '/cas-client/application-metier-industrie-aeronautique', label: 'Outil de gestion : 14 fichiers Excel remplacés, 6 h/semaine gagnées' },
  'crm-b2b-sur-mesure': { href: '/cas-client/crm-intranet-courtage-assurance', label: 'CRM sur-mesure qui a remplacé Salesforce, temps de dossier divisé par 2' },
  'intranet-entreprise': { href: '/cas-client/crm-intranet-courtage-assurance', label: 'CRM + intranet sur-mesure, temps de traitement d\'un dossier divisé par 2' },
};

/** Tableau comparatif sur-mesure vs solution du marché — angle de vente clé. */
export function buildComparison(s: EnterpriseSolution): SolutionPageContent['comparison'] {
  return {
    heading: `Sur-mesure ou solution du marché pour votre ${s.shortName.toLowerCase()} ?`,
    colCustom: 'Sur-mesure Trinity Studio',
    colMarket: 'Solution SaaS / éditeur',
    rows: [
      { criterion: 'Adéquation à vos process', custom: "Couvre 100 % de vos process réels", market: "Vous adaptez vos process à l'outil" },
      { criterion: 'Coût à 3 ans', custom: "Investissement unique + TMA maîtrisée", market: "Licence par utilisateur, croît avec les effectifs" },
      { criterion: 'Propriété', custom: "Code source et données vous appartiennent", market: "Dépendance à l'éditeur (vendor lock-in)" },
      { criterion: 'Intégrations SI', custom: "Natives : ERP, CRM, SSO, API métier", market: "Connecteurs standards, souvent limités" },
      { criterion: 'Évolutivité', custom: "Évolue à votre rythme et vos priorités", market: "Roadmap subie de l'éditeur" },
      { criterion: 'Données & RGPD', custom: "Hébergement France, souveraineté totale", market: "Hébergement et sous-traitants variables" },
    ],
  };
}

/** Méthodologie projet en 5 étapes (alimente aussi le schema HowTo). */
export function buildMethodology(s: EnterpriseSolution): SolutionPageContent['methodology'] {
  const sl = s.shortName.toLowerCase();
  return {
    heading: `Comment se déroule un projet ${sl}`,
    intro: `De l'atelier de cadrage à la mise en production, un projet ${sl} suit 5 étapes claires sur ${s.duration}. Vous gardez la main à chaque jalon.`,
    steps: [
      { title: '1. Cadrage & ateliers métier', desc: "Ateliers avec vos équipes, cartographie des process et des données, périmètre fonctionnel budgété et planifié. Rien n'est développé avant validation." },
      { title: '2. Conception UX & architecture', desc: "Maquettes interactives, modèle de données, choix techniques et plan d'intégration au SI. Vous validez avant le développement." },
      { title: '3. Développement par sprints', desc: "Livraisons toutes les 1 à 2 semaines, démos régulières, ajustements en continu. Vous pilotez les priorités." },
      { title: '4. Recette, reprise & formation', desc: "Tests, reprise de vos données existantes, formation des utilisateurs et conduite du changement pour garantir l'adoption." },
      { title: '5. Déploiement, TMA & transfert', desc: "Mise en production, support, maintenance évolutive et transfert de compétences. La solution vous appartient." },
    ],
  };
}

/** Bloc E-E-A-T : auteur identifié + date de mise à jour. */
function buildExpertise(s: EnterpriseSolution): SolutionPageContent['expertise'] {
  return {
    author: 'Baptiste Lamidey',
    role: 'Fondateur & Lead Developer — Trinity Studio',
    blurb: `Nous concevons des projets ${s.shortName.toLowerCase()} pour ${s.audience} : stack moderne (React/Next.js, PostgreSQL), code source livré, hébergement souverain en France. Page rédigée et maintenue à jour par l'équipe Trinity Studio.`,
    updated: SOLUTIONS_UPDATED_LABEL,
  };
}

export function howToSchema(
  canonical: string,
  m: NonNullable<SolutionPageContent['methodology']>,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    '@id': `${canonical}#howto`,
    name: m.heading,
    description: m.intro,
    step: m.steps.map((st, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: st.title.replace(/^\d+\.\s*/, ''),
      text: st.desc,
    })),
  };
}
