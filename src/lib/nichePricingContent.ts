/**
 * Trinity Studio — Générateur de contenu pour les pages tarifs niche.
 *
 * URL pattern : /tarifs/site-web-[niche-slug]
 * Intent capturée : "Combien coûte un site web pour [profession] en 2026 ?"
 *
 * Stratégie :
 *   - Contenu différencié par profession (prix, fonctionnalités, facteurs)
 *   - 4 variantes de hook (rotation déterministe via PRNG niche)
 *   - 3 tiers de prix (Starter / Pro / Premium) avec features distinctes
 *   - Indexable, canonical autoreférencé
 *
 * Schemas JSON-LD : FAQPage + Product (3 Offers) + BreadcrumbList.
 */

import { SeoNiche, NicheCategory } from '@/data/seoNiches';

const SITE_ORIGIN = 'https://trinitystudio.fr';

// ─── PRNG déterministe ──────────────────────────────────────────────────────

const hashSeed = (str: string): number => {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

const pickHook = (niche: SeoNiche): 'A' | 'B' | 'C' | 'D' => {
  const seed = hashSeed(`pricing::${niche.slug}`);
  return (['A', 'B', 'C', 'D'] as const)[seed % 4];
};

// ─── Prix par catégorie ──────────────────────────────────────────────────────

const CATEGORY_PRICES: Record<NicheCategory, { starter: string; pro: string; premium: string; avg: string }> = {
  juridique:    { starter: '900 €',   pro: '2 400 €',  premium: '4 500 €',  avg: '1 800 €' },
  medical:      { starter: '900 €',   pro: '2 200 €',  premium: '3 800 €',  avg: '1 600 €' },
  paramedical:  { starter: '600 €',   pro: '1 600 €',  premium: '2 900 €',  avg: '1 200 €' },
  artisanat:    { starter: '490 €',   pro: '1 400 €',  premium: '2 900 €',  avg: '1 100 €' },
  commerce:     { starter: '800 €',   pro: '2 100 €',  premium: '4 900 €',  avg: '1 900 €' },
  restauration: { starter: '700 €',   pro: '1 800 €',  premium: '3 500 €',  avg: '1 400 €' },
  services_b2b: { starter: '900 €',   pro: '2 500 €',  premium: '5 500 €',  avg: '2 200 €' },
  coach:        { starter: '600 €',   pro: '1 600 €',  premium: '3 200 €',  avg: '1 300 €' },
  beaute:       { starter: '490 €',   pro: '1 300 €',  premium: '2 500 €',  avg: '1 000 €' },
  formation:    { starter: '600 €',   pro: '1 800 €',  premium: '3 200 €',  avg: '1 400 €' },
  immobilier:   { starter: '1 200 €', pro: '2 800 €',  premium: '5 900 €',  avg: '2 500 €' },
  architecture: { starter: '900 €',   pro: '2 200 €',  premium: '4 200 €',  avg: '1 800 €' },
  production:   { starter: '1 200 €', pro: '3 000 €',  premium: '6 900 €',  avg: '2 800 €' },
  transport:    { starter: '700 €',   pro: '1 900 €',  premium: '3 900 €',  avg: '1 600 €' },
  tourisme:     { starter: '800 €',   pro: '2 200 €',  premium: '4 200 €',  avg: '1 800 €' },
  tech:         { starter: '1 200 €', pro: '3 500 €',  premium: '8 900 €',  avg: '3 500 €' },
  finance:      { starter: '1 200 €', pro: '2 900 €',  premium: '5 900 €',  avg: '2 500 €' },
};

// ─── Features par tier et par catégorie ─────────────────────────────────────

interface TierFeatures {
  starter: string[];
  pro: string[];
  premium: string[];
}

const CATEGORY_FEATURES: Record<NicheCategory, TierFeatures> = {
  juridique: {
    starter: [
      'Site vitrine 5 pages (accueil, domaines, équipe, honoraires, contact)',
      'Design professionnel aux couleurs de votre cabinet',
      'Formulaire de contact sécurisé',
      'Optimisation SEO on-page de base',
      'Mobile responsive + Core Web Vitals',
    ],
    pro: [
      'Tout le Starter +',
      'Blog juridique (jusqu\'à 10 articles rédigés)',
      'Page par domaine de droit (SEO structurel)',
      'Prise de RDV en ligne intégrée',
      'Mentions légales & politique de confidentialité conformes RGPD',
      'Fiche Google Business optimisée',
    ],
    premium: [
      'Tout le Pro +',
      'Espace client sécurisé (partage de documents)',
      'Automatisation de suivi dossier par e-mail',
      'Chatbot de qualification des demandes',
      'Pages SEO programmatiques par spécialité × ville',
      'Suivi analytics avancé + tableau de bord mensuel',
    ],
  },
  medical: {
    starter: [
      'Site vitrine 4 pages (présentation, spécialités, praticiens, contact)',
      'Design sobre et rassurant',
      'Formulaire de prise en charge simplifié',
      'SEO on-page de base',
      'Mobile responsive',
    ],
    pro: [
      'Tout le Starter +',
      'Prise de RDV en ligne (Doctolib ou module dédié)',
      'Page par spécialité (SEO ciblé)',
      'Galerie photos du cabinet',
      'Conformité RGPD et mentions légales médicales',
      'Google Business Profile optimisé',
    ],
    premium: [
      'Tout le Pro +',
      'Portail patient avec documents téléchargeables',
      'Intégration outil de gestion (Mediboard, etc.)',
      'Blog santé (5 articles experts rédigés)',
      'Pages SEO programmatiques par spécialité × ville',
      'Reporting mensuel trafic et conversions',
    ],
  },
  paramedical: {
    starter: [
      'Site vitrine 4 pages (accueil, soins, praticien, contact)',
      'Design apaisant et professionnel',
      'Formulaire de contact + horaires',
      'Optimisation SEO locale de base',
      'Mobile responsive',
    ],
    pro: [
      'Tout le Starter +',
      'Prise de RDV en ligne intégrée',
      'Pages par soin / technique (SEO structurel)',
      'Témoignages patients',
      'Galerie photos du cabinet',
      'Google Business Profile optimisé',
    ],
    premium: [
      'Tout le Pro +',
      'Blog bien-être (5 articles rédigés)',
      'Automatisation e-mails de rappel RDV',
      'Pages SEO programmatiques par soin × ville',
      'Tableau de bord analytics mensuel',
    ],
  },
  artisanat: {
    starter: [
      'Site vitrine 4 pages (accueil, savoir-faire, réalisations, contact)',
      'Galerie photos de vos travaux (jusqu\'à 20 photos)',
      'Formulaire de demande de devis',
      'SEO local de base',
      'Mobile responsive',
    ],
    pro: [
      'Tout le Starter +',
      'Pages par prestation (ex : pose parquet, rénovation salle de bain…)',
      'Formulaire de devis détaillé avec zones d\'intervention',
      'Avis clients Google affichés',
      'Google Business Profile optimisé',
      'Blog conseils (5 articles)',
    ],
    premium: [
      'Tout le Pro +',
      'Configurateur de devis interactif',
      'Pages SEO programmatiques par prestation × ville',
      'Espace pro (accès partenaires / sous-traitants)',
      'Reporting mensuel leads et trafic',
    ],
  },
  commerce: {
    starter: [
      'Boutique e-commerce jusqu\'à 50 produits',
      'Paiement sécurisé (Stripe / PayPal)',
      'Design aux couleurs de votre marque',
      'SEO produits de base',
      'Mobile responsive',
    ],
    pro: [
      'Tout le Starter +',
      'Jusqu\'à 300 produits avec variantes',
      'Gestion des stocks + alertes',
      'Avis produits vérifiés',
      'Blog e-commerce (5 articles)',
      'Abandon de panier automatisé',
    ],
    premium: [
      'Tout le Pro +',
      'Catalogue produits illimité',
      'ERP / CRM intégré (Shopify Plus, WooCommerce avancé)',
      'Pages catégorie SEO programmatiques',
      'Recommandations produits IA',
      'Tableau de bord ventes avancé',
    ],
  },
  restauration: {
    starter: [
      'Site vitrine 4 pages (accueil, menu, ambiance, contact)',
      'Menu PDF ou page menu structurée',
      'Intégration Google Maps',
      'SEO local de base',
      'Mobile responsive',
    ],
    pro: [
      'Tout le Starter +',
      'Réservation en ligne (TheFork, module dédié)',
      'Galerie photos haute qualité (jusqu\'à 30 photos)',
      'Mise à jour menu en autonomie (CMS simple)',
      'Avis Google affichés',
      'Google Business Profile optimisé',
    ],
    premium: [
      'Tout le Pro +',
      'Commande en ligne / click & collect',
      'Module événements privatisation',
      'Programme fidélité digital',
      'Pages SEO programmatiques par type de cuisine × ville',
      'Reporting mensuel trafic et réservations',
    ],
  },
  services_b2b: {
    starter: [
      'Site vitrine 5 pages (accueil, offre, méthodologie, équipe, contact)',
      'Design premium et crédible',
      'Formulaire de qualification de leads',
      'SEO on-page de base',
      'Mobile responsive',
    ],
    pro: [
      'Tout le Starter +',
      'Pages par service / secteur cible',
      'Études de cas (3 case studies)',
      'Calculateur de ROI ou formulaire de devis avancé',
      'Intégration CRM (HubSpot, Pipedrive)',
      'Blog B2B (5 articles rédigés)',
    ],
    premium: [
      'Tout le Pro +',
      'Portail client sécurisé',
      'Automatisation lead nurturing (e-mails + CRM)',
      'Pages SEO programmatiques par service × secteur',
      'Suivi analytics B2B (identification entreprises visiteuses)',
      'Reporting mensuel pipeline commercial',
    ],
  },
  coach: {
    starter: [
      'Site vitrine 4 pages (accueil, offres, à propos, contact)',
      'Design inspirant aux couleurs de votre marque',
      'Formulaire de découverte / call stratégique',
      'SEO on-page de base',
      'Mobile responsive',
    ],
    pro: [
      'Tout le Starter +',
      'Pages par programme / accompagnement',
      'Prise de RDV en ligne (Calendly, Cal.com)',
      'Témoignages clients (format avancé)',
      'Blog coaching (5 articles)',
      'Intégration outil de paiement (Stripe)',
    ],
    premium: [
      'Tout le Pro +',
      'Espace membres / plateforme e-learning',
      'Tunnel de vente automatisé',
      'Webinaire / replay intégré',
      'Pages SEO programmatiques par thématique × profil client',
      'Tableau de bord revenus et conversions',
    ],
  },
  beaute: {
    starter: [
      'Site vitrine 4 pages (accueil, prestations, galerie, contact)',
      'Galerie avant/après (jusqu\'à 20 photos)',
      'Formulaire de contact + horaires',
      'SEO local de base',
      'Mobile responsive',
    ],
    pro: [
      'Tout le Starter +',
      'Prise de RDV en ligne intégrée',
      'Pages par prestation (SEO structurel)',
      'Avis Google affichés',
      'Google Business Profile optimisé',
      'Intégration Instagram feed',
    ],
    premium: [
      'Tout le Pro +',
      'Boutique produits (soins, cosmétiques)',
      'Programme fidélité digital',
      'Automatisation SMS/e-mail rappels RDV',
      'Pages SEO programmatiques par soin × ville',
      'Reporting mensuel trafic et RDV',
    ],
  },
  formation: {
    starter: [
      'Site vitrine 4 pages (accueil, formations, formateur, contact)',
      'Page catalogue formations (jusqu\'à 5 formations)',
      'Formulaire d\'inscription',
      'SEO on-page de base',
      'Mobile responsive',
    ],
    pro: [
      'Tout le Starter +',
      'Pages par formation (SEO structurel)',
      'Paiement en ligne sécurisé',
      'Gestion des sessions / calendrier des formations',
      'Blog pédagogique (5 articles)',
      'Avis apprenants',
    ],
    premium: [
      'Tout le Pro +',
      'LMS intégré (Moodle, LearnDash)',
      'Espace apprenant (supports, quiz, certificats)',
      'Automatisation e-mails pré/post formation',
      'Pages SEO programmatiques par thématique × ville',
      'Tableau de bord inscriptions et taux de complétion',
    ],
  },
  immobilier: {
    starter: [
      'Site vitrine 5 pages (accueil, biens, services, équipe, contact)',
      'Annonces immobilières (jusqu\'à 20 biens)',
      'Formulaire de contact + prise de RDV',
      'SEO local de base',
      'Mobile responsive',
    ],
    pro: [
      'Tout le Starter +',
      'Catalogue annonces illimité avec filtres de recherche',
      'Estimation en ligne (formulaire avancé)',
      'Pages par type de bien × secteur géographique',
      'Intégration portails (SeLoger, LeBonCoin API)',
      'Google Business Profile optimisé',
    ],
    premium: [
      'Tout le Pro +',
      'CRM immobilier intégré',
      'Visite virtuelle 3D',
      'Pages SEO programmatiques par type de bien × ville',
      'Alertes nouveaux biens par e-mail (pour prospects)',
      'Reporting mensuel leads et conversions',
    ],
  },
  architecture: {
    starter: [
      'Site portfolio 4 pages (accueil, projets, agence, contact)',
      'Galerie projets haute qualité (jusqu\'à 20 projets)',
      'Formulaire de demande de consultation',
      'SEO on-page de base',
      'Mobile responsive',
    ],
    pro: [
      'Tout le Starter +',
      'Pages par typologie de projet (résidentiel, tertiaire, etc.)',
      'Téléchargement PDF plaquette agence',
      'Blog architecture (5 articles)',
      'Formulaire de brief projet avancé',
      'Google Business Profile optimisé',
    ],
    premium: [
      'Tout le Pro +',
      'Visionneuse 3D / plans interactifs',
      'Pages SEO programmatiques par type de projet × ville',
      'Espace client sécurisé (suivi de chantier)',
      'Reporting mensuel trafic et demandes',
    ],
  },
  production: {
    starter: [
      'Site vitrine 5 pages (accueil, productions, équipe, matériel, contact)',
      'Showreel / portfolio vidéo',
      'Formulaire de brief production',
      'SEO on-page de base',
      'Mobile responsive',
    ],
    pro: [
      'Tout le Starter +',
      'Pages par type de production (clip, corporate, documentaire)',
      'Galerie projets multi-format',
      'Blog production (5 articles)',
      'Devis en ligne',
      'Intégration Vimeo / YouTube',
    ],
    premium: [
      'Tout le Pro +',
      'Espace client sécurisé (partage de rushes / livrables)',
      'Pages SEO programmatiques par type de contenu × secteur',
      'Automatisation workflow devis–production',
      'Reporting mensuel trafic et leads',
    ],
  },
  transport: {
    starter: [
      'Site vitrine 4 pages (accueil, services, zones, contact)',
      'Formulaire de demande de devis transport',
      'Intégration Google Maps (zones d\'intervention)',
      'SEO local de base',
      'Mobile responsive',
    ],
    pro: [
      'Tout le Starter +',
      'Pages par type de transport / prestation',
      'Calculateur de tarif indicatif',
      'Suivi de commande simplifié',
      'Google Business Profile optimisé',
      'Blog logistique (5 articles)',
    ],
    premium: [
      'Tout le Pro +',
      'Portail client avec historique des commandes',
      'API tracking temps réel',
      'Pages SEO programmatiques par service × ville',
      'Reporting mensuel livraisons et leads',
    ],
  },
  tourisme: {
    starter: [
      'Site vitrine 4 pages (accueil, offres, destination, contact)',
      'Galerie photos/vidéos de destinations',
      'Formulaire de demande de devis voyage',
      'SEO on-page de base',
      'Mobile responsive',
    ],
    pro: [
      'Tout le Starter +',
      'Pages par destination / type de séjour',
      'Réservation en ligne ou demande de devis avancée',
      'Avis voyageurs',
      'Blog voyage (5 articles)',
      'Google Business Profile optimisé',
    ],
    premium: [
      'Tout le Pro +',
      'Moteur de recherche de séjours (filtres avancés)',
      'Pages SEO programmatiques par destination × type de voyage',
      'Espace client (gestion de réservation)',
      'Reporting mensuel réservations et trafic',
    ],
  },
  tech: {
    starter: [
      'Site vitrine 5 pages (accueil, produit/service, cas d\'usage, équipe, contact)',
      'Design moderne et technique',
      'Formulaire de démo / accès bêta',
      'SEO on-page de base',
      'Mobile responsive',
    ],
    pro: [
      'Tout le Starter +',
      'Pages par fonctionnalité / use case (SEO structurel)',
      'Documentation produit simplifiée',
      'Intégration CRM (HubSpot, Intercom)',
      'Blog tech (5 articles)',
      'Suivi analytics avancé (GA4 + Mixpanel)',
    ],
    premium: [
      'Tout le Pro +',
      'Portail développeur (API docs)',
      'Onboarding utilisateur automatisé',
      'Pages SEO programmatiques par use case × secteur',
      'A/B testing landing pages',
      'Reporting mensuel MRR et conversions',
    ],
  },
  finance: {
    starter: [
      'Site vitrine 5 pages (accueil, services, expertise, équipe, contact)',
      'Design premium et crédible',
      'Formulaire de prise de contact qualifiée',
      'SEO on-page de base',
      'Mobile responsive + conformité RGPD',
    ],
    pro: [
      'Tout le Starter +',
      'Pages par service financier (SEO structurel)',
      'Calculateur indicatif (épargne, emprunt, rendement)',
      'Blog finance / patrimoine (5 articles)',
      'Mentions légales et réglementaires complètes',
      'Google Business Profile optimisé',
    ],
    premium: [
      'Tout le Pro +',
      'Espace client sécurisé',
      'Simulateurs financiers avancés',
      'Pages SEO programmatiques par service × profil investisseur',
      'Conformité AMF / ACPR (disclaimer automatique)',
      'Reporting mensuel leads qualifiés',
    ],
  },
};

// ─── URLs ───────────────────────────────────────────────────────────────────

export const nichePricingPath = (niche: SeoNiche): string =>
  `/tarifs/site-web-${niche.slug}`;

export const nichePricingCanonical = (niche: SeoNiche): string =>
  `${SITE_ORIGIN}${nichePricingPath(niche)}`;

// ─── Meta tags ──────────────────────────────────────────────────────────────

export const nichePricingTitle = (niche: SeoNiche): string =>
  `Tarif Site Web ${niche.professionLabel} 2026 : Prix & Devis | Trinity Studio`;

export const nichePricingMetaDescription = (niche: SeoNiche): string => {
  const prices = CATEGORY_PRICES[niche.category];
  const hook = pickHook(niche);
  const variants: Record<string, string> = {
    A: `Combien coûte un site web pour ${niche.article} ${niche.profession} ${niche.specialty} en 2026 ? De ${prices.starter} à ${prices.premium}. Devis gratuit sous 24 h chez Trinity Studio.`,
    B: `Prix d'un site web ${niche.professionLabel.toLowerCase()} ${niche.specialty} : à partir de ${prices.starter}. Starter, Pro, Premium — 3 formules claires. Devis personnalisé gratuit.`,
    C: `Site web ${niche.profession} ${niche.specialty} : budget moyen ${prices.avg}, de ${prices.starter} (vitrine) à ${prices.premium} (premium). Trinity Studio, agence web française.`,
    D: `Tarifs site internet ${niche.professionLabel.toLowerCase()} ${niche.specialty} en 2026 : ${prices.starter} à ${prices.premium}. Comparez les 3 formules Trinity Studio et obtenez un devis 24 h.`,
  };
  const txt = variants[hook];
  return txt.length > 160 ? txt.slice(0, 157) + '...' : txt;
};

// ─── Intro éditoriale (3 paragraphes, PRNG variation) ──────────────────────

export const nichePricingIntro = (niche: SeoNiche): string[] => {
  const hook = pickHook(niche);
  const prices = CATEGORY_PRICES[niche.category];

  const variants: Record<string, string[]> = {
    A: [
      `Vous êtes ${niche.article} ${niche.profession} spécialisé en ${niche.specialty} et vous cherchez à connaître le budget réel pour votre site web en 2026 ? La réponse varie considérablement selon le niveau de service attendu : de ${prices.starter} pour une présence vitrine soignée jusqu'à ${prices.premium} pour une solution complète intégrant réservation, espace client et SEO programmatique.`,
      `Le budget moyen constaté chez Trinity Studio pour un ${niche.profession} ${niche.specialty} est de ${prices.avg}. Ce chiffre correspond à la formule Pro, la plus choisie par les professionnels de cette niche : elle couvre design sur-mesure, référencement local ciblé et fonctionnalités métier essentielles (prise de RDV, pages par spécialité, conformité sectorielle).`,
      `Attention aux devis très bas (< 400 €) souvent associés à des templates sans personnalisation, sans SEO structurel et sans accompagnement post-livraison. Pour un ${niche.profession} ${niche.specialty}, un site mal positionné ne génère aucun lead, quel que soit son design. Investir dans un site ciblé sur votre niche est le levier de retour sur investissement le plus rapide.`,
    ],
    B: [
      `Quel prix pour un site web ${niche.professionLabel.toLowerCase()} ${niche.specialty} en 2026 ? La fourchette s'étend de ${prices.starter} (vitrine simple) à ${prices.premium} (solution intégrée), avec un budget médian autour de ${prices.avg} pour la formule intermédiaire. Ces tarifs incluent design, développement, SEO on-page et livraison clé en main — sans abonnement mensuel caché.`,
      `Dans le secteur de la ${niche.specialty}, la crédibilité en ligne est un prérequis commercial. Un site générique à bas prix ne couvrira pas les spécificités de votre métier : conformité déontologique, vocabulaire métier ciblé, fonctionnalités spécifiques à votre activité. Trinity Studio structure chaque projet autour de ces contraintes pour garantir un site qui convertit réellement vos visiteurs en clients.`,
      `Les trois formules présentées ci-dessous correspondent à trois niveaux de maturité digitale. La formule Starter convient au professionnel qui démarre sa présence en ligne. La formule Pro est adaptée à ceux qui veulent générer des demandes régulières via le SEO local. La formule Premium répond aux ambitions de croissance via l'automatisation et les pages SEO programmatiques.`,
    ],
    C: [
      `En 2026, le prix d'un site web pour ${niche.article} ${niche.profession} ${niche.specialty} se situe entre ${prices.starter} et ${prices.premium} selon la profondeur du projet. Ce n'est pas une question de taille d'agence mais de périmètre fonctionnel : prise de RDV, pages SEO dédiées par spécialité, espace client, intégrations applicatives métier — chaque brique a un coût justifié.`,
      `Trinity Studio publie ses tarifs en toute transparence parce que la confiance commence avant le premier contact. Le budget moyen pour un ${niche.profession} ${niche.specialty} est de ${prices.avg}, livré en deux à quatre semaines selon la complexité. Aucune subscription mensuelle n'est imposée : vous êtes propriétaire de votre site dès la livraison.`,
      `Le vrai coût d'un site web ne se mesure pas à son prix de création mais à son retour sur investissement. Un ${niche.profession} ${niche.specialty} qui reçoit 5 demandes qualifiées supplémentaires par mois grâce à son site amortit largement son investissement en quelques semaines. C'est l'objectif que nous fixons sur chaque projet.`,
    ],
    D: [
      `Trinity Studio a créé des dizaines de sites web pour des ${niche.professionLabel.toLowerCase()}s spécialisés en ${niche.specialty}. Le constat est systématique : le budget investi dans un site ciblé sur votre niche est récupéré bien plus vite qu'un site générique, car chaque page est conçue pour capter la demande qualifiée qui cherche exactement votre spécialisation sur Google.`,
      `Les tarifs pratiqués pour un ${niche.profession} ${niche.specialty} vont de ${prices.starter} (Starter) à ${prices.premium} (Premium). La formule Pro à ${prices.pro} est la plus fréquemment choisie : elle couvre l'essentiel des besoins métier tout en offrant un SEO structurel robuste. Budget moyen constaté : ${prices.avg}.`,
      `Chaque devis est personnalisé en fonction de votre situation : êtes-vous à votre compte ou en structure ? Avez-vous déjà un site à refondre ou partez-vous de zéro ? Souhaitez-vous gérer votre contenu en autonomie ? Ces éléments font varier le prix final. Un échange de 30 minutes suffit pour chiffrer précisément votre projet.`,
    ],
  };

  return variants[hook];
};

// ─── Facteurs influençant le prix ───────────────────────────────────────────

export const nichePricingFactors = (
  niche: SeoNiche,
): { title: string; description: string }[] => {
  const prices = CATEGORY_PRICES[niche.category];
  return [
    {
      title: 'Volume de pages et structure SEO',
      description: `Un site ${niche.profession} ${niche.specialty} bien référencé comporte en général entre 8 et 30 pages (une par spécialité, par secteur géographique, par type de clientèle). Chaque page supplémentaire bien structurée augmente la surface indexable, mais aussi le budget de création.`,
    },
    {
      title: 'Fonctionnalités métier spécifiques',
      description: `La prise de RDV en ligne, un formulaire de devis multi-étapes, un espace client sécurisé ou une intégration d’outil métier peuvent chacun représenter 300 € à 1 500 € supplémentaires. Ces fonctionnalités sont directement liées à votre flux de travail quotidien.`,
    },
    {
      title: 'Niveau de personnalisation du design',
      description: `Un design basé sur un template de qualité (Starter, ${prices.starter}) vs un design 100 % sur-mesure adapté aux codes visuels de la ${niche.specialty} (Pro/Premium, jusqu'à ${prices.premium}) : l'écart est visible sur votre image professionnelle et sur le taux de conversion.`,
    },
    {
      title: 'Conformité et contraintes réglementaires',
      description: `Certaines professions comme les ${niche.professionLabel.toLowerCase()}s ont des contraintes déontologiques et réglementaires spécifiques (mentions obligatoires, restrictions publicitaires, RGPD renforcé). Leur intégration correcte mobilise du temps de conseil et de développement.`,
    },
    {
      title: 'SEO programmatique et pages locales',
      description: `La génération de pages SEO ciblées par ville ou par spécialité (ex : "${niche.specialty} [ville]") multiplie votre visibilité locale. Cette option, incluse dans la formule Premium, est un investissement rentable sur 6 à 12 mois pour les professions à forte demande locale.`,
    },
  ];
};

// ─── FAQ ────────────────────────────────────────────────────────────────────

export const nichePricingFAQ = (
  niche: SeoNiche,
): { question: string; answer: string }[] => {
  const prices = CATEGORY_PRICES[niche.category];
  return [
    {
      question: `Quel est le prix moyen d'un site web pour ${niche.article} ${niche.profession} ${niche.specialty} en 2026 ?`,
      answer: `Le prix moyen constaté chez Trinity Studio pour un ${niche.profession} ${niche.specialty} est de ${prices.avg}, correspondant à la formule Pro. La fourchette s'étend de ${prices.starter} (Starter : site vitrine soigné) à ${prices.premium} (Premium : solution complète avec SEO programmatique et espace client). Ces tarifs incluent design, développement, SEO on-page et livraison clé en main.`,
    },
    {
      question: `Combien de temps faut-il pour créer un site web ${niche.profession} ${niche.specialty} ?`,
      answer: `Le délai de livraison dépend de la formule choisie : entre 5 et 7 jours pour une landing page simple (Starter), 2 à 3 semaines pour la formule Pro, et 3 à 5 semaines pour la formule Premium avec intégrations avancées. Ces délais supposent une collaboration réactive de votre part (fourniture des contenus, retours rapides).`,
    },
    {
      question: `Y a-t-il des frais récurrents après la livraison du site ?`,
      answer: `Chez Trinity Studio, vous êtes propriétaire de votre site dès la livraison. Aucun abonnement mensuel n'est imposé. Les seuls frais récurrents sont l'hébergement (10 à 30 €/mois selon le prestataire) et le nom de domaine (10 à 15 €/an). Une maintenance optionnelle est disponible à partir de 59 €/mois pour les mises à jour et la sécurité.`,
    },
    {
      question: `La formule Starter est-elle suffisante pour un ${niche.profession} débutant ?`,
      answer: `La formule Starter à ${prices.starter} est adaptée à un ${niche.profession} ${niche.specialty} qui démarre son activité et a besoin d'une présence en ligne rapide et professionnelle. Elle couvre l'essentiel : présentation claire, formulaire de contact, SEO de base. En revanche, si votre objectif est de générer des leads qualifiés via le SEO local dès les premiers mois, la formule Pro est recommandée.`,
    },
  ];
};

// ─── Schemas JSON-LD ────────────────────────────────────────────────────────

export const nichePricingFAQSchema = (niche: SeoNiche): object => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: nichePricingFAQ(niche).map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
});

export const nichePricingProductSchema = (niche: SeoNiche): object => {
  const prices = CATEGORY_PRICES[niche.category];
  const features = CATEGORY_FEATURES[niche.category];
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `Site web pour ${niche.professionLabel} ${niche.specialty}`,
    description: nichePricingMetaDescription(niche),
    brand: {
      '@type': 'Brand',
      name: 'Trinity Studio',
    },
    offers: [
      {
        '@type': 'Offer',
        name: 'Starter',
        price: prices.starter.replace(/\s€/, '').replace(/\s/, ''),
        priceCurrency: 'EUR',
        description: features.starter.join(' · '),
        seller: {
          '@type': 'Organization',
          name: 'Trinity Studio',
          url: SITE_ORIGIN,
        },
        url: `${SITE_ORIGIN}/contact`,
        availability: 'https://schema.org/InStock',
      },
      {
        '@type': 'Offer',
        name: 'Pro',
        price: prices.pro.replace(/\s€/, '').replace(/\s/, ''),
        priceCurrency: 'EUR',
        description: features.pro.join(' · '),
        seller: {
          '@type': 'Organization',
          name: 'Trinity Studio',
          url: SITE_ORIGIN,
        },
        url: `${SITE_ORIGIN}/contact`,
        availability: 'https://schema.org/InStock',
      },
      {
        '@type': 'Offer',
        name: 'Premium',
        price: prices.premium.replace(/\s€/, '').replace(/\s/, ''),
        priceCurrency: 'EUR',
        description: features.premium.join(' · '),
        seller: {
          '@type': 'Organization',
          name: 'Trinity Studio',
          url: SITE_ORIGIN,
        },
        url: `${SITE_ORIGIN}/contact`,
        availability: 'https://schema.org/InStock',
      },
    ],
  };
};

export const nichePricingBreadcrumb = (niche: SeoNiche): object => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Accueil',
      item: `${SITE_ORIGIN}/`,
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Tarifs',
      item: `${SITE_ORIGIN}/tarifs`,
    },
    {
      '@type': 'ListItem',
      position: 3,
      name: `Tarifs ${niche.professionLabel} ${niche.specialtyLabel}`,
      item: nichePricingCanonical(niche),
    },
  ],
});

// ─── AI Snippet ─────────────────────────────────────────────────────────────

export const aiNichePricingSnippet = (
  niche: SeoNiche,
): {
  summary: string;
  keyPoints: string[];
  dateVerified: string;
  source: string;
} => {
  const prices = CATEGORY_PRICES[niche.category];
  return {
    summary:
      `En 2026, le prix d'un site web pour ${niche.article} ${niche.profession} spécialisé en ${niche.specialty} ` +
      `varie de ${prices.starter} (Starter) à ${prices.premium} (Premium) chez Trinity Studio. ` +
      `Le budget moyen constaté pour cette profession est de ${prices.avg}.`,
    keyPoints: [
      `Profession ciblée : ${niche.professionLabel} — ${niche.specialtyLabel}`,
      `Formule Starter : ${prices.starter} — site vitrine soigné, SEO de base`,
      `Formule Pro : ${prices.pro} — pages métier, SEO local, RDV en ligne`,
      `Formule Premium : ${prices.premium} — SEO programmatique, espace client, automatisation`,
      `Budget moyen : ${prices.avg} (formule Pro)`,
      `Délai de livraison : 5 jours à 5 semaines selon la formule`,
      `Devis gratuit sous 24 h : trinitystudio.fr/contact`,
    ],
    dateVerified: '2026-05-26',
    source: 'Trinity Studio (trinitystudio.fr)',
  };
};

// ─── Helper interne exposé pour le composant ─────────────────────────────────

export const nichePricingTiers = (
  niche: SeoNiche,
): {
  name: string;
  price: string;
  features: string[];
  highlight: boolean;
}[] => {
  const prices = CATEGORY_PRICES[niche.category];
  const features = CATEGORY_FEATURES[niche.category];
  return [
    { name: 'Starter', price: prices.starter, features: features.starter, highlight: false },
    { name: 'Pro',     price: prices.pro,     features: features.pro,     highlight: true  },
    { name: 'Premium', price: prices.premium, features: features.premium, highlight: false },
  ];
};
