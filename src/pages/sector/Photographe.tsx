import SectorLandingPage, { SectorData } from '@/components/sector/SectorLandingPage';

const photographeData: SectorData = {
  slug: "photographe",
  sectorName: "Photographes & Vidéastes",
  sectorNameShort: "Photographe",
  metaTitle: "Création site web Photographe & Vidéaste | Trinity Studio",
  metaDescription: "Site web professionnel pour photographe, vidéaste, créatif. Portfolio haute qualité, booking, galerie client privée, SEO. Cas clients réels. Devis gratuit.",
  metaKeywords: "site web photographe, créer site photographe, portfolio photographe, site internet vidéaste, création site créatif, galerie photo en ligne, agence web photographe",
  heroStat: "76% des couples qui cherchent un photographe de mariage visitent 5 à 8 sites avant de choisir. Votre portfolio en ligne est votre meilleur argument de vente — ou votre pire ennemi.",
  introText: [
    "Le marché de la photographie professionnelle en France représente plus de 25 000 photographes et vidéastes. La concurrence est féroce, surtout dans les segments mariage, portrait, corporate et événementiel. Dans un métier où l'image est tout, votre site web est paradoxalement souvent le maillon faible : galeries lentes, design daté, aucun SEO.",
    "Un site de photographe doit faire une seule chose de manière exceptionnelle : montrer votre travail. Mais montrer ne suffit pas — il faut que le chargement soit instantané (personne n'attend 5 secondes pour voir une photo), que la navigation soit fluide, et que chaque galerie donne envie de réserver immédiatement. C'est un portfolio de conversion, pas un simple carrousel.",
    "Trinity Studio crée des sites pour photographes qui mettent en valeur votre talent sans sacrifier la performance. Galeries optimisées WebP avec chargement progressif, portfolio filtrable par catégorie, galerie client privée avec téléchargement, booking de séance en ligne et un SEO local qui vous positionne sur 'photographe + spécialité + ville'.",
    "Que vous soyez photographe de mariage, portrait, corporate, immobilier, produit, événementiel, nouveau-né ou vidéaste, nous concevons un site qui reflète votre style artistique unique tout en convertissant les visiteurs en clients."
  ],
  caseStudies: [
    {
      name: "Studio Lumière Naturelle",
      city: "Paris",
      description: "Photographe de mariage haut de gamme, Marie avait un portfolio sur Squarespace qui chargeait en 8 secondes et ne générait aucun contact. Nous avons refondu le site avec galeries WebP ultra-rapides, pages par type de prestation (mariage, couple, grossesse) et module de booking avec devis automatisé.",
      results: [
        "Temps de chargement : de 8s à 1.5s (galeries 90% plus légères)",
        "+400% de demandes de devis en 4 mois",
        "Position 1 sur 'photographe mariage Paris' (top 3 sur 'photographe mariage Île-de-France')",
        "Panier moyen +30% (clients mieux qualifiés)"
      ],
      testimonial: {
        quote: "Mon ancien site Squarespace tuait mes photos avec un chargement interminable. Le site Trinity Studio charge instantanément et mes images sont sublimées. J'ai doublé mes demandes de devis et le panier moyen a augmenté de 30%.",
        author: "Marie Fontaine, photographe de mariage"
      }
    },
    {
      name: "Alex Capture - Vidéaste Corporate",
      city: "Lyon",
      description: "Vidéaste spécialisé dans le corporate et l'événementiel B2B, Alex n'avait qu'un portfolio Vimeo et pas de site. Les entreprises ne le trouvaient pas sur Google. Nous avons créé un site vitrine avec showreel en hero, cas clients détaillés avec vidéos intégrées et un module de brief créatif en ligne.",
      results: [
        "De 0 à 12 demandes de brief qualifiées/mois via le site",
        "Position 1 sur 'vidéaste corporate Lyon' et 'film entreprise Lyon'",
        "Showreel hero : 75% des visiteurs regardent au moins 30 secondes",
        "Panier moyen projet : 3 500€ (vs 1 800€ via réseau)"
      ],
      testimonial: {
        quote: "Les entreprises qui me contactent via le site ont un budget 2x supérieur à celles qui viennent du réseau. Le formulaire de brief créatif pré-qualifie les projets et les clients arrivent avec une vision claire.",
        author: "Alex Durand, vidéaste"
      }
    },
    {
      name: "Petit Bout Studio",
      city: "Bordeaux",
      description: "Photographe spécialisée naissance et nouveau-né, Clara avait une bonne réputation locale mais aucune visibilité en ligne. Nous avons créé un site émotionnel avec galerie par type de séance (grossesse, nouveau-né, première année), galerie client privée protégée par mot de passe et booking en ligne.",
      results: [
        "+250% de séances réservées en 3 mois",
        "Galerie client privée : 85% de commandes de tirages (nouveau revenu)",
        "Position 1 sur 'photographe nouveau-né Bordeaux'",
        "Planning complet 6 semaines à l'avance"
      ],
      testimonial: {
        quote: "La galerie client privée a créé un revenu additionnel que je n'avais pas. 85% des parents commandent des tirages quand ils voient les photos en ligne. Et le booking en ligne m'a fait gagner 5h par semaine en aller-retours emails.",
        author: "Clara Martin, photographe nouveau-né"
      }
    }
  ],
  whyChooseIntro: "La photographie exige un site qui charge instantanément, sublime votre travail et convertit les visiteurs en clients. Trinity Studio maîtrise cette équation performance + esthétique.",
  advantages: [
    "Galeries ultra-rapides en WebP : vos photos en haute qualité qui chargent instantanément. Optimisation automatique, chargement progressif et lightbox immersive. Zéro compromis entre qualité et vitesse.",
    "Portfolio filtrable & organisé : classement par catégorie, type de prestation, ambiance. Vos clients trouvent immédiatement le style qui correspond à leur projet et se projettent avec vous.",
    "Galerie client privée : espace sécurisé par mot de passe où vos clients visualisent, sélectionnent et commandent leurs photos. Nouveau canal de revenu (tirages, albums, extras).",
    "SEO photographe local : positionnement sur 'photographe + spécialité + ville'. Chaque type de prestation a sa page dédiée pour capter le trafic ultra-qualifié."
  ],
  aiUseCase: "Chatbot IA de booking créatif qui comprend le projet du client (type de séance, date souhaitée, nombre de personnes, lieu, ambiance), propose un devis estimatif et réserve un créneau de consultation. Il peut aussi montrer des exemples de galeries similaires pour aider le client à se projeter.",
  features: [
    {
      title: "Portfolio & galeries optimisées",
      description: "Galeries WebP avec chargement progressif, lightbox plein écran, filtres par catégorie. Vos photos sont sublimées avec un temps de chargement inférieur à 2 secondes.",
      icon: "camera"
    },
    {
      title: "Galerie client privée",
      description: "Espace sécurisé par mot de passe pour chaque client. Visualisation, sélection de favoris, commande de tirages et albums. Nouveau canal de revenu récurrent.",
      icon: "filetext"
    },
    {
      title: "Booking de séance",
      description: "Réservation en ligne avec choix du type de séance, date et paiement d'acompte. Confirmations automatiques, rappel J-1 et questionnaire pré-séance intégré.",
      icon: "smartphone"
    },
    {
      title: "Showreel & vidéo hero",
      description: "Intégration vidéo optimisée en hero section pour les vidéastes. Chargement adaptatif selon la connexion, poster image pour mobile, autoplay silencieux.",
      icon: "brain"
    }
  ],
  faq: [
    {
      question: "Combien coûte un site web pour un photographe ?",
      answer: "Un site portfolio professionnel avec galeries optimisées et booking coûte à partir de 500€ chez Trinity Studio, livré en 3 jours. Ce prix inclut le portfolio, les galeries clients privées, le booking en ligne et le SEO local. Les agences spécialisées photo facturent entre 2 000€ et 6 000€."
    },
    {
      question: "Les photos chargent-elles rapidement malgré la haute qualité ?",
      answer: "Oui, c'est notre spécialité. Nous utilisons le format WebP avec chargement progressif et redimensionnement adaptatif. Le résultat : vos photos en qualité optimale qui chargent en moins de 2 secondes, même sur mobile en 4G. Marie Fontaine est passée de 8s à 1.5s de chargement."
    },
    {
      question: "Combien de clients le site génère-t-il ?",
      answer: "Nos clients photographes reçoivent en moyenne 10 à 30 demandes de devis qualifiées par mois via leur site. Studio Lumière Naturelle a vu +400% de demandes, Petit Bout Studio +250% de séances réservées. Le retour sur investissement est atteint en 1 à 3 séances photo."
    },
    {
      question: "La galerie client privée génère-t-elle du revenu supplémentaire ?",
      answer: "Oui, c'est un levier de revenu puissant. 70 à 85% des clients commandent des tirages, albums ou extras quand ils accèdent à leur galerie privée. Clara Martin a créé un revenu additionnel significatif grâce à ce seul module."
    },
    {
      question: "Le site peut-il intégrer mes vidéos ?",
      answer: "Oui, le site supporte les vidéos intégrées (Vimeo, YouTube) et les showreels en hero avec autoplay optimisé. Le chargement est adaptatif : vidéo HD sur desktop, poster image sur mobile lent. Alex Capture a vu 75% de ses visiteurs regarder son showreel."
    }
  ],
  ctaText: "Demandez un devis gratuit en 5 minutes. Site photographe livré en 3 jours, avec galeries optimisées et booking inclus.",
  crossLinks: [
    { label: "Site web Coach & Consultant", href: "/coach/creation-site-web" },
    { label: "Site web Restaurant", href: "/restaurant/creation-site-web" },
    { label: "Site web Agence Marketing", href: "/agence-marketing/creation-site-web" }
  ]
};

const PhotographePage = () => <SectorLandingPage sector={photographeData} />;
export default PhotographePage;
