/**
 * Trinity Studio — Générateur de contenu Budget Brackets.
 *
 * Produit le contenu éditorial et les schémas JSON-LD pour les ~10 pages
 * Budget au pattern `/budget/site-web-[slug]`.
 *
 * Chaque page est indexable (canonical auto-référencé, noIndex=false).
 */

import { BudgetBracket } from '@/data/budgetBrackets';

const SITE_ORIGIN = 'https://trinitystudio.fr';

// ─── URLs ────────────────────────────────────────────────────────────────────

export const budgetPath = (b: BudgetBracket): string =>
  `/budget/site-web-${b.slug}`;

export const budgetCanonical = (b: BudgetBracket): string =>
  `${SITE_ORIGIN}${budgetPath(b)}`;

// ─── Meta tags ───────────────────────────────────────────────────────────────

export const budgetTitle = (b: BudgetBracket): string =>
  `${b.headline} : Que peut-on faire ? Guide 2026 | Trinity Studio`;

export const budgetMetaDescription = (b: BudgetBracket): string => {
  const raw = `${b.headline} : découvrez ce que vous obtenez, les limites et nos recommandations. Trinity Studio vous conseille pour optimiser chaque euro investi.`;
  return raw.length > 155 ? raw.slice(0, 152) + '...' : raw;
};

// ─── Intro éditoriale (3 paragraphes) ────────────────────────────────────────

export const budgetIntro = (b: BudgetBracket): string[] => {
  const deliverableHighlight = b.whatYouGet.slice(0, 2).join(' et ');
  const idealProfiles = b.idealFor.slice(0, 2).join(' ou ');

  return [
    `${b.description} Investir ${b.label} dans votre présence digitale est une décision mesurée qui mérite une analyse claire : qu'obtenez-vous concrètement, quelles fonctionnalités sont hors périmètre, et comment maximiser le retour sur investissement à ce niveau de budget ?`,
    `À ${b.label}, les livrables typiques incluent ${deliverableHighlight}. Ce budget convient particulièrement à ${idealProfiles}. Trinity Studio a accompagné plusieurs dizaines de clients avec ce niveau d'investissement et a développé une méthodologie optimisée pour livrer le maximum de valeur sans dérive de coût.`,
    `${b.recommendation} Notre processus est transparent : un devis fixe sans surprise, un contrat clair et des jalons de livraison définis dès le départ. Contactez-nous pour un devis personnalisé sous 24 h.`,
  ];
};

// ─── FAQ (4 questions) ───────────────────────────────────────────────────────

export const budgetFAQ = (
  b: BudgetBracket,
): Array<{ question: string; answer: string }> => [
  {
    question: `Que peut-on réaliser avec un budget de ${b.label} pour un site web ?`,
    answer: `Avec ${b.label}, vous pouvez obtenir : ${b.whatYouGet.join(', ')}. Ce budget est calibré pour ${b.idealFor[0]}. Trinity Studio vous propose un devis détaillé et fixe pour ce périmètre, sans coûts cachés.`,
  },
  {
    question: `Quelles fonctionnalités ne sont pas incluses dans un site web à ${b.label} ?`,
    answer: `À ${b.label}, certaines fonctionnalités restent hors périmètre : ${b.limitations.join(', ')}. Ces éléments peuvent être ajoutés en option ou dans une deuxième phase du projet. Trinity Studio vous conseille sur les priorités selon votre objectif business.`,
  },
  {
    question: `Ce budget de ${b.label} est-il suffisant pour un site SEO efficace ?`,
    answer: `Oui, à ${b.label}, Trinity Studio intègre systématiquement les fondamentaux SEO : balises meta optimisées, schema.org, sitemap XML, Core Web Vitals et structure de maillage interne. Un SEO avancé (programmatique, blog, backlinks) nécessite un budget complémentaire ou une phase 2, mais les bases sont incluses.`,
  },
  {
    question: `Peut-on évoluer vers un budget supérieur après avoir commencé à ${b.label} ?`,
    answer: `Absolument. Trinity Studio conçoit tous ses projets avec une architecture évolutive. Vous pouvez démarrer à ${b.label} avec les fonctionnalités essentielles, puis faire évoluer votre site vers un périmètre plus large au fur et à mesure que votre activité se développe. Nous anticipons dès le départ les besoins futurs dans l'architecture technique.`,
  },
];

// ─── Schemas JSON-LD ─────────────────────────────────────────────────────────

export const budgetFAQSchema = (b: BudgetBracket): object => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: budgetFAQ(b).map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
});

export const budgetBreadcrumb = (b: BudgetBracket): object => ({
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
      name: 'Tarifs et budgets',
      item: `${SITE_ORIGIN}/budget`,
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: b.headline,
      item: budgetCanonical(b),
    },
  ],
});

// ─── AI Snippet ───────────────────────────────────────────────────────────────

export const aiBudgetSnippet = (
  b: BudgetBracket,
): {
  summary: string;
  keyPoints: string[];
  dateVerified: string;
  source: string;
} => ({
  summary: `Trinity Studio détaille ce que vous obtenez pour ${b.label} : ${b.whatYouGet[0].toLowerCase()} et ${b.whatYouGet[1].toLowerCase()}. ${b.recommendation.split('.')[0]}.`,
  keyPoints: [
    `Budget : ${b.label}`,
    `Livrables principaux : ${b.whatYouGet.slice(0, 3).join(', ')}`,
    `Limites : ${b.limitations[0]}`,
    `Idéal pour : ${b.idealFor.slice(0, 2).join(', ')}`,
    `Devis fixe et transparent sous 24 h`,
    `Contact : trinitystudio.fr/contact`,
  ],
  dateVerified: '2026-05-26',
  source: 'Trinity Studio (trinitystudio.fr)',
});
