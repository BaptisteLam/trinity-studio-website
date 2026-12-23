import CityLandingPage, { CityData } from '@/components/city/CityLandingPage';

const marseilleData: CityData = {
  slug: "marseille",
  name: "Marseille",
  region: "Provence-Alpes-Côte d'Azur",
  metaDescription: "Création de sites web professionnels à Marseille. Découvrez nos clients marseillais et nos résultats. Devis gratuit.",
  introStats: "À Marseille, plus de 4 500 freelances et 2 100 PME recherchent un site web professionnel chaque mois. La cité phocéenne est le 2ème marché français et la porte d'entrée de la Méditerranée.",
  introText: [
    "Marseille vit une renaissance économique spectaculaire. Avec Euroméditerranée (le plus grand projet de rénovation urbaine d'Europe du Sud), l'arrivée de géants tech et le dynamisme de son port, la cité phocéenne attire investisseurs et entrepreneurs du monde méditerranéen. Votre site web est votre premier contact avec cette économie en plein boom — il doit être à la hauteur de l'ambition marseillaise.",
    "Trinity Studio crée des sites web performants pour les entreprises marseillaises qui veulent convertir leur présence en ligne en résultats concrets. Du restaurateur du Vieux-Port au consultant d'Euroméditerranée, de l'hôtelier des Calanques au startup de The Camp, chaque projet est taillé pour le marché local avec une stratégie SEO adaptée aux recherches des Marseillais.",
    "Notre méthode combine design méditerranéen lumineux et moderne, développement rapide (3 jours pour un site vitrine) et intégration d'outils d'IA pour automatiser votre acquisition client. Dans une ville aussi vivante et concurrentielle que Marseille, chaque jour sans site performant est un jour de chiffre d'affaires perdu.",
    "Nous travaillons avec des entreprises de toute la métropole Aix-Marseille : centre-ville, Joliette, Prado, Castellane, mais aussi Aix-en-Provence, Aubagne, Martigues, La Ciotat et l'ensemble des Bouches-du-Rhône. Notre compréhension du marché provençal est un atout déterminant pour votre projet."
  ],
  caseStudies: [
    {
      name: "Calanques Experience",
      industry: "Tourisme & Activités nautiques",
      description: "Cette entreprise de location de bateaux et excursions dans les Calanques avait un site obsolète qui ne convertissait pas les touristes en réservations. Nous avons créé un site immersif avec réservation en ligne en 3 clics, galerie photos/vidéos des Calanques, avis TripAdvisor intégrés et version multilingue (FR/EN/ES/IT) pour la clientèle internationale.",
      results: [
        "+320% de réservations en ligne en une saison",
        "50% des réservations désormais hors saison (mars-mai)",
        "Position 1 sur 'excursion calanques Marseille'",
        "Version italienne : +40% de clientèle transalpine"
      ]
    },
    {
      name: "Savon de Marseille Authentique",
      industry: "E-commerce artisanal",
      description: "Ce savonnier artisanal des quartiers nord perpétue la tradition du vrai savon de Marseille. Nous avons créé un e-commerce qui raconte l'histoire de la fabrication traditionnelle, avec vidéos de l'atelier, fiches produits détaillées et un abonnement mensuel 'box savon'. Le storytelling authentique a permis de se différencier des faux savons de Marseille industriels.",
      results: [
        "+250% de ventes en ligne en 4 mois",
        "1 200 abonnés à la box mensuelle",
        "35% de clients internationaux (Japon, US, Allemagne)",
        "Article dans Le Figaro mentionnant le site comme modèle"
      ]
    },
    {
      name: "MedTech Phocéa",
      industry: "HealthTech / Dispositifs médicaux",
      description: "Cette startup medtech basée à Euroméditerranée développe des dispositifs de télémédecine pour les zones rurales méditerranéennes. Elle avait besoin d'un site bilingue FR/EN crédible pour ses partenaires hospitaliers européens et ses investisseurs. Nous avons créé un site institutionnel avec portail presse, publications scientifiques et espace investisseurs sécurisé.",
      results: [
        "Partenariat avec 4 hôpitaux méditerranéens via le site",
        "Levée de fonds seed de 800K€ facilitée",
        "+150% de candidatures de chercheurs qualifiés",
        "Coverage presse : BFM Marseille, La Provence, TechCrunch France"
      ]
    }
  ],
  testimonials: [
    {
      name: "Nicolas Ferrara",
      company: "Calanques Experience",
      quote: "Avant Trinity Studio, on perdait 80% des touristes qui arrivaient sur notre site sans réserver. Maintenant, le parcours de réservation est tellement fluide que nos bateaux sont complets même hors saison. Un game changer pour notre activité.",
      result: "Réservations x4 en une saison"
    },
    {
      name: "Fatima Bencherif",
      company: "Savon de Marseille Authentique",
      quote: "Trinity Studio a compris que vendre du savon, c'est vendre un savoir-faire centenaire. Le site raconte notre histoire et les clients s'y reconnaissent. On reçoit des commandes du Japon ! Impressionnant.",
      result: "1 200 abonnés box mensuelle"
    }
  ],
  whyChooseIntro: "Marseille est une ville de caractère qui exige authenticité et résultats concrets. Notre approche sans artifice, orientée performance, correspond parfaitement à l'esprit entrepreneurial marseillais : direct, efficace, ambitieux.",
  advantages: [
    "Compréhension du marché méditerranéen : nous connaissons les spécificités du marché PACA, ses saisonnalités touristiques et ses dynamiques commerciales entre Marseille, Aix-en-Provence et le littoral.",
    "Expertise tourisme et e-commerce : deux secteurs clés de l'économie marseillaise. Nous créons des sites qui convertissent les touristes en clients et les visiteurs en acheteurs, 12 mois sur 12.",
    "SEO local Marseille et PACA : positionnement Google Maps, ciblage des quartiers (Vieux-Port, Joliette, Prado) et des villes de la métropole (Aix, Aubagne, Cassis).",
    "Sites multilingues pour le marché méditerranéen : français, anglais, espagnol, italien, arabe. Marseille est une porte sur la Méditerranée et votre site doit parler à tous vos marchés."
  ],
  localExpertise: [
    "Euroméditerranée transforme Marseille en hub d'innovation méditerranéen. Nous accompagnons les entreprises de ce quartier d'affaires nouvelle génération avec des sites qui reflètent leur ambition internationale.",
    "Le port de Marseille est le 1er port français et le 5ème européen. Nous comprenons les enjeux des entreprises maritime, logistique et import-export qui ont besoin d'une présence en ligne crédible à l'international."
  ],
  industries: [
    "Tourisme & Hôtellerie (Calanques, Vieux-Port)",
    "Maritime & Logistique (Grand Port Maritime)",
    "HealthTech & Médical (Euroméditerranée, AP-HM)",
    "Artisanat & Savoir-faire (savon, navettes, pastis)",
    "Startups & Innovation (The Camp, Belle de Mai)",
    "Immobilier & BTP (Euroméditerranée, Prado)",
    "Commerce international & Import-export",
    "Gastronomie & Food (bouillabaisse, panisse, pastis)"
  ],
  faq: [
    {
      question: "Combien coûte un site web à Marseille ?",
      answer: "À Marseille, un site vitrine professionnel coûte à partir de 500€ chez Trinity Studio, livré en 3 jours. Un site e-commerce (idéal pour l'artisanat provençal ou le tourisme) démarre à 1 000€. Les agences web marseillaises facturent entre 2 000€ et 7 000€ pour des projets similaires. Devis gratuit et transparent."
    },
    {
      question: "Combien de temps pour créer un site à Marseille ?",
      answer: "Un site vitrine en 3 jours ouvrés, un MVP en 7 à 10 jours, un e-commerce complet en 2 à 4 semaines. Pour les activités saisonnières (tourisme, nautisme), nous planifions les projets pour que votre site soit prêt avant le début de saison. Anticipation et réactivité sont nos maîtres-mots."
    },
    {
      question: "Créez-vous des sites pour le secteur touristique ?",
      answer: "Oui, le tourisme est une spécialité forte à Marseille. Nous créons des sites de réservation, des sites d'activités nautiques, des sites d'hôtels et de maisons d'hôtes avec systèmes de réservation intégrés, avis clients synchronisés et versions multilingues. Nous optimisons pour les recherches touristiques saisonnières et ciblons les marchés européens."
    },
    {
      question: "Comment être bien référencé sur Google à Marseille ?",
      answer: "Le SEO local à Marseille combine optimisation Google Business Profile, création de contenu ciblé (quartiers, activités, événements locaux), backlinks de médias régionaux (La Provence, Marsactu, Made in Marseille) et optimisation technique. Nous ciblons aussi le SEO touristique multilingue pour attirer les visiteurs internationaux."
    },
    {
      question: "Proposez-vous des sites multilingues pour les entreprises marseillaises ?",
      answer: "Absolument. Marseille est une ville méditerranéenne tournée vers l'international. Nous créons des sites en français, anglais, espagnol, italien et arabe avec un SEO optimisé par langue. C'est essentiel pour les entreprises touristiques, les exportateurs et les sociétés travaillant avec le Maghreb et le bassin méditerranéen."
    }
  ],
  contactAddress: "Marseille, Provence-Alpes-Côte d'Azur",
  contactPhone: undefined
};

const MarseillePage = () => <CityLandingPage city={marseilleData} />;
export default MarseillePage;
