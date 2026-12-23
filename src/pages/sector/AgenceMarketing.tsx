import SectorLandingPage, { SectorData } from '@/components/sector/SectorLandingPage';

const agenceMarketingData: SectorData = {
  slug: "agence-marketing",
  sectorName: "Agence Marketing",
  sectorNameShort: "Agence Marketing",
  metaTitle: "Créer un site web pour agence marketing | Trinity Studio",
  metaDescription: "Site web professionnel pour agence marketing. Cas clients réels + résultats mesurables. Devis gratuit à Paris.",
  metaKeywords: "site web agence marketing, créer site agence communication, site internet agence digitale, site web agence pub, agence web marketing",
  heroStat: "85% des prospects d'une agence marketing visitent son site web avant de demander un devis. Votre site EST votre meilleure campagne marketing — et elle doit être irréprochable.",
  introText: [
    "Le paradoxe de l'agence marketing : vous aidez vos clients à avoir une présence en ligne performante, mais votre propre site web est souvent le cordonnier mal chaussé. Les prospects d'agence sont exigeants — ils évaluent votre compétence en regardant votre site. Un design daté, un temps de chargement lent ou un portfolio mal présenté, et vous perdez le deal avant même la première réunion.",
    "En France, on compte plus de 15 000 agences de marketing, communication et publicité. La concurrence pour capter des clients est féroce. Votre site web doit faire 3 choses : impressionner visuellement (votre prospect juge votre créativité), démontrer des résultats concrets (cas clients avec métriques) et faciliter la prise de contact (pas 4 clics pour envoyer un message).",
    "Trinity Studio crée des sites web pour agences marketing qui pratiquent ce qu'elles prêchent. Design premium, animations fluides, études de cas immersives et performance technique irréprochable. Votre site devient votre meilleur argument commercial : il montre que vous savez exécuter, pas seulement théoriser.",
    "Que vous soyez agence de communication, agence digitale, studio créatif, consultant marketing freelance ou agence de publicité, nous adaptons le site à votre positionnement. Du design corporate sobre à l'identité visuelle audacieuse, chaque site reflète votre ADN de marque et attire les clients qui vous correspondent."
  ],
  caseStudies: [
    {
      name: "Agence Flamingo",
      city: "Paris",
      description: "Cette agence social media de 8 personnes spécialisée dans le lifestyle et la food avait un site WordPress lent et daté qui ne reflétait pas leur créativité. Nous avons créé un site portfolio immersif avec animations sur scroll, études de cas interactives et intégration Instagram/TikTok en temps réel. Le design bold et coloré reflète leur identité de marque.",
      results: [
        "+200% de demandes de devis entrantes",
        "Temps passé sur site : 4 min 20 (vs 45 sec avant)",
        "3 contrats grands comptes signés via le site en 3 mois",
        "Score PageSpeed : 98/100 (vs 34/100 sur l'ancien WordPress)"
      ],
      testimonial: {
        quote: "On est une agence créative et notre ancien site ne le montrait pas du tout. Trinity Studio a créé un site qui WOW nos prospects dès les premières secondes. On a signé un contrat à 50K€ la semaine de la mise en ligne.",
        author: "Léa Fontaine, co-fondatrice"
      }
    },
    {
      name: "DataDrive Marketing",
      city: "Lyon",
      description: "Agence de marketing data-driven spécialisée dans le B2B SaaS, DataDrive avait besoin d'un site qui démontre leur expertise analytique. Nous avons développé un site avec visualisations de données interactives, calculateur de ROI marketing intégré et études de cas détaillées avec métriques de performance.",
      results: [
        "Calculateur ROI : 200 utilisations/mois (lead magnet)",
        "+150% de leads qualifiés B2B en 4 mois",
        "Position 1 sur 'agence marketing SaaS France'",
        "Réduction de 40% du cycle de vente (prospects pré-qualifiés)"
      ],
      testimonial: {
        quote: "Le calculateur ROI sur notre site a été un game changer. Les prospects arrivent en réunion avec nos chiffres en tête. Ils sont déjà à moitié convaincus avant qu'on ouvre la bouche.",
        author: "Alexandre Moreau, fondateur"
      }
    },
    {
      name: "Studio Verde Communication",
      city: "Bordeaux",
      description: "Cette agence de communication spécialisée dans le développement durable et la RSE avait besoin d'un site qui reflète ses valeurs environnementales. Nous avons créé un site éco-conçu (faible empreinte carbone numérique), avec un score d'impact environnemental affiché, des études de cas RSE et un blog sur la communication responsable.",
      results: [
        "Site classé parmi les 5% les plus éco-conçus du web français",
        "+180% de prospects sensibles RSE",
        "3 prix de communication responsable remportés grâce au site",
        "Position 1 sur 'agence communication RSE Bordeaux'"
      ],
      testimonial: {
        quote: "Trinity Studio a compris que notre site devait incarner nos valeurs. L'éco-conception n'est pas un gadget chez nous, c'est notre positionnement. Le site le démontre avec des preuves chiffrées.",
        author: "Émilie Duprat, directrice"
      }
    }
  ],
  whyChooseIntro: "Votre site est votre première impression. Pour une agence marketing, il doit être parfait. Trinity Studio crée des sites qui impressionnent vos prospects autant que vos campagnes les impressionnent.",
  advantages: [
    "Design premium et animations sur-mesure : votre site doit montrer que vous êtes créatif et technique. Nous créons des expériences visuelles qui épatent vos prospects dès la première seconde.",
    "Études de cas immersives : pas un simple paragraphe avec des bullet points. Des case studies interactives avec métriques animées, visuels avant/après et témoignages clients intégrés.",
    "Performance technique irréprochable : PageSpeed 95+. Si votre site est lent, vos prospects penseront que vous ne maîtrisez pas le digital. Nous éliminons toute excuse technique.",
    "Outils de conversion intégrés : calculateur de ROI, audit gratuit en ligne, quiz de qualification — des lead magnets intégrés dans votre site qui captent des prospects qualifiés automatiquement."
  ],
  aiUseCase: "Chatbot IA qui qualifie les prospects agence 24/7 en identifiant leur budget, leurs objectifs marketing, leur secteur d'activité et leur timing. Le bot propose automatiquement un créneau de rendez-vous avec le bon interlocuteur de votre équipe. Résultat : plus de no-show et des réunions avec des prospects déjà qualifiés.",
  features: [
    {
      title: "Portfolio & Études de cas",
      description: "Galerie de projets immersive avec filtres par secteur, type de prestation et résultats. Études de cas détaillées avec métriques de performance, visuels avant/après et témoignages. Votre portfolio devient votre meilleur commercial.",
      icon: "camera"
    },
    {
      title: "Lead magnets intégrés",
      description: "Calculateur de ROI, audit SEO gratuit, quiz de qualification — des outils interactifs qui captent les coordonnées de prospects qualifiés en échange de valeur immédiate. Bien plus efficace qu'un simple formulaire de contact.",
      icon: "filetext"
    },
    {
      title: "Blog & Content hub",
      description: "Section blog optimisée SEO pour démontrer votre expertise et attirer du trafic organique qualifié. Articles, guides, infographies et vidéos organisés par thématique pour nourrir votre funnel de contenu.",
      icon: "brain"
    },
    {
      title: "Preuve sociale dynamique",
      description: "Logos clients animés, témoignages rotatifs, compteurs de résultats en temps réel, certifications et partenariats. La preuve sociale automatisée qui convainc sans que vous ayez à argumenter.",
      icon: "message"
    }
  ],
  faq: [
    {
      question: "Combien coûte un site web pour une agence marketing ?",
      answer: "Un site portfolio professionnel pour agence marketing coûte à partir de 800€ chez Trinity Studio. Pour un site premium avec animations sur-mesure, études de cas interactives et outils de lead generation, comptez à partir de 1 500€. C'est un investissement stratégique : un bon site d'agence peut générer 3 à 5 contrats par mois, soit un ROI de 10x à 50x."
    },
    {
      question: "Combien de leads sont générés par mois ?",
      answer: "Nos clients agences captent en moyenne 30 à 80 leads qualifiés par mois via leur site. Les outils de lead generation intégrés (calculateur ROI, audit gratuit) génèrent typiquement 100 à 200 interactions/mois. Agence Flamingo a signé 3 contrats grands comptes dans les 3 premiers mois après le lancement."
    },
    {
      question: "Combien de temps pour créer un site agence marketing ?",
      answer: "Un site portfolio standard est livré en 5 à 7 jours. Un site premium avec animations sur-mesure, études de cas interactives et lead magnets prend 2 à 3 semaines. Nous travaillons avec votre DA/brand guidelines pour respecter votre identité visuelle à 100%."
    },
    {
      question: "Le site est-il adapté au mobile ?",
      answer: "100% responsive avec des animations optimisées pour mobile. Les animations lourdes sont simplifiées sur mobile pour maintenir la performance. Score PageSpeed mobile 90+. Votre portfolio est aussi impressionnant sur un iPhone que sur un écran 27 pouces."
    },
    {
      question: "Intégrez-vous de l'IA pour les agences marketing ?",
      answer: "Oui, nous proposons un chatbot IA qui qualifie vos prospects en identifiant budget, objectifs, secteur et timing, puis propose un créneau de rendez-vous automatiquement. Nous pouvons aussi intégrer des outils d'audit SEO automatisé ou de scoring de leads basés sur l'IA."
    }
  ],
  ctaText: "Demandez un devis gratuit en 5 minutes. Votre site d'agence mérite d'être aussi bon que vos campagnes.",
  crossLinks: [
    { label: "Site web Coach & Consultant", href: "/coach/creation-site-web" },
    { label: "Site web Photographe", href: "/photographe/creation-site-web" },
    { label: "Site web Restaurant", href: "/restaurant/creation-site-web" }
  ]
};

const AgenceMarketingPage = () => <SectorLandingPage sector={agenceMarketingData} />;
export default AgenceMarketingPage;
