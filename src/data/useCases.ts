/**
 * Trinity Studio — Use Cases data.
 *
 * 20 types d'événements / cas d'usage pour la création de site web.
 * URL : /use-case/site-web-[slug]
 */

export type UseCaseCategory =
  | 'evenement'
  | 'professionnel'
  | 'communautaire'
  | 'commercial';

export interface UseCase {
  slug: string;
  title: string;
  headline: string;
  description: string;
  category: UseCaseCategory;
  features: string[];
  examples: string[];
  priceRange: string;
  timeline: string;
}

export const USE_CASES: UseCase[] = [
  {
    slug: 'mariage',
    title: 'Mariage',
    headline: 'Site web pour Mariage',
    description:
      'Un site web de mariage centralise toutes les informations pour vos invités : programme, lieu, hébergements et liste de mariage. Il crée une expérience mémorable avant même le grand jour et facilite la logistique pour les mariés comme pour les invités.',
    category: 'evenement',
    features: [
      'Compte à rebours avant la cérémonie',
      'RSVP en ligne avec gestion des régimes alimentaires',
      'Galerie photos et vidéos du couple',
      'Carte interactive des lieux (cérémonie + réception)',
      'Liste de mariage intégrée ou lien vers registre',
      'FAQ pour les invités (hôtels, transports, dress code)',
    ],
    examples: ['Mariage civil et laïque', 'Mariage religieux', 'Mariage destination (étranger)'],
    priceRange: '800 € – 2 500 €',
    timeline: '1 à 3 semaines',
  },
  {
    slug: 'seminaire-entreprise',
    title: "Séminaire d'Entreprise",
    headline: "Site web pour Séminaire d'Entreprise",
    description:
      "Un site de séminaire d'entreprise centralise le programme, les intervenants et la logistique pour les participants. Il améliore l'image professionnelle de l'événement et simplifie l'inscription et le partage d'informations pratiques.",
    category: 'evenement',
    features: [
      'Programme détaillé jour par jour',
      'Fiches intervenants et speakers',
      'Inscription et paiement en ligne',
      'Espace documents partagés (supports, agenda)',
      "Plan d'accès et informations hôtels",
      'Formulaire de feedback post-événement',
    ],
    examples: ['Séminaire de cohésion équipe', 'Séminaire de formation', 'Séminaire stratégique annuel'],
    priceRange: '1 200 € – 4 000 €',
    timeline: '2 à 4 semaines',
  },
  {
    slug: 'lancement-produit',
    title: 'Lancement de Produit',
    headline: 'Site web pour Lancement de Produit',
    description:
      "Un site de lancement de produit crée le buzz autour de votre nouveauté et capte les précommandes ou inscriptions à la liste d'attente. Il combine storytelling, démonstration produit et tunnel de conversion pour transformer la curiosité en ventes.",
    category: 'commercial',
    features: [
      'Page teaser avec compte à rebours',
      "Captures d'écran et démo produit",
      "Formulaire d'inscription liste d'attente",
      'Précommande sécurisée',
      'Intégration réseaux sociaux et partage viral',
      'Page de remerciement et suivi email',
    ],
    examples: ['Lancement SaaS', 'Nouveau produit physique', 'Application mobile'],
    priceRange: '1 500 € – 5 000 €',
    timeline: '2 à 4 semaines',
  },
  {
    slug: 'festival',
    title: 'Festival',
    headline: 'Site web pour Festival',
    description:
      "Un site de festival informe le public sur la programmation, facilite l'achat de billets et crée une communauté autour de l'événement. Un site bien conçu booste les ventes de billets anticipées et réduit les questions au service client.",
    category: 'evenement',
    features: [
      'Programmation complète avec filtres par scène et horaire',
      'Billetterie en ligne intégrée',
      "Carte interactive du site de l'événement",
      'FAQ pratique (transports, camping, règles)',
      'Galerie photos des éditions passées',
      'Newsletter et notifications push',
    ],
    examples: ['Festival de musique', 'Festival de cinéma', 'Festival gastronomique'],
    priceRange: '2 000 € – 8 000 €',
    timeline: '3 à 6 semaines',
  },
  {
    slug: 'conference',
    title: 'Conférence',
    headline: 'Site web pour Conférence',
    description:
      "Un site de conférence met en valeur les intervenants, facilite les inscriptions et crée une expérience professionnelle pour les participants. Il positionne votre événement comme une référence dans son domaine et génère des inscriptions qualifiées.",
    category: 'evenement',
    features: [
      'Programme détaillé avec biographies intervenants',
      'Inscription et paiement en ligne',
      'Espace sponsors avec niveaux de visibilité',
      'Streaming vidéo en direct',
      'Replay et ressources post-conférence',
      'Networking : annuaire participants',
    ],
    examples: ['Conférence tech et innovation', 'Conférence académique', 'Conférence business et marketing'],
    priceRange: '2 500 € – 9 000 €',
    timeline: '3 à 6 semaines',
  },
  {
    slug: 'association',
    title: 'Association',
    headline: 'Site web pour Association',
    description:
      "Un site associatif présente vos missions, mobilise les bénévoles et facilite les dons ou adhésions en ligne. Il renforce la crédibilité de votre structure et étend votre impact en touchant de nouveaux membres et donateurs.",
    category: 'communautaire',
    features: [
      "Présentation des missions et de l'équipe",
      'Adhésion en ligne avec paiement sécurisé',
      'Module de dons avec reçu fiscal',
      'Blog / actualités de la vie associative',
      'Calendrier des événements',
      'Formulaire de candidature bénévoles',
    ],
    examples: ['Association caritative', 'Association sportive', 'Association culturelle'],
    priceRange: '800 € – 3 000 €',
    timeline: '2 à 4 semaines',
  },
  {
    slug: 'portfolio-artiste',
    title: 'Artiste',
    headline: 'Site web Portfolio pour Artiste',
    description:
      "Un portfolio en ligne est la vitrine incontournable de tout artiste pour présenter ses œuvres, attirer galeries, collectionneurs et clients. Un design soigné et une expérience immersive permettent de vendre des œuvres et de décrocher des collaborations.",
    category: 'professionnel',
    features: [
      'Galerie visuelle haute résolution avec filtres par série',
      'Biographie et démarche artistique',
      'Boutique en ligne pour vente de tirages ou originaux',
      "Prise de contact pour commandes et expositions",
      'Intégration Instagram / réseaux sociaux',
      'Presse et parutions médias',
    ],
    examples: ['Peintre et dessinateur', 'Photographe artistique', 'Sculpteur et designer'],
    priceRange: '1 200 € – 4 500 €',
    timeline: '2 à 4 semaines',
  },
  {
    slug: 'restaurant-pop-up',
    title: 'Restaurant Pop-Up',
    headline: 'Site web pour Restaurant Pop-Up',
    description:
      "Un site pour restaurant pop-up crée l'événement autour de votre concept éphémère et maximise les réservations sur une fenêtre de temps courte. Il génère l'urgence via les dates limitées et le storytelling culinaire.",
    category: 'commercial',
    features: [
      'Réservation de table en ligne avec gestion des créneaux',
      'Menu et concept en avant-première',
      'Compte à rebours et dates disponibles',
      'Galerie photos ambiance et plats',
      'Carte et informations pratiques',
      'Liste de diffusion pour prochaines éditions',
    ],
    examples: ['Table éphémère chef invité', 'Concept fusion itinérant', 'Dîner expérience privé'],
    priceRange: '800 € – 2 500 €',
    timeline: '1 à 2 semaines',
  },
  {
    slug: 'campagne-crowdfunding',
    title: 'Crowdfunding',
    headline: 'Site web pour Campagne Crowdfunding',
    description:
      "Un site de crowdfunding bien conçu maximise les conversions en racontant votre histoire de façon convaincante et en facilitant la participation. Il complète ou remplace les plateformes génériques en offrant plus de personnalisation et de liberté sur la commission.",
    category: 'commercial',
    features: [
      'Présentation du projet avec vidéo embarquée',
      'Jauge de financement en temps réel',
      'Paliers de contreparties détaillées',
      'Paiement sécurisé multi-devises',
      'Journal de bord / mises à jour régulières',
      'Partage social et programme parrainage',
    ],
    examples: ['Crowdfunding artistique', 'Financement participatif solidaire', 'Précommande produit innovant'],
    priceRange: '1 500 € – 5 000 €',
    timeline: '2 à 3 semaines',
  },
  {
    slug: 'formation-en-ligne',
    title: 'Formation en Ligne',
    headline: 'Site web pour Formation en Ligne',
    description:
      "Un site de formation en ligne permet de vendre et distribuer vos cours avec une expérience apprenant fluide. Il génère des revenus récurrents, automatise les inscriptions et accompagne chaque apprenant de la découverte à la certification.",
    category: 'commercial',
    features: [
      'Catalogue de formations avec filtres et niveaux',
      'Espace apprenant personnalisé (progression, certificats)',
      'Vidéos en streaming sécurisé et téléchargement',
      'Quiz et évaluations interactives',
      'Paiement unique ou abonnement mensuel',
      'Communauté privée et forum Q&R',
    ],
    examples: ['Formation professionnelle certifiante', 'Cours en ligne grand public', 'Coaching en groupe live'],
    priceRange: '2 500 € – 8 000 €',
    timeline: '3 à 6 semaines',
  },
  {
    slug: 'startup-mvp',
    title: 'Startup MVP',
    headline: 'Site web MVP pour Startup',
    description:
      "Un site MVP pour startup permet de valider votre idée auprès du marché avant d'investir dans le développement complet. Il collecte des leads qualifiés, mesure l'intérêt réel et prépare le terrain pour une levée de fonds ou un lancement commercial.",
    category: 'professionnel',
    features: [
      'Landing page avec proposition de valeur claire',
      "Formulaire d'inscription bêta / liste d'attente",
      'Démo interactive ou prototype cliquable',
      'Pricing et plans tarifaires',
      'Section investisseurs et pitch deck',
      'Intégration CRM et analytics avancés',
    ],
    examples: ['SaaS B2B en phase de validation', 'Marketplace naissante', 'Application mobile pré-lancement'],
    priceRange: '2 000 € – 7 000 €',
    timeline: '2 à 4 semaines',
  },
  {
    slug: 'franchise',
    title: 'Franchise',
    headline: 'Site web pour Réseau de Franchise',
    description:
      "Un site de franchise unifie l'image de marque du réseau tout en offrant une visibilité locale à chaque franchisé. Il génère des candidatures de nouveaux franchisés et dirige les clients vers le point de vente le plus proche.",
    category: 'commercial',
    features: [
      'Localisateur de franchisés avec carte interactive',
      'Espace franchisés protégé par mot de passe',
      'Candidature franchisé en ligne',
      "Charte graphique et assets partagés pour chaque franchisé",
      'Blog réseau et actualités nationales',
      'Pages locales SEO pour chaque franchisé',
    ],
    examples: ['Franchise alimentaire', 'Franchise services à la personne', 'Franchise enseignes retail'],
    priceRange: '4 000 € – 15 000 €',
    timeline: '4 à 8 semaines',
  },
  {
    slug: 'immobilier-luxe',
    title: 'Immobilier de Luxe',
    headline: 'Site web Immobilier de Luxe',
    description:
      "Un site immobilier de luxe doit inspirer confiance et désir dès les premières secondes. Il présente les biens avec des visuels premium, des visites virtuelles et un service client discret adapté à une clientèle exigeante et internationale.",
    category: 'commercial',
    features: [
      'Galerie immersive haute résolution et vidéos drone',
      'Visite virtuelle 360° intégrée',
      'Recherche avancée par prestations et localisation',
      'Formulaire de contact discret sans affichage de prix',
      'Interface multilingue (FR / EN / AR)',
      'Carte interactive des biens et quartiers',
    ],
    examples: ['Agence biens d\'exception', 'Promoteur résidences prestige', 'Villas et chalets haut de gamme'],
    priceRange: '4 500 € – 18 000 €',
    timeline: '4 à 8 semaines',
  },
  {
    slug: 'cabinet-medical',
    title: 'Cabinet Médical',
    headline: 'Site web pour Cabinet Médical',
    description:
      "Un site de cabinet médical rassure les patients, présente les praticiens et simplifie la prise de rendez-vous. Il réduit les appels téléphoniques, améliore l'accessibilité (WCAG) et respecte les obligations réglementaires du secteur santé.",
    category: 'professionnel',
    features: [
      'Prise de rendez-vous en ligne (Doctolib ou solution propre)',
      'Fiches praticiens avec spécialités et parcours',
      'Informations pratiques (horaires, accès, stationnement)',
      'Téléconsultation et espace patient sécurisé',
      'Accessibilité RGAA / WCAG 2.1 AA',
      'Conformité RGPD et mentions légales secteur santé',
    ],
    examples: ['Cabinet de médecine générale', 'Cabinet spécialisé (cardiologie, dermatologie…)', 'Maison de santé pluridisciplinaire'],
    priceRange: '1 500 € – 5 000 €',
    timeline: '2 à 4 semaines',
  },
  {
    slug: 'boutique-artisanale',
    title: 'Boutique Artisanale',
    headline: 'Site web pour Boutique Artisanale',
    description:
      "Un site de boutique artisanale met en valeur le savoir-faire, raconte l'histoire derrière chaque pièce et permet la vente en ligne. Il attire une clientèle sensible à l'authenticité et au made-in-France tout en ouvrant une vitrine nationale.",
    category: 'commercial',
    features: [
      'Boutique e-commerce avec fiches produits détaillées',
      'Histoire de la marque et du savoir-faire artisanal',
      'Commandes personnalisées et sur-mesure',
      'Click & Collect et livraison gérés',
      'Galerie atelier et coulisses de fabrication',
      'Avis clients et certifications (Artisan de France…)',
    ],
    examples: ['Céramiste et potier', 'Joaillier créateur', 'Maroquinier artisanal'],
    priceRange: '1 500 € – 5 500 €',
    timeline: '2 à 4 semaines',
  },
  {
    slug: 'agence-immobiliere',
    title: 'Agence Immobilière',
    headline: 'Site web pour Agence Immobilière',
    description:
      "Un site d'agence immobilière est le premier point de contact des acheteurs, vendeurs et locataires. Il affiche les biens en temps réel, capte les mandats et positionne l'agence sur le SEO local pour les requêtes « agence immobilière [ville] ».",
    category: 'commercial',
    features: [
      'Catalogue de biens synchronisé (vente et location)',
      'Moteur de recherche avancé (surface, budget, secteur)',
      'Estimation en ligne de bien immobilier',
      'Formulaire de mandat de vente/location',
      'Pages agence et équipe de négociateurs',
      'Alertes email pour nouveaux biens',
    ],
    examples: ['Agence immobilière de quartier', 'Réseau indépendant multi-agences', 'Agence spécialisée locatif étudiant'],
    priceRange: '2 000 € – 7 000 €',
    timeline: '3 à 5 semaines',
  },
  {
    slug: 'salle-de-sport',
    title: 'Salle de Sport',
    headline: 'Site web pour Salle de Sport',
    description:
      "Un site de salle de sport convertit les visiteurs en membres en présentant les équipements, les cours et les offres d'abonnement. Il automatise les inscriptions, réduit la friction à l'entrée et soutient la fidélisation des membres existants.",
    category: 'commercial',
    features: [
      'Planning des cours en ligne avec réservation',
      'Présentation des coachs et leurs spécialités',
      'Tarifs abonnements avec comparatif',
      'Séance découverte gratuite en ligne',
      'Application / espace membre dédié',
      'Galerie salle et équipements',
    ],
    examples: ['Salle de fitness généraliste', 'Box CrossFit', 'Studio yoga et pilates'],
    priceRange: '1 500 € – 5 000 €',
    timeline: '2 à 4 semaines',
  },
  {
    slug: 'traiteur',
    title: 'Traiteur',
    headline: 'Site web pour Traiteur',
    description:
      "Un site de traiteur met en valeur l'offre culinaire, les formules événementielles et facilite la demande de devis. Il rassure les clients sur la qualité et capte la demande locale pour les mariages, séminaires et événements d'entreprise.",
    category: 'commercial',
    features: [
      'Catalogue de formules et menus personnalisables',
      'Galerie réalisations et buffets',
      'Formulaire de devis détaillé (type événement, nombre de couverts)',
      'Témoignages clients et références événements',
      'FAQ logistique (livraison, installation, service)',
      'Calendrier de disponibilités',
    ],
    examples: ['Traiteur mariage', 'Traiteur événements d\'entreprise', 'Traiteur cuisine du monde'],
    priceRange: '1 000 € – 3 500 €',
    timeline: '2 à 3 semaines',
  },
  {
    slug: 'coaching-professionnel',
    title: 'Coach Professionnel',
    headline: 'Site web pour Coach Professionnel',
    description:
      "Un site de coach professionnel établit la crédibilité, présente la méthode et convertit les visiteurs en clients via des appels découverte. Il construit l'autorité sur un domaine de coaching ciblé et génère des leads qualifiés en continu.",
    category: 'professionnel',
    features: [
      "Présentation de la méthode et de l'approche",
      "Réservation d'appel découverte gratuit",
      'Témoignages clients et études de cas',
      'Blog / contenu expert pour le SEO',
      'Programmes et offres de coaching (individual, groupe)',
      'Certifications et parcours professionnel',
    ],
    examples: ['Coach de vie et développement personnel', 'Coach business et leadership', 'Coach carrière et reconversion'],
    priceRange: '1 200 € – 4 000 €',
    timeline: '2 à 3 semaines',
  },
  {
    slug: 'galerie-art',
    title: "Galerie d'Art",
    headline: "Site web pour Galerie d'Art",
    description:
      "Un site de galerie d'art présente les artistes représentés, les expositions en cours et passées, et facilite l'achat d'œuvres. Il étend la visibilité de la galerie au-delà de ses murs et attire collectionneurs et prescripteurs à l'international.",
    category: 'communautaire',
    features: [
      'Galerie virtuelle avec œuvres zoomables haute résolution',
      'Fiches artistes complètes (bio, démarche, CV)',
      'Agenda expositions actuelles et à venir',
      'Vente en ligne avec demande de prix ou achat direct',
      'Newsletter VIP et invitations vernissages',
      'Presse et publications dans les médias',
    ],
    examples: ['Galerie art contemporain', "Galerie photographique", "Espace d'art émergent"],
    priceRange: '2 500 € – 9 000 €',
    timeline: '3 à 5 semaines',
  },
  {
    slug: 'crm-immobilier',
    title: 'CRM Immobilier',
    headline: 'CRM sur-mesure pour Agence ou Promoteur Immobilier',
    description:
      "Un CRM immobilier sur-mesure gère les mandats, les biens, les contacts acheteurs et les visites avec un pipeline adapté aux cycles de vente longs du secteur. Il remplace les tableurs Excel et les CRM génériques (HubSpot, Salesforce) inadaptés aux spécificités métier : matching automatique bien/acheteur, signature électronique des mandats, reporting hebdo COMEX.",
    category: 'professionnel',
    features: [
      'Pipeline de vente immobilier (prospect → visite → offre → compromis → acte)',
      'Catalogue de biens avec photos, plans, DPE et géolocalisation',
      'Matching automatique bien ↔ acheteur sur critères (budget, surface, zone)',
      'Signature électronique des mandats DocuSign / Yousign',
      'Synchronisation portails (SeLoger, Le Bon Coin, Bien\'ici)',
      'Reporting hebdomadaire automatique vers la direction',
    ],
    examples: ['Agence immobilière indépendante', 'Promoteur régional', 'Chasseur d\'appartements'],
    priceRange: '6 500 € – 18 000 €',
    timeline: '5 à 8 semaines',
  },
  {
    slug: 'crm-btp',
    title: 'CRM BTP & Construction',
    headline: 'CRM sur-mesure pour Entreprise du BTP',
    description:
      "Un CRM BTP gère les devis, les chantiers, les sous-traitants et la facturation avec une logique adaptée aux appels d'offres et aux marchés publics. Il remplace les classeurs Excel et les solutions génériques mal adaptées au cycle long du BTP (devis → marché → chantier → réception → SAV).",
    category: 'professionnel',
    features: [
      'Gestion des appels d\'offres publics et privés (Boamp, Marchés Online)',
      'Devis structurés CCTP avec quantitatifs et bordereau prix unitaires',
      'Suivi chantiers avec planning, équipes affectées et bons de commande',
      'Gestion des sous-traitants (KBIS, attestations URSSAF, assurance décennale)',
      'Facturation situations + retenue de garantie + DGD',
      'Application mobile chef de chantier (saisie pointage + photos)',
    ],
    examples: ['Entreprise générale du bâtiment', 'Artisan plombier multi-équipes', 'Bureau d\'études techniques'],
    priceRange: '8 000 € – 20 000 €',
    timeline: '6 à 10 semaines',
  },
  {
    slug: 'saas-b2b',
    title: 'SaaS B2B',
    headline: 'Création de SaaS B2B (Software as a Service)',
    description:
      "Un SaaS B2B est un outil en ligne vendu en abonnement à des entreprises clientes. Trinity Studio livre votre MVP commercialisable en 6 à 10 semaines avec une architecture multi-tenant, des abonnements Stripe et un onboarding produit pensé pour maximiser l'activation J+1 et la rétention.",
    category: 'commercial',
    features: [
      'Architecture multi-tenant (chaque client a son espace isolé)',
      'Authentification SSO (Google, Microsoft) + invitations équipe',
      'Abonnements Stripe (mensuel / annuel) + factures automatiques',
      'Onboarding interactif avec product tours et checklist activation',
      'API publique REST + webhooks pour intégrations clients',
      'Dashboard analytics produit (MRR, churn, NRR, activation)',
    ],
    examples: ['Outil de gestion RH', 'Plateforme analytics marketing', 'Outil de gestion de projet'],
    priceRange: '8 000 € – 35 000 €',
    timeline: '6 à 12 semaines',
  },
  {
    slug: 'application-metier-pme',
    title: 'Application Métier PME',
    headline: 'Application Web Métier sur-mesure pour PME',
    description:
      "Une application métier sur-mesure remplace vos fichiers Excel, vos Access vieillissants ou vos process papier par un outil web accessible depuis n'importe quel poste. Elle automatise vos tâches répétitives, centralise vos données et fait gagner 5 à 10 heures par semaine à chaque collaborateur.",
    category: 'professionnel',
    features: [
      'Authentification multi-rôles (admin, manager, opérateur)',
      'Saisie de données avec validation et historique des modifications',
      'Workflows automatisés (validation hiérarchique, alertes)',
      'Imports / exports Excel pour la transition douce',
      'Génération de PDF (devis, bons de commande, rapports)',
      'Hébergement OVH France + conformité RGPD',
    ],
    examples: ['Gestion de stock multi-entrepôt', 'Suivi de production industrielle', 'Application de pointage chantier'],
    priceRange: '6 000 € – 25 000 €',
    timeline: '5 à 10 semaines',
  },
  {
    slug: 'espace-client-b2b',
    title: 'Espace Client B2B',
    headline: 'Espace Client B2B sécurisé',
    description:
      "Un espace client B2B permet à vos clients professionnels d'accéder à leurs factures, devis, contrats et tickets support depuis un portail dédié. Il réduit drastiquement les sollicitations par email (–60% en moyenne) et améliore la satisfaction client en donnant l'autonomie aux interlocuteurs côté client.",
    category: 'professionnel',
    features: [
      'Authentification sécurisée + double authentification (2FA)',
      'Téléchargement factures et devis PDF horodatés',
      'Tickets support avec suivi de statut et historique',
      'Documents contractuels signés (DocuSign / Yousign)',
      'Notifications email pour nouveaux documents',
      'Multi-utilisateurs par compte client (équipe acheteurs / compta / juridique)',
    ],
    examples: ['Espace client cabinet conseil', 'Portail fournisseur industriel', 'Plateforme partenaires distributeurs'],
    priceRange: '4 500 € – 15 000 €',
    timeline: '4 à 7 semaines',
  },
  {
    slug: 'dashboard-analytics',
    title: 'Dashboard Analytics',
    headline: 'Dashboard Analytics sur-mesure',
    description:
      "Un dashboard analytics sur-mesure agrège vos données de plusieurs sources (CRM, ERP, Google Analytics, Stripe, base de données interne) dans une interface unique avec des KPIs métier visualisés en temps réel. Il remplace vos rapports Excel hebdomadaires par une source de vérité partagée par toute l'équipe.",
    category: 'professionnel',
    features: [
      'Connecteurs vers vos sources (API, CSV, base de données SQL)',
      'Graphiques interactifs et filtres temporels',
      'Alertes automatiques sur seuils (CA, conversion, stock bas)',
      'Export PDF hebdo / mensuel pour la direction',
      'Permissions par rôle (commercial voit ses ventes, direction voit tout)',
      'Mise à jour en temps réel ou planifiée (toutes les heures)',
    ],
    examples: ['Dashboard CA multi-boutiques', 'KPIs SaaS (MRR, churn)', 'Tableau de bord production industrielle'],
    priceRange: '5 000 € – 18 000 €',
    timeline: '4 à 8 semaines',
  },
  {
    slug: 'marketplace-b2b',
    title: 'Marketplace B2B',
    headline: 'Création de Marketplace B2B',
    description:
      "Une marketplace B2B met en relation des acheteurs et vendeurs professionnels avec un système de paiement, de logistique et de commissions automatisé. Plus complexe qu'un site e-commerce classique, elle nécessite une gestion multi-vendeurs, un onboarding KYC strict et une politique de qualité claire.",
    category: 'commercial',
    features: [
      'Inscription vendeur avec KYC (KBIS, RIB, assurance pro)',
      'Catalogue multi-vendeurs avec fiches produits + variantes',
      'Paiement marketplace (Stripe Connect) + reversement automatique',
      'Commission paramétrable par catégorie ou vendeur',
      'Système d\'avis et de notation vendeurs',
      'Modération et back-office admin complet',
    ],
    examples: ['Marketplace fournitures industrielles', 'Plateforme pièces détachées B2B', 'Marketplace prestations freelance'],
    priceRange: '15 000 € – 50 000 €',
    timeline: '10 à 16 semaines',
  },
];

export const USE_CASES_BY_SLUG: Record<string, UseCase> = Object.fromEntries(
  USE_CASES.map((uc) => [uc.slug, uc]),
);
