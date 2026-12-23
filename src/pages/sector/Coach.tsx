import SectorLandingPage, { SectorData } from '@/components/sector/SectorLandingPage';

const coachData: SectorData = {
  slug: "coach",
  sectorName: "Coachs & Consultants",
  sectorNameShort: "Coach",
  metaTitle: "Création site web Coach, Consultant, Formateur | Trinity Studio",
  metaDescription: "Site web professionnel pour coach, consultant, formateur, thérapeute. Booking en ligne, tunnel de conversion, SEO. Cas clients réels. Devis gratuit.",
  metaKeywords: "site web coach, créer site consultant, site internet formateur, création site coaching, site web thérapeute, agence web consultant",
  heroStat: "91% des prospects vérifient le site web d'un coach ou consultant avant de le contacter. Votre site est votre première séance de découverte : il doit convaincre en moins de 10 secondes.",
  introText: [
    "Le marché du coaching et du consulting en France explose : +25% par an. Mais avec cette croissance vient une concurrence féroce. Sur LinkedIn seul, on compte plus de 50 000 coachs certifiés en France. Pour émerger, il ne suffit plus d'être bon — il faut être visible et crédible en ligne. Votre site web est la pierre angulaire de votre activité.",
    "Un site de coach ou consultant doit faire une chose avant tout : établir votre expertise et donner envie de prendre rendez-vous. Il doit raconter votre histoire, montrer vos résultats, expliquer votre méthode unique, et transformer un visiteur curieux en client qui réserve une séance de découverte. C'est un tunnel de conversion, pas une simple carte de visite.",
    "Trinity Studio crée des sites pour coachs et consultants qui sont de véritables machines à clients. Landing page de conversion optimisée, réservation de séance de découverte en 2 clics, témoignages vidéo de clients, lead magnet intégré (ebook, quiz, webinar) et intégration avec vos outils (Calendly, Zoom, Stripe).",
    "Que vous soyez coach de vie, coach business, consultant en management, formateur professionnel, thérapeute, sophrologue, naturopathe ou praticien bien-être, nous concevons un site qui reflète votre positionnement unique et attire les clients qui correspondent à votre cible."
  ],
  caseStudies: [
    {
      name: "Caroline Martel - Coach Business",
      city: "Paris",
      description: "Coach business pour entrepreneurs, Caroline avait une présence LinkedIn forte (15K abonnés) mais aucun site. Les prospects se perdaient entre son profil LinkedIn, Calendly et un Google Form. Nous avons centralisé tout dans un site avec tunnel de conversion, page de vente pour son programme signature et booking automatisé.",
      results: [
        "+350% de séances de découverte réservées en 3 mois",
        "Tunnel de conversion : 12% de visiteurs → réservation (vs 2% sur LinkedIn)",
        "Lancement programme signature : 45 inscrits (18 000€) via le site",
        "Position 1 sur 'coach business entrepreneur Paris'"
      ],
      testimonial: {
        quote: "Avant le site, je passais 2h par jour à rediriger les gens entre LinkedIn, Calendly et un formulaire. Maintenant tout est centralisé. Et le tunnel de vente pour mon programme a généré 18K€ en un mois.",
        author: "Caroline Martel, coach business"
      }
    },
    {
      name: "Alexandre Petit - Consultant RH",
      city: "Nantes",
      description: "Consultant en transformation RH pour PME, Alexandre dépendait uniquement du réseau et des recommandations. Nous avons créé un site avec positionnement expert (articles, études de cas détaillées, résultats chiffrés), un lead magnet (guide PDF 'Les 10 erreurs RH des PME') et un module de prise de RDV.",
      results: [
        "Lead magnet : 320 téléchargements/mois → 15% convertis en RDV",
        "De 2 à 8 nouveaux clients/mois via le site",
        "Articles SEO : 8 000 visites/mois (autorité thématique RH)",
        "Proposition commerciale moyenne : +40% (clients mieux qualifiés)"
      ],
      testimonial: {
        quote: "Le guide PDF gratuit a été un game-changer. Les gens le téléchargent, me découvrent, et quand ils me contactent, ils sont déjà convaincus de mon expertise. Le taux de conversion en mission est passé de 20% à 55%.",
        author: "Alexandre Petit, consultant RH"
      }
    },
    {
      name: "Émilie Rousseau - Naturopathe",
      city: "Toulouse",
      description: "Naturopathe certifiée avec 5 ans d'expérience, Émilie n'avait qu'une page Instagram et aucune visibilité Google. Nous avons créé un site avec pages par problématique (stress, digestion, sommeil, perte de poids), témoignages patients, et réservation de consultation en ligne avec paiement intégré.",
      results: [
        "De 3 à 20 consultations/semaine en 4 mois",
        "Paiement en ligne : 0% de no-show (vs 25% avant)",
        "Position 1 sur 'naturopathe Toulouse' et 'naturopathe stress Toulouse'",
        "70% de consultations réservées hors heures de bureau"
      ],
      testimonial: {
        quote: "Le paiement en ligne a éliminé les no-shows qui me coûtaient 500€/mois. Et les pages par problématique attirent exactement les patients que je veux accompagner. Mon planning est plein 3 semaines à l'avance.",
        author: "Émilie Rousseau, naturopathe"
      }
    }
  ],
  whyChooseIntro: "Un coach ou consultant vend son expertise et sa personnalité. Votre site doit transmettre les deux en quelques secondes. Trinity Studio crée des sites de conversion, pas des cartes de visite.",
  advantages: [
    "Tunnel de conversion optimisé : votre site guide le visiteur de la découverte à la réservation. Chaque section est pensée pour éliminer les objections et déclencher l'action (réserver un appel, télécharger un guide, acheter un programme).",
    "Lead magnet intégré : ebook, quiz, checklist ou webinar automatisé. Capturez les emails de vos prospects et nourrissez-les avec une séquence email jusqu'à la conversion.",
    "Booking & paiement en ligne : réservation de séance en 2 clics avec paiement sécurisé. Compatible Calendly, Cal.com, Stripe. Zéro no-show grâce au prépaiement.",
    "Positionnement expert (E-E-A-T) : articles, études de cas, résultats chiffrés. Google valorise l'expertise démontrée — votre site devient une référence dans votre niche."
  ],
  aiUseCase: "Chatbot IA de pré-qualification qui identifie les besoins du prospect (objectifs, budget, disponibilités), répond aux questions fréquentes sur votre méthode et propose automatiquement un créneau de séance de découverte. Il peut aussi recommander le bon programme ou forfait selon le profil du prospect.",
  features: [
    {
      title: "Landing page de conversion",
      description: "Page d'atterrissage optimisée avec proposition de valeur, résultats, témoignages et CTA puissant. Structure A/B testée qui convertit 8-15% des visiteurs en RDV.",
      icon: "smartphone"
    },
    {
      title: "Booking & paiement intégré",
      description: "Système de réservation avec choix du type de séance, créneau et paiement sécurisé. Confirmations automatiques, rappels, et synchronisation agenda.",
      icon: "filetext"
    },
    {
      title: "Lead magnet & capture email",
      description: "Intégration de votre lead magnet (ebook, quiz, webinar) avec formulaire de capture. Connexion à votre outil d'email marketing pour séquences de nurturing automatisées.",
      icon: "brain"
    },
    {
      title: "Témoignages & résultats",
      description: "Section témoignages avec résultats chiffrés, vidéos et photos. Les preuves sociales qui transforment un prospect hésitant en client convaincu.",
      icon: "message"
    }
  ],
  faq: [
    {
      question: "Combien coûte un site web pour un coach ou consultant ?",
      answer: "Un site professionnel avec tunnel de conversion et booking en ligne coûte à partir de 500€ chez Trinity Studio, livré en 3 jours. Le site inclut landing page, témoignages, réservation et optimisation SEO. Les agences spécialisées coaching facturent entre 2 000€ et 6 000€ pour des sites similaires."
    },
    {
      question: "Combien de clients le site génère-t-il ?",
      answer: "Nos clients coachs et consultants acquièrent en moyenne 8 à 25 nouveaux clients par mois via leur site. Caroline Martel a vu +350% de séances de découverte, Alexandre Petit est passé de 2 à 8 missions/mois. Le retour sur investissement est atteint en 2 à 6 semaines."
    },
    {
      question: "Le site peut-il vendre mes formations et programmes ?",
      answer: "Oui, nous intégrons des pages de vente pour vos programmes, formations et offres de groupe. Paiement en ligne sécurisé (Stripe), accès automatique au contenu, et possibilité de paiement en plusieurs fois. Caroline a vendu 45 places de son programme signature (18 000€) via sa page de vente."
    },
    {
      question: "Peut-on intégrer Calendly, Zoom et mes outils ?",
      answer: "Oui, le site s'intègre avec vos outils existants : Calendly ou Cal.com (booking), Zoom ou Google Meet (visio), Stripe (paiement), Mailchimp/ConvertKit (emails), et votre CRM. Tout fonctionne ensemble, de manière fluide."
    },
    {
      question: "Comment le site m'aide-t-il avec le SEO ?",
      answer: "Nous optimisons votre site pour les requêtes de votre niche : 'coach business Paris', 'consultant RH PME', 'naturopathe stress Toulouse'. Chaque page de service est une landing page SEO. Le blog renforce votre autorité thématique et attire du trafic organique qualifié."
    }
  ],
  ctaText: "Demandez un devis gratuit en 5 minutes. Site livré en 3 jours, avec tunnel de conversion et booking en ligne inclus.",
  crossLinks: [
    { label: "Site web Médical", href: "/medical/creation-site-web" },
    { label: "Site web Photographe", href: "/photographe/creation-site-web" },
    { label: "Site web Avocat", href: "/avocat/creation-site-web" }
  ]
};

const CoachPage = () => <SectorLandingPage sector={coachData} />;
export default CoachPage;
