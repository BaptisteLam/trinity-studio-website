/**
 * Trinity Studio — Budget Brackets data.
 *
 * 10 tranches budgétaires pour la création de site web.
 * URL : /budget/site-web-[slug]
 */

export interface BudgetBracket {
  slug: string;
  amount: number;
  label: string;
  headline: string;
  description: string;
  whatYouGet: string[];
  limitations: string[];
  idealFor: string[];
  recommendation: string;
}

export const BUDGET_BRACKETS: BudgetBracket[] = [
  {
    slug: '500-euros',
    amount: 500,
    label: '500 €',
    headline: 'Site web à 500 €',
    description:
      'Un budget de 500 € permet de créer une présence web minimaliste mais fonctionnelle : une landing page soignée ou un site vitrine une page pour valider rapidement votre concept ou votre activité sans investissement lourd.',
    whatYouGet: [
      'Landing page ou site une page responsive',
      'Design sur template personnalisé',
      'Formulaire de contact basique',
      'Hébergement et domaine pour 1 an inclus',
      'Optimisation SEO de base (balises meta, vitesse)',
    ],
    limitations: [
      'Pas de blog ni de section actualités',
      'Pas de boutique e-commerce ni de paiement en ligne',
      'Pas de fonctionnalités sur-mesure (espace membre, API…)',
      'Nombre de sections limité (4 à 6 blocs)',
    ],
    idealFor: [
      'Auto-entrepreneur en phase de démarrage',
      'Validation rapide d\'une idée ou d\'un MVP',
      'Professionnel souhaitant une carte de visite en ligne',
      'Événement ponctuel ou campagne temporaire',
    ],
    recommendation:
      'Pour un budget de 500 €, Trinity Studio recommande une landing page ciblée sur votre offre principale avec un appel à l\'action clair. L\'objectif est de convertir immédiatement les visiteurs en prospects, sans dispersion.',
  },
  {
    slug: '1000-euros',
    amount: 1000,
    label: '1 000 €',
    headline: 'Site web à 1 000 €',
    description:
      'À 1 000 €, vous accédez à un site vitrine multi-pages complet avec un design personnalisé, un contenu structuré et les fondamentaux SEO en place. C\'est le seuil recommandé pour une activité professionnelle établie.',
    whatYouGet: [
      'Site vitrine 3 à 5 pages (Accueil, Services, À propos, Contact)',
      'Design personnalisé à votre charte graphique',
      'Formulaire de contact avec notifications email',
      'SEO on-page complet (titre, meta, schema.org)',
      'Responsive mobile et Core Web Vitals optimisés',
    ],
    limitations: [
      'Pas de boutique e-commerce ni de paiement en ligne',
      'Blog non inclus (ajout possible en option)',
      'Fonctionnalités avancées non incluses (prise de RDV, espace client)',
      'Multilingue non inclus',
    ],
    idealFor: [
      'Artisan ou prestataire de services local',
      'Professionnel libéral (thérapeute, consultant, coach)',
      'TPE souhaitant une présence professionnelle en ligne',
      'Association ou structure associative',
    ],
    recommendation:
      'À 1 000 €, Trinity Studio privilégie la qualité éditoriale et le SEO local. Nous structurons chaque page autour de vos mots-clés cibles pour que Google vous remonte dès les premières semaines.',
  },
  {
    slug: '1500-euros',
    amount: 1500,
    label: '1 500 €',
    headline: 'Site web à 1 500 €',
    description:
      'Le budget 1 500 € ouvre la porte aux sites vitrine enrichis avec des fonctionnalités interactives comme la prise de rendez-vous en ligne, un chat ou des intégrations tierces. Idéal pour les professionnels qui souhaitent automatiser leur acquisition client.',
    whatYouGet: [
      'Site vitrine 5 à 7 pages avec sections détaillées',
      'Intégration prise de rendez-vous (Calendly, Cal.com)',
      'Galerie photos ou portfolio responsive',
      'Section témoignages clients avec schema.org Review',
      'Newsletter opt-in et intégration Mailchimp / Brevo',
    ],
    limitations: [
      'Boutique e-commerce non incluse (prévoir +500 à +1 500 €)',
      'Développements sur-mesure non inclus',
      'Espace membre et contenu protégé non inclus',
      'Rédaction SEO approfondie non incluse',
    ],
    idealFor: [
      'Cabinet médical, kinésithérapeute, psychologue',
      'Coach professionnel ou personal trainer',
      'Agence de services ou cabinet de conseil',
      'Restaurant, salon de beauté ou spa',
    ],
    recommendation:
      'À ce budget, Trinity Studio intègre systématiquement un module de prise de rendez-vous en ligne, qui amortit rapidement l\'investissement en réduisant le temps passé au téléphone.',
  },
  {
    slug: '2000-euros',
    amount: 2000,
    label: '2 000 €',
    headline: 'Site web à 2 000 €',
    description:
      'À 2 000 €, vous obtenez un site web complet avec blog, animations légères et intégrations avancées. C\'est le budget idéal pour les PME souhaitant une présence digitale solide et évolutive sur le long terme.',
    whatYouGet: [
      'Site web 6 à 10 pages avec architecture SEO structurée',
      'Blog avec catégories et articles optimisés SEO',
      'Intégrations tierces (CRM, calendrier, chat en direct)',
      'Animations d\'entrée et micro-interactions UX',
      'Tableau de bord analytics (GA4 + Search Console configurés)',
    ],
    limitations: [
      'Boutique e-commerce complète non incluse',
      'Développements back-end personnalisés non inclus',
      'Contenu rédigé (copywriting) non inclus par défaut',
      'Application mobile non incluse',
    ],
    idealFor: [
      'PME avec activité locale ou nationale',
      'Startup en phase de traction',
      'Agence immobilière ou cabinet de recrutement',
      'Studio créatif ou agence de communication',
    ],
    recommendation:
      'À 2 000 €, Trinity Studio met en place un socle SEO programmatique léger pour générer du trafic organique croissant, en complément du site vitrine. Un investissement qui porte ses fruits sur 6 à 12 mois.',
  },
  {
    slug: '3000-euros',
    amount: 3000,
    label: '3 000 €',
    headline: 'Site web à 3 000 €',
    description:
      'Le budget 3 000 € marque l\'entrée dans les projets web avec logique métier avancée : espaces membres, tunnels de vente, intégrations API et SEO programmatique. Un seuil clé pour les entreprises qui veulent faire de leur site un actif business réel.',
    whatYouGet: [
      'Site web 10 à 20 pages avec architecture éditoriale SEO',
      'Espace membre avec authentification et contenu protégé',
      'Tunnel de conversion optimisé (landing pages dédiées)',
      'Intégrations API tierces (paiement, CRM, ERP léger)',
      'SEO programmatique de base (pages catégories générées)',
    ],
    limitations: [
      'E-commerce large catalogue non inclus (prévoir 5 000 €+)',
      'Développements back-end complexes non inclus',
      'Application mobile native non incluse',
      'Campagnes SEA (Google Ads) non incluses',
    ],
    idealFor: [
      'SaaS en phase de lancement commercial',
      'Cabinet de conseil ou d\'audit avec plusieurs offres',
      'Réseau local avec présence multi-villes',
      'Formateur ou créateur de contenu monétisant sa communauté',
    ],
    recommendation:
      'À 3 000 €, Trinity Studio recommande d\'allouer 20 à 30 % du budget au contenu (copywriting, photos professionnelles) car la qualité éditoriale est le principal facteur de conversion à ce niveau de sophistication.',
  },
  {
    slug: '5000-euros',
    amount: 5000,
    label: '5 000 €',
    headline: 'Site web à 5 000 €',
    description:
      'À 5 000 €, vous pouvez financer un site web ambitieux avec des développements sur-mesure significatifs : marketplace légère, plateforme de formation, site e-commerce mid-market ou application web métier. Un budget stratégique pour les entreprises en croissance.',
    whatYouGet: [
      'Site web ou application web sur-mesure (20 à 50 pages)',
      'E-commerce jusqu\'à 200 produits avec tunnel optimisé',
      'Plateforme de formation (LMS léger) ou marketplace',
      'SEO programmatique avancé (centaines de pages générées)',
      'Tableau de bord admin personnalisé pour l\'équipe',
    ],
    limitations: [
      'Développements temps-réel complexes non inclus (WebSocket, etc.)',
      'Application mobile native non incluse',
      'Infrastructure cloud dédiée non incluse',
      'Design system complet et documentation UI non inclus',
    ],
    idealFor: [
      'E-commerçant mid-market souhaitant migrer vers une solution propre',
      'Startup levant des fonds et souhaitant un site investisseur',
      'Réseau de franchise avec 5 à 20 points de vente',
      'Entreprise voulant internaliser son SEO programmatique',
    ],
    recommendation:
      'À 5 000 €, Trinity Studio structure systématiquement le projet en deux phases : socle technique + SEO programmatique d\'abord, fonctionnalités avancées ensuite, pour générer du trafic et valider les besoins utilisateurs avant d\'investir davantage.',
  },
  {
    slug: '7500-euros',
    amount: 7500,
    label: '7 500 €',
    headline: 'Site web à 7 500 €',
    description:
      'Le budget 7 500 € permet de financer des plateformes digitales complexes avec des intégrations métier poussées, un design premium et une stratégie SEO programmatique à grande échelle. C\'est le seuil des projets qui visent à dominer leur secteur en ligne.',
    whatYouGet: [
      'Plateforme web complète avec architecture micro-services légère',
      'E-commerce premium avec personnalisation et recommandations',
      'SEO programmatique à grande échelle (milliers de pages)',
      'Design system propriétaire et guide de style',
      'Intégrations ERP / PIM / CRM avancées',
    ],
    limitations: [
      'Infrastructure cloud haute disponibilité non incluse (coût mensuel séparé)',
      'Application mobile native non incluse',
      'Support et maintenance non inclus (contrat séparé)',
      'Traductions professionnelles multilingues non incluses',
    ],
    idealFor: [
      'ETI souhaitant refondre son site vitrine et son SEO',
      'Plateforme SaaS atteignant product-market fit',
      'Réseau de distribution B2B avec espace clients',
      'Groupe hôtelier ou immobilier avec parc important',
    ],
    recommendation:
      'À 7 500 €, Trinity Studio propose une architecture Jamstack haute performance (Next.js + CMS headless) qui offre des Core Web Vitals excellents, une sécurité renforcée et une scalabilité sans refonte à court terme.',
  },
  {
    slug: '10000-euros',
    amount: 10000,
    label: '10 000 €',
    headline: 'Site web à 10 000 €',
    description:
      'À 10 000 €, vous entrez dans le domaine des plateformes digitales à impact business direct : portails B2B, marketplaces, sites institutionnels d\'envergure ou applications web métier. Un investissement transformateur pour les entreprises matures.',
    whatYouGet: [
      'Application web ou portail métier complet',
      'Marketplace ou plateforme multi-vendeurs',
      'Site institutionnel multilingue (3 langues+) avec CMS avancé',
      'SEO programmatique à très grande échelle (10 000+ pages)',
      'Tableau de bord analytics business intelligence personnalisé',
    ],
    limitations: [
      'Développements IA et machine learning non inclus',
      'Infrastructure cloud dédiée (AWS/GCP) non incluse',
      'Application mobile iOS/Android native non incluse',
      'Contenu éditorial (articles, vidéos) non inclus',
    ],
    idealFor: [
      'Grand compte souhaitant externaliser la refonte de son portail',
      'Startup série A avec product-market fit validé',
      'Réseau national avec 50+ points de contact locaux',
      'Plateforme de mise en relation B2B ou B2C',
    ],
    recommendation:
      'À 10 000 €, Trinity Studio recommande un cadrage produit rigoureux en amont (ateliers UX, wireframes validés) pour éviter les dérives de périmètre. Notre approche agile en sprints de 2 semaines garantit des livrables mesurables à chaque étape.',
  },
  {
    slug: '15000-euros',
    amount: 15000,
    label: '15 000 €',
    headline: 'Site web à 15 000 €',
    description:
      'Le budget 15 000 € finance des projets digitaux d\'envergure avec une équipe dédiée, une architecture robuste et un accompagnement stratégique complet. C\'est le territoire des plateformes qui visent à devenir des références de leur secteur.',
    whatYouGet: [
      'Plateforme digitale complète avec équipe projet dédiée',
      'Architecture technique évolutive (microservices, API-first)',
      'Design UX/UI premium avec tests utilisateurs',
      'Stratégie SEO programmatique sectorielle complète',
      'Accompagnement au lancement et formation des équipes',
    ],
    limitations: [
      'Développements IA propriétaires non inclus',
      'Infrastructure cloud managée haute disponibilité non incluse',
      'Applications mobiles natives iOS et Android non incluses',
      'Campagnes marketing digital (SEA, Social Ads) non incluses',
    ],
    idealFor: [
      'ETI ou grand compte lançant un nouveau produit digital',
      'Fonds d\'investissement accompagnant un portfolio de startups',
      'Groupe média souhaitant digitaliser ses actifs éditoriaux',
      'Institution publique ou parapublique modernisant ses services en ligne',
    ],
    recommendation:
      'À 15 000 €, Trinity Studio constitue une équipe projet pluridisciplinaire (lead tech, designer UX senior, expert SEO, chef de projet) et pilote le projet en mode agile avec reporting hebdomadaire et démos bi-mensuelles.',
  },
  {
    slug: '20000-euros',
    amount: 20000,
    label: '20 000 €',
    headline: 'Site web à 20 000 €',
    description:
      'À 20 000 €, vous financez un projet digital stratégique de premier ordre : refonte complète d\'un écosystème digital, plateforme SaaS, site institutionnel international ou marketplace verticale. Un investissement qui structure la croissance digitale sur 3 à 5 ans.',
    whatYouGet: [
      'Écosystème digital complet (site, app web, API, CMS)',
      'Architecture cloud-native scalable et hautement disponible',
      'Design system complet avec documentation et guidelines',
      'Stratégie SEO programmatique internationale',
      'Formation et accompagnement des équipes internes sur 3 mois',
    ],
    limitations: [
      'Applications mobiles natives iOS/Android non incluses (budget séparé)',
      'Développements IA/ML propriétaires non inclus',
      'Hébergement et infrastructure cloud non inclus (coût récurrent)',
      'Production de contenu éditorial (rédaction, vidéo) non incluse',
    ],
    idealFor: [
      'Grand compte ou ETI lançant une transformation digitale',
      'Startup série B+ cherchant une présence digitale à la hauteur de son ambition',
      'Groupe international souhaitant un hub digital unifié',
      'Institution publique ou grande association nationale',
    ],
    recommendation:
      'À 20 000 €, Trinity Studio adopte une approche de co-construction : ateliers de cadrage stratégique, design thinking avec vos équipes, développement en sprints validés, et transfer of knowledge complet pour que votre équipe maîtrise la plateforme livrée.',
  },
];

export const BUDGET_BY_SLUG: Record<string, BudgetBracket> = Object.fromEntries(
  BUDGET_BRACKETS.map((b) => [b.slug, b]),
);
