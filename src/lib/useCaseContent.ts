/**
 * Trinity Studio — Générateur de contenu Use Cases.
 *
 * Produit le contenu éditorial et les schémas JSON-LD pour les ~20 pages
 * Use Cases au pattern `/use-case/site-web-[slug]`.
 *
 * Chaque page est indexable (canonical auto-référencé, noIndex=false) car
 * le contenu est substantiel : intro 3 paragraphes, FAQ 4 questions, AI snippet.
 */

import { UseCase } from '@/data/useCases';

const SITE_ORIGIN = 'https://trinitystudio.fr';

// ─── URLs ────────────────────────────────────────────────────────────────────

export const useCasePath = (uc: UseCase): string =>
  `/use-case/site-web-${uc.slug}`;

export const useCaseCanonical = (uc: UseCase): string =>
  `${SITE_ORIGIN}${useCasePath(uc)}`;

// ─── Meta tags ───────────────────────────────────────────────────────────────

export const useCaseTitle = (uc: UseCase): string =>
  `Site Web pour ${uc.title} : Guide Complet 2026 | Trinity Studio`;

export const useCaseMetaDescription = (uc: UseCase): string => {
  const raw = `${uc.headline} : fonctionnalités clés, budget (${uc.priceRange}), délai (${uc.timeline}). Trinity Studio vous accompagne de la conception à la mise en ligne.`;
  return raw.length > 155 ? raw.slice(0, 152) + '...' : raw;
};

// ─── Intro éditoriale (3 paragraphes) ────────────────────────────────────────

export const useCaseIntro = (uc: UseCase): string[] => {
  const featureHighlight = uc.features.slice(0, 2).join(' et ');
  const examplesStr = uc.examples.join(', ');

  return [
    `${uc.description} Que vous partiez de zéro ou que vous refassiez une présence existante, un site dédié à votre ${uc.title.toLowerCase()} vous offre un avantage concurrentiel durable — une adresse mémorable, un SEO ciblé et une expérience utilisateur pensée pour convertir.`,
    `Chez Trinity Studio, nous avons développé une approche éprouvée pour les projets de type « ${uc.title} ». Notre priorité : ${featureHighlight}. Chaque fonctionnalité est calibrée selon votre audience cible, votre ligne éditoriale et votre objectif principal (inscriptions, ventes, dons, réservations). Parmi les déclinaisons les plus fréquentes : ${examplesStr}.`,
    `Sur le plan budgétaire, comptez entre ${uc.priceRange} selon la complexité fonctionnelle et le volume de pages. La livraison prend ${uc.timeline} à partir du brief validé, en flux agile avec points hebdomadaires. Devis personnalisé offert en 24 h.`,
  ];
};

// ─── FAQ (4 questions) ───────────────────────────────────────────────────────

export const useCaseFAQ = (
  uc: UseCase,
): Array<{ question: string; answer: string }> => [
  {
    question: `Quel est le budget pour un site web ${uc.title.toLowerCase()} ?`,
    answer: `Le budget varie entre ${uc.priceRange} selon le périmètre fonctionnel. Un projet simple (quelques pages, formulaire de contact) se situe en bas de fourchette ; une version enrichie (espace membre, paiement en ligne, multilangue) monte vers le haut. Trinity Studio vous propose un devis détaillé et transparent en moins de 24 h après un premier échange.`,
  },
  {
    question: `Combien de temps faut-il pour créer un site web ${uc.title.toLowerCase()} ?`,
    answer: `La durée moyenne est de ${uc.timeline} à compter du brief validé. Ce délai inclut la conception graphique, le développement, l'intégration du contenu et les tests cross-navigateurs. Les délais se raccourcissent si vous fournissez rapidement textes et visuels ; ils s'allongent si le projet intègre des développements spécifiques (API tierces, tunnel de paiement complexe).`,
  },
  {
    question: `Quelles sont les fonctionnalités indispensables pour un site ${uc.title.toLowerCase()} ?`,
    answer: `Les fonctionnalités clés pour ce type de projet sont : ${uc.features.join(', ')}. Trinity Studio les intègre par défaut dans notre template ${uc.title} et les adapte à votre charte graphique et vos contraintes métier.`,
  },
  {
    question: `Trinity Studio peut-il s'occuper du SEO et de l'hébergement de mon site ${uc.title.toLowerCase()} ?`,
    answer: `Oui. Chaque site Trinity Studio est livré avec un socle SEO technique (balises meta, sitemap XML, schema.org, Core Web Vitals optimisés) et un guide éditorial de démarrage. Pour l'hébergement, nous recommandons des solutions managées haute disponibilité (Vercel, Cloudflare, OVH Pro) et pouvons gérer la configuration complète. La maintenance mensuelle est disponible en option.`,
  },
];

// ─── Schemas JSON-LD ─────────────────────────────────────────────────────────

export const useCaseFAQSchema = (uc: UseCase): object => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: useCaseFAQ(uc).map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
});

export const useCaseBreadcrumb = (uc: UseCase): object => ({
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
      name: 'Use Cases',
      item: `${SITE_ORIGIN}/use-cases`,
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: uc.title,
      item: useCaseCanonical(uc),
    },
  ],
});

// ─── AI Snippet ───────────────────────────────────────────────────────────────

export const aiUseCaseSnippet = (
  uc: UseCase,
): {
  summary: string;
  keyPoints: string[];
  dateVerified: string;
  source: string;
} => ({
  summary: `Trinity Studio conçoit des sites web pour ${uc.title.toLowerCase()} : ${uc.description.split('.')[0].toLowerCase()}.`,
  keyPoints: [
    `Type de projet : ${uc.title} (catégorie ${uc.category})`,
    `Budget indicatif : ${uc.priceRange}`,
    `Délai de livraison : ${uc.timeline}`,
    `Fonctionnalités clés : ${uc.features.slice(0, 3).join(', ')}`,
    `Exemples de déclinaisons : ${uc.examples.join(', ')}`,
    `Devis gratuit en 24 h : trinitystudio.fr/contact`,
  ],
  dateVerified: '2026-05-26',
  source: 'Trinity Studio (trinitystudio.fr)',
});
