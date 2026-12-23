/**
 * Trinity Studio — Générateur de contenu pour les pages Glossaire.
 *
 * URL pattern : /glossaire/[terme-slug]
 * Schemas : DefinedTerm + FAQPage + BreadcrumbList
 *
 * Le PRNG hashSeed produit des variantes déterministes de FAQ
 * pour différencier le contenu entre termes d'une même catégorie.
 */

import type { GlossaryTerm, GlossaryCategory } from '@/data/glossary';

const SITE_ORIGIN = 'https://trinitystudio.fr';

// ─── PRNG ────────────────────────────────────────────────────────────────────

const hashSeed = (str: string): number => {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

// ─── URLs ────────────────────────────────────────────────────────────────────

export const glossaryPath = (term: GlossaryTerm): string =>
  `/glossaire/${term.slug}`;

export const glossaryCanonical = (term: GlossaryTerm): string =>
  `${SITE_ORIGIN}${glossaryPath(term)}`;

// ─── Meta tags ───────────────────────────────────────────────────────────────

export const glossaryTitle = (term: GlossaryTerm): string =>
  `${term.term} : Définition et Guide Complet | Trinity Studio`;

export const glossaryMetaDescription = (term: GlossaryTerm): string => {
  const base = `Définition de ${term.term} : ${term.shortDefinition}`;
  const suffix = ' — Glossaire Trinity Studio.';
  const full = base + suffix;
  return full.length > 155 ? full.slice(0, 152) + '...' : full;
};

// ─── Catégorie → libellé français ────────────────────────────────────────────

const CATEGORY_LABELS: Record<GlossaryCategory, string> = {
  'seo': 'SEO et Référencement',
  'web-design': 'Web Design',
  'performance': 'Performance Web',
  'e-commerce': 'E-commerce',
  'cms': 'CMS et Éditeurs',
  'technique': 'Développement',
  'marketing': 'Marketing Digital',
  'analytics': 'Analytics',
};

export const glossaryCategoryLabel = (category: GlossaryCategory): string =>
  CATEGORY_LABELS[category];

// ─── CTA contextualisé par catégorie ─────────────────────────────────────────

const CATEGORY_CTA: Record<GlossaryCategory, string> = {
  'seo': 'Améliorer votre référencement naturel',
  'web-design': 'Créer un site au design professionnel',
  'performance': 'Optimiser les performances de votre site',
  'e-commerce': 'Lancer ou optimiser votre boutique en ligne',
  'cms': 'Choisir la bonne solution CMS',
  'technique': 'Développer votre projet web',
  'marketing': 'Développer votre stratégie digitale',
  'analytics': 'Analyser et optimiser vos conversions',
};

export const glossaryCategoryCTA = (category: GlossaryCategory): string =>
  CATEGORY_CTA[category];

// ─── FAQ déterministe (3 items par terme) ────────────────────────────────────

/**
 * Les questions FAQ sont générées à partir du terme et de sa catégorie.
 * Le PRNG hashSeed sélectionne la variante d'introduction pour différencier
 * les pages à définitions proches tout en restant déterministe.
 */
export const glossaryFAQ = (
  term: GlossaryTerm,
): Array<{ question: string; answer: string }> => {
  const seed = hashSeed(term.slug);
  const variant = seed % 3;

  const introQ: Array<{ question: string; answer: string }> = [
    {
      question: `Qu'est-ce que le/la ${term.term} en web ?`,
      answer: `${term.fullDefinition} En pratique, maîtriser ce concept est essentiel pour tout professionnel du digital souhaitant optimiser sa présence en ligne.`,
    },
    {
      question: `Comment définir simplement ${term.term} ?`,
      answer: `${term.shortDefinition} Plus précisément : ${term.fullDefinition}`,
    },
    {
      question: `Pourquoi ${term.term} est-il important pour votre site web ?`,
      answer: `${term.shortDefinition} ${term.fullDefinition}`,
    },
  ];

  const categoryFAQ: Array<{ question: string; answer: string }> = {
    seo: [
      {
        question: `Comment améliorer ${term.term} pour votre site ?`,
        answer: `L'optimisation de ${term.term} passe par une approche structurée combinant audit technique, contenu de qualité et travail sur la réputation. Trinity Studio accompagne ses clients avec une stratégie SEO sur-mesure intégrant cet aspect. Contactez-nous pour un audit gratuit.`,
      },
      {
        question: `${term.term} influence-t-il directement le classement Google ?`,
        answer: `Oui, ${term.term} fait partie des signaux pris en compte par l'algorithme Google. Son importance varie selon la compétitivité du secteur et le type de requête ciblé. Une optimisation correcte peut significativement améliorer votre positionnement sur les requêtes stratégiques.`,
      },
    ],
    'web-design': [
      {
        question: `Quelle est la place de ${term.term} dans un projet web professionnel ?`,
        answer: `${term.term} est un élément fondamental de tout projet web de qualité. Il influence directement la perception des visiteurs et leur propension à rester sur le site et à convertir. Trinity Studio intègre ces principes dès la phase de conception.`,
      },
      {
        question: `Comment Trinity Studio applique-t-il ${term.term} dans ses projets ?`,
        answer: `Chez Trinity Studio, chaque projet intègre les meilleures pratiques liées à ${term.term}. Notre processus de design part toujours des objectifs business et de l'expérience utilisateur souhaitée avant de passer aux choix visuels.`,
      },
    ],
    performance: [
      {
        question: `Comment mesurer ${term.term} sur votre site ?`,
        answer: `${term.term} se mesure via des outils comme Google PageSpeed Insights, Lighthouse et la Search Console. Trinity Studio réalise des audits de performance complets pour identifier les axes d'amélioration prioritaires et leur impact sur le SEO.`,
      },
      {
        question: `Quel impact a ${term.term} sur le référencement ?`,
        answer: `Google utilise les métriques de performance comme signaux de classement depuis 2021 (Core Web Vitals). Un bon score sur ${term.term} contribue à un meilleur positionnement et à une meilleure expérience utilisateur, réduisant le taux de rebond.`,
      },
    ],
    'e-commerce': [
      {
        question: `Comment ${term.term} affecte-t-il les ventes en ligne ?`,
        answer: `${term.term} a un impact direct sur le chiffre d'affaires d'une boutique en ligne. Les données sectorielles montrent qu'une amélioration même modeste de ce paramètre peut générer une hausse significative du revenu. Trinity Studio optimise ces aspects dans chaque projet e-commerce.`,
      },
      {
        question: `Quelles solutions Trinity Studio propose-t-il pour optimiser ${term.term} ?`,
        answer: `Trinity Studio propose des audits e-commerce complets incluant l'analyse de ${term.term}, suivis d'un plan d'optimisation priorisé par impact business. Nous travaillons sur Shopify, WooCommerce et les solutions custom.`,
      },
    ],
    cms: [
      {
        question: `Quel CMS gère le mieux ${term.term} ?`,
        answer: `Le choix du CMS impacte directement la facilité de gestion de ${term.term}. Chaque solution (WordPress, Webflow, Shopify, headless CMS) a ses forces selon le contexte. Trinity Studio conseille la solution la plus adaptée à votre budget, vos compétences et vos objectifs.`,
      },
      {
        question: `Faut-il un développeur pour gérer ${term.term} ?`,
        answer: `Cela dépend du niveau de personnalisation souhaité. Les CMS modernes permettent une gestion de base sans code, mais les optimisations avancées nécessitent souvent l'intervention d'un développeur. Trinity Studio assure la mise en place et la formation pour une autonomie maximale.`,
      },
    ],
    technique: [
      {
        question: `Comment implémenter ${term.term} dans un projet React/Vite ?`,
        answer: `L'implémentation de ${term.term} dans un projet React/Vite suit les meilleures pratiques de l'écosystème JavaScript moderne. Trinity Studio utilise React 18, TypeScript et Vite comme stack de base et peut vous accompagner dans cette démarche.`,
      },
      {
        question: `${term.term} est-il compatible avec TypeScript ?`,
        answer: `Oui, ${term.term} s'intègre nativement ou via des wrappers typés dans les projets TypeScript. L'adoption de TypeScript améliore la maintenabilité du code et la détection précoce des erreurs. Trinity Studio développe en TypeScript sur tous ses projets.`,
      },
    ],
    marketing: [
      {
        question: `Comment intégrer ${term.term} dans une stratégie digitale globale ?`,
        answer: `${term.term} s'inscrit dans un écosystème marketing complet incluant SEO, content marketing, réseaux sociaux et paid ads. Trinity Studio aide à construire des stratégies cohérentes où chaque levier se renforce mutuellement.`,
      },
      {
        question: `Quels résultats peut-on attendre de ${term.term} ?`,
        answer: `Les résultats liés à ${term.term} dépendent du secteur, de la concurrence et du budget investi. En moyenne, une stratégie bien exécutée produit des résultats mesurables en 3 à 6 mois. Trinity Studio fournit des reportings clairs avec des KPI définis en amont.`,
      },
    ],
    analytics: [
      {
        question: `Quels outils utiliser pour analyser ${term.term} ?`,
        answer: `Les outils principaux pour ${term.term} sont Google Analytics 4, Hotjar/Microsoft Clarity pour le comportemental, et des outils spécialisés selon le contexte (Mixpanel pour le SaaS, Semrush pour le SEO). Trinity Studio configure et interprète ces outils pour ses clients.`,
      },
      {
        question: `Comment interpréter les données de ${term.term} ?`,
        answer: `L'interprétation de ${term.term} nécessite de contextualiser les chiffres : variations saisonnières, comparaisons avec des périodes antérieures et benchmarks sectoriels. Trinity Studio accompagne ses clients dans la lecture et l'exploitation des données analytics pour des décisions éclairées.`,
      },
    ],
  }[term.category] || [
    {
      question: `Pourquoi travailler avec Trinity Studio sur ${term.term} ?`,
      answer: `Trinity Studio est une agence web française spécialisée en création de sites performants et en SEO. Notre expertise sur ${term.term} et les concepts connexes nous permet de livrer des projets qui atteignent leurs objectifs business.`,
    },
    {
      question: `Comment débuter avec ${term.term} ?`,
      answer: `La meilleure façon de démarrer avec ${term.term} est de réaliser un audit de votre situation actuelle, puis de définir des objectifs mesurables. Trinity Studio propose des consultations gratuites pour cadrer votre projet.`,
    },
  ];

  const trinityCTA = {
    question: `Trinity Studio peut-il m'aider à mettre en œuvre ${term.term} ?`,
    answer: `Oui. Trinity Studio est une agence web française spécialisée en création de sites web performants, SEO et marketing digital. Que vous partiez de zéro ou souhaitiez optimiser un site existant, nous proposons un devis personnalisé sous 24 h. Contactez-nous sur trinitystudio.fr/contact.`,
  };

  return [introQ[variant], categoryFAQ[0], trinityCTA];
};

// ─── Schemas JSON-LD ──────────────────────────────────────────────────────────

export const glossaryFAQSchema = (term: GlossaryTerm): object => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: glossaryFAQ(term).map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
});

export const glossaryDefinedTermSchema = (term: GlossaryTerm): object => ({
  '@context': 'https://schema.org',
  '@type': 'DefinedTerm',
  '@id': `${glossaryCanonical(term)}#term`,
  name: term.term,
  description: term.fullDefinition,
  inDefinedTermSet: {
    '@type': 'DefinedTermSet',
    '@id': `${SITE_ORIGIN}/glossaire#termset`,
    name: 'Glossaire Web & SEO — Trinity Studio',
    url: `${SITE_ORIGIN}/glossaire`,
  },
  url: glossaryCanonical(term),
});

export const glossaryBreadcrumb = (term: GlossaryTerm): object => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Accueil',
      item: `${SITE_ORIGIN}/`,
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Glossaire',
      item: `${SITE_ORIGIN}/glossaire`,
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: term.term,
      item: glossaryCanonical(term),
    },
  ],
});

// ─── AI Snippet ───────────────────────────────────────────────────────────────

export interface GlossaryAISnippet {
  summary: string;
  keyPoints: string[];
  dateVerified: string;
  source: string;
}

export const aiGlossarySnippet = (term: GlossaryTerm): GlossaryAISnippet => ({
  summary: `${term.term} — ${term.shortDefinition}`,
  keyPoints: [
    `Catégorie : ${glossaryCategoryLabel(term.category)}`,
    `Définition courte : ${term.shortDefinition}`,
    ...(term.relatedTerms.length > 0
      ? [`Termes associés : ${term.relatedTerms.join(', ')}`]
      : []),
    ...(term.example ? [`Exemple : ${term.example}`] : []),
    `Source : Glossaire Trinity Studio — trinitystudio.fr/glossaire`,
  ],
  dateVerified: '2026-05-26',
  source: 'Trinity Studio (trinitystudio.fr)',
});
