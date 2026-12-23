import CityLandingPage, { CityData } from '@/components/city/CityLandingPage';

const lyonData: CityData = {
  slug: "lyon",
  name: "Lyon",
  region: "Auvergne-Rhône-Alpes",
  metaDescription: "Création de sites web professionnels à Lyon. Découvrez nos clients lyonnais et nos résultats. Devis gratuit.",
  introStats: "À Lyon, plus de 5 000 freelances et 2 200 PME recherchent un site web professionnel chaque mois. La métropole lyonnaise est le 2ème pôle économique français avec un écosystème digital en pleine expansion.",
  introText: [
    "Lyon s'impose comme la capitale numérique du sud-est de la France. Avec ses 160 000 entreprises actives et son tissu économique diversifié entre Presqu'île, Part-Dieu et Confluence, la concurrence en ligne est féroce. Un site web professionnel n'est plus un luxe à Lyon — c'est votre meilleur commercial, disponible 24 heures sur 24.",
    "Trinity Studio accompagne les entreprises lyonnaises dans la création de sites web performants et rentables. Du restaurateur de la Presqu'île au consultant de la Part-Dieu, du commerçant de la Croix-Rousse à la startup de la French Tech Lyon, chaque projet est conçu pour générer des résultats mesurables : plus de visites, plus de prospects, plus de ventes.",
    "Notre méthode combine la rapidité de livraison (3 jours pour un site vitrine), un design moderne adapté aux attentes lyonnaises et une stratégie SEO locale pointue pour dominer les résultats Google dans la métropole. Nous intégrons des outils d'IA pour automatiser votre prospection et personnaliser l'expérience de vos visiteurs.",
    "Nous travaillons avec des entreprises de tous les arrondissements lyonnais ainsi que Villeurbanne, Vénissieux, Écully, Tassin-la-Demi-Lune et l'ensemble de la métropole de Lyon. Notre expertise couvre autant le B2B industriel que le B2C commercial."
  ],
  caseStudies: [
    {
      name: "Atelier Guignol",
      industry: "Artisanat & Culture",
      description: "Cet atelier de marionnettes traditionnel dans le Vieux Lyon avait besoin d'un site web reflétant son patrimoine tout en attirant une clientèle touristique internationale. Nous avons créé un site bilingue français/anglais avec réservation en ligne, galerie immersive et blog culturel optimisé pour le SEO touristique lyonnais.",
      results: [
        "+250% de réservations en ligne en 3 mois",
        "40% du trafic désormais international (UK, US, Japon)",
        "Position 1 sur 'marionnettes Lyon' et 'puppet show Lyon'",
        "Taux de rebond réduit de 65% à 28%"
      ]
    },
    {
      name: "NovaBio Lyon",
      industry: "Biotech / Santé",
      description: "NovaBio, startup biotech basée au Biodistrict de Gerland, avait besoin d'un site institutionnel crédible pour ses partenaires hospitaliers et investisseurs. Nous avons développé un site premium avec espace presse, publications scientifiques indexées et portail investisseurs sécurisé. Le design scientifique mais accessible a renforcé leur image de marque.",
      results: [
        "3 nouveaux partenariats hospitaliers signés via le site",
        "Temps moyen de visite : 4 min 30 (vs 1 min 20 avant)",
        "+120% de candidatures spontanées de chercheurs",
        "Site conforme RGPD et accessibilité AA"
      ]
    },
    {
      name: "Bouchon Lyonnais du Terroir",
      industry: "Restauration traditionnelle",
      description: "Ce bouchon lyonnais authentique de la rue Mercière voulait augmenter ses réservations en semaine et toucher une clientèle touristique. Nous avons créé un site élégant avec menu en ligne, avis Google intégrés, réservation simplifiée et optimisation Google Maps pour apparaître dans le pack local restaurants Lyon.",
      results: [
        "+85% de réservations en semaine",
        "Position dans le top 3 du pack local 'restaurant lyonnais'",
        "150 avis Google positifs intégrés dynamiquement",
        "Augmentation de 30% du chiffre d'affaires mensuel"
      ]
    }
  ],
  testimonials: [
    {
      name: "Marie-Claire Dupont",
      company: "Atelier Guignol",
      quote: "Trinity Studio a su capturer l'âme de notre atelier tout en nous ouvrant au monde entier. Le site est magnifique et les réservations en ligne ont changé notre quotidien. On ne revient pas en arrière.",
      result: "Réservations x3 en 3 mois"
    },
    {
      name: "Dr. Antoine Moreau",
      company: "NovaBio Lyon",
      quote: "Dans la biotech, la crédibilité en ligne est essentielle. Trinity Studio a créé un site qui inspire confiance à nos partenaires hospitaliers et nos investisseurs. Professionnalisme exemplaire.",
      result: "3 partenariats hospitaliers signés"
    }
  ],
  whyChooseIntro: "Lyon est un marché exigeant où l'authenticité et la qualité priment. Notre connaissance de l'écosystème lyonnais, de ses quartiers d'affaires et de ses industries phares fait de Trinity Studio le partenaire digital idéal pour les entreprises de la métropole.",
  advantages: [
    "Connaissance approfondie du marché lyonnais : nous comprenons les spécificités économiques de chaque quartier, de la Presqu'île à Gerland en passant par Confluence et Part-Dieu.",
    "Disponibilité pour des rendez-vous en visio ou en présentiel à Lyon. Nous nous déplaçons dans la métropole pour rencontrer nos clients et comprendre leur environnement.",
    "Réseau de prestataires locaux lyonnais : photographes, rédacteurs spécialisés gastronomie/industrie, experts marketing — nous mobilisons les meilleures compétences locales.",
    "SEO local Lyon maîtrisé : positionnement Google Maps, mots-clés géolocalisés, backlinks locaux. Nous avons l'expérience pour vous placer devant vos concurrents lyonnais."
  ],
  localExpertise: [
    "Lyon est la capitale française de la gastronomie, de la soie et de la santé. Nous adaptons notre approche créative à ces secteurs emblématiques avec des visuels et du contenu qui résonnent avec l'identité lyonnaise.",
    "Notre collaboration avec l'écosystème French Tech Lyon nous donne une vision privilégiée des tendances digitales de la métropole et des attentes des entreprises innovantes de la région."
  ],
  industries: [
    "Gastronomie & Restauration (bouchons, bistronomie)",
    "Biotech & Santé (Biodistrict Gerland)",
    "Industrie & Manufacturing (couloir de la chimie)",
    "Textile & Mode (tradition soyeuse)",
    "French Tech & Startups (Confluence, Part-Dieu)",
    "Tourisme & Culture (Vieux Lyon, Fourvière)",
    "Conseil & Services aux entreprises",
    "Commerce & Retail (Centre commercial Part-Dieu)"
  ],
  faq: [
    {
      question: "Combien coûte un site web à Lyon ?",
      answer: "À Lyon, un site vitrine professionnel coûte à partir de 500€ chez Trinity Studio, livré en 3 jours. Un site e-commerce démarre à 1 000€. Ces tarifs sont significativement plus bas que les agences web lyonnaises traditionnelles qui facturent entre 2 500€ et 10 000€. Nous proposons un devis gratuit et transparent pour chaque projet lyonnais."
    },
    {
      question: "Combien de temps pour créer un site à Lyon ?",
      answer: "Nous livrons un site vitrine en 3 jours ouvrés et un MVP d'application web en 7 à 10 jours. Les projets e-commerce ou les plateformes complexes prennent 2 à 4 semaines. Notre disponibilité pour des échanges rapides en visio ou en présentiel à Lyon accélère considérablement la phase de validation."
    },
    {
      question: "Êtes-vous basés à Lyon ?",
      answer: "Trinity Studio est une agence web basée à Paris qui travaille avec des clients dans toute la France. Nous avons de nombreux clients à Lyon et dans la métropole. Nous nous déplaçons à Lyon pour les projets importants et sommes disponibles en visio quotidienne. Notre connaissance du marché lyonnais est le fruit de collaborations régulières avec des entreprises de la région."
    },
    {
      question: "Comment être bien référencé sur Google à Lyon ?",
      answer: "Le SEO local à Lyon nécessite une stratégie ciblée : optimisation de votre fiche Google Business Profile, création de contenu avec des mots-clés lyonnais ('restaurant Lyon', 'coach Lyon', etc.), backlinks de sites locaux (CCI Lyon, Lyon Métropole) et optimisation technique pour les Core Web Vitals. Nous avons positionné plusieurs clients lyonnais en première page Google."
    },
    {
      question: "Quels types d'entreprises lyonnaises accompagnez-vous ?",
      answer: "Nous travaillons avec tous types d'entreprises lyonnaises : restaurants et bouchons, startups biotech de Gerland, commerces de la Presqu'île, cabinets de conseil de la Part-Dieu, artisans du Vieux Lyon et industries de l'est lyonnais. Chaque projet est adapté au secteur d'activité et aux objectifs spécifiques du client."
    }
  ],
  contactAddress: "Lyon, Auvergne-Rhône-Alpes",
  contactPhone: undefined
};

const LyonPage = () => <CityLandingPage city={lyonData} />;
export default LyonPage;
