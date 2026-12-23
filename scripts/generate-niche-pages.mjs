/**
 * Trinity Studio — Générateur du catalogue de pages hyper-niche.
 *
 * Produit : src/data/seoNiches.ts
 *
 * Stratégie : matrices `profession × sous-spécialité` par catégorie. Chaque
 * combinaison génère une SeoNiche unique, avec slug normalisé, mots-clés
 * dérivés et variant hookKey distribué (4 variantes de meta description).
 * Volume cible : ~2000 niches. Pas de doublon (vérification par slug).
 *
 * URL produite côté React : /agence-web-pour-[slug-niche]
 *
 * Exécution :
 *   node scripts/generate-niche-pages.mjs
 *
 * Idempotent : ré-exécutable, écrase le fichier de sortie.
 */

import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const OUTPUT = join(ROOT, 'src/data/seoNiches.ts');

// ─── Normalisation slug ──────────────────────────────────────────────
const slugify = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

// ─── Catégories : pain points + use cases templates ──────────────────
const CATEGORY_TEMPLATES = {
  juridique: {
    pains: [
      "concurrence locale saturée sur Google avec confrères mieux référencés",
      "exigence déontologique du RIN : pas de publicité racoleuse",
      "justiciables qui hésitent entre 3-4 cabinets avant de prendre RDV",
      "manque de visibilité sur les requêtes spécialité + ville",
      "absence de signaux de confiance (avis, parcours, résultats)",
      "site daté qui ne reflète pas l'expertise réelle du cabinet",
    ],
    cases: [
      "page dédiée par procédure (divorce, succession, contentieux) optimisée SEO",
      "module de prise de RDV confidentiel avec description du dossier",
      "blog d'actualité juridique pour démontrer l'expertise (E-E-A-T)",
      "FAQ par cas type (montant pension, délais, pièces à fournir)",
      "chatbot IA de pré-qualification 24/7 orientant vers le bon avocat",
    ],
    keywords: ['cabinet', 'consultation', 'honoraires', 'procedure'],
    priceRange: '900€ – 4 500€',
  },
  medical: {
    pains: [
      "patientèle qui se renouvelle peu, dépendance au bouche-à-oreille",
      "Doctolib qui capte 70% des recherches mais nivelle l'image du cabinet",
      "secret médical et conformité HDS rarement maîtrisés par les agences",
      "pas de différenciation entre praticiens de la même spécialité",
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
    keywords: ['cabinet', 'consultation', 'rendez-vous', 'soins'],
    priceRange: '900€ – 3 800€',
  },
  paramedical: {
    pains: [
      "patientèle locale captive mais peu informée des prestations",
      "concurrence directe avec praticiens du même quartier",
      "difficulté à valoriser une approche spécifique ou technique avancée",
      "site générique imposé par le réseau ou la franchise",
      "pas de gestion en ligne des RDV ni de relance patient",
    ],
    cases: [
      "fiches techniques par pathologie traitée avec FAQ patient",
      "module de prise de RDV avec choix du praticien et du créneau",
      "témoignages patients vidéo (avec autorisation) pour la crédibilité",
      "blog éducatif (étirements, exercices, prévention)",
      "espace patient avec rappels et bilans téléchargeables",
    ],
    keywords: ['cabinet', 'rendez-vous', 'soin', 'praticien'],
    priceRange: '700€ – 2 500€',
  },
  artisanat: {
    pains: [
      "concurrence des plateformes (TravauxOnline, AlloVoisins) qui ponctionnent 15-25%",
      "visiteur urgence qui décroche le téléphone en 30 secondes",
      "crédibilité immédiate à établir (avis, photos chantiers, certifications)",
      "mobile-first impératif : 80% du trafic vient du smartphone",
      "référencement local Google Maps mal optimisé",
      "devis chronophages avec des prospects non qualifiés",
    ],
    cases: [
      "numéro cliquable visible en permanence + page urgence dédiée",
      "formulaire de devis en 30 secondes avec qualification automatique",
      "galerie réalisations triée par type de chantier",
      "carte des zones d'intervention avec liste des villes desservies",
      "intégration des avis Google et certifications (RGE, Qualibat)",
    ],
    keywords: ['artisan', 'devis', 'intervention', 'urgence'],
    priceRange: '500€ – 2 200€',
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
    keywords: ['boutique', 'magasin', 'achat', 'livraison'],
    priceRange: '1 200€ – 8 000€',
  },
  restauration: {
    pains: [
      "TheFork / Uber Eats / Deliveroo qui captent la réservation et la commande",
      "carte papier non mise à jour en ligne, frustration client",
      "réservations directes minoritaires : commissions plateformes lourdes",
      "manque de visibilité sur Google Maps face aux concurrents du quartier",
      "absence de stratégie photo / storytelling autour du chef",
    ],
    cases: [
      "menu interactif synchronisé avec la carte du jour",
      "module de réservation directe sans commission",
      "click & collect / livraison gérée en interne",
      "page chef avec storytelling, vidéo cuisine et engagement local",
      "intégration Instagram + UGC clients (avec modération)",
    ],
    keywords: ['restaurant', 'reservation', 'menu', 'livraison'],
    priceRange: '900€ – 3 500€',
  },
  services_b2b: {
    pains: [
      "cycle de vente long, prospects qui comparent 3-5 prestataires avant de décider",
      "site institutionnel qui ne raconte pas le ROI client",
      "absence de cas clients chiffrés et de social proof exploitable",
      "génération de leads dépendante des recommandations et du networking",
      "positionnement flou face à des cabinets plus spécialisés",
    ],
    cases: [
      "pages cas clients avec ROI chiffré et témoignages vidéo",
      "calculateur / simulateur en ligne pour générer des leads qualifiés",
      "espace ressources (livres blancs, webinars) avec MA / lead scoring",
      "blog thought-leadership positionnant les associés comme experts",
      "prise de RDV directe avec qualification automatique du besoin",
    ],
    keywords: ['cabinet', 'expertise', 'mission', 'conseil'],
    priceRange: '2 500€ – 12 000€',
  },
  coach: {
    pains: [
      "marché ultra-concurrentiel sur Instagram et LinkedIn",
      "difficile de prouver le ROI d'un coaching face aux objections prix",
      "absence d'un tunnel clair : page → diagnostic → vente",
      "pas de méthode formalisée publiquement, donc indifférenciation",
      "dépendance aux réseaux sociaux pour la prospection",
    ],
    cases: [
      "tunnel diagnostic gratuit → RDV qualifié → vente du programme",
      "page méthode avec promesse, étapes, durée et tarifs transparents",
      "témoignages vidéo et études de cas avec résultats mesurables",
      "espace membre pour héberger les modules de formation",
      "blog SEO sur les requêtes problème (ex: 'comment gérer le stress')",
    ],
    keywords: ['coaching', 'programme', 'methode', 'transformation'],
    priceRange: '900€ – 4 500€',
  },
  beaute: {
    pains: [
      "rendez-vous gérés par téléphone, no-show fréquent (15-25%)",
      "concurrence des chaînes franchisées (Camille Albane, Beauty Success)",
      "visibilité Instagram capitale mais non monétisée via le site",
      "pas de relance client ni de programme fidélité digital",
      "carte de prestations rarement mise à jour en ligne",
    ],
    cases: [
      "module de réservation avec acompte pour limiter le no-show",
      "galerie portfolio des prestations (avant/après) avec consentement",
      "boutique en ligne pour la revente de produits professionnels",
      "programme fidélité digital avec carte dématérialisée",
      "intégration Instagram + UGC clients (avec modération)",
    ],
    keywords: ['salon', 'rendez-vous', 'prestation', 'esthetique'],
    priceRange: '700€ – 2 800€',
  },
  formation: {
    pains: [
      "Qualiopi obligatoire mais peu valorisé visuellement sur le site",
      "concurrence des plateformes (OpenClassrooms, Udemy) sur le SEO générique",
      "cycle de vente B2B long avec validation OPCO / RH / apprenant",
      "pas de tunnel clair entre catalogue → essai → inscription",
      "contenu pédagogique peu visible : pas de blog ni de webinar",
    ],
    cases: [
      "catalogue formation filtrable par durée / niveau / financement",
      "page dédiée par financement (CPF, OPCO, Pôle Emploi)",
      "espace apprenant LMS avec suivi de progression",
      "blog ressources et webinars pour générer des leads B2B",
      "module devis OPCO automatisé avec relance commerciale",
    ],
    keywords: ['formation', 'apprenant', 'qualiopi', 'cpf'],
    priceRange: '1 800€ – 9 000€',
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
      "blog conseil & guide quartier pour le SEO local",
    ],
    keywords: ['agence', 'estimation', 'mandat', 'transaction'],
    priceRange: '1 500€ – 6 000€',
  },
  architecture: {
    pains: [
      "portfolio papier difficile à transposer en digital sans dévaloriser le projet",
      "cycle de vente long : il faut convaincre l'investisseur ou le particulier",
      "concurrence des grands cabinets parisiens en référencement national",
      "ROI flou pour les clients : difficile de comparer les agences",
      "pas de stratégie SEO sur les requêtes 'architecte + type de projet'",
    ],
    cases: [
      "portfolio par projet avec photos HD, plans et descriptif détaillé",
      "page par type de projet (rénovation, neuf, ERP, tertiaire)",
      "module de prise de contact qualifié avec questionnaire projet",
      "blog inspiration et tendances pour le SEO long-tail",
      "espace client sécurisé pour partager plans et avancement",
    ],
    keywords: ['cabinet', 'projet', 'realisation', 'maitrise'],
    priceRange: '2 200€ – 9 000€',
  },
  production: {
    pains: [
      "vente directe peu développée : dépendance aux distributeurs",
      "concurrence des marques industrielles sur les marketplaces",
      "valorisation du terroir / circuit court difficile en digital",
      "logistique de livraison fraîche / volume rarement maîtrisée",
      "pas de stratégie SEO sur les requêtes producteur + région",
    ],
    cases: [
      "boutique en ligne avec gestion des tournées et points relais",
      "abonnement panier / box récurrent pour la récurrence",
      "page producteur avec storytelling, vidéo et engagement RSE",
      "carte des points de vente physiques avec horaires",
      "blog recettes et conseils produit pour le SEO long-tail",
    ],
    keywords: ['producteur', 'vente', 'circuit-court', 'livraison'],
    priceRange: '1 500€ – 6 500€',
  },
  transport: {
    pains: [
      "demande de devis dispersée entre formulaires, mails, téléphone",
      "concurrence des plateformes (Uship, Chronotruck) sur le SEO",
      "absence de tracking client : appels entrants pour 'où en est ma marchandise ?'",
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
    keywords: ['transport', 'devis', 'tracking', 'livraison'],
    priceRange: '1 800€ – 7 000€',
  },
  tourisme: {
    pains: [
      "Booking / Airbnb qui captent 60-80% de la réservation et prélèvent 15-25%",
      "saisonnalité forte : trafic SEO concentré sur 3-4 mois",
      "image vieillissante face aux nouveaux acteurs digitaux",
      "pas de stratégie de réservation directe ni de fidélisation",
      "contenu pauvre sur la destination, l'expérience et les activités",
    ],
    cases: [
      "module de réservation directe sans commission (channel manager)",
      "page expérience / activité avec storytelling et photos HD",
      "blog guide destination pour capter le SEO recherche d'inspiration",
      "programme fidélité direct avec avantages réservation directe",
      "intégration UGC (Instagram, avis Google) modérée",
    ],
    keywords: ['hebergement', 'reservation', 'sejour', 'experience'],
    priceRange: '1 500€ – 7 000€',
  },
  tech: {
    pains: [
      "concurrence mondiale sur le SEO tech (anglais et français)",
      "cycle de vente B2B long avec preuve technique attendue",
      "absence de docs publiques / cas d'usage qui rassurent l'acheteur",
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
    keywords: ['solution', 'plateforme', 'integration', 'api'],
    priceRange: '2 500€ – 15 000€',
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
    keywords: ['conseiller', 'simulation', 'conseil', 'expertise'],
    priceRange: '2 500€ – 12 000€',
  },
};

// ─── Définition des professions × sous-spécialités ───────────────────
// Chaque entrée = { profession, professionLabel, article, category, specialties: [...] }

const PROFESSIONS = [
  // ─── JURIDIQUE (~260 niches) ─────────────────────────────────────────
  {
    profession: 'avocat',
    professionLabel: 'Avocat',
    article: 'un',
    category: 'juridique',
    specialties: [
      "droit de la famille", "droit du divorce", "droit de la garde d'enfants",
      "droit des successions", "droit pénal", "droit pénal des affaires",
      "droit pénal du mineur", "droit pénal routier", "droit du travail",
      "droit du travail employeur", "droit du travail salarié", "droit social",
      "droit de la sécurité sociale", "droit immobilier", "droit de la copropriete",
      "droit de la construction", "droit des baux commerciaux", "droit commercial",
      "droit des societes", "droit des affaires", "droit fiscal",
      "droit fiscal des particuliers", "droit fiscal international", "droit bancaire",
      "droit des assurances", "droit de la propriete intellectuelle", "droit des marques",
      "droit d'auteur", "droit du numerique", "droit de l'internet", "droit du rgpd",
      "droit administratif", "droit de l'urbanisme", "droit de l'environnement",
      "droit des etrangers", "droit d'asile", "droit de la nationalite",
      "droit medical", "droit de la sante", "droit des accidents de la route",
      "droit du dommage corporel", "droit de la consommation", "droit du surendettement",
      "droit des entreprises en difficulte", "droit international prive",
      "droit europeen", "droit du sport", "droit de la presse", "droit penal economique",
      "droit boursier", "droit maritime", "droit aerien", "droit du transport",
      "droit rural", "droit viticole", "droit du luxe",
    ],
  },
  {
    profession: 'notaire',
    professionLabel: 'Notaire',
    article: 'un',
    category: 'juridique',
    specialties: [
      "droit de la famille", "succession", "donation", "donation-partage",
      "regime matrimonial", "pacs", "divorce par consentement mutuel",
      "vente immobiliere", "achat immobilier", "viager", "vefa",
      "droit rural", "transmission d'entreprise", "constitution de societe",
      "droit international prive", "estate planning international",
    ],
  },
  {
    profession: 'huissier de justice',
    professionLabel: 'Huissier de Justice',
    article: 'un',
    category: 'juridique',
    specialties: [
      "constat", "constat internet", "constat de degradations", "constat d'huissier sms",
      "recouvrement amiable", "recouvrement judiciaire", "signification",
      "execution forcee", "saisie immobiliere", "expulsion locative",
      "etat des lieux", "redaction d'actes",
    ],
  },
  {
    profession: 'commissaire de justice',
    professionLabel: 'Commissaire de Justice',
    article: 'un',
    category: 'juridique',
    specialties: [
      "constat numerique", "recouvrement creances b2b", "recouvrement creances b2c",
      "vente aux encheres", "inventaire successoral", "execution decision de justice",
      "mediation conventionnelle",
    ],
  },
  {
    profession: 'mandataire judiciaire',
    professionLabel: 'Mandataire Judiciaire',
    article: 'un',
    category: 'juridique',
    specialties: [
      "liquidation judiciaire", "redressement judiciaire", "sauvegarde",
      "procedure collective tpe", "procedure collective pme",
    ],
  },
  {
    profession: 'administrateur judiciaire',
    professionLabel: 'Administrateur Judiciaire',
    article: 'un',
    category: 'juridique',
    specialties: [
      "redressement judiciaire", "sauvegarde acceleree", "mandat ad hoc",
      "conciliation", "prevention difficultes entreprise",
    ],
  },
  {
    profession: 'juriste',
    professionLabel: 'Juriste d\'Entreprise',
    article: 'un',
    category: 'juridique',
    specialties: [
      "droit des contrats", "droit des societes", "droit social",
      "compliance", "rgpd dpo", "propriete intellectuelle",
      "fusion-acquisition", "droit boursier", "droit des donnees",
    ],
  },

  // ─── MÉDICAL (~320 niches) ───────────────────────────────────────────
  {
    profession: 'medecin generaliste',
    professionLabel: 'Médecin Généraliste',
    article: 'un',
    category: 'medical',
    specialties: [
      "medecine de famille", "medecine du sport", "nutrition", "pediatrie de ville",
      "geriatrie de ville", "medecine de l'adolescent", "homeopathie",
      "mesotherapie", "acupuncture", "medecine du voyage",
      "telemedecine", "maison de sante pluriprofessionnelle",
    ],
  },
  {
    profession: 'medecin specialiste',
    professionLabel: 'Médecin Spécialiste',
    article: 'un',
    category: 'medical',
    specialties: [
      "cardiologie", "pneumologie", "gastro-enterologie", "endocrinologie",
      "diabetologie", "rhumatologie", "neurologie", "psychiatrie",
      "pedopsychiatrie", "dermatologie", "dermatologie esthetique",
      "allergologie", "nephrologie", "urologie", "oncologie medicale",
      "hematologie", "infectiologie", "medecine interne", "medecine physique",
      "medecine du travail", "medecine legale", "anatomopathologie",
      "biologie medicale", "genetique medicale", "medecine nucleaire",
      "anesthesie-reanimation", "radiologie", "radiologie interventionnelle",
      "echographie", "imagerie de la femme", "imagerie pediatrique",
    ],
  },
  {
    profession: 'chirurgien',
    professionLabel: 'Chirurgien',
    article: 'un',
    category: 'medical',
    specialties: [
      "chirurgie orthopedique", "chirurgie du genou", "chirurgie de la hanche",
      "chirurgie de l'epaule", "chirurgie du rachis", "chirurgie de la main",
      "chirurgie du pied", "chirurgie viscerale", "chirurgie digestive",
      "chirurgie bariatrique", "chirurgie endocrinienne", "chirurgie thoracique",
      "chirurgie cardiaque", "chirurgie vasculaire", "chirurgie maxillo-faciale",
      "chirurgie plastique", "chirurgie esthetique", "chirurgie reparatrice",
      "chirurgie pediatrique", "chirurgie urologique", "chirurgie gynecologique",
      "neurochirurgie", "chirurgie orl", "chirurgie de la main et du poignet",
      "chirurgie du sport", "chirurgie ambulatoire",
    ],
  },
  {
    profession: 'dentiste',
    professionLabel: 'Chirurgien-Dentiste',
    article: 'un',
    category: 'medical',
    specialties: [
      "soins conservateurs", "endodontie", "parodontologie", "implantologie",
      "implantologie avancee", "orthodontie", "orthodontie invisible",
      "orthodontie de l'adulte", "occlusodontie", "dentisterie esthetique",
      "facettes dentaires", "blanchiment dentaire", "prothese dentaire",
      "prothese fixe", "prothese amovible", "pedodontie", "dentisterie pediatrique",
      "chirurgie orale", "extraction dent de sagesse", "stomatologie",
      "dentisterie du sport", "dentisterie senior",
    ],
  },
  {
    profession: 'gynecologue',
    professionLabel: 'Gynécologue',
    article: 'un',
    category: 'medical',
    specialties: [
      "gynecologie medicale", "gynecologie obstetricale", "echographie obstetricale",
      "endometriose", "menopause", "pma", "fiv", "fertilite",
      "contraception", "ivg medicamenteuse", "colposcopie", "chirurgie pelvienne",
      "uro-gynecologie",
    ],
  },
  {
    profession: 'pediatre',
    professionLabel: 'Pédiatre',
    article: 'un',
    category: 'medical',
    specialties: [
      "neonatologie", "pediatrie generale", "pediatrie hospitaliere",
      "allergologie pediatrique", "cardiologie pediatrique", "pneumologie pediatrique",
      "endocrinologie pediatrique", "neuropediatrie", "pedopsychiatrie",
      "nutrition pediatrique", "pediatrie du sport", "adolescent",
    ],
  },
  {
    profession: 'ophtalmologue',
    professionLabel: 'Ophtalmologue',
    article: 'un',
    category: 'medical',
    specialties: [
      "chirurgie de la cataracte", "chirurgie refractive laser", "glaucome",
      "retine medicale", "retine chirurgicale", "strabisme", "ophtalmo-pediatrie",
      "neuro-ophtalmologie", "paupieres", "secheresse oculaire",
      "adaptation lentilles",
    ],
  },
  {
    profession: 'orl',
    professionLabel: 'ORL',
    article: 'un',
    category: 'medical',
    specialties: [
      "audiologie", "audioprothese", "vertige", "ronflement et apnee du sommeil",
      "chirurgie du nez et septoplastie", "chirurgie de la thyroide",
      "cancer orl", "implant cochleaire", "orthophonie post-chirurgicale",
      "orl pediatrique",
    ],
  },
  {
    profession: 'sage-femme',
    professionLabel: 'Sage-Femme',
    article: 'une',
    category: 'medical',
    specialties: [
      "suivi de grossesse", "preparation a l'accouchement", "accouchement a domicile",
      "reeducation perineale", "allaitement", "contraception", "suivi gynecologique",
      "suivi de couple", "consultation post-natale",
    ],
  },

  // ─── PARAMÉDICAL (~120 niches) ───────────────────────────────────────
  {
    profession: 'kinesitherapeute',
    professionLabel: 'Kinésithérapeute',
    article: 'un',
    category: 'paramedical',
    specialties: [
      "kine du sport", "kine respiratoire", "kine pediatrique", "kine geriatrique",
      "kine vestibulaire", "kine perineale", "drainage lymphatique", "uro-gynecologie",
      "reeducation post-op", "reeducation neurologique", "therapie manuelle",
      "osteopathie kine", "kine du rachis", "kine de l'epaule", "kine de la main",
    ],
  },
  {
    profession: 'osteopathe',
    professionLabel: 'Ostéopathe',
    article: 'un',
    category: 'paramedical',
    specialties: [
      "osteopathie structurelle", "osteopathie viscerale", "osteopathie cranienne",
      "osteopathie du nourrisson", "osteopathie pediatrique", "osteopathie de la femme enceinte",
      "osteopathie du sport", "osteopathie animale", "osteopathie equine",
      "osteopathie en entreprise",
    ],
  },
  {
    profession: 'orthophoniste',
    professionLabel: 'Orthophoniste',
    article: 'un',
    category: 'paramedical',
    specialties: [
      "trouble du langage oral enfant", "trouble du langage ecrit", "dyslexie",
      "begaiement", "voix professionnelle", "aphasie adulte", "deglutition",
      "trouble du spectre autistique", "surdite et orthophonie", "trouble cognitif geriatrique",
    ],
  },
  {
    profession: 'psychologue',
    professionLabel: 'Psychologue',
    article: 'un',
    category: 'paramedical',
    specialties: [
      "tcc therapie cognitivo-comportementale", "psychanalyse", "therapie systemique",
      "therapie de couple", "therapie familiale", "psychotraumatologie",
      "emdr", "burn-out", "depression adulte", "anxiete et phobies",
      "neuropsychologie", "psychologie de l'adolescent", "psychologie de l'enfant",
      "deuil et accompagnement", "psychologie du travail", "psychologie du sport",
      "addictologie", "trouble du comportement alimentaire",
    ],
  },
  {
    profession: 'sophrologue',
    professionLabel: 'Sophrologue',
    article: 'un',
    category: 'paramedical',
    specialties: [
      "gestion du stress", "preparation a l'accouchement", "sophrologie du sport",
      "preparation aux examens", "sommeil et insomnie", "sevrage tabagique",
      "sophrologie en entreprise", "sophrologie enfant",
    ],
  },
  {
    profession: 'dieteticien nutritionniste',
    professionLabel: 'Diététicien Nutritionniste',
    article: 'un',
    category: 'paramedical',
    specialties: [
      "perte de poids", "nutrition du sportif", "nutrition de la femme enceinte",
      "nutrition pediatrique", "diabete", "troubles digestifs", "tca",
      "nutrition senior", "nutrition vegetarienne et vegan",
    ],
  },
  {
    profession: 'infirmier liberal',
    professionLabel: 'Infirmier Libéral',
    article: 'un',
    category: 'paramedical',
    specialties: [
      "soins a domicile", "perfusion a domicile", "pansement complexe",
      "soins palliatifs", "geriatrie a domicile", "diabetologie",
      "stomatherapie", "chimiotherapie a domicile",
    ],
  },
  {
    profession: 'pedicure podologue',
    professionLabel: 'Pédicure-Podologue',
    article: 'un',
    category: 'paramedical',
    specialties: [
      "semelles orthopediques", "podologie du sport", "podologie pediatrique",
      "podologie geriatrique", "diabetologie", "verrue plantaire",
      "ongle incarne",
    ],
  },

  // ─── ARTISANAT BTP (~260 niches) ─────────────────────────────────────
  {
    profession: 'plombier',
    professionLabel: 'Plombier',
    article: 'un',
    category: 'artisanat',
    specialties: [
      "depannage 24h-24", "fuite d'eau", "debouchage canalisation",
      "installation chauffe-eau", "renovation salle de bain", "plomberie neuve",
      "ballon thermodynamique", "pompe a chaleur", "chauffe-eau solaire",
      "plomberie ecologique", "robinetterie haut de gamme", "plomberie ehpad",
      "plomberie industrielle", "plomberie tertiaire", "plomberie copropriete",
    ],
  },
  {
    profession: 'electricien',
    professionLabel: 'Électricien',
    article: 'un',
    category: 'artisanat',
    specialties: [
      "depannage electrique 24h-24", "renovation tableau electrique",
      "mise aux normes nfc 15-100", "domotique", "alarme et videosurveillance",
      "borne de recharge vehicule electrique", "panneaux solaires photovoltaiques",
      "eclairage led professionnel", "electricite industrielle", "electricite tertiaire",
      "courant faible", "reseau informatique", "vmc et ventilation",
      "delegation rge", "audit energetique",
    ],
  },
  {
    profession: 'chauffagiste',
    professionLabel: 'Chauffagiste',
    article: 'un',
    category: 'artisanat',
    specialties: [
      "depannage chaudiere", "entretien chaudiere annuel", "remplacement chaudiere fioul",
      "pompe a chaleur air-eau", "pompe a chaleur air-air", "chaudiere gaz a condensation",
      "chaudiere biomasse", "geothermie", "plancher chauffant", "radiateur design",
      "regulation et thermostat connecte", "audit chauffage",
    ],
  },
  {
    profession: 'menuisier',
    professionLabel: 'Menuisier',
    article: 'un',
    category: 'artisanat',
    specialties: [
      "fenetre pvc", "fenetre alu", "fenetre bois", "porte d'entree blindee",
      "porte interieure design", "escalier sur mesure", "dressing sur mesure",
      "cuisine sur mesure", "menuiserie agencement boutique", "menuiserie hotel",
      "menuiserie restaurant", "veranda", "pergola", "volet roulant solaire",
      "isolation menuiserie",
    ],
  },
  {
    profession: 'macon',
    professionLabel: 'Maçon',
    article: 'un',
    category: 'artisanat',
    specialties: [
      "maconnerie generale", "extension maison", "surelevation maison",
      "renovation pierre", "renovation maison ancienne", "fondations",
      "dallage exterieur", "muret de cloture", "piscine maconnee",
      "ravalement de facade", "monument historique", "joint pierre traditionnel",
    ],
  },
  {
    profession: 'couvreur',
    professionLabel: 'Couvreur',
    article: 'un',
    category: 'artisanat',
    specialties: [
      "renovation toiture tuile", "renovation toiture ardoise", "toiture zinc",
      "toit terrasse", "depannage urgence apres tempete", "isolation toiture sarking",
      "isolation des combles", "demoussage toiture", "panneaux solaires sur toit",
      "velux et fenetre de toit", "zinguerie", "gouttiere alu",
    ],
  },
  {
    profession: 'peintre en batiment',
    professionLabel: 'Peintre en Bâtiment',
    article: 'un',
    category: 'artisanat',
    specialties: [
      "peinture interieure decorative", "peinture exterieure facade",
      "ravalement de facade", "papier peint design", "enduit decoratif",
      "tadelakt", "stuc venitien", "peinture industrielle anti-corrosion",
      "peinture commerce et tertiaire", "peinture ehpad et hopital",
      "peinture monument historique",
    ],
  },
  {
    profession: 'carreleur',
    professionLabel: 'Carreleur',
    article: 'un',
    category: 'artisanat',
    specialties: [
      "carrelage salle de bain", "carrelage cuisine", "carrelage exterieur",
      "carrelage piscine", "mosaique sur mesure", "pierre naturelle",
      "carrelage grand format", "renovation carrelage existant", "faience artisanale",
    ],
  },
  {
    profession: 'platrier plaquiste',
    professionLabel: 'Plâtrier-Plaquiste',
    article: 'un',
    category: 'artisanat',
    specialties: [
      "cloison placoplatre", "faux plafond", "isolation phonique",
      "isolation thermique par l'interieur", "platre traditionnel",
      "decoration platre staff", "cloison amovible bureau",
    ],
  },
  {
    profession: 'serrurier',
    professionLabel: 'Serrurier',
    article: 'un',
    category: 'artisanat',
    specialties: [
      "depannage 24h-24", "ouverture de porte claquee", "remplacement serrure a2p",
      "porte blindee", "coffre-fort", "alarme connectee", "rideau metallique commerce",
      "controle d'acces tertiaire", "serrurerie monument historique",
    ],
  },
  {
    profession: 'paysagiste',
    professionLabel: 'Paysagiste',
    article: 'un',
    category: 'artisanat',
    specialties: [
      "creation de jardin sur mesure", "entretien jardin annuel",
      "elagage et abattage", "arrosage automatique", "terrasse bois",
      "amenagement piscine", "potager urbain", "jardin japonais",
      "paysagisme entreprise tertiaire", "paysagisme copropriete",
      "toiture vegetalisee",
    ],
  },
  {
    profession: 'jardinier',
    professionLabel: 'Jardinier',
    article: 'un',
    category: 'artisanat',
    specialties: [
      "tonte de pelouse", "taille de haie", "debroussaillage",
      "entretien copropriete", "entretien tertiaire", "potager bio",
      "elagage hauteur",
    ],
  },
  {
    profession: 'cuisiniste',
    professionLabel: 'Cuisiniste',
    article: 'un',
    category: 'artisanat',
    specialties: [
      "cuisine sur mesure haut de gamme", "cuisine ouverte design", "ilot central",
      "cuisine pour petit espace", "renovation cuisine existante",
      "electromenager encastrable premium", "plan de travail pierre",
    ],
  },
  {
    profession: 'piscinier',
    professionLabel: 'Piscinier',
    article: 'un',
    category: 'artisanat',
    specialties: [
      "construction piscine coque", "construction piscine beton", "piscine debordement",
      "piscine couloir de nage", "renovation piscine", "abri de piscine",
      "spa et jacuzzi", "domotique piscine", "traitement de l'eau ecologique",
    ],
  },
  {
    profession: 'ravaleur',
    professionLabel: 'Ravaleur de Façade',
    article: 'un',
    category: 'artisanat',
    specialties: [
      "ravalement maison individuelle", "ravalement copropriete",
      "ite isolation thermique exterieure", "decapage facade pierre",
      "facade enduit fibre", "facade bois", "ravalement monument historique",
    ],
  },
  {
    profession: 'terrassier',
    professionLabel: 'Terrassier',
    article: 'un',
    category: 'artisanat',
    specialties: [
      "terrassement maison neuve", "viabilisation terrain", "assainissement individuel",
      "micro-station epuration", "drainage de terrain", "voirie privee",
      "terrassement pour piscine",
    ],
  },

  // ─── COMMERCE (~160 niches) ──────────────────────────────────────────
  {
    profession: 'boulanger',
    professionLabel: 'Boulanger',
    article: 'un',
    category: 'commerce',
    specialties: [
      "pain au levain naturel", "boulangerie bio", "boulangerie sans gluten",
      "vente aux professionnels", "click & collect", "snacking premium",
      "patisserie fine", "boulangerie artisanale", "viennoiserie haut de gamme",
    ],
  },
  {
    profession: 'patissier',
    professionLabel: 'Pâtissier',
    article: 'un',
    category: 'commerce',
    specialties: [
      "patisserie haute couture", "wedding cake", "patisserie evenementielle",
      "patisserie vegan", "patisserie sans gluten", "chocolaterie d'auteur",
      "macarons", "patisserie japonaise", "patisserie pour professionnels",
    ],
  },
  {
    profession: 'boucher',
    professionLabel: 'Boucher',
    article: 'un',
    category: 'commerce',
    specialties: [
      "viande maturee dry-aged", "viande bio", "viande halal artisanal",
      "vente directe producteur eleveur", "boucherie traiteur",
      "vente aux restaurants", "charcuterie maison", "abats premium",
    ],
  },
  {
    profession: 'fromager',
    professionLabel: 'Fromager',
    article: 'un',
    category: 'commerce',
    specialties: [
      "affineur de fromages", "fromages au lait cru", "plateau de fromages livraison",
      "vente aux restaurants", "fromages bio", "fromages fermiers",
      "atelier degustation",
    ],
  },
  {
    profession: 'caviste',
    professionLabel: 'Caviste',
    article: 'un',
    category: 'commerce',
    specialties: [
      "vins naturels", "vins bio et biodynamie", "champagne et bulles",
      "vins en primeur", "spiritueux rares", "abonnement box vin",
      "cave d'investissement", "vente aux restaurants", "atelier degustation",
    ],
  },
  {
    profession: 'fleuriste',
    professionLabel: 'Fleuriste',
    article: 'un',
    category: 'commerce',
    specialties: [
      "mariage", "evenementiel entreprise", "deuil et obseques",
      "abonnement bouquet entreprise", "fleurs sechees", "compositions vegetales geantes",
      "fleurs locales et de saison", "art floral japonais",
    ],
  },
  {
    profession: 'epicerie fine',
    professionLabel: 'Épicerie Fine',
    article: 'une',
    category: 'commerce',
    specialties: [
      "produits italiens", "produits espagnols", "produits asiatiques",
      "produits du terroir francais", "produits truffe", "produits caviar",
      "epicerie vrac bio", "coffrets cadeaux gastronomiques",
    ],
  },
  {
    profession: 'opticien',
    professionLabel: 'Opticien',
    article: 'un',
    category: 'commerce',
    specialties: [
      "optique enfant", "lentilles de contact", "verres progressifs premium",
      "lunettes de sport", "lunettes haut de gamme creatives",
      "optometrie", "basse vision", "depannage optique express",
    ],
  },
  {
    profession: 'horloger bijoutier',
    professionLabel: 'Horloger-Bijoutier',
    article: 'un',
    category: 'commerce',
    specialties: [
      "reparation montre mecanique", "vente bijoux haut de gamme",
      "alliance sur mesure", "creation bijou unique", "montre de luxe",
      "expertise et rachat or", "horlogerie d'art",
    ],
  },
  {
    profession: 'concept store',
    professionLabel: 'Concept Store',
    article: 'un',
    category: 'commerce',
    specialties: [
      "mode independante", "decoration design", "objets eco-responsables",
      "produits locaux artisans", "lifestyle masculin", "lifestyle parental",
      "concept store enfant",
    ],
  },
  {
    profession: 'libraire',
    professionLabel: 'Libraire Indépendant',
    article: 'un',
    category: 'commerce',
    specialties: [
      "litterature generale", "bd et manga", "jeunesse", "sciences humaines",
      "polar et thriller", "livres anciens et rares", "librairie specialisee voyage",
      "librairie art et beaux-livres",
    ],
  },

  // ─── RESTAURATION (~100 niches) ──────────────────────────────────────
  {
    profession: 'restaurant',
    professionLabel: 'Restaurant',
    article: 'un',
    category: 'restauration',
    specialties: [
      "gastronomique etoile", "bistronomique", "brasserie traditionnelle",
      "restaurant italien", "restaurant japonais", "restaurant sushi",
      "restaurant chinois", "restaurant thai", "restaurant indien",
      "restaurant libanais", "restaurant marocain", "restaurant vietnamien",
      "restaurant peruvien", "restaurant mexicain", "restaurant grec",
      "restaurant fusion", "restaurant vegetarien", "restaurant vegan",
      "restaurant bio", "restaurant sans gluten", "restaurant produits locaux",
      "restaurant farm-to-table", "restaurant rooftop", "restaurant pop-up",
      "restaurant business lunch", "restaurant familial", "restaurant gastronomique vegetarien",
    ],
  },
  {
    profession: 'pizzeria',
    professionLabel: 'Pizzeria',
    article: 'une',
    category: 'restauration',
    specialties: [
      "pizza napolitaine", "pizza romaine", "pizza al taglio",
      "pizza sans gluten", "pizza vegan", "livraison",
      "pizzeria artisanale au feu de bois", "pizzeria a emporter",
    ],
  },
  {
    profession: 'bar',
    professionLabel: 'Bar',
    article: 'un',
    category: 'restauration',
    specialties: [
      "bar a cocktails", "bar speakeasy", "bar a vin nature",
      "bar a biere craft", "bar a champagne", "bar musical live",
      "bar dansant", "bar a sake", "bar gin", "bar a whisky",
    ],
  },
  {
    profession: 'salon de the',
    professionLabel: 'Salon de Thé',
    article: 'un',
    category: 'restauration',
    specialties: [
      "the haut de gamme", "patisserie maison", "brunch dominical",
      "afternoon tea anglais", "salon de the japonais matcha",
      "salon de the vegan",
    ],
  },
  {
    profession: 'food truck',
    professionLabel: 'Food Truck',
    article: 'un',
    category: 'restauration',
    specialties: [
      "burger gourmet", "tacos mexicains", "street food asiatique",
      "evenementiel entreprise", "mariage et evenement prive",
      "festival et marche", "food truck vegan",
    ],
  },
  {
    profession: 'traiteur',
    professionLabel: 'Traiteur',
    article: 'un',
    category: 'restauration',
    specialties: [
      "mariage", "evenement d'entreprise", "cocktail dinatoire",
      "buffet froid", "service traiteur grand evenement",
      "traiteur a domicile chef prive", "traiteur casher",
      "traiteur halal", "traiteur vegan", "traiteur seminaire",
    ],
  },

  // ─── SERVICES B2B (~220 niches) ──────────────────────────────────────
  {
    profession: 'expert-comptable',
    professionLabel: 'Expert-Comptable',
    article: 'un',
    category: 'services_b2b',
    specialties: [
      "tpe", "pme eti", "startup", "professions liberales",
      "professions medicales", "artisans et btp", "commercants",
      "associations", "comites d'entreprise", "groupes internationaux",
      "creation d'entreprise", "fiscalite internationale", "consolidation",
      "audit legal", "audit contractuel", "evaluation d'entreprise",
      "transmission d'entreprise", "fusion-acquisition", "redressement fiscal",
      "expertise judiciaire", "paie et social", "controle de gestion externalise",
    ],
  },
  {
    profession: 'commissaire aux comptes',
    professionLabel: 'Commissaire aux Comptes',
    article: 'un',
    category: 'services_b2b',
    specialties: [
      "audit pme", "audit groupes", "audit associations", "audit ESH",
      "csrd reporting de durabilite", "audit fonds d'investissement",
      "audit secteur public", "audit international",
    ],
  },
  {
    profession: 'consultant',
    professionLabel: 'Consultant',
    article: 'un',
    category: 'services_b2b',
    specialties: [
      "strategie d'entreprise", "transformation digitale", "data et analytics",
      "ia generative en entreprise", "cybersecurite", "rgpd dpo externalise",
      "supply chain", "achats", "rse et durabilite", "csrd",
      "qualite iso 9001", "lean management", "amelioration continue",
      "marketing b2b", "go-to-market", "ressources humaines",
      "marque employeur", "transformation culturelle", "change management",
      "innovation et r&d", "industrie 4.0", "transition energetique",
      "international export",
    ],
  },
  {
    profession: 'cabinet de recrutement',
    professionLabel: 'Cabinet de Recrutement',
    article: 'un',
    category: 'services_b2b',
    specialties: [
      "executive search dirigeants", "cadres et middle management",
      "profils tech et data", "profils commerciaux", "profils finance",
      "profils rh", "profils industriels", "profils luxe et retail",
      "rpo recruitment process outsourcing",
    ],
  },
  {
    profession: 'agence rh',
    professionLabel: 'Agence RH',
    article: 'une',
    category: 'services_b2b',
    specialties: [
      "audit social", "diagnostic qvct", "accompagnement reorganisation",
      "outplacement", "bilan de competences", "coaching dirigeants",
      "rh externalise pme", "paie externalisee",
    ],
  },
  {
    profession: 'agence de communication',
    professionLabel: 'Agence de Communication',
    article: 'une',
    category: 'services_b2b',
    specialties: [
      "branding et identite", "communication corporate", "relations presse",
      "communication de crise", "communication interne", "communication rse",
      "communication financiere", "communication politique",
      "communication b2b industrielle", "luxe et lifestyle",
    ],
  },
  {
    profession: 'agence digitale',
    professionLabel: 'Agence Digitale',
    article: 'une',
    category: 'services_b2b',
    specialties: [
      "performance media sea", "social ads meta tiktok", "seo technique",
      "data tracking ga4 gtm", "crm et marketing automation",
      "e-commerce shopify", "e-commerce magento", "headless mach",
      "ia et automatisation",
    ],
  },
  {
    profession: 'agence seo',
    professionLabel: 'Agence SEO',
    article: 'une',
    category: 'services_b2b',
    specialties: [
      "seo technique", "seo editorial", "seo local", "seo international multilingue",
      "seo e-commerce", "seo saas", "netlinking et autorite",
      "audit semantique", "core web vitals",
    ],
  },
  {
    profession: 'bureau d\'etudes',
    professionLabel: 'Bureau d\'Études',
    article: 'un',
    category: 'services_b2b',
    specialties: [
      "structure beton", "structure metal", "structure bois",
      "fluides cvc", "electricite tertiaire", "acoustique",
      "thermique energetique", "environnement et impact",
      "bim et maquette numerique", "geotechnique",
    ],
  },
  {
    profession: 'agence d\'architecture d\'interieur',
    professionLabel: 'Agence d\'Architecture d\'Intérieur',
    article: 'une',
    category: 'services_b2b',
    specialties: [
      "renovation appartement haussmannien", "agencement boutique",
      "agencement hotel", "agencement restaurant", "agencement bureau tertiaire",
      "scenographie evenementielle", "design produit mobilier",
      "decoration premium",
    ],
  },

  // ─── COACH (~110 niches) ─────────────────────────────────────────────
  {
    profession: 'coach',
    professionLabel: 'Coach',
    article: 'un',
    category: 'coach',
    specialties: [
      "coach de vie", "coach professionnel", "coach de carriere",
      "coach reconversion", "coach prise de parole", "coach leadership",
      "coach manager", "coach dirigeant", "coach codir comex",
      "coach equipe", "coach agile", "coach scrum master",
      "coach business entrepreneur", "coach startup", "coach freelance",
      "coach commercial", "coach negociation", "coach financier",
      "coach gestion du temps", "coach productivite", "coach burn-out",
      "coach charge mentale", "coach parental", "coach couple",
      "coach divorce", "coach deuil",
    ],
  },
  {
    profession: 'coach sportif',
    professionLabel: 'Coach Sportif',
    article: 'un',
    category: 'coach',
    specialties: [
      "perte de poids", "prise de muscle", "preparation marathon",
      "preparation trail", "preparation triathlon", "preparation crossfit",
      "post-grossesse", "remise en forme senior", "coaching enfant",
      "coach a domicile", "coaching en ligne visio", "preparation physique sportif pro",
      "ehpad et seniors fragilises",
    ],
  },
  {
    profession: 'coach nutrition',
    professionLabel: 'Coach Nutrition',
    article: 'un',
    category: 'coach',
    specialties: [
      "perte de poids durable", "prise de masse sportive", "nutrition sportive endurance",
      "nutrition trail et ultra", "alimentation intuitive", "nutrition femme enceinte",
      "menopause", "alimentation vegan", "alimentation anti-inflammatoire",
    ],
  },
  {
    profession: 'mental coach',
    professionLabel: 'Préparateur Mental',
    article: 'un',
    category: 'coach',
    specialties: [
      "preparation mentale sportif haut niveau", "gestion du stress competition",
      "preparation aux examens", "preparation concours grandes ecoles",
      "preparation entretien embauche", "esport gaming pro",
    ],
  },

  // ─── BEAUTÉ (~90 niches) ─────────────────────────────────────────────
  {
    profession: 'coiffeur',
    professionLabel: 'Coiffeur',
    article: 'un',
    category: 'beaute',
    specialties: [
      "coloriste expert balayage", "extensions de cheveux", "coiffure mariee",
      "barber shop", "coiffeur afro et cheveux crepus", "coiffeur enfant",
      "coiffeur a domicile", "coiffeur bio vegan", "coiffeur haut de gamme",
      "lissage bresilien", "patine et soin couleur", "coupe homme classique premium",
    ],
  },
  {
    profession: 'barbier',
    professionLabel: 'Barbier',
    article: 'un',
    category: 'beaute',
    specialties: [
      "rasage traditionnel au coupe-chou", "taille de barbe sur mesure",
      "soin du visage homme", "coupe homme premium", "barbershop vintage",
      "barbier evenementiel mariage",
    ],
  },
  {
    profession: 'estheticienne',
    professionLabel: 'Esthéticienne',
    article: 'une',
    category: 'beaute',
    specialties: [
      "soin du visage haut de gamme", "epilation laser", "epilation au sucre",
      "massage relaxant", "massage californien", "drainage lymphatique esthetique",
      "soin minceur cryolipolyse", "microblading sourcils", "extensions de cils",
      "vernis semi-permanent", "manucure russe", "soin futures mamans",
      "soin senior",
    ],
  },
  {
    profession: 'institut de beaute',
    professionLabel: 'Institut de Beauté',
    article: 'un',
    category: 'beaute',
    specialties: [
      "institut bio et naturel", "institut homme premium", "institut bridal",
      "institut spa premium", "soin du corps anti-age", "soin minceur",
    ],
  },
  {
    profession: 'spa',
    professionLabel: 'Spa',
    article: 'un',
    category: 'beaute',
    specialties: [
      "spa hotel 5 etoiles", "spa thalasso", "spa thermal", "spa balinais",
      "spa medical", "spa duo et couple", "spa professionnels b2b",
    ],
  },
  {
    profession: 'salon de manucure',
    professionLabel: 'Salon de Manucure',
    article: 'un',
    category: 'beaute',
    specialties: [
      "nail art creatif", "manucure japonaise", "manucure russe e-file",
      "extensions ongle gel", "salon vegan", "salon premium evenementiel",
    ],
  },
  {
    profession: 'tatoueur',
    professionLabel: 'Tatoueur',
    article: 'un',
    category: 'beaute',
    specialties: [
      "realisme noir et gris", "couleur neo-traditionnel", "old school",
      "japonais irezumi", "minimaliste fine line", "geometrique dotwork",
      "biomecanique", "cover up", "tatouage medical post-cancer",
      "tatouage permanent maquillage",
    ],
  },

  // ─── FORMATION (~140 niches) ─────────────────────────────────────────
  {
    profession: 'organisme de formation',
    professionLabel: 'Organisme de Formation',
    article: 'un',
    category: 'formation',
    specialties: [
      "formation digitale", "formation management", "formation commerciale",
      "formation marketing", "formation rh", "formation finance comptabilite",
      "formation cybersecurite", "formation data science", "formation devops",
      "formation no-code low-code", "formation ia generative",
      "formation langues anglais business", "formation langues fle",
      "formation comptabilite paie", "formation chsct sst",
      "formation electrique habilitation", "formation caces", "formation soft skills",
      "formation prise de parole", "formation gestion du stress",
      "formation lean six sigma", "formation gestion de projet pmp",
      "formation agile scrum", "formation ux ui design",
    ],
  },
  {
    profession: 'centre de formation professionnelle',
    professionLabel: 'Centre de Formation Professionnelle',
    article: 'un',
    category: 'formation',
    specialties: [
      "cap coiffure", "cap esthetique", "cap cuisine", "cap patisserie",
      "cap boulanger", "cap boucher", "cap petite enfance", "cap macon",
      "cap electricien", "cap plombier", "bp boulanger", "bts management",
      "bts mco", "bts ndrc", "bts comptabilite",
    ],
  },
  {
    profession: 'auto-ecole',
    professionLabel: 'Auto-École',
    article: 'une',
    category: 'formation',
    specialties: [
      "permis b voiture", "permis aac conduite accompagnee",
      "permis boite automatique", "permis moto a1 a2",
      "permis poids lourd c ce", "permis transport en commun d",
      "fimo fco taxi vtc", "remise a niveau code",
      "stage recuperation de points",
    ],
  },
  {
    profession: 'ecole de musique',
    professionLabel: 'École de Musique',
    article: 'une',
    category: 'formation',
    specialties: [
      "piano classique", "piano jazz", "guitare acoustique",
      "guitare electrique", "batterie", "chant lyrique",
      "chant pop variete", "violon", "saxophone", "musique assistee par ordinateur",
      "djing", "production beatmaking",
    ],
  },
  {
    profession: 'ecole d\'art',
    professionLabel: 'École d\'Art',
    article: 'une',
    category: 'formation',
    specialties: [
      "preparation aux concours beaux-arts", "design graphique",
      "design produit", "illustration jeunesse", "bd et manga",
      "animation 3d", "cinema d'animation", "photographie",
      "stylisme mode", "architecture d'interieur",
    ],
  },
  {
    profession: 'ecole de langues',
    professionLabel: 'École de Langues',
    article: 'une',
    category: 'formation',
    specialties: [
      "anglais business", "anglais toeic toefl", "espagnol",
      "italien", "allemand", "chinois mandarin", "japonais",
      "arabe", "russe", "francais langue etrangere fle",
      "preparation expatriation", "anglais juridique",
    ],
  },
  {
    profession: 'coach scolaire',
    professionLabel: 'Coach Scolaire',
    article: 'un',
    category: 'coach',
    specialties: [
      "primaire", "college", "lycee", "bac general", "bac techno",
      "bac pro", "preparation brevet", "preparation prepa scientifique",
      "preparation hec essec", "preparation medecine paces",
      "preparation grandes ecoles ingenieurs", "orientation post-bac",
      "decrochage scolaire",
    ],
  },

  // ─── IMMOBILIER (~80 niches) ─────────────────────────────────────────
  {
    profession: 'agent immobilier',
    professionLabel: 'Agent Immobilier',
    article: 'un',
    category: 'immobilier',
    specialties: [
      "appartement haut de gamme", "maison de prestige", "immobilier de luxe",
      "investissement locatif", "viager", "vefa neuf", "immobilier commercial",
      "immobilier de bureaux", "immobilier industriel", "immobilier agricole",
      "biens d'exception chateau", "ile et bord de mer",
      "montagne et chalets", "immobilier international",
    ],
  },
  {
    profession: 'mandataire immobilier',
    professionLabel: 'Mandataire Immobilier',
    article: 'un',
    category: 'immobilier',
    specialties: [
      "vente entre particuliers", "estimation gratuite",
      "investissement locatif rentable", "achat resident principal",
      "expatries francais", "rachat creances copropriete",
    ],
  },
  {
    profession: 'syndic de copropriete',
    professionLabel: 'Syndic de Copropriété',
    article: 'un',
    category: 'immobilier',
    specialties: [
      "petite copropriete", "grande copropriete", "syndic benevole accompagne",
      "renovation energetique copro", "audit dpe copro",
      "syndic immeuble haussmannien", "syndic immeuble neuf",
    ],
  },
  {
    profession: 'administrateur de biens',
    professionLabel: 'Administrateur de Biens',
    article: 'un',
    category: 'immobilier',
    specialties: [
      "gestion locative residentielle", "gestion locative commerciale",
      "gestion sci familiale", "gestion immobilier international",
      "gestion residences seniors", "gestion residences etudiantes",
    ],
  },
  {
    profession: 'promoteur immobilier',
    professionLabel: 'Promoteur Immobilier',
    article: 'un',
    category: 'immobilier',
    specialties: [
      "logement collectif neuf", "maison individuelle groupee",
      "logement social bbc", "tertiaire bureau", "promotion mixte",
      "promotion residence services seniors", "promotion residence etudiante",
    ],
  },
  {
    profession: 'chasseur immobilier',
    professionLabel: 'Chasseur Immobilier',
    article: 'un',
    category: 'immobilier',
    specialties: [
      "achat resident principal", "investissement locatif rentable",
      "appartement prestige", "maison familiale", "achat hors marche off-market",
      "expatries francais", "negociation et accompagnement notaire",
    ],
  },
  {
    profession: 'expert immobilier',
    professionLabel: 'Expert Immobilier',
    article: 'un',
    category: 'immobilier',
    specialties: [
      "expertise pour vente", "expertise succession", "expertise divorce",
      "expertise judiciaire", "expertise assurance sinistre",
      "expertise isf ifi", "evaluation patrimoine immobilier",
    ],
  },
  {
    profession: 'diagnostiqueur immobilier',
    professionLabel: 'Diagnostiqueur Immobilier',
    article: 'un',
    category: 'immobilier',
    specialties: [
      "dpe vente", "audit energetique reglementaire",
      "diagnostic amiante", "diagnostic plomb", "diagnostic termites",
      "diagnostic electricite", "diagnostic gaz", "metrage loi carrez",
    ],
  },

  // ─── ARCHITECTURE (~60 niches) ───────────────────────────────────────
  {
    profession: 'architecte',
    professionLabel: 'Architecte',
    article: 'un',
    category: 'architecture',
    specialties: [
      "maison individuelle contemporaine", "extension et surelevation",
      "renovation maison ancienne", "renovation appartement haussmannien",
      "renovation loft", "construction passive ecologique",
      "logement collectif", "tertiaire bureaux", "commerce et restaurant",
      "hotel et hospitality", "erp etablissement recevant du public",
      "industriel et logistique", "monument historique mh",
      "patrimoine et reconversion", "scolaire et universitaire",
      "sante hopital ehpad", "culture et equipement public",
      "architecte hmonp jeune", "architecte conseil cau cdc",
    ],
  },
  {
    profession: 'paysagiste concepteur',
    professionLabel: 'Paysagiste Concepteur',
    article: 'un',
    category: 'architecture',
    specialties: [
      "jardin prive contemporain", "parc urbain", "espace public amenagement",
      "renaturation et biodiversite", "amenagement copropriete",
      "amenagement tertiaire entreprise", "amenagement zac",
    ],
  },
  {
    profession: 'urbaniste',
    professionLabel: 'Urbaniste',
    article: 'un',
    category: 'architecture',
    specialties: [
      "plu et plui", "concertation citoyenne", "renouvellement urbain anru",
      "ville durable carbone", "etude de faisabilite zac",
      "diagnostic patrimoine urbain",
    ],
  },

  // ─── AGRICULTURE / PRODUCTION (~80 niches) ───────────────────────────
  {
    profession: 'viticulteur',
    professionLabel: 'Viticulteur',
    article: 'un',
    category: 'production',
    specialties: [
      "vin bio", "vin biodynamie", "vin nature", "champagne vigneron independant",
      "bordeaux grand cru", "bourgogne premier cru", "vallee du rhone septentrionale",
      "vallee de la loire", "languedoc roussillon", "alsace grand cru",
      "vente directe domaine", "oenotourisme et visite",
    ],
  },
  {
    profession: 'maraicher',
    professionLabel: 'Maraîcher',
    article: 'un',
    category: 'production',
    specialties: [
      "maraichage bio", "permaculture", "amap circuit court",
      "vente aux restaurants gastronomiques", "vente directe ferme",
      "panier hebdomadaire abonnement", "marche de producteurs",
    ],
  },
  {
    profession: 'eleveur',
    professionLabel: 'Éleveur',
    article: 'un',
    category: 'production',
    specialties: [
      "bovin viande", "bovin lait fromage", "porcin plein air",
      "ovin agneau de pre", "volaille label rouge", "volaille bio",
      "elevage caprin fromage fermier", "vente directe a la ferme",
    ],
  },
  {
    profession: 'apiculteur',
    professionLabel: 'Apiculteur',
    article: 'un',
    category: 'production',
    specialties: [
      "miel mono-floral", "miel bio", "gelee royale francaise",
      "pollen frais", "propolis", "abeilles d'elevage", "vente directe rucher",
    ],
  },
  {
    profession: 'pisciculteur',
    professionLabel: 'Pisciculteur',
    article: 'un',
    category: 'production',
    specialties: [
      "truite fario", "saumon fume artisanal", "esturgeon caviar francais",
      "vente directe ferme aquacole", "vente aux restaurants",
    ],
  },
  {
    profession: 'brasseur artisanal',
    professionLabel: 'Brasseur Artisanal',
    article: 'un',
    category: 'production',
    specialties: [
      "biere ipa", "biere stout", "biere acide sour", "biere blanche",
      "biere de garde", "biere bio", "vente directe brasserie",
      "vente aux cafes bars", "evenementiel et atelier",
    ],
  },
  {
    profession: 'distillateur',
    professionLabel: 'Distillateur',
    article: 'un',
    category: 'production',
    specialties: [
      "whisky francais", "gin botanique", "rhum agricole",
      "calvados aoc", "armagnac vieilli", "spiritueux bio",
    ],
  },
  {
    profession: 'fabricant',
    professionLabel: 'Fabricant',
    article: 'un',
    category: 'production',
    specialties: [
      "meuble sur mesure bois", "luminaire design francais",
      "ceramique artisanale", "verrerie d'art", "maroquinerie cuir tannage vegetal",
      "bijou orfevre", "horlogerie made in france", "instrument de musique luthier",
      "cosmetique bio fabrique en france", "savon saponifie a froid",
    ],
  },

  // ─── TRANSPORT (~50 niches) ──────────────────────────────────────────
  {
    profession: 'transporteur',
    professionLabel: 'Transporteur',
    article: 'un',
    category: 'transport',
    specialties: [
      "messagerie express b2b", "fret palette national", "lot complet international",
      "frigorifique grand froid", "transport adr matieres dangereuses",
      "transport exceptionnel convoi", "transport d'oeuvres d'art",
      "transport pharmaceutique", "transport e-commerce dernier kilometre",
    ],
  },
  {
    profession: 'demenageur',
    professionLabel: 'Déménageur',
    article: 'un',
    category: 'transport',
    specialties: [
      "demenagement particulier", "demenagement entreprise tertiaire",
      "demenagement international", "garde-meuble", "demenagement oeuvres d'art",
      "demenagement piano",
    ],
  },
  {
    profession: 'vtc chauffeur',
    professionLabel: 'Chauffeur VTC',
    article: 'un',
    category: 'transport',
    specialties: [
      "transfert aeroport", "mise a disposition heure", "evenementiel mariage",
      "chauffeur prive entreprise", "voiture executive berline premium",
      "van luxe groupe",
    ],
  },
  {
    profession: 'taxi conventionne',
    professionLabel: 'Taxi Conventionné',
    article: 'un',
    category: 'transport',
    specialties: [
      "transport medical assis", "dialyse chimiotherapie",
      "transport longue distance assurance", "transport scolaire handicap",
    ],
  },

  // ─── TOURISME (~80 niches) ───────────────────────────────────────────
  {
    profession: 'hotel',
    professionLabel: 'Hôtel',
    article: 'un',
    category: 'tourisme',
    specialties: [
      "boutique-hotel design", "hotel 5 etoiles", "hotel spa relais chateaux",
      "hotel business affaires", "hotel rural authentique", "hotel familial",
      "hotel ecoresponsable", "hotel chateau", "hotel bord de mer",
      "hotel montagne", "hotel parisien intramuros", "hotel pet-friendly",
    ],
  },
  {
    profession: 'chambre d\'hotes',
    professionLabel: 'Chambre d\'Hôtes',
    article: 'une',
    category: 'tourisme',
    specialties: [
      "chambre d'hotes de charme", "chambre d'hotes 4 epis",
      "table d'hote gastronomique", "chambre d'hotes ecologique",
      "chambre d'hotes equestre", "chambre d'hotes vigneronne",
    ],
  },
  {
    profession: 'gite rural',
    professionLabel: 'Gîte Rural',
    article: 'un',
    category: 'tourisme',
    specialties: [
      "gite 4 a 6 personnes", "gite grande capacite 10 personnes",
      "gite avec piscine", "gite labellise gites de france",
      "gite ecotourisme", "gite a la ferme",
    ],
  },
  {
    profession: 'camping',
    professionLabel: 'Camping',
    article: 'un',
    category: 'tourisme',
    specialties: [
      "camping 5 etoiles parc aquatique", "camping nature ecologique",
      "camping bord de mer", "camping montagne", "camping village club",
      "camping naturiste",
    ],
  },
  {
    profession: 'agence de voyage',
    professionLabel: 'Agence de Voyage',
    article: 'une',
    category: 'tourisme',
    specialties: [
      "voyage sur mesure", "voyage luxe", "voyage aventure trek",
      "voyage culturel", "voyage croisiere expedition", "voyage gastronomique",
      "voyage de noces", "voyage senior", "voyage groupe",
      "voyage scolaire", "voyage entreprise incentive", "voyage sportif",
    ],
  },
  {
    profession: 'office de tourisme',
    professionLabel: 'Office de Tourisme',
    article: 'un',
    category: 'tourisme',
    specialties: [
      "destination littoral", "destination montagne", "destination rurale",
      "ville d'art et d'histoire", "metropole evenementiel",
      "tourisme d'affaires mice",
    ],
  },
  {
    profession: 'guide touristique',
    professionLabel: 'Guide Touristique',
    article: 'un',
    category: 'tourisme',
    specialties: [
      "visite guidee a pied", "visite gastronomique food tour",
      "visite oenologique vignoble", "visite culturelle museum",
      "visite street art", "visite insolite ghosts", "visite en anglais",
      "visite scolaire pedagogique",
    ],
  },

  // ─── TECH / IT (~80 niches) ──────────────────────────────────────────
  {
    profession: 'editeur saas',
    professionLabel: 'Éditeur SaaS',
    article: 'un',
    category: 'tech',
    specialties: [
      "saas rh paie", "saas crm pme", "saas marketing automation",
      "saas comptabilite tpe", "saas gestion de projet", "saas signature electronique",
      "saas facturation electronique", "saas conformite rgpd",
      "saas qhse industriel", "saas immobilier agence", "saas medical secrétariat",
    ],
  },
  {
    profession: 'agence devops',
    professionLabel: 'Agence DevOps',
    article: 'une',
    category: 'tech',
    specialties: [
      "kubernetes infra", "terraform iac", "ci cd github actions",
      "monitoring observability", "sre site reliability",
      "finops cloud cost", "migration aws", "migration azure",
      "migration gcp", "edge cloudflare",
    ],
  },
  {
    profession: 'agence cybersecurite',
    professionLabel: 'Agence Cybersécurité',
    article: 'une',
    category: 'tech',
    specialties: [
      "audit penetration pentest", "soc managed detection",
      "rgpd dpo externalise", "nis2 conformite", "sensibilisation phishing",
      "iso 27001 accompagnement", "cybersecurite ot industriel",
    ],
  },
  {
    profession: 'integrateur erp',
    professionLabel: 'Intégrateur ERP',
    article: 'un',
    category: 'tech',
    specialties: [
      "sap s4hana", "sage 100", "cegid pme", "odoo open source",
      "microsoft dynamics 365", "netsuite international",
    ],
  },
  {
    profession: 'integrateur crm',
    professionLabel: 'Intégrateur CRM',
    article: 'un',
    category: 'tech',
    specialties: [
      "salesforce sales cloud", "salesforce service cloud", "hubspot",
      "microsoft dynamics 365 ce", "pipedrive sales pme", "zoho one tpe",
    ],
  },
  {
    profession: 'developpeur freelance',
    professionLabel: 'Développeur Freelance',
    article: 'un',
    category: 'tech',
    specialties: [
      "frontend react", "frontend vue nuxt", "fullstack node nextjs",
      "backend python django fastapi", "backend ruby rails",
      "backend java spring", "mobile react native", "mobile flutter",
      "mobile swift ios", "mobile kotlin android",
      "data engineer python spark", "ml engineer pytorch",
      "ia llm rag", "no-code bubble webflow",
    ],
  },

  // ─── FINANCE (~80 niches) ────────────────────────────────────────────
  {
    profession: 'cgp conseiller en gestion de patrimoine',
    professionLabel: 'Conseiller en Gestion de Patrimoine',
    article: 'un',
    category: 'finance',
    specialties: [
      "optimisation fiscale", "transmission patrimoine", "donation succession",
      "immobilier locatif lmnp", "immobilier scpi", "pinel et neuf",
      "girardin industriel om", "assurance vie luxembourgeoise",
      "per epargne retraite", "private equity non cote",
      "ifi defiscalisation", "expatries", "cession entreprise dirigeant",
    ],
  },
  {
    profession: 'courtier en credit',
    professionLabel: 'Courtier en Crédit',
    article: 'un',
    category: 'finance',
    specialties: [
      "credit immobilier resident principal", "credit immobilier investissement locatif",
      "rachat de credit regroupement", "credit professionnel tpe",
      "credit travaux", "pret in fine", "expatries credit france",
      "non-residents fiscaux",
    ],
  },
  {
    profession: 'courtier en assurance',
    professionLabel: 'Courtier en Assurance',
    article: 'un',
    category: 'finance',
    specialties: [
      "assurance pret immobilier", "assurance sante mutuelle", "mutuelle tns",
      "assurance auto sport luxe", "assurance habitation prestige",
      "assurance flotte entreprise", "responsabilite civile professionnelle",
      "assurance cyber pme", "assurance construction dommages-ouvrage",
    ],
  },
  {
    profession: 'family office',
    professionLabel: 'Family Office',
    article: 'un',
    category: 'finance',
    specialties: [
      "patrimoine entrepreneur cession", "patrimoine international expat",
      "philanthropie engagement", "investissement impact esg",
      "transmission generation y z", "art and assets passion",
    ],
  },
  {
    profession: 'fintech',
    professionLabel: 'Fintech',
    article: 'une',
    category: 'finance',
    specialties: [
      "neobanque pro tpe", "facturation b2b paiement", "crowdlending immobilier",
      "tokenisation actif numerique", "open banking dsp2 agregation",
      "kyc lcb-ft compliance", "tresorerie crypto entreprise",
    ],
  },

  // ─── SPORT / LOISIRS (~60 niches) ────────────────────────────────────
  {
    profession: 'club de sport',
    professionLabel: 'Club de Sport',
    article: 'un',
    category: 'coach',
    specialties: [
      "salle de fitness premium", "crossfit box", "yoga vinyasa",
      "yoga ashtanga", "pilates reformer", "boxe anglaise",
      "boxe thai muay thai", "mma arts martiaux mixtes", "danse contemporaine",
      "danse classique", "danse hip-hop", "escalade salle bloc",
      "tennis indoor", "padel club", "natation aquagym",
      "rugby club amateur", "football club amateur",
    ],
  },
  {
    profession: 'professeur de yoga',
    professionLabel: 'Professeur de Yoga',
    article: 'un',
    category: 'coach',
    specialties: [
      "hatha yoga doux", "vinyasa flow", "ashtanga avance",
      "yin yoga restorative", "yoga prenatal", "yoga enfant",
      "yoga senior", "yoga en entreprise", "yoga en ligne visio",
    ],
  },
  {
    profession: 'professeur de musique',
    professionLabel: 'Professeur de Musique',
    article: 'un',
    category: 'formation',
    specialties: [
      "cours piano a domicile", "cours guitare a domicile",
      "cours de chant pop", "cours de chant lyrique", "cours violon enfant",
      "cours saxophone jazz", "cours batterie", "preparation conservatoire",
    ],
  },

  // ─── ANIMAUX (~50 niches) ────────────────────────────────────────────
  {
    profession: 'veterinaire',
    professionLabel: 'Vétérinaire',
    article: 'un',
    category: 'medical',
    specialties: [
      "veterinaire canin felin", "veterinaire nac nouveaux animaux compagnie",
      "veterinaire equin", "veterinaire rural elevage", "veterinaire urgence 24h",
      "dermatologie veterinaire", "cardiologie veterinaire", "ophtalmologie veterinaire",
      "chirurgie orthopedique animale", "comportementaliste",
      "oncologie veterinaire", "veterinaire homeopathe",
    ],
  },
  {
    profession: 'toiletteur',
    professionLabel: 'Toiletteur Canin',
    article: 'un',
    category: 'beaute',
    specialties: [
      "toilettage chien petite race", "toilettage chien grande race",
      "toilettage chat", "spa canin", "toiletteur a domicile",
      "salon ecologique sans produit chimique",
    ],
  },
  {
    profession: 'educateur canin',
    professionLabel: 'Éducateur Canin',
    article: 'un',
    category: 'coach',
    specialties: [
      "education chiot positive", "reeducation comportementale chien adulte",
      "education a domicile", "agility sportif", "obeissance avancee",
      "morsure et chien dangereux", "chien d'assistance",
    ],
  },
  {
    profession: 'pension pour animaux',
    professionLabel: 'Pension pour Animaux',
    article: 'une',
    category: 'tourisme',
    specialties: [
      "pension canine de luxe", "pension feline", "pension nac",
      "garde a domicile pet-sitter", "pension equine",
    ],
  },

  // ─── ÉVÉNEMENTIEL (~60 niches) ───────────────────────────────────────
  {
    profession: 'wedding planner',
    professionLabel: 'Wedding Planner',
    article: 'un',
    category: 'services_b2b',
    specialties: [
      "mariage chateau prestige", "mariage destination international",
      "mariage boheme champetre", "mariage minimaliste contemporain",
      "mariage indien", "mariage juif", "mariage musulman",
      "mariage same sex", "elopement intime",
    ],
  },
  {
    profession: 'photographe',
    professionLabel: 'Photographe',
    article: 'un',
    category: 'services_b2b',
    specialties: [
      "mariage", "naissance et nouveau-ne", "famille en exterieur",
      "grossesse maternite", "portrait corporate dirigeant", "portrait acteur model",
      "produit packshot e-commerce", "immobilier architecture",
      "culinaire restaurant", "evenementiel entreprise", "concert et live",
      "sport competition", "mode editorial", "luxe joaillerie",
      "automobile collection", "drone aerienne", "presse reportage",
    ],
  },
  {
    profession: 'videaste',
    professionLabel: 'Vidéaste',
    article: 'un',
    category: 'services_b2b',
    specialties: [
      "mariage cinematic", "film d'entreprise corporate", "interview dirigeant",
      "publicite tv et digital", "clip musical", "documentaire",
      "live streaming evenement", "drone professionnel",
      "motion design animation", "post-production montage",
    ],
  },
  {
    profession: 'dj evenementiel',
    professionLabel: 'DJ Événementiel',
    article: 'un',
    category: 'services_b2b',
    specialties: [
      "mariage", "soiree d'entreprise", "anniversaire prive",
      "bar mitsva bat mitsva", "soiree clubbing", "festival",
      "evenement luxe brand", "vin d'honneur cocktail",
    ],
  },
  {
    profession: 'organisateur d\'evenements',
    professionLabel: 'Organisateur d\'Événements',
    article: 'un',
    category: 'services_b2b',
    specialties: [
      "seminaire entreprise", "convention sales kickoff", "team building outdoor",
      "soiree gala caritative", "salon professionnel exposition",
      "lancement de produit", "conference et table ronde",
      "incentive voyage", "evenement digital hybride",
    ],
  },

  // ─── PARAMEDICAL EXTENSIONS ──────────────────────────────────────────
  {
    profession: 'ergotherapeute',
    professionLabel: 'Ergothérapeute',
    article: 'un',
    category: 'paramedical',
    specialties: [
      "enfant tdah dys", "enfant tsa autisme", "adulte neurologie avc",
      "adulte main et poignet post-op", "geriatrie chute domicile",
      "amenagement domicile handicap", "aide technique posture",
      "ehpad polyhandicap", "milieu professionnel rqth",
    ],
  },
  {
    profession: 'psychomotricien',
    professionLabel: 'Psychomotricien',
    article: 'un',
    category: 'paramedical',
    specialties: [
      "enfant tdah", "enfant dys dyspraxie", "enfant autisme",
      "adulte burn-out", "adulte trouble alimentaire", "geriatrie alzheimer",
      "preparation accouchement", "education psychomotrice nourrisson",
    ],
  },
  {
    profession: 'chiropracteur',
    professionLabel: 'Chiropracteur',
    article: 'un',
    category: 'paramedical',
    specialties: [
      "rachis lombaire", "rachis cervical", "sciatique cruralgie",
      "femme enceinte", "nourrisson bebe", "sportif performance",
      "geriatrie senior", "tms en entreprise",
    ],
  },
  {
    profession: 'naturopathe',
    professionLabel: 'Naturopathe',
    article: 'un',
    category: 'paramedical',
    specialties: [
      "troubles digestifs", "stress et sommeil", "fertilite et grossesse",
      "menopause hormones", "perte de poids", "immunite chronique",
      "preparation sportive", "accompagnement cancer",
    ],
  },
  {
    profession: 'hypnotherapeute',
    professionLabel: 'Hypnothérapeute',
    article: 'un',
    category: 'paramedical',
    specialties: [
      "arret du tabac", "perte de poids durable", "phobies",
      "trouble du sommeil", "stress et anxiete", "douleur chronique",
      "preparation accouchement", "preparation chirurgie",
      "hypnose ericksonienne", "nouvelle hypnose humaniste",
    ],
  },
  {
    profession: 'reflexologue',
    professionLabel: 'Réflexologue',
    article: 'un',
    category: 'paramedical',
    specialties: [
      "reflexologie plantaire", "reflexologie palmaire", "reflexologie faciale",
      "femme enceinte", "bebe et nourrisson", "stress entreprise",
      "accompagnement cancer", "menopause",
    ],
  },
  {
    profession: 'acupuncteur',
    professionLabel: 'Acupuncteur',
    article: 'un',
    category: 'paramedical',
    specialties: [
      "infertilite pma", "douleur chronique", "migraine cephalee",
      "addictions tabac alcool", "trouble du sommeil",
      "menopause bouffees chaleur", "auriculotherapie",
    ],
  },

  // ─── COMMERCE EXTENSIONS ─────────────────────────────────────────────
  {
    profession: 'magasin de sport',
    professionLabel: 'Magasin de Sport',
    article: 'un',
    category: 'commerce',
    specialties: [
      "running specialise", "trail outdoor", "cyclisme route",
      "vtt enduro", "ski alpin location", "snowboard freestyle",
      "escalade montagne", "surf et bodyboard", "sport collectif team",
      "yoga et pilates", "musculation crossfit", "natation",
    ],
  },
  {
    profession: 'magasin de musique',
    professionLabel: 'Magasin de Musique',
    article: 'un',
    category: 'commerce',
    specialties: [
      "guitare acoustique", "guitare electrique", "basse",
      "batterie acoustique", "piano numerique", "synthe analogique",
      "home studio mao", "instrument a vent", "luthier reparation",
    ],
  },
  {
    profession: 'magasin de hifi',
    professionLabel: 'Magasin Hi-Fi',
    article: 'un',
    category: 'commerce',
    specialties: [
      "hifi haut de gamme", "home cinema 5.1", "vinyle platine",
      "casque haute fidelite", "enceinte connectee multiroom",
      "installation domotique audio",
    ],
  },
  {
    profession: 'magasin informatique',
    professionLabel: 'Magasin Informatique',
    article: 'un',
    category: 'commerce',
    specialties: [
      "depannage pc mac", "vente pro entreprise", "pc gaming sur mesure",
      "mac vente reconditionne", "imprimante 3d", "drone professionnel",
      "videoprojecteur installation",
    ],
  },
  {
    profession: 'magasin de jouets',
    professionLabel: 'Magasin de Jouets',
    article: 'un',
    category: 'commerce',
    specialties: [
      "jeu de societe famille", "puzzle de collection", "jouet en bois",
      "jeu eveil 0-3 ans", "figurine de collection", "lego maquette",
      "modelisme ferroviaire",
    ],
  },
  {
    profession: 'animalerie',
    professionLabel: 'Animalerie',
    article: 'une',
    category: 'commerce',
    specialties: [
      "alimentation premium chien chat", "aquariophilie eau douce",
      "aquariophilie recifale", "rongeurs et lapins", "reptiles nac",
      "oiseaux exotiques", "produits bio naturels",
    ],
  },
  {
    profession: 'pressing',
    professionLabel: 'Pressing',
    article: 'un',
    category: 'commerce',
    specialties: [
      "nettoyage cuir et daim", "robe de mariee", "tapis et rideaux",
      "doudoune ski", "pressing ecologique sans perchlo",
      "livraison domicile entreprise", "retouche couture",
    ],
  },
  {
    profession: 'cordonnier',
    professionLabel: 'Cordonnier',
    article: 'un',
    category: 'commerce',
    specialties: [
      "cordonnerie luxe paris", "reparation sneakers",
      "patine sur cuir creation", "clefs et reproduction",
      "maroquinerie reparation", "talons aiguilles",
    ],
  },
  {
    profession: 'tailleur',
    professionLabel: 'Tailleur',
    article: 'un',
    category: 'commerce',
    specialties: [
      "costume sur mesure homme", "robe de mariee couture",
      "retouche grand luxe", "kimono japonais artisanal",
      "uniformes professionnels entreprise",
    ],
  },
  {
    profession: 'antiquaire',
    professionLabel: 'Antiquaire',
    article: 'un',
    category: 'commerce',
    specialties: [
      "mobilier xviiie", "mobilier art deco", "tableaux maitres anciens",
      "tableaux modernes", "art tribal africain", "art asiatique chine japon",
      "bijoux et orfevrerie", "horlogerie ancienne", "evaluation succession",
    ],
  },

  // ─── RESTAURATION EXTENSIONS ─────────────────────────────────────────
  {
    profession: 'creperie',
    professionLabel: 'Crêperie',
    article: 'une',
    category: 'restauration',
    specialties: [
      "creperie bretonne traditionnelle", "creperie bio sans gluten",
      "creperie vegan", "creperie a emporter", "creperie ambulante",
    ],
  },
  {
    profession: 'sandwicherie',
    professionLabel: 'Sandwicherie',
    article: 'une',
    category: 'restauration',
    specialties: [
      "sandwich gourmand premium", "salades sur mesure",
      "produits locaux et bio", "vegan et vegetarien", "livraison entreprise",
    ],
  },
  {
    profession: 'glacier',
    professionLabel: 'Glacier Artisanal',
    article: 'un',
    category: 'restauration',
    specialties: [
      "glace italienne gelato", "sorbet plein fruit", "glace vegan",
      "glace bio fermiere", "atelier degustation", "vente aux restaurants",
    ],
  },
  {
    profession: 'chocolatier',
    professionLabel: 'Chocolatier',
    article: 'un',
    category: 'restauration',
    specialties: [
      "bean to bar grand cru", "ganache fine artisanale",
      "praline et truffe noel paques", "chocolat bio equitable",
      "vente entreprise b2b", "atelier degustation",
    ],
  },
  {
    profession: 'torrefacteur',
    professionLabel: 'Torréfacteur',
    article: 'un',
    category: 'restauration',
    specialties: [
      "cafe de specialite micro-lot", "cafe bio equitable",
      "vente aux cafes restaurants", "abonnement domicile bureau",
      "atelier degustation",
    ],
  },
  {
    profession: 'dark kitchen',
    professionLabel: 'Dark Kitchen',
    article: 'une',
    category: 'restauration',
    specialties: [
      "burger gourmet livraison", "poke bowl healthy", "sushi premium",
      "pizza napolitaine livraison", "cuisine du monde virtuelle",
      "multi-marques cloud kitchen",
    ],
  },

  // ─── FINANCE EXTENSIONS ──────────────────────────────────────────────
  {
    profession: 'expert en patrimoine',
    professionLabel: 'Expert en Patrimoine',
    article: 'un',
    category: 'finance',
    specialties: [
      "audit patrimoine global", "transmission entreprise familiale",
      "audit retraite", "audit assurance prevoyance", "succession internationale",
      "structuration holding pacte dutreil", "donation cession titres",
    ],
  },
  {
    profession: 'gestionnaire d\'actifs',
    professionLabel: 'Gestionnaire d\'Actifs',
    article: 'un',
    category: 'finance',
    specialties: [
      "obligations corporate", "actions europeennes value", "actions emergentes",
      "private equity venture", "infrastructure", "immobilier scpi opci",
      "fonds esg article 9", "fonds thematique climat",
    ],
  },
  {
    profession: 'leveur de fonds',
    professionLabel: 'Levée de Fonds',
    article: 'un',
    category: 'finance',
    specialties: [
      "seed pre-seed startup", "serie a", "serie b growth", "obligations convertibles",
      "venture debt", "secondaire fondateurs", "leveraged buyout pme",
    ],
  },
  {
    profession: 'crowdfunding',
    professionLabel: 'Plateforme Crowdfunding',
    article: 'une',
    category: 'finance',
    specialties: [
      "crowdlending immobilier", "crowdequity startup", "don associations",
      "preachat produit innovation", "minibon green energy", "royalties artistes",
    ],
  },

  // ─── ARCHITECTURE EXTENSIONS ─────────────────────────────────────────
  {
    profession: 'maitre d\'oeuvre',
    professionLabel: 'Maître d\'Œuvre',
    article: 'un',
    category: 'architecture',
    specialties: [
      "construction maison individuelle", "renovation maison ancienne",
      "extension veranda", "renovation appartement", "construction batiment industriel",
      "renovation copropriete", "renovation tertiaire bureau",
    ],
  },
  {
    profession: 'decorateur d\'interieur',
    professionLabel: 'Décorateur d\'Intérieur',
    article: 'un',
    category: 'architecture',
    specialties: [
      "decoration appartement haussmannien", "decoration maison contemporaine",
      "decoration boutique retail", "decoration hotel hospitality",
      "decoration restaurant", "home staging pour vente",
      "decoration evenementielle",
    ],
  },
  {
    profession: 'space planner',
    professionLabel: 'Space Planner',
    article: 'un',
    category: 'architecture',
    specialties: [
      "open space tertiaire", "flex office hybride", "espace coworking",
      "espace collaboratif startup", "amenagement laboratoire r&d",
      "amenagement showroom",
    ],
  },
  {
    profession: 'designer industriel',
    professionLabel: 'Designer Industriel',
    article: 'un',
    category: 'architecture',
    specialties: [
      "design mobilier contemporain", "design luminaire", "design objet usage",
      "design packaging premium", "design produit electronique",
      "design medical et sante",
    ],
  },

  // ─── TRANSPORT EXTENSIONS ────────────────────────────────────────────
  {
    profession: 'societe de coursier',
    professionLabel: 'Société de Coursiers',
    article: 'une',
    category: 'transport',
    specialties: [
      "course urgente velo", "course medicale pharmacie",
      "course juridique tribunal", "course evenementielle dernier kilometre",
      "logistique restaurants",
    ],
  },
  {
    profession: 'location de voiture',
    professionLabel: 'Location de Voiture',
    article: 'une',
    category: 'transport',
    specialties: [
      "voiture longue duree pme", "vehicule utilitaire artisan",
      "voiture luxe prestige", "voiture electrique flotte",
      "voiture mariage classic", "location entre particuliers managed",
    ],
  },
  {
    profession: 'location de vehicule',
    professionLabel: 'Location de Véhicule',
    article: 'une',
    category: 'transport',
    specialties: [
      "camping-car location", "van amenage roadtrip",
      "scooter electrique mobilite", "velo electrique vae",
      "remorque benne particulier",
    ],
  },
  {
    profession: 'auto-entrepreneur livraison',
    professionLabel: 'Livreur Indépendant',
    article: 'un',
    category: 'transport',
    specialties: [
      "course express b2b", "livraison repas restaurant local",
      "transport messagerie inter-entreprises",
    ],
  },

  // ─── TECH EXTENSIONS ─────────────────────────────────────────────────
  {
    profession: 'agence web',
    professionLabel: 'Agence Web',
    article: 'une',
    category: 'tech',
    specialties: [
      "wordpress sur mesure", "shopify e-commerce",
      "headless contentful sanity", "webflow no-code", "framer marketing",
      "vitrine pme tpe", "site institutionnel grand groupe",
      "intranet et extranet", "applicatif metier sur mesure",
    ],
  },
  {
    profession: 'agence mobile',
    professionLabel: 'Agence Mobile',
    article: 'une',
    category: 'tech',
    specialties: [
      "app native ios swift", "app native android kotlin",
      "app cross-platform react native", "app cross-platform flutter",
      "app pwa progressive", "app interne entreprise mdm",
    ],
  },
  {
    profession: 'consultant ia',
    professionLabel: 'Consultant IA',
    article: 'un',
    category: 'tech',
    specialties: [
      "ia generative llm", "rag base de connaissances",
      "agent ia metier", "vision par ordinateur", "nlp documentaire",
      "predictive maintenance industrie", "scoring credit risque",
      "personnalisation marketing", "automatisation back-office",
    ],
  },
  {
    profession: 'data scientist',
    professionLabel: 'Data Scientist',
    article: 'un',
    category: 'tech',
    specialties: [
      "ml supervision predictive", "deep learning vision",
      "nlp gpt fine-tuning", "moteur de recommandation",
      "scoring credit churn", "computer vision industrie qualite",
      "anomalie detection cybersecurite", "time series forecasting",
    ],
  },

  // ─── SERVICES B2B EXTENSIONS ─────────────────────────────────────────
  {
    profession: 'cabinet d\'avocats fiscalistes',
    professionLabel: 'Cabinet d\'Avocats Fiscalistes',
    article: 'un',
    category: 'services_b2b',
    specialties: [
      "fiscalite immobiliere", "fiscalite internationale", "tva intra-communautaire",
      "is integration fiscale", "transmission entreprise donation",
      "contentieux fiscal verification", "prix de transfert",
    ],
  },
  {
    profession: 'cabinet d\'audit',
    professionLabel: 'Cabinet d\'Audit',
    article: 'un',
    category: 'services_b2b',
    specialties: [
      "audit legal cac", "audit financier acquisition",
      "audit interne organisation", "audit operationnel processus",
      "audit it si", "audit cybersecurite",
      "audit social qvct", "audit environnemental rse",
    ],
  },
  {
    profession: 'cabinet conseil strategie',
    professionLabel: 'Cabinet Conseil Stratégie',
    article: 'un',
    category: 'services_b2b',
    specialties: [
      "strategie corporate", "strategie business unit", "go-to-market",
      "due diligence m&a", "transformation digitale", "refonte operating model",
      "cost reduction", "merger integration",
    ],
  },
  {
    profession: 'agence brand content',
    professionLabel: 'Agence Brand Content',
    article: 'une',
    category: 'services_b2b',
    specialties: [
      "strategie editoriale", "production video format court",
      "podcast brand", "storytelling marque corporate",
      "rh marque employeur", "rse engagement",
    ],
  },
  {
    profession: 'agence influence',
    professionLabel: 'Agence d\'Influence',
    article: 'une',
    category: 'services_b2b',
    specialties: [
      "macro-influenceurs", "micro-influenceurs niche",
      "tiktok creators gen z", "instagram lifestyle", "youtube long format",
      "linkedin b2b leaders", "twitch gaming esport",
    ],
  },

  // ─── MEDICAL EXTENSIONS ──────────────────────────────────────────────
  {
    profession: 'medecin esthetique',
    professionLabel: 'Médecin Esthétique',
    article: 'un',
    category: 'medical',
    specialties: [
      "acide hyaluronique", "toxine botulique", "peelings chimiques",
      "laser pigmentaire", "epilation laser definitive",
      "mesotherapie visage", "fils tenseurs", "rajeunissement plasma",
      "cryolipolyse minceur", "radiofrequence raffermissement",
    ],
  },
  {
    profession: 'centre de radiologie',
    professionLabel: 'Centre de Radiologie',
    article: 'un',
    category: 'medical',
    specialties: [
      "irm 1.5t", "irm 3t imagerie avancee", "scanner low dose",
      "mammographie depistage", "echographie de la femme",
      "radiologie pediatrique", "imagerie sportive musculo-squelettique",
      "imagerie interventionnelle",
    ],
  },
  {
    profession: 'laboratoire d\'analyses',
    professionLabel: 'Laboratoire d\'Analyses Médicales',
    article: 'un',
    category: 'medical',
    specialties: [
      "biologie courante prescription", "preleveur a domicile",
      "biologie de la fertilite pma", "pcr covid grippe",
      "allergologie panel", "diabetologie hba1c", "controle anti-doping sport",
    ],
  },
  {
    profession: 'centre dentaire',
    professionLabel: 'Centre Dentaire',
    article: 'un',
    category: 'medical',
    specialties: [
      "implantologie all-on-4", "esthetique smile design",
      "orthodontie invisible align", "soins du sport mma",
      "ronflement et apnee gouttiere", "phobie dentaire sedation",
    ],
  },

  // ─── JURIDIQUE EXTENSIONS ────────────────────────────────────────────
  {
    profession: 'avocat fiscaliste',
    professionLabel: 'Avocat Fiscaliste',
    article: 'un',
    category: 'juridique',
    specialties: [
      "particulier ifi", "particulier expatriation", "professionnel ts holding",
      "professionnel m&a", "contentieux verification comptable",
      "redressement urssaf", "tva intra-eu", "ruling rescrit fiscal",
    ],
  },
  {
    profession: 'avocat international',
    professionLabel: 'Avocat International',
    article: 'un',
    category: 'juridique',
    specialties: [
      "arbitrage cci", "contentieux international commercial",
      "implantation a l'etranger", "exequatur jugement",
      "droit americain compliance fcpa", "droit chinois investissement",
    ],
  },
  {
    profession: 'mediateur',
    professionLabel: 'Médiateur',
    article: 'un',
    category: 'juridique',
    specialties: [
      "mediation familiale", "mediation entreprise b2b",
      "mediation copropriete", "mediation consommation",
      "mediation travail rps", "mediation succession",
    ],
  },
  {
    profession: 'cabinet de conformite',
    professionLabel: 'Cabinet de Conformité',
    article: 'un',
    category: 'services_b2b',
    specialties: [
      "lcb-ft anti-blanchiment", "sanctions internationales ofac",
      "anticorruption sapin 2", "rgpd dpo", "duty of vigilance csrd",
      "code de conduite procedure d'alerte",
    ],
  },

  // ─── COACH EXTENSIONS ────────────────────────────────────────────────
  {
    profession: 'coach professionnel certifie',
    professionLabel: 'Coach Professionnel Certifié',
    article: 'un',
    category: 'coach',
    specialties: [
      "icf pcc accredite", "high performance team",
      "leadership transformationnel", "coaching co-developpement",
      "supervision de coachs", "coaching expat retour France",
      "coaching dirigeantes femmes",
    ],
  },
  {
    profession: 'consultant en transition de carriere',
    professionLabel: 'Consultant en Transition de Carrière',
    article: 'un',
    category: 'coach',
    specialties: [
      "reconversion 40 ans", "reconversion 50 ans pre-retraite",
      "outplacement cadres dirigeants", "bilan de competences cpf",
      "vae validation experience", "creation entreprise reconversion",
    ],
  },
  {
    profession: 'consultant mariage',
    professionLabel: 'Consultant Mariage',
    article: 'un',
    category: 'services_b2b',
    specialties: [
      "luxe destination wedding", "mariage urbain rooftop",
      "mariage intime elopement", "mariage multiculturel",
      "mariage same-sex inclusive",
    ],
  },

  // ─── BEAUTÉ EXTENSIONS ───────────────────────────────────────────────
  {
    profession: 'maquilleuse',
    professionLabel: 'Maquilleuse Professionnelle',
    article: 'une',
    category: 'beaute',
    specialties: [
      "mariage haute couture", "shooting mode editorial",
      "tv cinema effets speciaux", "evenementiel marque",
      "cours particuliers maquillage",
    ],
  },
  {
    profession: 'parfumeur',
    professionLabel: 'Parfumeur',
    article: 'un',
    category: 'beaute',
    specialties: [
      "parfum sur mesure haute parfumerie", "parfum d'interieur premium",
      "vente conseil niche", "atelier creation parfum",
    ],
  },
  {
    profession: 'centre amincissement',
    professionLabel: 'Centre Amincissement',
    article: 'un',
    category: 'beaute',
    specialties: [
      "cryolipolyse coolsculpting", "lipocavitation ultrasons",
      "radiofrequence corps", "presso-therapie drainage",
      "pack minceur global", "post-grossesse mum body",
    ],
  },

  // ─── TOURISME EXTENSIONS ─────────────────────────────────────────────
  {
    profession: 'agence reception',
    professionLabel: 'Agence de Réception',
    article: 'une',
    category: 'tourisme',
    specialties: [
      "incoming asia chine japon", "incoming usa premium",
      "incoming moyen-orient golfe", "luxe et haute gastronomie",
      "groupes seniors confort", "voyages d'etudes pme",
    ],
  },
  {
    profession: 'organisateur de seminaires',
    professionLabel: 'Organisateur de Séminaires',
    article: 'un',
    category: 'tourisme',
    specialties: [
      "seminaire vert outdoor", "seminaire chateau prestige",
      "seminaire mer voile", "seminaire montagne ski",
      "seminaire international destination", "team building escape game",
    ],
  },
  {
    profession: 'maison d\'hotes premium',
    professionLabel: 'Maison d\'Hôtes Premium',
    article: 'une',
    category: 'tourisme',
    specialties: [
      "demeure de charme historique", "maison d'hotes design contemporain",
      "maison d'hotes ecologique permaculture", "maison d'hotes ferme equestre",
      "maison d'hotes spa privatif",
    ],
  },

  // ─── PRODUCTION EXTENSIONS ───────────────────────────────────────────
  {
    profession: 'maraicher bio',
    professionLabel: 'Maraîcher Bio',
    article: 'un',
    category: 'production',
    specialties: [
      "permaculture micro-ferme", "amap hebdomadaire",
      "vente restaurants gastronomiques", "marche producteurs",
      "vente directe ferme cueillette",
    ],
  },
  {
    profession: 'producteur de spiritueux',
    professionLabel: 'Producteur de Spiritueux',
    article: 'un',
    category: 'production',
    specialties: [
      "absinthe artisanale", "vermouth maison", "amer cocktail bar",
      "vodka grain francais", "tequila mezcal import",
    ],
  },
  {
    profession: 'savonnerie artisanale',
    professionLabel: 'Savonnerie Artisanale',
    article: 'une',
    category: 'production',
    specialties: [
      "savon saponifie a froid sf", "savon bio sans huile de palme",
      "vente boutiques selection", "abonnement box cadeau", "marque blanche hotellerie",
    ],
  },
  {
    profession: 'createur de bijoux',
    professionLabel: 'Créateur de Bijoux',
    article: 'un',
    category: 'production',
    specialties: [
      "bijou or recycle ethique", "bijou pierre fine unique",
      "alliance sur mesure couple", "bijou personnalise gravure",
      "vente concept stores",
    ],
  },

  // ─── IMMOBILIER EXTENSIONS ───────────────────────────────────────────
  {
    profession: 'home stager',
    professionLabel: 'Home Stager',
    article: 'un',
    category: 'immobilier',
    specialties: [
      "home staging vente rapide", "home staging location courte duree airbnb",
      "home staging neuf promoteur", "home staging virtuel 3d",
      "depersonnalisation succession",
    ],
  },
  {
    profession: 'conciergerie airbnb',
    professionLabel: 'Conciergerie Airbnb',
    article: 'une',
    category: 'immobilier',
    specialties: [
      "gestion locative courte duree", "menage et linge hotelier",
      "check-in 24h-24", "optimisation pricing dynamique",
      "conciergerie luxe haut de gamme", "gestion multi-plateformes airbnb booking abritel",
    ],
  },
  {
    profession: 'gestionnaire de patrimoine immobilier',
    professionLabel: 'Gestionnaire de Patrimoine Immobilier',
    article: 'un',
    category: 'immobilier',
    specialties: [
      "sci familiale optimisation", "patrimoine bailleur professionnel",
      "structuration foncier agricole", "monument historique mh defiscalisation",
      "lmnp lmp regime fiscal", "rachat tontine viager",
    ],
  },

  // ─── FORMATION EXTENSIONS ────────────────────────────────────────────
  {
    profession: 'professeur particulier',
    professionLabel: 'Professeur Particulier',
    article: 'un',
    category: 'formation',
    specialties: [
      "mathematiques bac s", "physique chimie bac stl",
      "francais bac preparation", "philosophie bac general",
      "anglais collegial lycee", "espagnol",
      "preparation aux concours sciences-po", "preparation aux concours commerce hec",
      "preparation aux concours ingenieur prepa", "preparation au brevet",
      "soutien primaire ce1 ce2",
    ],
  },
  {
    profession: 'organisme de formation continue',
    professionLabel: 'Organisme de Formation Continue',
    article: 'un',
    category: 'formation',
    specialties: [
      "cybersecurite ssi", "rgpd dpo certifie",
      "developpement react nodejs", "cloud aws certification",
      "data analyst sql python", "ia generative chatgpt entreprise",
      "marketing digital cpf", "vente commerce cpf",
    ],
  },
  {
    profession: 'institut de formation linguistique',
    professionLabel: 'Institut de Formation Linguistique',
    article: 'un',
    category: 'formation',
    specialties: [
      "anglais business cpf", "anglais juridique avocat",
      "anglais medical praticien", "anglais aeronautique pilote",
      "fle francais expatries", "preparation toeic toefl ielts",
    ],
  },

  // ─── COMBLER VERS 2K (~120 niches additionnelles) ────────────────────
  {
    profession: 'architecte d\'interieur freelance',
    professionLabel: 'Architecte d\'Intérieur Freelance',
    article: 'un',
    category: 'architecture',
    specialties: [
      "studio parisien 30m2", "duplex contemporain", "loft industriel",
      "renovation chalet montagne", "villa bord de mer", "maison de campagne",
      "renovation hotel boutique", "renovation restaurant gastronomique",
      "boutique mode flagship", "scenographie evenementielle marque",
      "amenagement bureau tertiaire", "maison ecologique passive",
    ],
  },
  {
    profession: 'agence de design produit',
    professionLabel: 'Agence de Design Produit',
    article: 'une',
    category: 'architecture',
    specialties: [
      "design objet quotidien", "design appareils medicaux",
      "design mobilier urbain", "design accessoire mode",
      "design jouet enfant securite", "design appareil electromenager premium",
    ],
  },
  {
    profession: 'agent artistique',
    professionLabel: 'Agent Artistique',
    article: 'un',
    category: 'services_b2b',
    specialties: [
      "agent acteur cinema", "agent comedien doublage", "agent realisateur",
      "agent musicien classique", "agent artiste contemporain plasticien",
      "agent photographe mode", "agent illustrateur jeunesse",
    ],
  },
  {
    profession: 'agence de modeles',
    professionLabel: 'Agence de Mannequins',
    article: 'une',
    category: 'services_b2b',
    specialties: [
      "modeles haute couture", "modeles commercial publicite",
      "modeles enfants", "modeles seniors", "modeles inclusifs body positive",
      "modeles e-commerce",
    ],
  },
  {
    profession: 'maison d\'edition',
    professionLabel: 'Maison d\'Édition',
    article: 'une',
    category: 'services_b2b',
    specialties: [
      "litterature generale", "litterature jeunesse", "bd et roman graphique",
      "essai sciences humaines", "edition academique universitaire",
      "edition d'art beaux-livres", "edition numerique pure",
      "auto-edition accompagnement",
    ],
  },
  {
    profession: 'studio de design graphique',
    professionLabel: 'Studio de Design Graphique',
    article: 'un',
    category: 'services_b2b',
    specialties: [
      "identite visuelle startup", "rebranding pme",
      "packaging luxe spiritueux", "edition magazine print",
      "ui design app saas", "signaletique espace",
    ],
  },
  {
    profession: 'studio motion design',
    professionLabel: 'Studio Motion Design',
    article: 'un',
    category: 'services_b2b',
    specialties: [
      "explainer video saas", "animation reseaux sociaux marques",
      "habillage corporate film d'entreprise", "logo animation broadcast",
      "infographie animee data", "publicite digitale formats courts",
    ],
  },
  {
    profession: 'agence ux research',
    professionLabel: 'Agence UX Research',
    article: 'une',
    category: 'tech',
    specialties: [
      "test utilisateur qualitatif", "audit ergonomie heuristique",
      "panel a/b test quantitatif", "ux b2b saas",
      "ux b2c e-commerce", "ux mobile app",
    ],
  },
  {
    profession: 'agence service design',
    professionLabel: 'Agence Service Design',
    article: 'une',
    category: 'tech',
    specialties: [
      "parcours client banque assurance", "experience patient sante",
      "parcours digital service public", "experience employee onboarding",
      "service design retail",
    ],
  },
  {
    profession: 'cabinet conseil rse',
    professionLabel: 'Cabinet Conseil RSE',
    article: 'un',
    category: 'services_b2b',
    specialties: [
      "bilan carbone scope 1 2 3", "trajectoire bas-carbone sbti",
      "csrd reporting durabilite", "ecoconception produit acv",
      "engagement collaborateurs rse", "fournisseurs ethiques due diligence",
    ],
  },
  {
    profession: 'cabinet conseil donnees',
    professionLabel: 'Cabinet Conseil Données',
    article: 'un',
    category: 'services_b2b',
    specialties: [
      "strategie data gouvernance", "data quality master data",
      "data mesh organisation", "implementation cdp segment",
      "tracking ga4 server-side", "analytics produit mixpanel amplitude",
    ],
  },
  {
    profession: 'agence content marketing',
    professionLabel: 'Agence Content Marketing',
    article: 'une',
    category: 'services_b2b',
    specialties: [
      "blog seo b2b saas", "livre blanc lead gen",
      "newsletter editoriale", "linkedin ghostwriting dirigeants",
      "youtube long format thought leadership", "podcast b2b brand",
    ],
  },
  {
    profession: 'agence relations publiques',
    professionLabel: 'Agence Relations Publiques',
    article: 'une',
    category: 'services_b2b',
    specialties: [
      "rp tech startup", "rp luxe lifestyle", "rp food beverage",
      "rp culture spectacle", "rp politique institutionnel",
      "rp crise reputation",
    ],
  },
  {
    profession: 'cabinet d\'experts comptables',
    professionLabel: 'Cabinet d\'Experts-Comptables',
    article: 'un',
    category: 'services_b2b',
    specialties: [
      "tpe artisans commercants", "professions liberales libre",
      "pharmacies independantes", "agences immobilieres",
      "professions medicales selarl", "experts judiciaires",
      "associations fondations", "scop scic", "groupes consolidation",
    ],
  },
  {
    profession: 'societe de conciergerie',
    professionLabel: 'Société de Conciergerie',
    article: 'une',
    category: 'services_b2b',
    specialties: [
      "conciergerie entreprise services", "conciergerie evenementielle premium",
      "conciergerie de luxe yacht jet", "conciergerie healthcare patients",
      "conciergerie residence senior",
    ],
  },
  {
    profession: 'agence de securite privee',
    professionLabel: 'Agence de Sécurité Privée',
    article: 'une',
    category: 'services_b2b',
    specialties: [
      "gardiennage entreprise tertiaire", "surveillance chantier btp",
      "evenementiel concert festival", "protection rapprochee vip",
      "telesurveillance pme commerces",
      "agent cynophile maitre-chien", "intervention alarme 24h-24",
    ],
  },
  {
    profession: 'societe de nettoyage',
    professionLabel: 'Société de Nettoyage',
    article: 'une',
    category: 'services_b2b',
    specialties: [
      "nettoyage bureaux entreprise", "nettoyage industriel agroalimentaire",
      "remise en etat fin de chantier", "nettoyage cristallisation marbre",
      "nettoyage vitres en hauteur", "nettoyage residence copro",
      "desinsectisation dératisation 3d",
    ],
  },
  {
    profession: 'controle technique',
    professionLabel: 'Contrôle Technique Automobile',
    article: 'un',
    category: 'commerce',
    specialties: [
      "vl voiture particuliere", "utilitaire pro", "moto deux-roues",
      "ct express sans rdv", "ct multimarques agreement",
    ],
  },
  {
    profession: 'concessionnaire automobile',
    professionLabel: 'Concessionnaire Automobile',
    article: 'un',
    category: 'commerce',
    specialties: [
      "vente vehicule neuf vn", "vente occasion vo", "vehicule electrique ve",
      "service apres-vente sav", "carrosserie peinture",
      "flottes entreprises", "vente collectionneurs prestige",
    ],
  },
  {
    profession: 'garage automobile',
    professionLabel: 'Garage Automobile',
    article: 'un',
    category: 'artisanat',
    specialties: [
      "mecanique generale toutes marques", "specialiste allemand bmw audi mercedes",
      "specialiste japonais toyota honda", "carrosserie peinture",
      "diagnostic electronique obd", "preparation sportive tuning",
      "vehicule de collection restauration",
    ],
  },
  {
    profession: 'centre de bien-etre',
    professionLabel: 'Centre de Bien-Être',
    article: 'un',
    category: 'beaute',
    specialties: [
      "massages du monde", "soin energetique reiki", "yoga meditation",
      "watsu en eau", "cabines flottaison sensory deprivation",
      "soin afro-cheveux specialisation",
    ],
  },
  {
    profession: 'centre laser',
    professionLabel: 'Centre Laser',
    article: 'un',
    category: 'beaute',
    specialties: [
      "epilation laser definitive", "detatouage laser",
      "anti-acne traitement", "pigmentaire melasma",
      "rajeunissement cutane",
    ],
  },
];

// ─── Génération ──────────────────────────────────────────────────────
const niches = [];
const slugSeen = new Set();
let hookIdx = 0;
const HOOKS = ['A', 'B', 'C', 'D'];

for (const prof of PROFESSIONS) {
  for (const specialty of prof.specialties) {
    const slug = slugify(`${prof.profession}-${specialty}`);
    if (slugSeen.has(slug)) continue;
    slugSeen.add(slug);
    const hookKey = HOOKS[hookIdx % HOOKS.length];
    hookIdx++;
    niches.push({
      slug,
      profession: prof.profession,
      professionLabel: prof.professionLabel,
      article: prof.article,
      specialty,
      specialtyLabel: specialty.charAt(0).toUpperCase() + specialty.slice(1),
      category: prof.category,
      hookKey,
    });
  }
}

console.log(`✓ Niches uniques générées : ${niches.length}`);
console.log(`  Répartition par catégorie :`);
const counts = {};
for (const n of niches) counts[n.category] = (counts[n.category] ?? 0) + 1;
for (const [cat, n] of Object.entries(counts).sort((a, b) => b[1] - a[1])) {
  console.log(`    ${cat.padEnd(20)} ${n}`);
}

// ─── Émission du fichier TypeScript ──────────────────────────────────
const escape = (s) => s.replace(/\\/g, '\\\\').replace(/'/g, "\\'");

const header = `/**
 * Trinity Studio — Catalogue ${niches.length} pages hyper-niche (profession × sous-spécialité).
 *
 * Fichier généré automatiquement par scripts/generate-niche-pages.mjs.
 * NE PAS MODIFIER À LA MAIN. Pour ajouter / modifier une niche, éditer le
 * générateur et relancer : npm run seo:niches
 *
 * URL pattern : /agence-web-pour-[slug]
 * Pages non listées dans le menu, crawlables via le sitemap.
 *
 * Catégories incluses :
${Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([c, n]) => ` *   - ${c.padEnd(15)} ${n} niches`).join('\n')}
 *
 * Chaque niche reçoit un \`hookKey\` (A|B|C|D) distribué en round-robin
 * pour fournir 4 variantes de meta description et 4 variantes d'intro :
 * pas de duplicate content détectable par Google.
 */

export type NicheCategory =
  | 'juridique'
  | 'medical'
  | 'paramedical'
  | 'artisanat'
  | 'commerce'
  | 'restauration'
  | 'services_b2b'
  | 'coach'
  | 'beaute'
  | 'formation'
  | 'immobilier'
  | 'architecture'
  | 'production'
  | 'transport'
  | 'tourisme'
  | 'tech'
  | 'finance';

export type NicheHookKey = 'A' | 'B' | 'C' | 'D';

export interface SeoNiche {
  /** slug URL : ex \`avocat-droit-famille\` ; URL finale : /agence-web-pour-[slug] */
  slug: string;
  /** Profession en minuscule sans article (ex: 'avocat') */
  profession: string;
  /** Profession capitalisée (ex: 'Avocat') */
  professionLabel: string;
  /** Article (un|une) — pour la grammaire de génération */
  article: 'un' | 'une';
  /** Sous-spécialité en minuscule (ex: 'droit de la famille') */
  specialty: string;
  /** Sous-spécialité capitalisée (ex: 'Droit de la famille') */
  specialtyLabel: string;
  /** Catégorie — détermine les templates pain points / use cases */
  category: NicheCategory;
  /** Variante hookKey pour diversifier intro et meta (A|B|C|D) */
  hookKey: NicheHookKey;
}

export const SEO_NICHES: SeoNiche[] = [
`;

const entries = niches
  .map(
    (n) =>
      `  { slug: '${escape(n.slug)}', profession: '${escape(n.profession)}', professionLabel: '${escape(n.professionLabel)}', article: '${n.article}', specialty: '${escape(n.specialty)}', specialtyLabel: '${escape(n.specialtyLabel)}', category: '${n.category}', hookKey: '${n.hookKey}' },`,
  )
  .join('\n');

const footer = `
];

/** Index par slug pour lookup O(1) depuis les routes. */
export const SEO_NICHES_BY_SLUG: Record<string, SeoNiche> = Object.fromEntries(
  SEO_NICHES.map((n) => [n.slug, n]),
);

/** Nombre total de pages niche générées. */
export const SEO_NICHES_COUNT = SEO_NICHES.length;
`;

mkdirSync(dirname(OUTPUT), { recursive: true });
writeFileSync(OUTPUT, header + entries + footer, 'utf8');
console.log(`\n✓ Fichier écrit : ${OUTPUT}`);
console.log(`  Lignes : ${niches.length + 80} environ`);

// ─── Émission du fichier SLIM (slug + category) ──────────────────────────────
// PERF : App.tsx (routing) et nicheCityFit n'ont besoin que du slug + category.
// Importer le catalogue complet (seoNiches.ts ~512 Ko) les forçait dans le
// chunk principal chargé sur TOUTES les pages. Ce fichier slim (~10 Ko gz) les
// remplace ; `import type` ci-dessous est effacé au build → 0 dépendance runtime
// vers seoNiches.ts (qui ne charge plus que dans les chunks lazy des pages niche).
const SLIM_OUTPUT = join(ROOT, 'src/data/seoNicheSlugs.ts');
const slimHeader = `/**
 * Trinity Studio — Liste SLIM des niches (slug + category) — GÉNÉRÉ.
 * NE PAS MODIFIER À LA MAIN (généré par scripts/generate-niche-pages.mjs).
 *
 * Sert au routing (App.tsx) et au maillage (nicheCityFit) SANS embarquer le
 * catalogue complet (seoNiches.ts) dans le bundle principal. Le \`import type\`
 * est effacé à la compilation → aucune dépendance runtime vers seoNiches.ts.
 */
import type { NicheCategory } from './seoNiches';

export interface NicheSlug {
  slug: string;
  category: NicheCategory;
}

export const SEO_NICHE_SLUGS: NicheSlug[] = [
`;
const slimEntries = niches
  .map((n) => `  { slug: '${escape(n.slug)}', category: '${n.category}' },`)
  .join('\n');
const slimFooter = `\n];\n`;
writeFileSync(SLIM_OUTPUT, slimHeader + slimEntries + slimFooter, 'utf8');
console.log(`✓ Fichier slim écrit : ${SLIM_OUTPUT} (${niches.length} slugs)`);
