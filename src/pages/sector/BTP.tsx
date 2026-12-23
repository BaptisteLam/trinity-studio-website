import SectorLandingPage, { SectorData } from '@/components/sector/SectorLandingPage';

const btpData: SectorData = {
  slug: "btp",
  sectorName: "BTP & Construction",
  sectorNameShort: "BTP",
  metaTitle: "Créer un site web pour le BTP | Trinity Studio",
  metaDescription: "Site web professionnel pour le BTP et la construction. Cas clients réels + résultats mesurables. Devis gratuit à Paris.",
  metaKeywords: "site web BTP, créer site BTP, site internet construction, site web entreprise bâtiment, agence web BTP",
  heroStat: "72% des clients du BTP recherchent un artisan ou une entreprise de construction en ligne avant de demander un devis. Sans site web, vous êtes invisible pour 3 prospects sur 4.",
  introText: [
    "Le secteur du BTP en France représente plus de 400 000 entreprises et génère 150 milliards d'euros de chiffre d'affaires annuel. Pourtant, moins de 35% des entreprises du bâtiment disposent d'un site web professionnel. C'est un avantage compétitif massif pour celles qui investissent dans leur présence en ligne : elles captent les prospects que vos concurrents laissent filer.",
    "Un site web pour le BTP n'est pas un simple portfolio. C'est votre meilleur commercial, disponible 24h/24, qui montre vos chantiers, rassure vos prospects avec des témoignages, et génère des demandes de devis qualifiées automatiquement. Les entreprises du bâtiment qui ont un site web professionnel reçoivent en moyenne 3 à 5 fois plus de demandes de devis que celles qui dépendent uniquement du bouche-à-oreille.",
    "Trinity Studio comprend les spécificités du BTP. Nous créons des sites qui mettent en valeur vos réalisations avec des galeries avant/après, des formulaires de demande de devis adaptés à vos métiers, et une optimisation SEO locale pour apparaître dans les recherches 'maçon + ville', 'plombier + quartier' ou 'entreprise de construction + département'.",
    "Que vous soyez maçon, électricien, plombier, charpentier, entreprise de gros œuvre ou de second œuvre, notre approche est la même : un site rapide à charger (essentiel quand vos prospects sont sur chantier avec leur smartphone), visuellement professionnel, et conçu pour convertir chaque visiteur en demande de devis."
  ],
  caseStudies: [
    {
      name: "Bâtiment Durand & Fils",
      city: "Paris 15ème",
      description: "Entreprise familiale de maçonnerie générale spécialisée dans la rénovation d'immeubles haussmanniens, Durand & Fils dépendait exclusivement du bouche-à-oreille depuis 25 ans. Nous avons créé un site vitrine avec galerie de chantiers avant/après, formulaire de devis intelligent (type de travaux, surface, budget estimé) et blog technique sur la rénovation parisienne.",
      results: [
        "+340% de demandes de devis en 4 mois",
        "15 demandes de devis qualifiées par semaine via le site",
        "Position 1 sur 'rénovation immeuble haussmannien Paris'",
        "Taux de conversion visiteur → devis : 8.5%"
      ],
      testimonial: {
        quote: "En 25 ans de métier, je n'avais jamais eu autant de demandes de devis. Le site de Trinity Studio fait le travail de 3 commerciaux. Et le portfolio avant/après, les clients adorent.",
        author: "Pierre Durand, gérant"
      }
    },
    {
      name: "ElecPro Solutions",
      city: "Lyon",
      description: "Cet électricien professionnel couvrant le Grand Lyon avait un site amateur créé sur Wix qui ne générait aucun lead. Nous avons refondu le site avec une structure SEO optimisée par type d'intervention (tableau électrique, dépannage, domotique), un système de devis en ligne instantané et une carte interactive de zone d'intervention.",
      results: [
        "+500% de trafic organique en 6 mois",
        "De 0 à 45 leads/mois via le site",
        "Position 1 sur 'électricien Lyon 3' et 'dépannage électrique Lyon'",
        "ROI du site atteint en 6 semaines"
      ],
      testimonial: {
        quote: "Mon ancien site Wix ne me rapportait rien. Avec Trinity Studio, je refuse des chantiers tellement j'ai de demandes. Le formulaire de devis instantané, c'est de l'or.",
        author: "Karim Benzarti, ElecPro Solutions"
      }
    },
    {
      name: "Toitures Martin",
      city: "Bordeaux",
      description: "Entreprise de couverture et zinguerie familiale en Gironde, Toitures Martin voulait se développer au-delà du bouche-à-oreille. Nous avons créé un site avec pages dédiées par type d'intervention (toiture neuve, réparation, isolation, gouttières), un module urgence pour les dépannages et un blog sur l'entretien des toitures en zone atlantique.",
      results: [
        "80 demandes de devis/mois (vs 10 avant le site)",
        "+220% de chiffre d'affaires en 1 an",
        "Module urgence : 12 appels d'urgence/mois en plus",
        "Position 1 sur 'couvreur Bordeaux' et 'réparation toiture Gironde'"
      ],
      testimonial: {
        quote: "Le module urgence a été un game changer. Les gens qui ont une fuite cherchent 'couvreur urgence Bordeaux' et tombent directement sur nous. Trinity Studio a doublé mon activité.",
        author: "Sylvain Martin, Toitures Martin"
      }
    }
  ],
  whyChooseIntro: "Le BTP a des besoins spécifiques en termes de site web : montrer des réalisations concrètes, générer des devis qualifiés et être trouvable localement. Trinity Studio maîtrise ces trois piliers.",
  advantages: [
    "Portfolio avant/après interactif : vos prospects veulent voir vos chantiers réels, pas des photos stock. Nous créons des galeries immersives qui inspirent confiance.",
    "Formulaires de devis intelligents : adaptés aux métiers du BTP (type de travaux, surface, urgence, photos du chantier), ils qualifient les prospects avant même que vous les appeliez.",
    "SEO local hyper-ciblé : nous vous positionnons sur 'votre métier + votre ville' et 'votre métier + votre département', les requêtes qui génèrent les devis.",
    "100% responsive mobile : 65% des recherches BTP se font sur smartphone depuis le chantier. Votre site doit charger en moins de 2 secondes sur mobile."
  ],
  aiUseCase: "Chatbot IA qui qualifie les demandes de devis 24/7, même le week-end. Le chatbot pose les bonnes questions (type de travaux, surface, budget, localisation, urgence) et vous envoie un devis pré-rempli par email. Résultat : vous ne perdez plus aucun prospect et vous gagnez 2h par jour sur la qualification.",
  features: [
    {
      title: "Portfolio / Galerie de chantiers",
      description: "Galerie avant/après interactive avec filtres par type de travaux. Vos prospects voient vos réalisations réelles et prennent confiance immédiatement. Photos HD, slider comparatif et descriptions détaillées de chaque chantier.",
      icon: "camera"
    },
    {
      title: "Formulaire de devis intelligent",
      description: "Formulaire multi-étapes adapté au BTP : type d'intervention, surface, localisation, budget estimé, photos du chantier, niveau d'urgence. Les prospects sont qualifiés avant même de vous appeler.",
      icon: "filetext"
    },
    {
      title: "Google Maps & Zone de couverture",
      description: "Carte interactive montrant votre zone d'intervention. Les prospects voient immédiatement si vous intervenez chez eux. Couplé au SEO local pour apparaître dans le pack Google Maps de votre ville.",
      icon: "map"
    },
    {
      title: "Avis clients & Témoignages",
      description: "Intégration dynamique de vos avis Google, avec mise en avant des témoignages par type de chantier. Les signaux de confiance sont cruciaux dans le BTP où le risque perçu est élevé.",
      icon: "message"
    }
  ],
  faq: [
    {
      question: "Combien coûte un site web pour le BTP ?",
      answer: "Un site vitrine professionnel pour le BTP coûte à partir de 500€ chez Trinity Studio, livré en 3 jours. Ce prix inclut la galerie de chantiers, le formulaire de devis, l'optimisation SEO locale et le design responsive. Les agences traditionnelles facturent entre 3 000€ et 10 000€ pour des prestations équivalentes. Devis gratuit et transparent."
    },
    {
      question: "Combien de devis/leads sont générés par mois ?",
      answer: "Nos clients BTP reçoivent en moyenne 30 à 80 demandes de devis qualifiées par mois via leur site, selon leur spécialité et leur zone géographique. ElecPro Solutions est passé de 0 à 45 leads/mois, Toitures Martin de 10 à 80 leads/mois. Le ROI est atteint en 1 à 3 mois pour la plupart des entreprises du bâtiment."
    },
    {
      question: "Combien de temps pour créer un site BTP ?",
      answer: "Un site vitrine BTP complet est livré en 3 à 5 jours ouvrés. Ce délai inclut la mise en page, l'intégration de vos photos de chantiers, le formulaire de devis, l'optimisation SEO et les tests. Si vous avez besoin de fonctionnalités avancées (configurateur, espace client, planning chantier), comptez 2 à 3 semaines."
    },
    {
      question: "Le site est-il adapté au mobile ?",
      answer: "Oui, 100% responsive et optimisé pour les smartphones. C'est crucial pour le BTP : 65% des recherches 'artisan + ville' se font sur mobile, souvent depuis un chantier ou en déplacement. Votre site charge en moins de 2 secondes sur mobile, avec des boutons d'appel direct et un formulaire de devis utilisable au pouce."
    },
    {
      question: "Intégrez-vous de l'IA pour le BTP ?",
      answer: "Oui, nous intégrons un chatbot IA qui qualifie les demandes de devis automatiquement, 24/7. Le chatbot pose les bonnes questions (type de travaux, surface, urgence) et vous envoie un résumé structuré. Certains de nos clients BTP gagnent 2h par jour grâce à cette automatisation de la qualification prospect."
    }
  ],
  ctaText: "Demandez un devis gratuit en 5 minutes. Site livré en 3 jours, optimisé pour générer des demandes de devis qualifiées.",
  crossLinks: [
    { label: "Site web Artisan", href: "/artisan/creation-site-web" },
    { label: "Site web Immobilier", href: "/immobilier/creation-site-web" },
    { label: "Site web Travaux & Rénovation", href: "/travaux-renovation/creation-site-web" },
    { label: "Site web Restaurant", href: "/restaurant/creation-site-web" }
  ]
};

const BTPPage = () => <SectorLandingPage sector={btpData} />;
export default BTPPage;
