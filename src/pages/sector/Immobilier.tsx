import SectorLandingPage, { SectorData } from '@/components/sector/SectorLandingPage';

const immobilierData: SectorData = {
  slug: "immobilier",
  sectorName: "Immobilier",
  sectorNameShort: "Immobilier",
  metaTitle: "Créer un site web pour l'immobilier | Trinity Studio",
  metaDescription: "Site web professionnel pour l'immobilier. Cas clients réels + résultats mesurables. Devis gratuit à Paris.",
  metaKeywords: "site web immobilier, créer site agence immobilière, site internet promoteur, site web agent immobilier, agence web immobilier",
  heroStat: "92% des acquéreurs immobiliers commencent leur recherche en ligne. Sans site web performant, votre agence perd la majorité de ses prospects avant même le premier contact.",
  introText: [
    "Le marché immobilier français compte plus de 35 000 agences et 150 000 professionnels. Dans un secteur aussi concurrentiel, votre site web est devenu votre vitrine principale — bien plus que votre agence physique. Les portails comme SeLoger et LeBonCoin captent une grande partie du trafic, mais les acquéreurs et vendeurs sérieux vérifient toujours le site de l'agence avant de prendre rendez-vous.",
    "Un site immobilier professionnel ne se résume pas à lister des annonces. C'est un outil de captation de mandats, de génération d'estimations en ligne et de positionnement en tant qu'expert local. Les agences qui investissent dans un site performant captent des mandats exclusifs que leurs concurrents, dépendants des portails, ne voient jamais.",
    "Trinity Studio conçoit des sites immobiliers sur-mesure qui transforment votre présence en ligne en machine à mandats. Nous intégrons des outils d'estimation en ligne, des pages de quartier SEO-optimisées, des visites virtuelles et des formulaires de contact intelligents qui qualifient les prospects selon leur projet (achat, vente, location, investissement).",
    "Que vous soyez agent indépendant, réseau de franchises, promoteur ou gestionnaire de copropriétés, notre approche est adaptée à votre modèle. Nous comprenons les contraintes réglementaires (loi Hoguet, affichage des honoraires, DPE) et les intégrons nativement dans votre site pour une conformité totale."
  ],
  caseStudies: [
    {
      name: "Agence Belleville Immobilier",
      city: "Paris 20ème",
      description: "Cette agence indépendante du 20ème arrondissement peinait à se différencier des grandes franchises. Nous avons créé un site avec pages de quartier ultra-détaillées (Belleville, Ménilmontant, Gambetta, Père-Lachaise), estimateur en ligne et blog immobilier local. Le positionnement 'expert du 20ème' a transformé leur acquisition de mandats.",
      results: [
        "+280% de mandats exclusifs en 6 mois",
        "Estimateur en ligne : 120 estimations/mois",
        "Position 1 sur 'agence immobilière Belleville' et 'immobilier Ménilmontant'",
        "60% des mandats désormais en exclusivité (vs 20% avant)"
      ],
      testimonial: {
        quote: "Le site nous a positionnés comme LES experts du 20ème. Les vendeurs viennent directement à nous au lieu de passer par les portails. Les pages de quartier sont notre arme secrète.",
        author: "Caroline Lefèvre, directrice"
      }
    },
    {
      name: "Réseau Immo Sud",
      city: "Marseille",
      description: "Ce réseau de 5 agences sur la métropole Aix-Marseille avait 5 sites différents, incohérents et mal référencés. Nous avons unifié leur présence en ligne avec un site multi-agences, gestion centralisée des annonces, pages de secteur géographique et tableau de bord des performances par agence.",
      results: [
        "Un seul site performant au lieu de 5 sites médiocres",
        "+180% de trafic organique global",
        "Coût de gestion réduit de 60% (un seul site à maintenir)",
        "200 contacts qualifiés/mois répartis entre les 5 agences"
      ],
      testimonial: {
        quote: "On gérait 5 sites qui coûtaient cher et ne rapportaient rien. Trinity Studio a tout unifié en un site puissant. Nos agents reçoivent maintenant des leads qualifiés par secteur automatiquement.",
        author: "Michel Castellano, fondateur"
      }
    },
    {
      name: "Promoteur Horizon Vert",
      city: "Toulouse",
      description: "Ce promoteur immobilier spécialisé dans les résidences éco-responsables avait besoin d'un site qui présente ses programmes neufs de manière immersive. Nous avons développé des pages programme avec visites virtuelles 360°, configurateur d'appartement, simulateur de prêt et tunnel de réservation en ligne.",
      results: [
        "50 réservations en ligne dès le premier programme",
        "Visite virtuelle : 3 min de temps passé moyen",
        "Coût d'acquisition prospect réduit de 45% vs pub classique",
        "85% des réservataires ont découvert le programme via le site"
      ],
      testimonial: {
        quote: "Les visites virtuelles ont changé la donne. Les acquéreurs arrivent au bureau de vente déjà convaincus. On ferme des ventes 2 fois plus vite qu'avant.",
        author: "Stéphane Verdier, directeur commercial"
      }
    }
  ],
  whyChooseIntro: "L'immobilier exige un site qui inspire confiance immédiatement, qui met en valeur vos biens et qui capte des mandats. Trinity Studio maîtrise ces enjeux spécifiques au secteur.",
  advantages: [
    "Pages de quartier SEO-optimisées : chaque quartier/secteur a sa page dédiée avec statistiques immobilières, prix au m², écoles, transports. Vous devenez l'expert local incontournable.",
    "Estimateur en ligne intégré : un outil de captation de mandats puissant. Les propriétaires estiment leur bien et vous recevez leurs coordonnées avec le détail du bien.",
    "Conformité réglementaire native : affichage des honoraires (loi Hoguet), DPE, informations légales obligatoires. Votre site est conforme dès la livraison.",
    "Intégration flux d'annonces : synchronisation avec vos outils immobiliers (Hektor, Apimo, AC3, Pericles) pour un affichage automatisé de vos annonces."
  ],
  aiUseCase: "Chatbot IA qui qualifie les acheteurs et vendeurs 24/7. Il identifie le projet (achat, vente, location), le budget, la localisation souhaitée et envoie un dossier prospect complet à l'agent concerné. Les agences équipées constatent +40% de rendez-vous pris en dehors des heures de bureau.",
  features: [
    {
      title: "Catalogue de biens immobiliers",
      description: "Affichage professionnel de vos annonces avec filtres avancés (prix, surface, quartier, DPE), galeries photos HD, plans interactifs et visite virtuelle 360°. Synchronisé avec votre outil métier.",
      icon: "camera"
    },
    {
      title: "Estimateur en ligne",
      description: "Outil d'estimation immobilière en ligne qui capte les coordonnées des vendeurs potentiels. Le prospect estime son bien, vous recevez un lead qualifié avec toutes les informations du bien.",
      icon: "filetext"
    },
    {
      title: "Pages de quartier & carte interactive",
      description: "Chaque quartier a sa page dédiée avec prix au m², commodités, transports, écoles. Carte interactive avec géolocalisation des biens. Vous devenez la référence locale incontournable.",
      icon: "map"
    },
    {
      title: "Avis clients & Confiance",
      description: "Intégration des avis Google, témoignages vendeurs/acquéreurs par type de transaction. Les signaux de confiance sont déterminants dans l'immobilier où les montants en jeu sont élevés.",
      icon: "message"
    }
  ],
  faq: [
    {
      question: "Combien coûte un site web pour l'immobilier ?",
      answer: "Un site immobilier professionnel coûte à partir de 500€ pour un agent indépendant (site vitrine + formulaire) et à partir de 1 500€ pour un site avec catalogue de biens, estimateur en ligne et intégration CRM. Les solutions spécialisées immobilier (Proprietes-privees, Netty) facturent 200-500€/mois sans aucune personnalisation. Avec Trinity Studio, vous avez un site sur-mesure, à vous, sans abonnement."
    },
    {
      question: "Combien de mandats/leads sont générés par mois ?",
      answer: "Nos clients immobiliers captent en moyenne 50 à 200 contacts qualifiés par mois. L'estimateur en ligne génère typiquement 80 à 120 estimations/mois pour une agence bien positionnée. Belleville Immobilier a augmenté ses mandats exclusifs de 280% en 6 mois grâce à leur site Trinity Studio."
    },
    {
      question: "Combien de temps pour créer un site immobilier ?",
      answer: "Un site vitrine agent indépendant est livré en 3 à 5 jours. Un site multi-agences avec catalogue de biens et estimateur prend 2 à 3 semaines. Un site promoteur avec visites virtuelles et tunnel de réservation nécessite 3 à 4 semaines. Nous nous adaptons à vos délais de lancement de programme."
    },
    {
      question: "Le site est-il adapté au mobile ?",
      answer: "Oui, 100% responsive. 70% des recherches immobilières se font sur mobile. Votre site affiche les biens de manière optimale sur smartphone, avec appel direct en un tap, galerie photos swipeable et carte interactive tactile. Performance optimisée : chargement en moins de 2 secondes."
    },
    {
      question: "Intégrez-vous de l'IA pour l'immobilier ?",
      answer: "Oui, nous proposons un chatbot IA qui qualifie les prospects immobiliers 24/7. Il identifie le type de projet (achat, vente, location), le budget, les critères de recherche et transmet un dossier complet à l'agent compétent. Résultat : +40% de rendez-vous pris en dehors des heures de bureau."
    }
  ],
  ctaText: "Demandez un devis gratuit en 5 minutes. Site immobilier sur-mesure, optimisé pour capter des mandats et convertir des acquéreurs.",
  crossLinks: [
    { label: "Site web BTP", href: "/btp/creation-site-web" },
    { label: "Site web Avocat", href: "/avocat/creation-site-web" },
    { label: "Site web Agence marketing", href: "/agence-marketing/creation-site-web" }
  ]
};

const ImmobilierPage = () => <SectorLandingPage sector={immobilierData} />;
export default ImmobilierPage;
