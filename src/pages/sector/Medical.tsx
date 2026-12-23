import SectorLandingPage, { SectorData } from '@/components/sector/SectorLandingPage';

const medicalData: SectorData = {
  slug: "medical",
  sectorName: "Médical & Santé",
  sectorNameShort: "Médical",
  metaTitle: "Création site web Médecin, Dentiste, Kiné | Trinity Studio",
  metaDescription: "Site web professionnel pour professionnels de santé : médecin, dentiste, kiné, ostéopathe. Prise de RDV en ligne, RGPD, SEO local. Devis gratuit.",
  metaKeywords: "site web médecin, site internet dentiste, site web kiné, création site santé, prise de rendez-vous en ligne médecin, agence web médical",
  heroStat: "77% des patients cherchent un praticien de santé en ligne avant de prendre rendez-vous. Sans site web, vous n'existez pas pour 3 patients sur 4.",
  introText: [
    "Le secteur médical en France compte plus de 350 000 professionnels de santé libéraux : médecins généralistes, dentistes, kinésithérapeutes, ostéopathes, psychologues, sage-femmes, podologues. La concurrence pour attirer de nouveaux patients est réelle, surtout dans les grandes villes où l'offre est dense. Un site web professionnel est devenu le premier levier d'acquisition de patients.",
    "Un site médical n'est pas un site ordinaire. Il doit respecter les règles déontologiques de votre Ordre professionnel, être conforme RGPD pour les données de santé, et inspirer une confiance immédiate. Les patients vérifient vos diplômes, vos spécialités, vos horaires et les avis avant de décrocher le téléphone. Votre site doit répondre à toutes ces questions en moins de 10 secondes.",
    "Trinity Studio crée des sites médicaux qui combinent crédibilité professionnelle et efficacité digitale. Prise de rendez-vous en ligne intégrée (compatible Doctolib, ou module indépendant), présentation claire de vos spécialités, plan d'accès interactif, et FAQ patient pour désengorger votre secrétariat.",
    "Que vous soyez médecin généraliste, chirurgien-dentiste, kinésithérapeute, ostéopathe, dermatologue, ophtalmologue ou psychologue, nous concevons un site adapté à votre spécialité qui respecte le code de déontologie tout en maximisant votre visibilité sur Google."
  ],
  caseStudies: [
    {
      name: "Cabinet Dentaire Sourire & Santé",
      city: "Paris 16ème",
      description: "Cabinet dentaire haut de gamme avec 3 praticiens. Le cabinet avait une fiche Doctolib mais aucun site propre. Nous avons créé un site présentant chaque praticien, les spécialités (implantologie, orthodontie invisible, esthétique dentaire), avec module de prise de RDV et galerie avant/après des cas d'esthétique.",
      results: [
        "+45% de nouveaux patients en 4 mois",
        "60% des nouveaux patients citent le site comme premier contact",
        "Position 1 sur 'dentiste implantologie Paris 16'",
        "Réduction de 40% des appels au secrétariat (RDV en ligne)"
      ],
      testimonial: {
        quote: "Le site a transformé l'image du cabinet. Les patients arrivent déjà informés de nos spécialités. Et le module de RDV a divisé par deux la charge de notre secrétaire.",
        author: "Dr. Nathalie Moreau, chirurgien-dentiste"
      }
    },
    {
      name: "Kiné Sport Performance",
      city: "Lyon",
      description: "Cabinet de kinésithérapie spécialisé dans le sport et la rééducation fonctionnelle. Avec 2 kinés, le cabinet voulait se différencier des 150+ kinés lyonnais. Nous avons créé un site avec pages dédiées par pathologie (genou, épaule, dos), vidéos d'exercices, et module de prise de RDV intégré.",
      results: [
        "De 0 à 35 nouveaux patients/mois via le site",
        "Position 1 sur 'kiné sportif Lyon' et 'rééducation genou Lyon'",
        "Vidéos d'exercices : 12 000 vues/mois (trafic indirect)",
        "Liste d'attente complète sur 3 semaines"
      ],
      testimonial: {
        quote: "Les pages par pathologie ont été le déclic. Les patients trouvent exactement leur problème sur Google et atterrissent chez nous. On a une liste d'attente de 3 semaines maintenant.",
        author: "Thomas Bernard, kinésithérapeute"
      }
    },
    {
      name: "Dr. Lefèvre - Médecine Générale",
      city: "Bordeaux",
      description: "Médecin généraliste installé récemment dans un nouveau quartier de Bordeaux, le Dr. Lefèvre devait constituer sa patientèle rapidement. Nous avons créé un site avec présentation du médecin et de ses spécialités complémentaires (médecine du sport, nutrition), horaires, accès, et prise de RDV en ligne.",
      results: [
        "Patientèle complète en 5 mois (vs 12-18 mois habituels)",
        "25 nouveaux patients/semaine via le site le premier mois",
        "Position 1 sur 'médecin généraliste Bordeaux Bastide'",
        "85% de prise de RDV en ligne (vs téléphone)"
      ],
      testimonial: {
        quote: "En tant que jeune installé, le site a été crucial. J'ai rempli ma patientèle en 5 mois au lieu de 18. Le SEO local a fait toute la différence dans un quartier en développement.",
        author: "Dr. Antoine Lefèvre, médecin généraliste"
      }
    }
  ],
  whyChooseIntro: "Le médical a des exigences uniques : déontologie, RGPD santé, crédibilité, et prise de RDV fluide. Trinity Studio maîtrise ces spécificités pour créer un site qui inspire confiance dès la première seconde.",
  advantages: [
    "Conformité déontologique & RGPD : chaque site respecte les recommandations de votre Ordre professionnel et la réglementation sur les données de santé. Mentions légales, politique de confidentialité et consentement intégrés.",
    "Prise de RDV en ligne intégrée : module de réservation compatible avec votre agenda (Doctolib, Google Calendar, ou module indépendant). Les patients prennent RDV 24/7, votre secrétariat est désengorgé.",
    "Pages par spécialité/pathologie : structure SEO optimisée pour que chaque spécialité ait sa page dédiée. Résultat : vous apparaissez sur 'kiné genou Lyon', pas juste 'kiné Lyon'.",
    "Crédibilité immédiate : présentation des diplômes, parcours, spécialités complémentaires, avis patients. Les patients font confiance avant même de vous rencontrer."
  ],
  aiUseCase: "Chatbot IA de pré-consultation qui oriente les patients vers la bonne spécialité, répond aux questions fréquentes (préparation examen, documents à apporter, remboursements) et prend les rendez-vous 24/7. Résultat : moins d'appels inutiles et des patients mieux préparés.",
  features: [
    {
      title: "Prise de rendez-vous en ligne",
      description: "Module de réservation intégré avec choix du praticien, du motif et du créneau. Confirmation automatique par SMS et email. Compatible Doctolib ou système indépendant sans commission.",
      icon: "smartphone"
    },
    {
      title: "Pages spécialités / pathologies",
      description: "Chaque spécialité a sa page dédiée avec description, cas traités, FAQ spécifique. Structure SEO qui vous positionne sur des requêtes ultra-ciblées comme 'ostéopathe mal de dos Paris'.",
      icon: "filetext"
    },
    {
      title: "Plan d'accès & infos pratiques",
      description: "Carte interactive, transports, parking, horaires d'ouverture, informations pratiques (accès PMR, tiers-payant). Tout ce que le patient cherche avant de venir, en un coup d'œil.",
      icon: "map"
    },
    {
      title: "Chatbot IA patient",
      description: "Assistant intelligent qui répond aux questions fréquentes, oriente vers la bonne spécialité et prend les rendez-vous en dehors des heures d'ouverture. Respecte la confidentialité médicale.",
      icon: "brain"
    }
  ],
  faq: [
    {
      question: "Combien coûte un site web pour un professionnel de santé ?",
      answer: "Un site professionnel médical avec prise de RDV en ligne coûte à partir de 500€ chez Trinity Studio, livré en 3 jours. Ce prix inclut la conformité RGPD, les pages spécialités, le module de RDV et l'optimisation SEO locale. Les agences spécialisées santé facturent entre 2 500€ et 8 000€ pour des prestations comparables."
    },
    {
      question: "Le site respecte-t-il la déontologie médicale ?",
      answer: "Oui, absolument. Chaque site est conçu dans le respect des recommandations de votre Ordre professionnel (Ordre des Médecins, des Chirurgiens-Dentistes, des Masseurs-Kinésithérapeutes). Pas de publicité comparative, pas de promesses de résultats, mentions légales conformes. Nous connaissons les règles."
    },
    {
      question: "Combien de nouveaux patients le site génère-t-il ?",
      answer: "Nos clients professionnels de santé acquièrent en moyenne 20 à 60 nouveaux patients par mois via leur site, selon la spécialité et la localisation. Le Dr. Lefèvre a constitué sa patientèle complète en 5 mois grâce au SEO local. Le retour sur investissement est atteint en 1 à 2 mois."
    },
    {
      question: "Le site est-il conforme RGPD pour les données de santé ?",
      answer: "Oui, le site intègre toutes les obligations RGPD : politique de confidentialité détaillée, consentement aux cookies, formulaires avec mention d'information, hébergement conforme. Les données de prise de RDV sont traitées selon les normes HDS si nécessaire."
    },
    {
      question: "Intégrez-vous Doctolib ou un autre système de RDV ?",
      answer: "Oui, nous pouvons intégrer Doctolib, Maiia, Keldoc ou un module de prise de RDV indépendant sans commission. Le module indépendant vous donne le contrôle total sur vos données patients et vous évite les frais d'abonnement des plateformes."
    }
  ],
  ctaText: "Demandez un devis gratuit en 5 minutes. Site médical livré en 3 jours, conforme RGPD, avec prise de RDV en ligne incluse.",
  crossLinks: [
    { label: "Site web Coach & Consultant", href: "/coach/creation-site-web" },
    { label: "Site web Avocat", href: "/avocat/creation-site-web" },
    { label: "Site web Artisan", href: "/artisan/creation-site-web" }
  ]
};

const MedicalPage = () => <SectorLandingPage sector={medicalData} />;
export default MedicalPage;
