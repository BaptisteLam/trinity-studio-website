import SectorLandingPage, { SectorData } from '@/components/sector/SectorLandingPage';

const artisanData: SectorData = {
  slug: "artisan",
  sectorName: "Artisans",
  sectorNameShort: "Artisan",
  metaTitle: "Créer un site web pour artisan | Trinity Studio",
  metaDescription: "Site web professionnel pour artisan. Cas clients réels + résultats mesurables. Devis gratuit à Paris.",
  metaKeywords: "site web artisan, créer site artisan, site internet artisan, site web plombier, site web menuisier, agence web artisan",
  heroStat: "78% des particuliers recherchent un artisan en ligne avant de faire appel à ses services. Un site web professionnel multiplie par 4 vos demandes de devis par rapport au bouche-à-oreille seul.",
  introText: [
    "La France compte plus de 1,3 million d'entreprises artisanales. Pourtant, à peine 30% d'entre elles disposent d'un site web. Cette lacune représente une opportunité énorme pour les artisans qui osent franchir le pas : dans un métier où la confiance est primordiale, un site professionnel avec des photos de réalisations et des avis clients fait toute la différence.",
    "En tant qu'artisan, votre savoir-faire est votre meilleur argument commercial. Mais comment le montrer à des prospects qui ne vous connaissent pas encore ? Un site web transforme votre expertise en preuve visible. Galeries de réalisations, témoignages clients, certifications, zones d'intervention — tout ce qui rassure un particulier avant de confier ses travaux à un inconnu.",
    "Trinity Studio crée des sites web spécialement conçus pour les artisans. Nous comprenons que vous n'avez pas le temps de gérer un site complexe. C'est pourquoi nos sites sont simples à maintenir, rapides à charger (vos clients cherchent sur mobile), et optimisés pour apparaître dans les résultats Google de votre zone d'intervention.",
    "Plombier, menuisier, serrurier, peintre, carreleur, couvreur, paysagiste, ébéniste — quel que soit votre corps de métier, nous adaptons le site à vos spécificités. Formulaire de devis simplifié, bouton d'appel direct, module urgence pour les dépannages, galerie avant/après pour les rénovations : chaque fonctionnalité est pensée pour votre métier."
  ],
  caseStudies: [
    {
      name: "Menuiserie Leblanc",
      city: "Nantes",
      description: "Menuisier ébéniste spécialisé dans les meubles sur-mesure et les agencements de cuisines, Leblanc travaillait uniquement par recommandation depuis 18 ans. Nous avons créé un site avec galerie portfolio filtrable (cuisines, dressings, escaliers, mobilier), configurateur de devis en ligne et blog artisanal sur les essences de bois.",
      results: [
        "+400% de demandes de devis en 5 mois",
        "Commandes hors département : 25% du CA (vs 0% avant)",
        "Position 1 sur 'menuisier sur-mesure Nantes'",
        "Panier moyen en hausse de 30% (clients plus qualifiés)"
      ],
      testimonial: {
        quote: "En 18 ans, je n'avais jamais démarché. Avec le site Trinity Studio, ce sont les clients qui viennent à moi. Et ce sont de meilleurs clients : ils ont vu mon travail, ils savent ce qu'ils veulent et ils ont le budget.",
        author: "Jean-Marc Leblanc, menuisier ébéniste"
      }
    },
    {
      name: "Plomberie Express 75",
      city: "Paris",
      description: "Ce plombier parisien spécialisé dans le dépannage urgent avait besoin d'un site qui génère des appels d'urgence, jour et nuit. Nous avons créé un site avec module urgence en homepage (bouton d'appel one-tap), pages par type d'intervention (fuite, débouchage, chauffe-eau) et SEO ciblé par arrondissement parisien.",
      results: [
        "De 5 à 25 appels d'urgence par semaine",
        "Arrêt total de la publicité payante (le SEO suffit)",
        "Position 1 sur 'plombier urgence Paris 11' et 8 autres arrondissements",
        "CA multiplié par 2.5 en 8 mois"
      ],
      testimonial: {
        quote: "Avant Trinity Studio, je payais 2 000€/mois en pub Google pour avoir des appels. Maintenant, le site me rapporte plus de clients gratuitement. J'ai arrêté la pub et je gagne plus.",
        author: "Samir Kouidri, Plomberie Express 75"
      }
    },
    {
      name: "Paysages d'Oc",
      city: "Montpellier",
      description: "Ce paysagiste concepteur de Montpellier voulait attirer une clientèle haut de gamme pour des projets d'aménagement paysager complets. Nous avons créé un site portfolio immersif avec photos professionnelles de jardins réalisés, présentations projet par projet et formulaire de prise de rendez-vous pour consultation paysagère.",
      results: [
        "Panier moyen multiplié par 3 (projets plus ambitieux)",
        "12 consultations paysagères réservées par mois via le site",
        "Position 1 sur 'paysagiste Montpellier' et 'aménagement jardin Hérault'",
        "Clientèle haut de gamme : 60% du CA (vs 15% avant)"
      ],
      testimonial: {
        quote: "Le site a complètement changé ma clientèle. Avant, je faisais de la tonte et de l'entretien. Maintenant, les clients viennent pour des créations complètes de jardins. Mon métier a changé grâce à l'image que le site renvoie.",
        author: "Luc Bonnefoy, Paysages d'Oc"
      }
    }
  ],
  whyChooseIntro: "Les artisans ont besoin d'un site simple, efficace et rentable. Pas de fioritures, pas de fonctionnalités inutiles — un outil qui génère des clients. C'est exactement ce que Trinity Studio livre.",
  advantages: [
    "Sites pensés pour les artisans : pas de jargon tech, pas de back-office complexe. Votre site fonctionne tout seul et vous rapporte des clients sans effort de votre part.",
    "Galerie de réalisations avant/après : montrez la qualité de votre travail avec des photos de vos chantiers. C'est l'argument n°1 pour convaincre un prospect.",
    "Module urgence & appel direct : pour les artisans de dépannage (plombier, serrurier, électricien), un bouton d'appel visible en permanence et un module urgence en homepage.",
    "SEO local par zone d'intervention : nous ciblons chaque ville et quartier de votre zone d'intervention pour capter les recherches 'votre métier + ville'."
  ],
  aiUseCase: "Chatbot IA qui prend les demandes de devis quand vous êtes sur chantier. Le chatbot recueille le type d'intervention, l'adresse, les photos du problème et le niveau d'urgence. Vous recevez un résumé complet par SMS/email et pouvez rappeler le client avec toutes les infos en main.",
  features: [
    {
      title: "Portfolio de réalisations",
      description: "Galerie avant/après de vos chantiers avec filtres par type de travaux. Photos HD, descriptions et localisation. Vos prospects voient la qualité de votre travail et vous contactent en confiance.",
      icon: "camera"
    },
    {
      title: "Formulaire de devis simplifié",
      description: "Formulaire adapté à votre métier : type d'intervention, localisation, photos du problème, niveau d'urgence. Simple à remplir pour le client, complet pour vous. Vous recevez des demandes de devis qualifiées.",
      icon: "filetext"
    },
    {
      title: "Zone d'intervention & Google Maps",
      description: "Carte interactive montrant les villes et quartiers que vous couvrez. Couplée au SEO local pour apparaître quand un prospect cherche 'votre métier + sa ville'. Essentiel pour la visibilité locale.",
      icon: "map"
    },
    {
      title: "Avis clients certifiés",
      description: "Intégration de vos avis Google avec note moyenne affichée en gros. Dans l'artisanat, les avis sont le facteur de décision n°1. Nous les mettons en valeur sur chaque page pour maximiser la confiance.",
      icon: "message"
    }
  ],
  faq: [
    {
      question: "Combien coûte un site web pour un artisan ?",
      answer: "Un site vitrine professionnel pour artisan coûte à partir de 500€ chez Trinity Studio, livré en 3 jours. Ce prix inclut la galerie de réalisations, le formulaire de devis, le SEO local et le design responsive. C'est l'investissement le plus rentable pour un artisan : nos clients récupèrent leur investissement en 1 à 2 mois grâce aux nouveaux devis générés."
    },
    {
      question: "Combien de devis/leads sont générés par mois ?",
      answer: "Nos artisans clients reçoivent en moyenne 20 à 60 demandes de devis par mois via leur site. Pour les métiers d'urgence (plombier, serrurier), ce chiffre monte à 50-100 appels/mois. Plomberie Express 75 est passé de 5 à 25 appels d'urgence par semaine, Menuiserie Leblanc a multiplié ses demandes par 4."
    },
    {
      question: "Combien de temps pour créer un site artisan ?",
      answer: "3 jours ouvrés pour un site vitrine artisan complet. Ce délai inclut la mise en page, l'intégration de vos photos de réalisations, le formulaire de devis, l'optimisation SEO locale et la configuration Google Business Profile. Vous êtes opérationnel en moins d'une semaine."
    },
    {
      question: "Le site est-il adapté au mobile ?",
      answer: "Absolument, 100% responsive. 70% de vos prospects vous cherchent sur leur smartphone. Le site charge en moins de 2 secondes, le bouton d'appel est toujours visible, le formulaire de devis est utilisable au pouce. Optimisé pour les conditions réelles d'utilisation : recherche rapide depuis un domicile avec un problème urgent."
    },
    {
      question: "Intégrez-vous de l'IA pour les artisans ?",
      answer: "Oui, nous proposons un chatbot IA qui prend les demandes quand vous êtes sur chantier. Le chatbot recueille toutes les informations (type de travaux, adresse, photos, urgence) et vous envoie un résumé structuré. Vous ne ratez plus aucune demande et vous pouvez rappeler le client avec toutes les infos nécessaires."
    }
  ],
  ctaText: "Demandez un devis gratuit en 5 minutes. Site artisan livré en 3 jours, conçu pour générer des clients sans effort.",
  crossLinks: [
    { label: "Site web BTP", href: "/btp/creation-site-web" },
    { label: "Site web Travaux & Rénovation", href: "/travaux-renovation/creation-site-web" },
    { label: "Site web Photographe", href: "/photographe/creation-site-web" }
  ]
};

const ArtisanPage = () => <SectorLandingPage sector={artisanData} />;
export default ArtisanPage;
