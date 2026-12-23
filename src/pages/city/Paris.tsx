import CityLandingPage, { CityData } from '@/components/city/CityLandingPage';

const parisData: CityData = {
  slug: "paris",
  name: "Paris",
  region: "Île-de-France",
  metaDescription: "Création de sites web professionnels à Paris. Découvrez nos clients parisiens et nos résultats. Devis gratuit.",
  introStats: "À Paris, plus de 12 000 freelances et 3 500 PME recherchent un site web professionnel chaque mois. La concurrence est intense, et la première impression en ligne est déterminante.",
  introText: [
    "Paris est le cœur économique de la France, avec plus de 900 000 entreprises actives. Dans un marché aussi dense et compétitif, votre site web est votre vitrine numérique permanente. Que vous soyez freelance dans le Marais, startup à Station F, cabinet de conseil dans le 8ème ou commerce à Bastille, un site professionnel n'est plus une option — c'est une nécessité stratégique.",
    "Trinity Studio crée des sites web performants, optimisés pour le SEO local parisien et pensés pour convertir vos visiteurs en clients. Notre expertise couvre les sites vitrine, e-commerce, landing pages et applications web sur-mesure. Basés à Paris, nous comprenons les spécificités du marché francilien : la rapidité d'exécution exigée, les standards visuels élevés et l'importance du référencement dans une ville ultra-concurrentielle.",
    "Notre approche combine design premium, développement rapide (3 jours pour un site vitrine) et intégration d'outils d'intelligence artificielle pour automatiser votre prospection. Chaque projet est livré avec un accompagnement SEO complet pour vous positionner dans le top 10 Google sur vos mots-clés locaux.",
    "Nous travaillons avec des entreprises de tous les arrondissements parisiens et de la petite couronne — Boulogne-Billancourt, Levallois-Perret, Neuilly-sur-Seine, Saint-Denis. Que votre marché soit le B2B ou le B2C, nous adaptons notre stratégie digitale à votre secteur d'activité et à vos objectifs de croissance."
  ],
  caseStudies: [
    {
      name: "Studio Kaizen",
      industry: "Cabinet de coaching professionnel",
      description: "Studio Kaizen, cabinet de coaching pour dirigeants basé dans le 16ème arrondissement, avait un site vieillissant qui ne reflétait pas leur positionnement haut de gamme. Nous avons créé un site vitrine élégant avec prise de rendez-vous intégrée, blog SEO et chatbot IA pour qualifier les prospects 24/7. Le nouveau site a transformé leur acquisition client.",
      results: [
        "+180% de trafic organique en 4 mois",
        "35 rendez-vous qualifiés par mois via le site",
        "Temps de chargement réduit de 6.2s à 1.4s",
        "Position 1 sur 'coaching dirigeant Paris'"
      ]
    },
    {
      name: "Maison Daumier",
      industry: "E-commerce décoration d'intérieur",
      description: "Cette boutique de décoration haut de gamme du Marais avait besoin d'un e-commerce qui reflète l'élégance de ses produits. Nous avons développé une boutique en ligne sur-mesure avec panier optimisé, fiches produits immersives et intégration complète avec leur ERP. L'expérience mobile a été repensée de zéro pour maximiser les conversions sur smartphone.",
      results: [
        "+220% de ventes en ligne sur 6 mois",
        "Taux de conversion mobile passé de 0.8% à 3.2%",
        "Panier moyen augmenté de 45€ grâce à l'upsell intelligent",
        "12 000 visiteurs uniques par mois"
      ]
    },
    {
      name: "LegalFlow",
      industry: "LegalTech / Startup",
      description: "LegalFlow, startup legaltech incubée à Station F, avait besoin d'un MVP web fonctionnel en 2 semaines pour un demo day investisseurs. Nous avons conçu et développé une application web complète avec tableau de bord client, génération automatisée de documents juridiques et système de paiement Stripe intégré. Le MVP a convaincu les investisseurs.",
      results: [
        "MVP livré en 10 jours ouvrés",
        "Levée de fonds de 400K€ réussie après la démo",
        "200 utilisateurs actifs dès le premier mois",
        "Note de satisfaction client : 4.9/5"
      ]
    }
  ],
  testimonials: [
    {
      name: "Sophie Marchand",
      company: "Studio Kaizen",
      quote: "Trinity Studio a compris exactement ce dont nous avions besoin. Le site est élégant, rapide et il nous rapporte des clients chaque semaine. Le meilleur investissement digital qu'on ait fait.",
      result: "ROI atteint en 2 mois"
    },
    {
      name: "Thomas Beaulieu",
      company: "LegalFlow",
      quote: "On avait 10 jours pour impressionner des VCs. Trinity Studio a livré un MVP impeccable dans les temps, avec des fonctionnalités qu'on pensait impossibles si vite. Résultat : notre levée de fonds a réussi.",
      result: "Levée de 400K€ réussie"
    }
  ],
  whyChooseIntro: "Paris exige l'excellence. Notre connaissance intime du marché parisien, nos délais de livraison rapides et notre expertise technique avancée font de Trinity Studio le partenaire idéal pour votre projet web dans la capitale.",
  advantages: [
    "Réactivité maximale : réunions en présentiel possibles à Paris, réponse sous 2h en semaine. Nous nous déplaçons dans vos locaux si nécessaire.",
    "Connaissance du tissu économique parisien : de Station F aux grands groupes du quartier de la Défense, nous comprenons vos enjeux spécifiques.",
    "Réseau de partenaires locaux : photographes, rédacteurs, experts SEO, consultants marketing — nous activons notre réseau parisien pour votre projet.",
    "SEO local Paris maîtrisé : nous vous positionnons dans les résultats Google Maps et les recherches géolocalisées de la capitale et d'Île-de-France."
  ],
  localExpertise: [
    "Nous collaborons avec des partenaires photographes et vidéastes parisiens pour produire des visuels authentiques de votre entreprise, pas des photos stock génériques.",
    "Notre connaissance des quartiers d'affaires parisiens (La Défense, Opéra, Sentier, Bastille) nous permet de créer du contenu SEO local ultra-ciblé qui attire les bons clients."
  ],
  industries: [
    "Tech & Startups (Station F, Sentier)",
    "Finance & Assurance (La Défense, 8ème)",
    "Luxe & Mode (Triangle d'Or, Marais)",
    "Conseil & Coaching (Opéra, Madeleine)",
    "Restauration & Hôtellerie (tous arrondissements)",
    "E-commerce & Retail (Bastille, Oberkampf)",
    "Santé & Bien-être (16ème, Boulogne)",
    "Architecture & Design d'intérieur"
  ],
  faq: [
    {
      question: "Combien coûte un site web à Paris ?",
      answer: "À Paris, un site vitrine professionnel coûte à partir de 500€ chez Trinity Studio, livré en 3 jours. Un site e-commerce démarre à 1 000€. Pour un MVP d'application web, comptez à partir de 1 500€. Ces tarifs sont très compétitifs par rapport aux agences parisiennes traditionnelles qui facturent souvent entre 3 000€ et 15 000€ pour des projets similaires. Nous proposons des devis gratuits et transparents, sans frais cachés."
    },
    {
      question: "Combien de temps pour créer un site à Paris ?",
      answer: "Nous livrons un site vitrine en 3 jours ouvrés et un MVP d'application web en 7 à 10 jours. Les projets e-commerce complexes prennent 2 à 4 semaines. Basés à Paris, nous pouvons organiser des réunions en présentiel pour accélérer la phase de cadrage et de validation. Notre proximité géographique nous permet d'être plus réactifs que des agences à distance."
    },
    {
      question: "Proposez-vous des rendez-vous en personne à Paris ?",
      answer: "Oui, absolument. Nous rencontrons nos clients parisiens dans leurs locaux ou dans un de nos espaces de coworking partenaires. Nous sommes disponibles dans tous les arrondissements et en petite couronne (Boulogne, Levallois, Neuilly, Montreuil, Saint-Denis). La première consultation est gratuite et sans engagement."
    },
    {
      question: "Comment être bien référencé sur Google à Paris ?",
      answer: "Le SEO local à Paris est très compétitif. Notre approche combine l'optimisation technique de votre site, la création de contenu ciblé sur vos mots-clés parisiens, l'optimisation de votre fiche Google Business Profile et une stratégie de backlinks locaux. Nous avons positionné de nombreux clients en première page sur des requêtes comme 'avocat Paris', 'coach Paris' ou 'restaurant italien Marais'."
    },
    {
      question: "Travaillez-vous avec des startups parisiennes ?",
      answer: "Oui, les startups représentent une part importante de notre clientèle parisienne. Nous comprenons les contraintes de timing et de budget des startups early-stage. Nous proposons des MVP fonctionnels à partir de 1 000€, livrés rapidement pour vos deadlines investisseurs. Nous avons accompagné des startups de Station F, du Numa et de plusieurs incubateurs parisiens."
    }
  ],
  contactAddress: "Paris, Île-de-France",
  contactPhone: undefined
};

const ParisPage = () => <CityLandingPage city={parisData} />;
export default ParisPage;
