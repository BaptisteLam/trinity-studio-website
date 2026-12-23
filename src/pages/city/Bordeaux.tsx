import CityLandingPage, { CityData } from '@/components/city/CityLandingPage';

const bordeauxData: CityData = {
  slug: "bordeaux",
  name: "Bordeaux",
  region: "Nouvelle-Aquitaine",
  metaDescription: "Création de sites web professionnels à Bordeaux. Découvrez nos clients bordelais et nos résultats. Devis gratuit.",
  introStats: "À Bordeaux, plus de 3 800 freelances et 1 800 PME cherchent un site web chaque mois. La métropole bordelaise est l'un des écosystèmes entrepreneuriaux les plus dynamiques de France avec une croissance démographique et économique exceptionnelle.",
  introText: [
    "Bordeaux a connu une transformation spectaculaire ces dernières années. Avec l'arrivée de la LGV (Paris-Bordeaux en 2h04), la métropole attire entreprises, startups et talents du numérique. Ce dynamisme rend la présence en ligne plus cruciale que jamais : vos concurrents bordelais investissent massivement dans le digital, et vos clients potentiels comparent en ligne avant de choisir.",
    "Trinity Studio crée des sites web professionnels pour les entreprises bordelaises qui veulent se démarquer. Du négociant en vins des Chartrons au consultant de Mériadeck, de la startup de Darwin Écosystème au commerçant de la rue Sainte-Catherine, nous concevons des sites qui convertissent les visiteurs en clients fidèles.",
    "Notre expertise combine design élégant, développement rapide (3 jours pour un site vitrine) et stratégie SEO locale pensée pour dominer les résultats Google à Bordeaux et dans toute la Gironde. Nous intégrons des outils d'intelligence artificielle — chatbots, automatisation marketing, personnalisation — pour maximiser votre retour sur investissement.",
    "Nous accompagnons des entreprises de tous les quartiers bordelais : centre-ville, Chartrons, Bastide, Bacalan, Saint-Michel, ainsi que la rive droite et la métropole élargie (Mérignac, Pessac, Talence, Bègles). Notre connaissance du tissu économique girondin nous permet de créer du contenu local authentique et pertinent."
  ],
  caseStudies: [
    {
      name: "Château Digital",
      industry: "Œnotourisme & Vin",
      description: "Ce domaine viticole familial des Graves avait besoin d'un site e-commerce premium pour vendre ses vins en direct et proposer des expériences œnotouristiques. Nous avons créé une boutique en ligne élégante avec dégustations virtuelles, système de réservation pour les visites et blog œnologique SEO. Le design s'inspire des codes du luxe viticole bordelais.",
      results: [
        "+300% de ventes en ligne en 6 mois",
        "60 réservations de visites par mois via le site",
        "Position 1 sur 'dégustation vin Graves Bordeaux'",
        "30% des ventes désormais à l'export (UK, Belgique, US)"
      ]
    },
    {
      name: "Surf & Code Bordeaux",
      industry: "Formation tech / Coding bootcamp",
      description: "Ce coding bootcamp unique qui combine apprentissage du code et sessions surf sur la côte atlantique avait besoin d'un site qui capture leur esprit innovant. Nous avons développé un site avec tunnel d'inscription optimisé, témoignages vidéo et intégration CRM pour le suivi des prospects. Le design reflète l'énergie et la créativité bordelaise.",
      results: [
        "+150% d'inscriptions en 4 mois",
        "Coût d'acquisition prospect réduit de 60%",
        "Taux de conversion du tunnel d'inscription : 12%",
        "4 000 visiteurs uniques par mois"
      ]
    },
    {
      name: "Aquitaine Patrimoine",
      industry: "Gestion de patrimoine",
      description: "Ce cabinet de gestion de patrimoine de Mériadeck souhaitait moderniser son image et automatiser la prise de rendez-vous. Nous avons conçu un site institutionnel premium avec simulateur patrimonial interactif, blog éducatif sur la fiscalité et chatbot IA pour qualifier les prospects en dehors des heures de bureau.",
      results: [
        "40 rendez-vous qualifiés par mois via le chatbot",
        "+200% de trafic organique en 5 mois",
        "Simulateur utilisé par 800 visiteurs par mois",
        "Réduction de 70% du temps de qualification prospect"
      ]
    }
  ],
  testimonials: [
    {
      name: "Isabelle de Saint-Exupéry",
      company: "Château Digital",
      quote: "Trinity Studio a su capturer l'élégance de notre domaine dans un site moderne et efficace. Les ventes en ligne ont explosé et les réservations de visites arrivent sans qu'on ait besoin de prospecter. Extraordinaire.",
      result: "Ventes en ligne x4 en 6 mois"
    },
    {
      name: "Marc Delacroix",
      company: "Aquitaine Patrimoine",
      quote: "Le chatbot IA a transformé notre prospection. Avant, on passait des heures au téléphone à qualifier des prospects. Maintenant, le site fait ce travail pour nous, 24/7. Un gain de temps colossal.",
      result: "40 RDV qualifiés/mois automatiquement"
    }
  ],
  whyChooseIntro: "Bordeaux est une ville d'art de vivre où l'esthétique et l'authenticité comptent autant que la performance. Notre approche allie design premium et résultats mesurables, parfaitement adaptée à l'exigence bordelaise.",
  advantages: [
    "Compréhension du marché bordelais : du vin au tourisme en passant par la tech, nous connaissons les codes et les attentes des entreprises de la métropole.",
    "Design inspiré par l'esthétique bordelaise : élégance, sobriété et raffinement. Nos créations reflètent le standing de votre entreprise dans une ville classée au patrimoine mondial.",
    "SEO local Bordeaux optimisé : nous ciblons les recherches géolocalisées de la métropole, des quartiers aux communes environnantes (Mérignac, Pessac, Talence).",
    "Disponibilité et réactivité : visioconférences régulières, déplacements à Bordeaux pour les projets stratégiques, réponse sous 2h en semaine."
  ],
  localExpertise: [
    "L'écosystème Darwin et la Bastide incarnent le renouveau entrepreneurial bordelais. Nous accompagnons ces entreprises innovantes avec des sites web qui reflètent leur engagement environnemental et sociétal.",
    "Bordeaux est la capitale mondiale du vin. Notre expérience dans le secteur viticole et l'œnotourisme nous permet de créer des sites qui respectent les codes du luxe tout en maximisant les conversions."
  ],
  industries: [
    "Vin & Œnotourisme (Chartrons, Médoc, Graves)",
    "Tourisme & Hôtellerie (centre historique UNESCO)",
    "Tech & Startups (Darwin, Euratlantique)",
    "Immobilier & Patrimoine (Mériadeck)",
    "Aéronautique & Défense (Mérignac)",
    "Formation & Éducation (Talence, campus universitaire)",
    "Commerce & Artisanat (Sainte-Catherine, Saint-Michel)",
    "Gastronomie & Food tech"
  ],
  faq: [
    {
      question: "Combien coûte un site web à Bordeaux ?",
      answer: "À Bordeaux, un site vitrine professionnel coûte à partir de 500€ chez Trinity Studio, livré en 3 jours. Un site e-commerce (idéal pour la vente de vins en ligne) démarre à 1 000€. Les agences web bordelaises facturent généralement entre 2 000€ et 8 000€ pour des projets comparables. Notre devis est gratuit, transparent et sans engagement."
    },
    {
      question: "Combien de temps pour créer un site à Bordeaux ?",
      answer: "Un site vitrine est livré en 3 jours ouvrés, un MVP en 7 à 10 jours, et un e-commerce complet en 2 à 4 semaines. La proximité Bordeaux-Paris en TGV (2h04) facilite les échanges en présentiel quand nécessaire. Nous privilégions les visioconférences pour la rapidité d'exécution."
    },
    {
      question: "Créez-vous des sites pour les domaines viticoles ?",
      answer: "Oui, c'est l'une de nos spécialités à Bordeaux. Nous créons des sites e-commerce pour la vente directe de vins, des plateformes de réservation pour l'œnotourisme et des sites institutionnels pour les maisons de négoce. Nous comprenons les contraintes réglementaires (loi Évin) et les codes visuels du secteur viticole bordelais."
    },
    {
      question: "Comment être bien référencé sur Google à Bordeaux ?",
      answer: "Le SEO local à Bordeaux nécessite une stratégie ciblée : optimisation Google Business Profile, contenu géolocalisé (mots-clés 'Bordeaux', 'Gironde', quartiers spécifiques), backlinks de médias locaux (Sud Ouest, Bordeaux Gazette) et optimisation technique. Nous avons positionné des clients bordelais en première page pour des requêtes très compétitives."
    },
    {
      question: "Travaillez-vous avec des startups bordelaises ?",
      answer: "Absolument. L'écosystème startup bordelais est passionnant, avec des hubs comme Darwin, le Campement et la zone Euratlantique. Nous proposons des MVP à partir de 1 000€ pour les startups early-stage, avec des délais adaptés à vos contraintes de levée de fonds ou de lancement commercial."
    }
  ],
  contactAddress: "Bordeaux, Nouvelle-Aquitaine",
  contactPhone: undefined
};

const BordeauxPage = () => <CityLandingPage city={bordeauxData} />;
export default BordeauxPage;
