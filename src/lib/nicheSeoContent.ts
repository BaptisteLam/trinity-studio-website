/**
 * Trinity Studio — Générateur de contenu SEO pour les 2 000+ pages niche.
 *
 * À partir d'une `SeoNiche` (profession × sous-spécialité), produit un
 * contenu unique : title, meta description, H1, intro 250-350 mots, pain
 * points, cas d'usage, FAQ et schémas structurés.
 *
 * Stratégie anti-duplicate content :
 *   - 4 variantes de hookKey (A|B|C|D) attribuées en round-robin, qui
 *     pilotent intro, meta description et hookline.
 *   - Templates de pain points / cas d'usage sélectionnés par hash
 *     déterministe du slug : 2 pain points + 1 spécifique à la
 *     sous-spécialité, donc chaque page diffère.
 *   - FAQ : pool de 8 questions, 4 sont retenues par rotation modulo.
 *
 * URL pattern : /agence-web-pour-[slug]
 * Canonical auto-référencé.
 */

import { SeoNiche, NicheCategory } from '@/data/seoNiches';

const SITE_ORIGIN = 'https://trinitystudio.fr';

// ─── URLs ────────────────────────────────────────────────────────────

export const nichePath = (n: SeoNiche): string => `/agence-web-pour-${n.slug}`;
export const nicheCanonical = (n: SeoNiche): string => `${SITE_ORIGIN}${nichePath(n)}`;

// ─── Pools par catégorie ─────────────────────────────────────────────

interface CategoryPool {
  pains: string[];
  cases: string[];
  priceRange: string;
  cta: string;
  parentLink?: { label: string; href: string };
}

const CATEGORY_POOLS: Record<NicheCategory, CategoryPool> = {
  juridique: {
    pains: [
      "concurrence locale saturée sur Google avec confrères mieux référencés",
      "exigence déontologique du RIN : pas de publicité racoleuse mais une visibilité réelle",
      "justiciables qui comparent 3 à 4 cabinets avant de prendre rendez-vous",
      "manque de visibilité sur les requêtes « spécialité + ville »",
      "absence de signaux de confiance : parcours, résultats, témoignages",
      "site daté qui ne reflète pas l'expertise réelle du cabinet",
    ],
    cases: [
      "page dédiée par procédure (divorce, contentieux, succession) optimisée SEO",
      "module de prise de rendez-vous confidentiel avec description du dossier",
      "blog d'actualité juridique pour démontrer l'expertise (E-E-A-T)",
      "FAQ par cas type (montants, délais, pièces à fournir) pour le SEO long-tail",
      "chatbot IA de pré-qualification 24/7 orientant vers le bon avocat",
    ],
    priceRange: "900 € – 4 500 €",
    cta: "Discuter du projet",
    parentLink: { label: "Site web Avocat", href: "/avocat/creation-site-web" },
  },
  medical: {
    pains: [
      "patientèle qui se renouvelle peu, dépendance forte au bouche-à-oreille",
      "Doctolib qui capte 70 % des recherches mais nivelle l'image du cabinet",
      "secret médical et conformité HDS rarement maîtrisés par les agences génériques",
      "pas de différenciation entre praticiens d'une même spécialité",
      "site institutionnel imposé par l'Ordre, peu engageant pour le patient",
      "manque d'information sur les soins proposés et le parcours patient",
    ],
    cases: [
      "page par soin / pathologie avec déroulé clair et tarifs Sécu",
      "intégration Doctolib + bouton RDV direct sans intermédiaire",
      "espace patient sécurisé HDS pour préparer la consultation",
      "présentation détaillée du parcours, diplômes, langues parlées",
      "blog santé éducatif positionnant le praticien comme expert",
    ],
    priceRange: "900 € – 3 800 €",
    cta: "Discuter du projet",
    parentLink: { label: "Site web Médical", href: "/medical/creation-site-web" },
  },
  paramedical: {
    pains: [
      "patientèle locale captive mais peu informée des prestations spécifiques",
      "concurrence directe avec d'autres praticiens du même quartier",
      "difficulté à valoriser une approche spécifique ou une technique avancée",
      "site générique imposé par le réseau ou la franchise",
      "pas de gestion en ligne des rendez-vous ni de relance patient",
    ],
    cases: [
      "fiches techniques par pathologie traitée avec FAQ patient",
      "module de prise de RDV avec choix du praticien et du créneau",
      "témoignages patients (avec autorisation) pour la crédibilité",
      "blog éducatif (étirements, exercices, prévention)",
      "espace patient avec rappels et bilans téléchargeables",
    ],
    priceRange: "700 € – 2 500 €",
    cta: "Discuter du projet",
    parentLink: { label: "Site web Médical", href: "/medical/creation-site-web" },
  },
  artisanat: {
    pains: [
      "concurrence des plateformes (TravauxOnline, AlloVoisins) qui ponctionnent 15 à 25 %",
      "visiteur urgence qui décroche le téléphone en 30 secondes ou repart",
      "crédibilité immédiate à établir : avis, photos de chantiers, certifications",
      "mobile-first impératif : 80 % du trafic provient du smartphone",
      "référencement local Google Maps mal optimisé",
      "devis chronophages avec des prospects non qualifiés",
    ],
    cases: [
      "numéro cliquable visible en permanence + page urgence dédiée",
      "formulaire de devis en 30 secondes avec qualification automatique",
      "galerie réalisations triée par type de chantier",
      "carte des zones d'intervention avec liste des villes desservies",
      "intégration des avis Google et certifications (RGE, Qualibat, Qualifelec)",
    ],
    priceRange: "500 € – 2 200 €",
    cta: "Discuter du projet",
    parentLink: { label: "Site web Artisan", href: "/artisan/creation-site-web" },
  },
  commerce: {
    pains: [
      "concurrence des marketplaces (Amazon, Cdiscount) sur les mêmes mots-clés",
      "visiteurs qui comparent les prix en magasin via smartphone (showrooming)",
      "fiche produit pauvre qui ne convertit pas en boutique physique",
      "pas de visibilité sur Google Shopping ni les requêtes locales",
      "site e-commerce générique qui ne reflète pas l'expertise produit",
    ],
    cases: [
      "fiches produits riches avec photos HD, vidéo et FAQ",
      "Google Shopping feed automatisé avec gestion du stock",
      "click & collect, drive et réservation en magasin",
      "blog conseil & guides d'achat pour le SEO long-tail",
      "programme de fidélité digital intégré au site",
    ],
    priceRange: "1 200 € – 8 000 €",
    cta: "Discuter du projet",
  },
  restauration: {
    pains: [
      "TheFork, Uber Eats et Deliveroo qui captent la réservation et la commande",
      "carte papier non mise à jour en ligne, frustration client",
      "réservations directes minoritaires : commissions plateformes lourdes",
      "manque de visibilité sur Google Maps face aux concurrents du quartier",
      "absence de stratégie photo et storytelling autour du chef",
    ],
    cases: [
      "menu interactif synchronisé avec la carte du jour",
      "module de réservation directe sans commission",
      "click & collect / livraison gérée en interne",
      "page chef avec storytelling, vidéo cuisine et engagement local",
      "intégration Instagram + UGC clients modéré",
    ],
    priceRange: "900 € – 3 500 €",
    cta: "Discuter du projet",
    parentLink: { label: "Site web Restaurant", href: "/restaurant/creation-site-web" },
  },
  services_b2b: {
    pains: [
      "cycle de vente long : les prospects comparent 3 à 5 prestataires",
      "site institutionnel qui ne raconte pas le ROI client",
      "absence de cas clients chiffrés et de social proof exploitable",
      "génération de leads dépendante des recommandations et du networking",
      "positionnement flou face à des cabinets plus spécialisés",
    ],
    cases: [
      "pages cas clients avec ROI chiffré et témoignages vidéo",
      "calculateur ou simulateur en ligne pour générer des leads qualifiés",
      "espace ressources (livres blancs, webinars) avec lead scoring",
      "blog thought-leadership positionnant les associés comme experts",
      "prise de RDV directe avec qualification automatique du besoin",
    ],
    priceRange: "2 500 € – 12 000 €",
    cta: "Discuter du projet",
  },
  coach: {
    pains: [
      "marché ultra-concurrentiel sur Instagram et LinkedIn",
      "difficulté à prouver le ROI d'un coaching face aux objections prix",
      "absence d'un tunnel clair : page → diagnostic → vente",
      "pas de méthode formalisée publiquement, donc indifférenciation",
      "dépendance aux réseaux sociaux pour la prospection",
    ],
    cases: [
      "tunnel diagnostic gratuit → RDV qualifié → vente du programme",
      "page méthode avec promesse, étapes, durée et tarifs transparents",
      "témoignages vidéo et études de cas avec résultats mesurables",
      "espace membre pour héberger les modules de formation",
      "blog SEO sur les requêtes problème (« comment gérer le stress »)",
    ],
    priceRange: "900 € – 4 500 €",
    cta: "Discuter du projet",
    parentLink: { label: "Site web Coach & Consultant", href: "/coach/creation-site-web" },
  },
  beaute: {
    pains: [
      "rendez-vous gérés par téléphone, no-show fréquent (15 à 25 %)",
      "concurrence des chaînes franchisées et des plateformes (Treatwell, Planity)",
      "visibilité Instagram capitale mais non monétisée via le site",
      "pas de relance client ni de programme fidélité digital",
      "carte des prestations rarement mise à jour en ligne",
    ],
    cases: [
      "module de réservation avec acompte pour limiter le no-show",
      "galerie portfolio des prestations (avant/après) avec consentement",
      "boutique en ligne pour la revente de produits professionnels",
      "programme fidélité digital avec carte dématérialisée",
      "intégration Instagram + UGC clients modéré",
    ],
    priceRange: "700 € – 2 800 €",
    cta: "Discuter du projet",
  },
  formation: {
    pains: [
      "Qualiopi obligatoire mais peu valorisé visuellement sur le site",
      "concurrence des plateformes (OpenClassrooms, Udemy) sur le SEO générique",
      "cycle de vente B2B long : validation OPCO, RH et apprenant",
      "pas de tunnel clair entre catalogue → essai → inscription",
      "contenu pédagogique peu visible : pas de blog ni de webinar",
    ],
    cases: [
      "catalogue formation filtrable par durée, niveau et financement",
      "page dédiée par financement (CPF, OPCO, Pôle Emploi)",
      "espace apprenant LMS avec suivi de progression",
      "blog ressources et webinars pour générer des leads B2B",
      "module devis OPCO automatisé avec relance commerciale",
    ],
    priceRange: "1 800 € – 9 000 €",
    cta: "Discuter du projet",
  },
  immobilier: {
    pains: [
      "concurrence des pure players (SeLoger, LeBonCoin) qui captent la recherche",
      "mandat exclusif : il faut convaincre le vendeur avant les confrères",
      "stock annonces qui doit se mettre à jour quotidiennement",
      "estimation en ligne attendue par les vendeurs (capture de lead)",
      "image vieillissante du métier face aux iBuyers digitaux",
    ],
    cases: [
      "recherche multi-critères avec carte et tri par pertinence",
      "estimation en ligne automatisée (capture de lead vendeur)",
      "synchronisation outils métier (Apimo, Hektor, Netty)",
      "espace candidat / propriétaire avec suivi des visites",
      "blog conseil et guides quartier pour le SEO local",
    ],
    priceRange: "1 500 € – 6 000 €",
    cta: "Discuter du projet",
    parentLink: { label: "Site web Immobilier", href: "/immobilier/creation-site-web" },
  },
  architecture: {
    pains: [
      "portfolio papier difficile à transposer en digital sans dévaloriser le projet",
      "cycle de vente long : convaincre l'investisseur ou le particulier prend des mois",
      "concurrence des grands cabinets parisiens en référencement national",
      "ROI flou pour les clients : difficile de comparer les agences",
      "pas de stratégie SEO sur les requêtes « architecte + type de projet »",
    ],
    cases: [
      "portfolio par projet avec photos HD, plans et descriptif détaillé",
      "page par type de projet (rénovation, neuf, ERP, tertiaire)",
      "module de prise de contact qualifié avec questionnaire projet",
      "blog inspiration et tendances pour le SEO long-tail",
      "espace client sécurisé pour partager plans et avancement",
    ],
    priceRange: "2 200 € – 9 000 €",
    cta: "Discuter du projet",
  },
  production: {
    pains: [
      "vente directe peu développée : dépendance forte aux distributeurs",
      "concurrence des marques industrielles sur les marketplaces",
      "valorisation du terroir et du circuit court difficile en digital",
      "logistique de livraison fraîche ou volumineuse rarement maîtrisée",
      "pas de stratégie SEO sur les requêtes « producteur + région »",
    ],
    cases: [
      "boutique en ligne avec gestion des tournées et points relais",
      "abonnement panier ou box récurrent pour la récurrence",
      "page producteur avec storytelling, vidéo et engagement RSE",
      "carte des points de vente physiques avec horaires",
      "blog recettes et conseils produit pour le SEO long-tail",
    ],
    priceRange: "1 500 € – 6 500 €",
    cta: "Discuter du projet",
  },
  transport: {
    pains: [
      "demandes de devis dispersées entre formulaires, mails et téléphone",
      "concurrence des plateformes (Uship, Chronotruck) sur le SEO",
      "absence de tracking client : appels entrants pour « où en est ma marchandise »",
      "pas de différenciation entre transporteurs sur la même zone",
      "site qui ne rassure pas sur l'assurance et les certifications",
    ],
    cases: [
      "module devis en ligne avec géolocalisation et tarif instantané",
      "espace client avec tracking et historique des expéditions",
      "page par type de transport (express, frigorifique, ADR, exceptionnel)",
      "intégration des certifications (ISO, ADR, TLF) en page d'accueil",
      "blog conseil logistique pour le SEO long-tail B2B",
    ],
    priceRange: "1 800 € – 7 000 €",
    cta: "Discuter du projet",
  },
  tourisme: {
    pains: [
      "Booking et Airbnb captent 60 à 80 % de la réservation et prélèvent 15 à 25 %",
      "saisonnalité forte : trafic SEO concentré sur 3 à 4 mois",
      "image vieillissante face aux nouveaux acteurs digitaux",
      "pas de stratégie de réservation directe ni de fidélisation",
      "contenu pauvre sur la destination, l'expérience et les activités",
    ],
    cases: [
      "module de réservation directe sans commission (channel manager)",
      "page expérience / activité avec storytelling et photos HD",
      "blog guide destination pour capter le SEO recherche d'inspiration",
      "programme fidélité direct avec avantages réservation directe",
      "intégration UGC (Instagram, avis Google) modéré",
    ],
    priceRange: "1 500 € – 7 000 €",
    cta: "Discuter du projet",
  },
  tech: {
    pains: [
      "concurrence mondiale sur le SEO tech (anglais et français)",
      "cycle de vente B2B long avec preuve technique attendue",
      "absence de docs publiques et de cas d'usage qui rassurent l'acheteur",
      "trafic organique faible face aux ESN établies",
      "pas de stratégie content marketing sur les requêtes problème",
    ],
    cases: [
      "page solution avec démo interactive ou vidéo produit",
      "documentation technique publique pour le SEO long-tail",
      "cas clients chiffrés avec architectures et stack visibles",
      "blog technique avec articles signés par les experts",
      "tunnel essai / démo qualifié avec scoring lead automatique",
    ],
    priceRange: "2 500 € – 15 000 €",
    cta: "Discuter du projet",
  },
  finance: {
    pains: [
      "réglementation (ACPR, AMF) qui contraint fortement la communication",
      "concurrence des néobanques et fintechs sur l'expérience digitale",
      "manque de confiance attendue : il faut rassurer en premier",
      "pas de tunnel clair entre découverte → simulation → contact conseiller",
      "site institutionnel froid qui ne convertit pas",
    ],
    cases: [
      "simulateur en ligne (crédit, retraite, fiscalité) capture de lead",
      "page par produit avec exemples chiffrés et FAQ réglementaire",
      "prise de RDV avec choix du conseiller et créneau",
      "blog éducatif (épargne, retraite, transmission) E-E-A-T",
      "espace client sécurisé avec coffre-fort numérique",
    ],
    priceRange: "2 500 € – 12 000 €",
    cta: "Discuter du projet",
  },
};

// ─── Helpers ─────────────────────────────────────────────────────────

/** Hash déterministe simple (sans collisions parfaites mais largement suffisant). */
const hash = (s: string): number => {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h * 31 + s.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
};

const capitalize = (s: string): string => s.charAt(0).toUpperCase() + s.slice(1);

const pickRotated = <T>(arr: T[], seed: number, count: number): T[] => {
  const result: T[] = [];
  for (let i = 0; i < Math.min(count, arr.length); i++) {
    result.push(arr[(seed + i) % arr.length]);
  }
  return result;
};

// ─── Sélection contextualisée pain points / cas ──────────────────────

export const nichePainPoints = (n: SeoNiche): string[] => {
  const pool = CATEGORY_POOLS[n.category].pains;
  const seed = hash(n.slug);
  const generic = pickRotated(pool, seed, 2);
  // Pain point spécifique à la sous-spécialité (généré dynamiquement).
  const specific = `prospects qui cherchent spécifiquement « ${n.specialty} » sur Google sans trouver d'expert clairement identifié`;
  return [...generic, specific];
};

export const nicheUseCases = (n: SeoNiche): string[] => {
  const pool = CATEGORY_POOLS[n.category].cases;
  const seed = hash(n.slug) + 7;
  const generic = pickRotated(pool, seed, 2);
  const specific = `landing page dédiée à « ${n.specialty} » avec mots-clés ciblés, FAQ spécialisée et CTA prise de contact`;
  return [...generic, specific];
};

// ─── Meta tags ───────────────────────────────────────────────────────

/** Title ≤ 60 caractères. Format demandé : « Agence Web pour [Niche] | Trinity Studio ». */
export const nicheTitle = (n: SeoNiche): string => {
  // Format court (la plupart < 60 caractères ; quelques niches longues OK pour Google).
  return `Agence Web pour ${n.professionLabel} ${n.specialtyLabel} | Trinity Studio`;
};

/** Meta description ≤ 160 caractères. 4 variantes pour anti-duplicate content. */
export const nicheMetaDescription = (n: SeoNiche): string => {
  const variants: Record<string, string> = {
    A: `Site web pour ${n.professionLabel.toLowerCase()} spécialisé en ${n.specialty}. Design sur-mesure, SEO local, livraison rapide. Devis gratuit avec Trinity Studio.`,
    B: `Agence web spécialisée ${n.professionLabel.toLowerCase()} – ${n.specialty}. Visibilité Google, prise de rendez-vous en ligne, conversion. Discutons de votre projet.`,
    C: `Vous êtes ${n.article} ${n.profession} en ${n.specialty} ? Trinity Studio crée votre site web optimisé SEO, prêt à attirer vos clients. Devis 24 h.`,
    D: `Création de site web professionnel pour ${n.professionLabel.toLowerCase()} ${n.specialty}. Trinity Studio : agence française, livraison rapide, sans abonnement.`,
  };
  const txt = variants[n.hookKey];
  return txt.length > 160 ? txt.slice(0, 157) + '...' : txt;
};

export const nicheKeywords = (n: SeoNiche): string => {
  return [
    `agence web ${n.profession} ${n.specialty}`,
    `site web ${n.profession} ${n.specialty}`,
    `création site internet ${n.profession}`,
    `site ${n.professionLabel.toLowerCase()} ${n.specialty}`,
    `agence web spécialisée ${n.profession}`,
    `Trinity Studio ${n.profession}`,
  ].join(', ');
};

// ─── Hero ────────────────────────────────────────────────────────────

/** H1 unique par niche : profession + spécialité, formulation engageante. */
export const nicheH1 = (n: SeoNiche): string => {
  const variants: Record<string, string> = {
    A: `Site web pour ${n.professionLabel.toLowerCase()} spécialisé en ${n.specialty}`,
    B: `Agence web ${n.professionLabel.toLowerCase()} – ${n.specialtyLabel}`,
    C: `Création de site internet ${n.professionLabel.toLowerCase()} ${n.specialty}`,
    D: `${n.professionLabel} ${n.specialtyLabel} : un site qui attire vos clients`,
  };
  return variants[n.hookKey];
};

export const nicheHookline = (n: SeoNiche): string => {
  const pool = CATEGORY_POOLS[n.category];
  const variants: Record<string, string> = {
    A: `Vous êtes ${n.article} ${n.profession} expert en ${n.specialty} ? Votre site web doit refléter cette spécialisation pour attirer les bons clients sur Google.`,
    B: `Trinity Studio conçoit des sites web pensés pour les ${n.professionLabel.toLowerCase()}s positionnés sur « ${n.specialty} ». Design, SEO et conversion.`,
    C: `Sortez du lot face aux ${n.professionLabel.toLowerCase()}s généralistes : un site web ciblé « ${n.specialty} » capte une clientèle pré-qualifiée. Budget ${pool.priceRange}.`,
    D: `${pool.priceRange} pour un site web ${n.professionLabel.toLowerCase()} spécialisé en ${n.specialty}. SEO local, prise de RDV intégrée, livraison rapide.`,
  };
  return variants[n.hookKey];
};

// ─── Intro 250-350 mots (4 variantes) ────────────────────────────────

export const nicheIntro = (n: SeoNiche): string[] => {
  const pains = nichePainPoints(n);
  const cases = nicheUseCases(n);
  const range = CATEGORY_POOLS[n.category].priceRange;
  const article = n.article === 'une' ? 'une' : 'un';
  const articleVotre = n.article === 'une' ? 'votre' : 'votre';

  const v: Record<string, string[]> = {
    A: [
      `En tant que ${n.profession} spécialisé en ${n.specialty}, vous évoluez sur un marché précis où la confiance et l'expertise font toute la différence. Vos prospects ne cherchent pas « ${n.profession} » sur Google : ils tapent « ${n.profession} ${n.specialty} » ou des variantes très ciblées. Un site web généraliste ne suffit plus à les capter.`,
      `Trinity Studio crée des sites web hyper-ciblés pour les ${n.professionLabel.toLowerCase()}s positionnés sur « ${n.specialty} ». Nous structurons chaque page autour de votre spécialisation pour que Google vous remonte sur les requêtes à forte intention, et nous concevons l'expérience visiteur pour transformer la visite en prise de contact qualifiée.`,
      `Les principaux blocages que nous voyons sur votre niche sont : ${pains[0]}, ${pains[1]} et ${pains[2]}. Notre travail est de les lever un par un, avec une approche qui combine SEO technique, copywriting orienté conversion et design crédible.`,
      `Concrètement, votre futur site embarque ${cases[0]}, ${cases[1]} et ${cases[2]}. Budget indicatif pour ce type de projet : ${range}, devis gratuit en 24 h, livraison sous deux à quatre semaines.`,
    ],
    B: [
      `« ${n.specialtyLabel} » est une sous-spécialité où la concurrence se joue à la nuance près. Trinity Studio accompagne ${article} ${n.profession} comme vous à construire une présence digitale qui transforme cette nuance en avantage compétitif mesurable.`,
      `Notre méthode part de votre positionnement : qui sont vos clients idéaux, quelles requêtes tapent-ils, quels signaux de confiance attendent-ils ? Nous traduisons ces réponses en architecture de site, contenus SEO et tunnels de conversion adaptés à l'écosystème ${n.professionLabel.toLowerCase()}.`,
      `Sur cette niche, les blocages typiques sont : ${pains[0]}, ${pains[1]} et ${pains[2]}. Nous les traitons frontalement avec des solutions éprouvées, pas des promesses creuses.`,
      `Votre site intégrera ${cases[0]}, ${cases[1]} et ${cases[2]}. Budget : ${range}. Discutons de ${articleVotre} projet en 30 minutes, sans engagement.`,
    ],
    C: [
      `${n.professionLabel} en ${n.specialty} : votre métier a évolué, votre site web doit suivre. Les patients, clients ou prospects qui vous cherchent sur Google ont des attentes précises — informations claires, prise de rendez-vous fluide, preuves d'expertise — que les sites génériques ne couvrent pas.`,
      `Chez Trinity Studio, nous créons des sites web qui parlent réellement à votre cible : structure éditoriale alignée sur les requêtes Google ${n.specialty}, contenus rédigés avec un vocabulaire métier maîtrisé, et signaux de crédibilité (parcours, certifications, témoignages, cas clients) bien mis en avant.`,
      `Les freins que vous rencontrez probablement sont : ${pains[0]}, ${pains[1]} et ${pains[2]}. Notre approche consiste à les transformer en arguments différenciants visibles dès la page d'accueil.`,
      `Le site inclura ${cases[0]}, ${cases[1]} et ${cases[2]}. Comptez ${range} selon le périmètre, livré en deux à quatre semaines. Devis personnalisé gratuit sous 24 h.`,
    ],
    D: [
      `Sur le marché des ${n.professionLabel.toLowerCase()}s, ceux qui se spécialisent sur « ${n.specialty} » ont une vraie carte à jouer face aux généralistes. À condition que leur site web traduise clairement cette expertise et capte la demande qualifiée qui transite par Google.`,
      `Trinity Studio est une agence française spécialisée en pages SEO programmatiques et sites web orientés conversion. Pour les ${n.professionLabel.toLowerCase()}s en ${n.specialty}, nous concevons un site qui combine performance technique (Core Web Vitals, SEO local), profondeur éditoriale (pages spécialisées, FAQ, blog) et tunnel de prise de contact fluide.`,
      `Les principaux points de friction observés sur cette niche sont : ${pains[0]}, ${pains[1]} et ${pains[2]}. Notre rôle : les transformer en leviers de différenciation.`,
      `Concrètement, le projet inclut ${cases[0]}, ${cases[1]} et ${cases[2]}. Budget ${range}, devis 24 h, sans abonnement caché.`,
    ],
  };

  return v[n.hookKey];
};

// ─── FAQ (8 questions pool, 4 sélectionnées par rotation) ────────────

const FAQ_POOL = (n: SeoNiche, range: string): Array<{ question: string; answer: string }> => [
  {
    question: `Combien coûte un site web pour ${n.article} ${n.profession} spécialisé en ${n.specialty} ?`,
    answer: `Le budget se situe en moyenne entre ${range} chez Trinity Studio, selon la profondeur fonctionnelle (prise de rendez-vous, blog, espace client, module métier). Devis personnalisé gratuit en 24 heures.`,
  },
  {
    question: `Pourquoi un site spécialisé « ${n.specialty} » plutôt qu'un site générique de ${n.profession} ?`,
    answer: `Google récompense la spécialisation : un site ciblé sur « ${n.specialty} » remonte beaucoup plus facilement sur les requêtes pré-qualifiées de votre niche, et vos visiteurs convertissent davantage car ils trouvent immédiatement la réponse à leur problème précis.`,
  },
  {
    question: `Combien de temps pour livrer le site ?`,
    answer: `Comptez deux à quatre semaines selon le périmètre. Pour un site simple (5 à 8 pages avec prise de RDV), nous livrons en sept jours ouvrés. Les projets plus complexes (espace client, intégration d’outil métier, blog démarré) prennent trois à quatre semaines.`,
  },
  {
    question: `Le site est-il optimisé pour le SEO local et national ?`,
    answer: `Oui, chaque page est structurée pour le SEO sémantique avec balisage schema.org, données structurées LocalBusiness et Service, ainsi qu'une optimisation Core Web Vitals (vitesse mobile < 2 s). Le SEO local Google Business Profile est inclus.`,
  },
  {
    question: `Puis-je modifier le contenu moi-même après la livraison ?`,
    answer: `Oui. Selon votre préférence, nous livrons sur une stack moderne (Webflow, Framer, WordPress ou React headless) qui vous permet de modifier vos textes et publier vos articles sans dépendre d'un développeur. Formation incluse.`,
  },
  {
    question: `Proposez-vous un suivi après la mise en ligne ?`,
    answer: `Oui, nous proposons un suivi optionnel : monitoring SEO mensuel, ajustements éditoriaux, ajout de pages et reporting Google Search Console. Le suivi démarre à 290 € HT / mois selon le scope.`,
  },
  {
    question: `Pourquoi choisir Trinity Studio plutôt qu'une agence généraliste ?`,
    answer: `Notre spécialité est précisément les pages SEO programmatiques et la verticalité par métier. Nous comprenons le vocabulaire, les enjeux réglementaires et les attentes client de votre niche, ce qui se traduit par un site qui convertit dès le premier mois.`,
  },
  {
    question: `Travaillez-vous avec ${n.article} ${n.profession} partout en France ?`,
    answer: `Oui, Trinity Studio est une agence 100 % à distance. Nous travaillons avec ${n.professionLabel.toLowerCase()}s à Paris, Lyon, Marseille, Bordeaux, Toulouse, Nantes, Strasbourg et dans toute la France métropolitaine, ainsi qu'à l'international.`,
  },
];

export const nicheFAQ = (n: SeoNiche): Array<{ question: string; answer: string }> => {
  const pool = FAQ_POOL(n, CATEGORY_POOLS[n.category].priceRange);
  const seed = hash(n.slug);
  return pickRotated(pool, seed, 4);
};

// ─── Breadcrumbs & internal linking ──────────────────────────────────

export const nicheBreadcrumbs = (n: SeoNiche): Array<{ name: string; url: string }> => [
  { name: 'Accueil', url: `${SITE_ORIGIN}/` },
  { name: 'Services', url: `${SITE_ORIGIN}/services` },
  { name: `${n.professionLabel} ${n.specialtyLabel}`, url: nicheCanonical(n) },
];

export const nicheParentLink = (n: SeoNiche): { label: string; href: string } | undefined =>
  CATEGORY_POOLS[n.category].parentLink;

export const nichePriceRange = (n: SeoNiche): string =>
  CATEGORY_POOLS[n.category].priceRange;

export const nicheCTA = (n: SeoNiche): string => CATEGORY_POOLS[n.category].cta;

// ─── Structured data ─────────────────────────────────────────────────

export const nicheServiceSchema = (n: SeoNiche): object => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: `Création de site web pour ${n.professionLabel} ${n.specialty}`,
  provider: {
    '@type': 'Organization',
    name: 'Trinity Studio',
    url: SITE_ORIGIN,
  },
  areaServed: { '@type': 'Country', name: 'France' },
  description: nicheMetaDescription(n),
  offers: {
    '@type': 'Offer',
    priceCurrency: 'EUR',
    price: CATEGORY_POOLS[n.category].priceRange.split('–')[0].trim().replace(/[^0-9]/g, ''),
    priceSpecification: {
      '@type': 'PriceSpecification',
      priceCurrency: 'EUR',
      price: CATEGORY_POOLS[n.category].priceRange,
    },
  },
});

export const nicheFAQSchema = (n: SeoNiche): object => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: nicheFAQ(n).map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
});

// Image alt
export const nicheImageAlt = (n: SeoNiche): string =>
  `Site web pour ${n.professionLabel.toLowerCase()} spécialisé en ${n.specialty} – exemple Trinity Studio`;

export { CATEGORY_POOLS };
