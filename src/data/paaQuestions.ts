/**
 * Trinity Studio — Questions PAA (People Also Ask) pour l'agence web.
 *
 * 20 questions couvrant les thématiques prix, délais, technique, agence, SEO
 * et conseil. Chaque entrée produit une page /faq/[question-slug]-[city-slug]
 * via le générateur `paaContent.ts`.
 *
 * Stratégie : les shortAnswer alimentent les données structurées (FAQPage
 * JSON-LD) ; les réponses longues sont générées côté paaContent.ts en
 * fonction de la ville pour assurer l'unicité du contenu.
 *
 * Sprint 2 — programme SEO programmatique Trinity Studio.
 */

export interface PAAQuestion {
  /** Slug kebab-case, URL-friendly (sans accents) */
  slug: string;
  /** Question en français, telle qu'elle apparaît dans les PAA Google */
  question: string;
  /** Réponse courte (1 phrase, sans contexte ville) — utilisée dans les données structurées */
  shortAnswer: string;
  /** Catégorie thématique */
  category: 'prix' | 'delai' | 'technique' | 'agence' | 'seo' | 'conseil';
}

export const PAA_QUESTIONS: PAAQuestion[] = [
  // ─── Prix ──────────────────────────────────────────────────────────────────
  {
    slug: 'combien-coute-un-site-web',
    question: 'Combien coûte un site web ?',
    shortAnswer:
      'Le prix d’un site web varie de 500 € pour une vitrine TPE à plus de 15 000 € pour une application web sur-mesure, selon la complexité fonctionnelle et le prestataire choisi.',
    category: 'prix',
  },
  {
    slug: 'combien-coute-la-maintenance-d-un-site-web',
    question: 'Combien coûte la maintenance d’un site web ?',
    shortAnswer:
      'La maintenance d’un site web représente généralement 10 à 20 % du coût de création par an, soit entre 50 € et 300 € par mois pour la plupart des sites professionnels.',
    category: 'prix',
  },
  {
    slug: 'combien-coute-une-refonte-de-site-web',
    question: 'Combien coûte une refonte de site web ?',
    shortAnswer:
      'Une refonte de site web coûte entre 900 € et 8 000 € selon l’ampleur des modifications, la migration SEO à préserver et la refonte graphique incluse.',
    category: 'prix',
  },
  {
    slug: 'combien-coute-un-nom-de-domaine',
    question: 'Combien coûte un nom de domaine ?',
    shortAnswer:
      'Un nom de domaine en .fr ou .com coûte entre 8 € et 20 € par an ; les extensions premium ou géographiques peuvent atteindre 50 € à 100 € par an.',
    category: 'prix',
  },
  {
    slug: 'combien-coute-une-application-mobile',
    question: 'Combien coûte une application mobile ?',
    shortAnswer:
      'Le développement d’une application mobile démarre à partir de 5 000 € pour un MVP simple et peut dépasser 50 000 € pour une app native complète sur iOS et Android.',
    category: 'prix',
  },

  // ─── Délais ────────────────────────────────────────────────────────────────
  {
    slug: 'combien-de-temps-pour-creer-un-site-web',
    question: 'Combien de temps faut-il pour créer un site web ?',
    shortAnswer:
      'La création d’un site vitrine prend de 3 à 10 jours ; un e-commerce ou une application web demande entre 2 et 8 semaines selon la complexité fonctionnelle.',
    category: 'delai',
  },
  {
    slug: 'combien-de-temps-pour-remonter-dans-google',
    question: 'Combien de temps faut-il pour remonter dans Google ?',
    shortAnswer:
      'Les premiers résultats SEO apparaissent généralement entre 3 et 6 mois après l’optimisation ; le SEO local peut progresser plus rapidement sur des requêtes géolocalisées.',
    category: 'delai',
  },

  // ─── Technique ─────────────────────────────────────────────────────────────
  {
    slug: 'quel-cms-choisir-pour-mon-site-web',
    question: 'Quel CMS choisir pour mon site web ?',
    shortAnswer:
      'WordPress convient à la majorité des sites vitrine et blogs, Shopify est optimal pour le e-commerce, tandis que des solutions headless comme Webflow ou Next.js s’imposent pour les besoins avancés.',
    category: 'technique',
  },
  {
    slug: 'combien-de-pages-pour-un-site-vitrine',
    question: 'Combien de pages faut-il pour un site vitrine ?',
    shortAnswer:
      'Un site vitrine efficace comprend généralement 5 à 8 pages essentielles : accueil, services, à propos, réalisations, contact, et éventuellement un blog pour le référencement.',
    category: 'technique',
  },
  {
    slug: 'quelle-difference-site-vitrine-e-commerce',
    question: 'Quelle est la différence entre site vitrine et e-commerce ?',
    shortAnswer:
      'Un site vitrine présente votre activité et génère des contacts ; un site e-commerce intègre un catalogue produit, un tunnel de paiement et une gestion des commandes.',
    category: 'technique',
  },
  {
    slug: 'c-est-quoi-un-site-responsive',
    question: 'Qu’est-ce qu’un site web responsive ?',
    shortAnswer:
      'Un site responsive adapte automatiquement son affichage à la taille de l’écran (mobile, tablette, desktop), ce qui est indispensable pour le SEO et l’expérience utilisateur.',
    category: 'technique',
  },
  {
    slug: 'faut-il-un-hebergement-pour-son-site-web',
    question: 'Faut-il payer un hébergement pour son site web ?',
    shortAnswer:
      'Oui, tout site web nécessite un hébergement : les solutions mutualisées démarrent à 3 € par mois, les VPS à 15 €, et les hébergements cloud à 20 € par mois selon le trafic.',
    category: 'technique',
  },
  {
    slug: 'quelle-difference-wordpress-wix',
    question: 'Quelle est la différence entre WordPress et Wix ?',
    shortAnswer:
      'WordPress offre une flexibilité totale et un meilleur potentiel SEO mais nécessite des compétences techniques ; Wix est plus simple à prendre en main mais limite les possibilités de personnalisation avancée.',
    category: 'technique',
  },

  // ─── Agence ────────────────────────────────────────────────────────────────
  {
    slug: 'faut-il-un-site-web-pour-son-entreprise',
    question: 'Faut-il un site web pour son entreprise ?',
    shortAnswer:
      'Oui : 70 % des consommateurs recherchent une entreprise en ligne avant de la contacter ; sans site web, une entreprise est invisible pour la majorité de ses clients potentiels.',
    category: 'agence',
  },
  {
    slug: 'vaut-il-mieux-agence-ou-freelance',
    question: 'Vaut-il mieux travailler avec une agence web ou un freelance ?',
    shortAnswer:
      'Une agence offre une équipe pluridisciplinaire, une garantie de continuité et une gestion de projet structurée ; un freelance propose souvent plus de réactivité et des tarifs plus compétitifs pour des projets simples.',
    category: 'agence',
  },
  {
    slug: 'comment-choisir-son-agence-web',
    question: 'Comment choisir son agence web ?',
    shortAnswer:
      'Évaluez le portfolio, les références clients, la transparence sur les tarifs, la maîtrise du SEO et la clarté du process de projet avant de signer avec une agence web.',
    category: 'agence',
  },

  // ─── SEO ───────────────────────────────────────────────────────────────────
  {
    slug: 'comment-ameliorer-le-referencement-de-son-site',
    question: 'Comment améliorer le référencement de son site ?',
    shortAnswer:
      'L’amélioration du référencement naturel passe par l’optimisation technique (vitesse, structure), la production de contenu pertinent ciblant des mots-clés choisis, et l’acquisition de liens entrants de qualité.',
    category: 'seo',
  },
  {
    slug: 'qu-est-ce-que-le-taux-de-conversion',
    question: 'Qu’est-ce que le taux de conversion d’un site web ?',
    shortAnswer:
      'Le taux de conversion mesure le pourcentage de visiteurs qui réalisent une action souhaitée (achat, prise de contact, inscription) ; la moyenne e-commerce tourne autour de 2 à 4 %.',
    category: 'seo',
  },

  // ─── Conseil ───────────────────────────────────────────────────────────────
  {
    slug: 'faut-il-un-site-web-ou-une-application-mobile',
    question: 'Faut-il un site web ou une application mobile ?',
    shortAnswer:
      'Un site web s’impose pour la visibilité, le SEO et la polyvalence ; une application mobile est pertinente si votre usage nécessite des fonctionnalités natives (géolocalisation, notifications push, accès hors ligne).',
    category: 'conseil',
  },
  {
    slug: 'comment-securiser-son-site-web',
    question: 'Comment sécuriser son site web ?',
    shortAnswer:
      'La sécurité d’un site repose sur un certificat SSL, des mises à jour régulières (CMS, plugins), des sauvegardes automatiques, et des règles de mot de passe et d’accès renforcées.',
    category: 'conseil',
  },
];

/**
 * Accès rapide par slug — utile pour les routes dynamiques /faq/[slug].
 * Clé : question.slug → valeur : PAAQuestion
 */
export const PAA_QUESTIONS_BY_SLUG: Record<string, PAAQuestion> =
  Object.fromEntries(PAA_QUESTIONS.map((q) => [q.slug, q]));
