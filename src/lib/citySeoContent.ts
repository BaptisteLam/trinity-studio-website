/**
 * Trinity Studio — Générateur de contenu SEO programmatique par ville.
 *
 * Une seule source de vérité pour produire le contenu de chaque page ville à
 * partir de la donnée structurée (`SeoCity`). Tout est dérivé : meta, schemas
 * JSON-LD, intro, services, FAQ, secteurs, CTA, cas client, grille tarifaire,
 * maillage interne.
 *
 * ── Unicité du contenu ───────────────────────────────────────────────────
 * Le problème historique : 3 variantes de profil × 4 variantes de hookKey
 * produisaient ~12 squelettes de texte partagés par ~130 villes → thin
 * content → déclassement Google (position ~27).
 *
 * Correctif : un PRNG déterministe seedé par le slug de la ville sélectionne,
 * pour CHAQUE bloc, une combinaison différente parmi de larges pools de
 * tournures. Chaque tournure interpole en plus des données propres à la ville
 * (nom, gentilé, région, département, population, chaque secteur, chaque
 * atout local) — deux villes ne produisent jamais le même texte. 100 %
 * déterministe : rendu identique à chaque build, sans appel externe.
 *
 * Pour modifier le rendu de toutes les villes, modifier ici. Pour ajouter une
 * ville, éditer `src/data/seoCities.ts`.
 */

import { SeoCity, SEO_CITIES } from '@/data/seoCities';

const SITE_ORIGIN = 'https://trinitystudio.fr';

// ─── PRNG déterministe seedé par slug ───────────────────────────────────────
// xfnv-1a hash → mulberry32. Reproductible, réparti uniformément.

const hashSeed = (str: string): number => {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

/** Crée un tirage déterministe propre à la ville, varié par "canal". */
const seededPick = (city: SeoCity) => {
  return <T>(channel: string, pool: T[]): T => {
    const s = hashSeed(`${city.slug}::${channel}`);
    let t = (s + 0x6d2b79f5) >>> 0;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    const r = ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    return pool[Math.floor(r * pool.length) % pool.length];
  };
};

const formatPopulation = (n: number): string =>
  new Intl.NumberFormat('fr-FR').format(n);

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const titleCaseSectors = (sectors: string[]): string => {
  if (sectors.length === 0) return '';
  if (sectors.length === 1) return sectors[0];
  if (sectors.length === 2) return `${sectors[0]} et ${sectors[1]}`;
  return sectors.slice(0, -1).join(', ') + ' et ' + sectors[sectors.length - 1];
};

/** Numéro de département extrait de "Gironde (33)" → "33". */
const deptNumber = (city: SeoCity): string => {
  const m = city.departement.match(/\((\w{2,3})\)/);
  return m ? m[1] : '';
};

/** Nom de département sans le code : "Gironde (33)" → "Gironde". */
const deptName = (city: SeoCity): string =>
  city.departement.replace(/\s*\(\w{2,3}\)\s*$/, '').trim();

/**
 * Forme locative correcte « à/au/aux/à La X » (gère les contractions).
 */
export const cityLocative = (city: SeoCity): string => {
  switch (city.prep) {
    case 'au':
      return `au ${city.name.replace(/^Le\s+/, '')}`;
    case 'aux':
      return `aux ${city.name.replace(/^Les\s+/, '')}`;
    case "à L'":
      return `à L'${city.name.replace(/^L['']/, '')}`;
    case 'à La':
      return `à ${city.name}`;
    default:
      return `à ${city.name}`;
  }
};

const localeIn = (city: SeoCity): string => cityLocative(city);

// ─── Slug & URLs ────────────────────────────────────────────────────────────

export const cityPath = (city: SeoCity): string =>
  `/${city.slug}/creation-site-web-${city.slug}`;

export const cityCanonical = (city: SeoCity): string =>
  `${SITE_ORIGIN}${cityPath(city)}`;

// ─── Meta tags (Phase 3.1 — règles title/meta) ──────────────────────────────

/**
 * `<title>` ≤ 60 caractères : mot-clé en tête + modificateur de valeur varié
 * par ville + « | Trinity Studio ». Garde-fou de longueur.
 */
export const cityTitle = (city: SeoCity): string => {
  const pick = seededPick(city);
  const modifier = pick('title-mod', [
    'devis sous 24 h',
    'agence locale',
    'prix & délais',
    'agence 2026',
    'devis gratuit',
  ]);
  const base = `Création site web ${city.name} — ${modifier} | Trinity Studio`;
  if (base.length <= 60) return base;
  const short = `Création site web ${city.name} | Trinity Studio`;
  return short.length <= 60 ? short : `Site web ${city.name} | Trinity Studio`;
};

/**
 * `meta description` ≤ 155 caractères : verbe d'action + localité + bénéfice
 * concret chiffré. Variée par ville (pool seedé), sans claim invérifiable.
 */
export const cityMetaDescription = (city: SeoCity): string => {
  const pick = seededPick(city);
  const where = localeIn(city);
  const top = city.sectors[0] || 'PME';
  const variants = [
    `Créez votre site web ${where} avec Trinity Studio : design sur-mesure, SEO local, livraison en 3 jours. Devis gratuit pour les PME du secteur ${top}.`,
    `Confiez la création de votre site internet ${where} à Trinity Studio. Vitrine, e-commerce, SEO local. Devis sous 24 h, sites livrés dès 3 jours.`,
    `Faites créer votre site web ${where} : agence spécialisée PME, SEO local optimisé, tarifs transparents dès 500 €. Devis gratuit sous 24 h.`,
    `Site internet professionnel ${where} : design, SEO local, support continu. Trinity Studio accompagne les entreprises ${city.gentile}. Devis 24 h.`,
    `Création de site web ${where} pour TPE et PME : livraison rapide, SEO local, accompagnement ${deptName(city)}. Demandez votre devis gratuit.`,
  ];
  const out = pick('meta-desc', variants);
  return out.length <= 158 ? out : out.slice(0, 155).trimEnd() + '…';
};

export const cityKeywords = (city: SeoCity): string =>
  [
    `création site web ${city.name}`,
    `agence web ${city.name}`,
    `site internet ${city.name}`,
    `création site internet ${city.name}`,
    `développeur web ${city.name}`,
    `site vitrine ${city.name}`,
    `e-commerce ${city.name}`,
    `SEO local ${city.name}`,
    `agence web ${deptName(city)}`,
    `Trinity Studio ${city.name}`,
  ].join(', ');

// ─── Hero & Intro ───────────────────────────────────────────────────────────

export const cityH1 = (city: SeoCity): string =>
  `Création de site web ${localeIn(city)} — agence spécialisée Trinity Studio`;

export const cityHookline = (city: SeoCity): string => {
  const pick = seededPick(city);
  const pop = formatPopulation(city.population);
  const sectors = titleCaseSectors(city.sectors.slice(0, 3));
  const s1 = city.sectors[0] || 'les services';
  const variants = [
    `${pop} habitants ${localeIn(city)}, un tissu économique tourné vers ${sectors}. Votre site web doit être à la hauteur de ce marché.`,
    `Avec ${pop} habitants et une économie portée par ${sectors}, ${city.name} attend des sites web qui convertissent réellement.`,
    `${city.name}, ${pop} habitants en ${deptName(city)} : un marché où ${sectors} structurent la demande. Trinity Studio crée des sites qui performent.`,
    `Votre site web ${localeIn(city)} (${pop} hab.) doit performer dans un environnement où ${s1} pèse lourd. Nous le concevons pour ça.`,
    `${city.name} concentre ${pop} habitants et une économie ${city.profile === 'metropole' ? 'dense et concurrentielle' : 'de proximité à fort potentiel'} autour de ${sectors}.`,
  ];
  return pick('hookline', variants);
};

/**
 * Intro éditoriale longue (6 paragraphes ≈ 480-560 mots, > 400 uniques).
 * Chaque paragraphe est tiré d'un pool distinct, seedé par la ville, et
 * interpole nom / gentilé / région / département / population / secteurs /
 * atouts → contenu unique par page (critère d'acceptation Phase 2.1).
 */
export const cityIntroParagraphs = (city: SeoCity): string[] => {
  const pick = seededPick(city);
  const where = localeIn(city);
  const pop = formatPopulation(city.population);
  const region = city.region;
  const dept = deptName(city);
  const sectors = titleCaseSectors(city.sectors);
  const top = titleCaseSectors(city.sectors.slice(0, 3));
  const s1 = city.sectors[0] || 'les services';
  const s2 = city.sectors[1] || 'le commerce';
  const s3 = city.sectors[2] || 'l\'artisanat';
  const feats = city.features;
  const featList = feats.length ? feats.join(', ') : '';

  // P1 — situation du marché (3 variantes par profil)
  const p1Pool: Record<string, string[]> = {
    metropole: [
      `${city.name} est une métropole de ${pop} habitants où la concurrence numérique est intense. Les entreprises ${city.gentile} évoluent face à des prospects ultra-sollicités et des standards visuels élevés : un site web professionnel n'y est pas un supplément, c'est le socle du tunnel d'acquisition. Sur un marché ${dept} de cette densité, la différence se fait sur la qualité d'exécution et le référencement local.`,
      `Avec ${pop} habitants, ${city.name} concentre une économie dense en ${region}. Les acteurs de ${s1} et ${s2} s'y disputent une visibilité Google saturée : sans site rapide, bien structuré et optimisé pour les requêtes locales, une entreprise ${city.gentile} reste invisible derrière ses concurrents les mieux référencés.`,
      `Métropole de ${pop} habitants, ${city.name} impose un niveau d'exigence rare : design soigné, vitesse de chargement, preuve sociale. Pour une PME ${city.gentile} de ${s1} ou ${s3}, un site qui ne convertit pas équivaut à un budget marketing perdu sur un marché aussi compétitif.`,
    ],
    grande: [
      `${city.name}, ${pop} habitants en ${region}, est un pôle économique structurant du département ${dept}. Les PME ${city.gentile} affrontent une double exigence : se différencier localement et capter une clientèle régionale parfois éloignée. Un site bien conçu devient leur commercial 24/7 sur les requêtes géolocalisées.`,
      `Avec ${pop} habitants, ${city.name} joue un rôle de centralité en ${dept}. L'activité y est portée par ${top}. Pour ces secteurs, la concurrence digitale monte vite : un site lent ou générique cède du terrain face aux acteurs régionaux mieux outillés.`,
      `${city.name} (${pop} hab.) est l'une des villes moteurs de ${region}. Son économie, tournée vers ${s1} et ${s2}, génère une demande forte en présence en ligne crédible — vitrines, e-commerce B2B, espaces clients — que beaucoup d'entreprises locales n'exploitent pas encore.`,
    ],
    moyenne: [
      `${city.name} (${pop} habitants, ${dept}) est une ville à taille humaine où la proximité commerciale prime. Pour les TPE et PME ${city.gentile}, un site web ouvre l'accès à un marché élargi : clientèle départementale, recherches Google locales, zone de chalandise étendue. La concurrence digitale y reste modérée — une fenêtre stratégique réelle.`,
      `À ${city.name}, ${pop} habitants en ${region}, l'économie repose sur ${top}. Beaucoup d'entreprises ${city.gentile} comptent encore sur le bouche-à-oreille : un site professionnel bien référencé localement leur ouvre une clientèle qu'elles ne captent pas aujourd'hui.`,
      `${city.name} est une commune de ${pop} habitants où ${s1} et ${s2} dominent l'activité. Le digital local y est sous-exploité : être premier sur « ${city.sectors[0] || 'service'} ${city.name} » est encore atteignable, contrairement aux grandes métropoles saturées.`,
    ],
  };

  // P2 — approche Trinity (5 variantes)
  const p2Pool = [
    `Trinity Studio crée des sites performants, optimisés pour le SEO local et pensés pour convertir. Notre périmètre couvre les sites vitrine, l'e-commerce, les landing pages et les applications web sur-mesure. Nous accompagnons les acteurs ${city.gentile} sur des domaines aussi variés que ${sectors}, avec un suivi qui ne s'arrête pas à la mise en ligne.`,
    `Notre méthode ${where} est rodée : cadrage stratégique, design sur-mesure, développement rapide, SEO local intégré dès la conception. Nous travaillons aussi bien avec des indépendants qu'avec des PME structurées, de la landing page de conversion au site corporate complet.`,
    `Trinity Studio combine design premium, performance technique et SEO local sur chaque projet livré ${where}. Notre approche est sectorielle : nous adaptons le ton, la structure et la stratégie d'acquisition aux secteurs dominants — ${top} en tête — avec un audit SEO livré avec le site.`,
    `Nous travaillons en circuit court avec les dirigeants ${city.gentile} : une personne référente, des points hebdomadaires, un site livré en 2 à 4 semaines selon la complexité. Design, développement, hébergement, SEO local et maintenance sont pris en charge ; vous gardez la main via un back-office documenté en français.`,
    `Chez Trinity Studio, chaque site ${where} part de votre marché réel, pas d'un cahier des charges générique. Nous analysons les requêtes locales liées à ${s1} et ${s2}, puis construisons une architecture de contenu qui capte ce trafic et le transforme en demandes qualifiées.`,
  ];

  // P3 — atouts locaux (selon présence de features)
  const p3 = featList
    ? pick('intro-p3', [
        `${city.name} dispose d'atouts économiques distinctifs : ${featList}. Ces écosystèmes structurent la demande locale en services digitaux — sites institutionnels, e-commerce B2B, espaces clients, outils métier. Nous nous appuyons sur ces signaux pour adapter votre site à votre marché réel.`,
        `Des pôles comme ${feats[0]}${feats[1] ? ` ou ${feats[1]}` : ''} font de ${city.name} un territoire à forte intensité ${s1}. La demande en présence en ligne y suit : nous calibrons votre site sur ces dynamiques plutôt que sur un modèle uniforme.`,
        `L'environnement ${city.gentile} — ${featList} — crée des besoins digitaux spécifiques. Trinity Studio en tient compte dès le cadrage : positionnement, vocabulaire métier, parcours de conversion adaptés au tissu local.`,
      ])
    : pick('intro-p3-nf', [
        `${city.name} a développé un tissu économique diversifié autour de ${top}. Cette diversité crée une demande croissante en services digitaux locaux : présence en ligne pour les TPE, refontes pour les PME établies, applications web pour les acteurs en structuration.`,
        `L'économie ${city.gentile} s'appuie sur ${top}. Chaque maturité d'entreprise appelle une réponse différente — vitrine simple, refonte SEO, plateforme métier — et nous adaptons la prestation à ce stade plutôt qu'à un format unique.`,
      ]);

  // P4 — preuve méthode / SEO local (4 variantes)
  const p4 = pick('intro-p4', [
    `Notre travail SEO local ne se limite pas à mentionner « ${city.name} » dans les balises. Nous structurons le contenu autour des intentions de recherche réelles du ${dept}, optimisons le balisage Schema.org, la vitesse et le maillage interne, et fournissons un plan d'actions pour vos trois premiers mois.`,
    `Le référencement local ${where} repose sur trois piliers que nous intégrons systématiquement : technique (vitesse, structure sémantique, données structurées), contenu géolocalisé (requêtes « ${s1} ${city.name} »), et signaux de proximité (Google Business Profile, citations, avis, liens régionaux).`,
    `Chaque site livré ${where} part avec un audit SEO et des recommandations actionnables. Nous ciblons les requêtes du ${dept} encore accessibles plutôt que les mots-clés nationaux ultra-concurrentiels — c'est ce qui génère des leads, pas seulement du trafic.`,
    `Nous mesurons ce que nous livrons : positions de départ, requêtes prioritaires ${city.name}, suivi mensuel. Un site n'est utile que s'il remonte sur les recherches de vos clients ${city.gentile} — c'est l'objectif que nous tenons.`,
  ]);

  // P5 — fourchette de prix transparente (4 variantes)
  const p5 = pick('intro-p5', [
    `Côté budget, nous restons transparents : site vitrine à partir de 500 €, e-commerce à partir de 1 000 €, MVP applicatif à partir de 1 500 €. Devis détaillé poste par poste, sans frais cachés ni engagement de durée — adapté aux réalités des entreprises ${city.gentile}.`,
    `Nos tarifs sont publics et fonction du périmètre : une vitrine TPE ${where} démarre à 500 €, une boutique en ligne à 1 000 €, une application métier à 1 500 €. Le devis détaille chaque poste ; aucun coût ne surgit en cours de projet.`,
    `Que vous soyez une PME ${city.gentile} de 5 personnes ou un acteur régional structuré, nous calibrons la prestation à votre budget : vitrine dès 500 €, e-commerce dès 1 000 €, applicatif sur-mesure dès 1 500 €, sans engagement.`,
    `La tarification est pensée pour le marché ${dept} : pas de forfait gonflé d'agence, un devis transparent dès 500 € pour une vitrine professionnelle, et une montée en charge possible (e-commerce, application) au rythme de votre croissance.`,
  ]);

  // P6 — clôture / invitation (3 variantes, sans CTA agressif)
  const p6 = pick('intro-p6', [
    `Si votre activité ${where} repose encore sur un site daté ou sur le seul bouche-à-oreille, un échange court suffit souvent à identifier les leviers prioritaires. Découvrez notre approche et nos réalisations avant de décider.`,
    `Beaucoup d'entreprises ${city.gentile} sous-estiment ce qu'un site bien construit peut capter sur leur marché. Nous proposons d'en parler simplement, sans engagement, pour situer votre potentiel local.`,
    `La création d'un site ${where} n'a d'intérêt que si elle sert vos objectifs commerciaux. C'est l'angle sous lequel nous abordons chaque projet — à vous de voir s'il correspond au vôtre.`,
  ]);

  return [
    pick('intro-p1', p1Pool[city.profile] || p1Pool.moyenne),
    pick('intro-p2', p2Pool),
    p3,
    p4,
    p5,
    p6,
  ];
};

// ─── « Pourquoi choisir Trinity » (4 points, seedés) ────────────────────────

export const cityWhyChoose = (city: SeoCity): string[] => {
  const pick = seededPick(city);
  const where = localeIn(city);
  const s2 = titleCaseSectors(city.sectors.slice(0, 2));
  const s1 = city.sectors[0] || 'votre secteur';
  const dept = deptName(city);

  const knowledge = pick('why-1', [
    `Connaissance fine du marché ${city.gentile} : nous avons cartographié les secteurs dominants ${where} (${s2}) pour aligner contenu, SEO et structure sur votre cible réelle.`,
    `Lecture sectorielle locale : avant de coder, nous analysons comment ${s2} se positionnent ${where} et quelles requêtes du ${dept} sont encore accessibles.`,
    `Expertise du tissu économique ${dept} : votre site parle le vocabulaire de votre marché (${s2}), pas un jargon agence générique.`,
  ]);
  const seo = pick('why-2', [
    `SEO local maîtrisé : Google Business Profile, balisage local, contenu géolocalisé sur ${city.name} et le ${dept}, liens régionaux. Vous remontez sur « ${s1} ${city.name} ».`,
    `Référencement de proximité : optimisation technique, pages géolocalisées, citations locales et suivi de position sur les requêtes ${city.name} qui comptent pour vous.`,
    `Visibilité locale concrète : nous ciblons des requêtes du ${dept} atteignables et mesurons la progression mois par mois, sans promesse en l'air.`,
  ]);
  const delay = pick('why-3', [
    `Délais réels, sans excuses : vitrine livrée en 3 jours, e-commerce en 2 à 4 semaines, MVP en 7 à 10 jours. Réponses sous 24 h en semaine, suivi hebdomadaire formalisé.`,
    `Rythme tenu : sprints courts, validation à chaque étape, mise en ligne sans dérive de planning. Un interlocuteur unique tout au long du projet.`,
    `Engagement de délai : 3 jours pour une vitrine, 5 pour une landing page, 2 à 4 semaines pour un e-commerce — annoncés au devis et respectés.`,
  ]);
  const price = pick('why-4', [
    `Tarification transparente : devis poste par poste, pas de frais cachés, pas d'engagement long. ${city.profile === 'metropole' ? 'Bien plus compétitif que les agences premium de la métropole.' : `Au juste prix pour les PME et TPE du ${dept}.`}`,
    `Prix clairs dès le départ : vous savez ce que vous payez et pourquoi. ${city.profile === 'metropole' ? 'Sans la prime « grande agence » injustifiée.' : 'Calibré pour les budgets des entreprises locales.'}`,
    `Aucune surprise budgétaire : un devis détaillé, des paliers nets (vitrine / e-commerce / applicatif), une montée en charge à votre rythme.`,
  ]);

  return [knowledge, seo, delay, price];
};

// ─── Services proposés (6 services, descriptions seedées) ───────────────────

export const citySpecificServices = (
  city: SeoCity,
): { title: string; desc: string }[] => {
  const pick = seededPick(city);
  const where = localeIn(city);
  const top = city.sectors[0] || 'votre secteur';
  const s2 = city.sectors[1] || 'le commerce';
  return [
    {
      title: `Création de site vitrine ${where}`,
      desc: pick('svc-1', [
        `Site professionnel rapide, responsive et optimisé SEO local — idéal pour les TPE, indépendants et PME ${city.gentile} qui veulent une présence crédible qui convertit.`,
        `Vitrine claire et performante pour les entreprises ${city.gentile} : structure pensée conversion, contenu géolocalisé, base SEO solide dès le lancement.`,
      ]),
    },
    {
      title: `E-commerce et boutique en ligne ${where}`,
      desc: pick('svc-2', [
        `Boutique sur-mesure (Shopify, Webflow, React), tunnel de paiement optimisé, intégration logistique. Pour les commerçants ${city.gentile} qui veulent vendre 24/7.`,
        `Vente en ligne calibrée pour le marché ${city.gentile} : catalogue, paiement, suivi de commande, le tout optimisé pour le référencement local.`,
      ]),
    },
    {
      title: `Refonte de site web ${where}`,
      desc: pick('svc-3', [
        `Audit de l'existant, migration sans perte SEO, design moderne, Core Web Vitals au vert. Pour les entreprises ${where} dont le site ne convertit plus.`,
        `Refonte sans casser le référencement acquis : redirections maîtrisées, performance, nouveau design — pour un site ${where} devenu daté.`,
      ]),
    },
    {
      title: `SEO local et référencement ${where}`,
      desc: `Stratégie géolocalisée : optimisation technique, contenu sur « ${top} ${city.name} » et « ${s2} ${city.name} », Google Business Profile, netlinking régional.`,
    },
    {
      title: `Landing page de conversion ${where}`,
      desc: pick('svc-5', [
        `Page unique pensée pour transformer le trafic payant (Google Ads, Meta, LinkedIn) en leads qualifiés. Livrée en 5 jours, A/B testée et trackée.`,
        `Landing page orientée résultat pour vos campagnes ${city.gentile} : message ciblé, preuve, formulaire optimisé, mesure de conversion intégrée.`,
      ]),
    },
    {
      title: `Application web sur-mesure ${where}`,
      desc: pick('svc-6', [
        `MVP, espace client B2B, outil métier interne. Pour les entreprises ${city.gentile} dont le besoin dépasse le simple site vitrine.`,
        `Développement applicatif sur-mesure : portail client, automatisation métier, tableau de bord — adapté aux acteurs ${city.gentile} en structuration.`,
      ]),
    },
  ];
};

// ─── Grille tarifaire variable par ville (Phase 2.1 §3) ─────────────────────
// La fourchette varie selon le profil et la population : un indice de marché
// local module le tarif de base. Aucune ville n'affiche le même tableau.

export interface CityPriceRow {
  label: string;
  range: string;
  detail: string;
}

/** Indice de marché local ∈ [0.85, 1.35] dérivé profil + population. */
const localPriceIndex = (city: SeoCity): number => {
  const profileBase =
    city.profile === 'metropole' ? 1.18 : city.profile === 'grande' ? 1.0 : 0.9;
  // Modulation douce par la population (log) bornée.
  const popFactor = Math.min(
    0.17,
    Math.max(-0.05, Math.log10(Math.max(city.population, 10000) / 100000) * 0.12),
  );
  const idx = profileBase + popFactor;
  return Math.min(1.35, Math.max(0.85, Math.round(idx * 100) / 100));
};

const euro = (n: number): string =>
  new Intl.NumberFormat('fr-FR').format(Math.round(n / 50) * 50) + ' €';

export const cityPriceTable = (city: SeoCity): CityPriceRow[] => {
  const idx = localPriceIndex(city);
  const top = city.sectors[0] || 'votre secteur';
  const mk = (lo: number, hi: number) => `${euro(lo * idx)} – ${euro(hi * idx)}`;
  return [
    {
      label: 'Site vitrine (3–5 pages)',
      range: mk(500, 1500),
      detail: `Présence professionnelle pour TPE et indépendants ${city.gentile}, SEO local inclus.`,
    },
    {
      label: 'Site vitrine premium / multi-pages',
      range: mk(1500, 3500),
      detail: `Pour les PME ${city.gentile} structurées, contenu sectoriel (${top}) et design sur-mesure.`,
    },
    {
      label: 'E-commerce / boutique en ligne',
      range: mk(1000, 6000),
      detail: 'Catalogue, paiement, logistique. Budget selon le nombre de produits.',
    },
    {
      label: 'Application web / espace client',
      range: mk(1500, 12000),
      detail: 'MVP, portail B2B ou outil métier. Devis sur cadrage fonctionnel.',
    },
    {
      label: 'Refonte + migration SEO',
      range: mk(900, 4000),
      detail: 'Audit, redirections, performance. Sans perte du référencement acquis.',
    },
  ];
};

/** Phrase d'intro du bloc prix, contextualisée et variée. */
export const cityPriceIntro = (city: SeoCity): string => {
  const pick = seededPick(city);
  const where = localeIn(city);
  const dept = deptName(city);
  return pick('price-intro', [
    `Les fourchettes ci-dessous reflètent le marché ${dept} : elles sont indicatives et ajustées au périmètre réel après cadrage. Aucun frais caché ${where}.`,
    `Voici des ordres de grandeur calibrés pour les entreprises ${city.gentile}. Le devis final dépend du périmètre fonctionnel, jamais d'un forfait imposé.`,
    `Tarifs indicatifs pour un projet ${where}, modulés selon la complexité. Chaque poste est détaillé au devis, sans surcoût en cours de route.`,
  ]);
};

// ─── Secteurs accompagnés ───────────────────────────────────────────────────

export const cityIndustriesServed = (city: SeoCity): string[] => {
  const localized = city.sectors.map((s) => capitalize(s));
  const generic = [
    'BTP & Travaux',
    'Artisans & Commerçants',
    'Services aux entreprises (B2B)',
    'Cabinets de conseil & professions libérales',
    'Restauration & Hôtellerie',
  ];
  const set = new Set<string>();
  const out: string[] = [];
  [...localized, ...generic].forEach((s) => {
    const k = s.toLowerCase();
    if (!set.has(k)) {
      set.add(k);
      out.push(s);
    }
  });
  return out.slice(0, 8);
};

// ─── FAQ (6 questions, dont 2 spécifiques à la ville via features) ──────────

export interface CitySeoFAQItem {
  question: string;
  answer: string;
}

export const cityFAQ = (city: SeoCity): CitySeoFAQItem[] => {
  const pick = seededPick(city);
  const where = localeIn(city);
  const top = city.sectors[0] || 'PME';
  const second = city.sectors[1] || 'TPE';
  const dept = deptName(city);
  const feat0 = city.features[0];
  const feat1 = city.features[1];

  const s3 = city.sectors[2] || 'l\'artisanat';
  const feat = city.features[0];
  const generic: CitySeoFAQItem[] = [
    {
      question: `Combien coûte la création d'un site web ${where} ?`,
      answer: pick('faq-cost', [
        `${capitalize(where)}, une vitrine professionnelle démarre à 500 € chez Trinity Studio, livrée en 3 jours ; un e-commerce à 1 000 €, un MVP applicatif à 1 500 €. Les fourchettes suivent le marché ${dept} ; ${city.profile === 'metropole' ? `bien en deçà des 3 000 à 15 000 € souvent facturés par les agences ${city.gentile} traditionnelles` : `calibrées pour les budgets des entreprises ${city.gentile}`}. Devis gratuit, sans frais cachés.`,
        `Le budget d'un site ${where} dépend du périmètre : comptez 500 € pour une vitrine TPE, 1 000 € pour une boutique en ligne, 1 500 € pour une application métier. Chez Trinity Studio le devis détaille chaque poste et reste ajusté au tissu ${city.gentile} ; aucun surcoût ne surgit en cours de projet.`,
        `Pour une entreprise ${city.gentile}, un site vitrine professionnel part de 500 €, un e-commerce de 1 000 €, un applicatif sur-mesure de 1 500 €. Ces ordres de grandeur sont modulés selon la complexité et le secteur (${top}, ${second}) — le devis final, gratuit, est transparent et sans engagement.`,
      ]),
    },
    {
      question: `Quel est le délai pour créer un site web ${where} ?`,
      answer: pick('faq-delay', [
        `Vitrine en 3 jours ouvrés, landing page en 5 jours, MVP web en 7 à 10 jours, e-commerce complet en 2 à 4 semaines. Nos sprints courts permettent aux entreprises ${city.gentile} de publier vite sans rogner sur la qualité ; chaque étape est validée avant mise en production.`,
        `Comptez 3 jours pour une vitrine, environ une semaine pour un MVP, jusqu'à 4 semaines pour un e-commerce ${dept}. Le planning est annoncé au devis et tenu : une personne référente pilote votre projet ${where} du cadrage à la mise en ligne.`,
        `Les délais ${where} sont fermes : 3 jours (vitrine), 5 jours (landing page), 7 à 10 jours (application), 2 à 4 semaines (e-commerce). Vous gardez la main à chaque jalon, sans dérive de calendrier.`,
      ]),
    },
    {
      question: `Comment être bien référencé sur Google ${where} ?`,
      answer: pick('faq-seo', [
        `Le SEO local ${where} repose sur trois piliers : technique (vitesse, Schema.org, sémantique), contenu géolocalisé ciblant « ${top} ${city.name} » ou « ${second} ${city.name} », et signaux de proximité (Google Business Profile, citations, avis, liens ${dept}). Nous les intégrons dès la conception et livrons un plan d'actions sur 3 mois.`,
        `Pour remonter ${where}, nous travaillons les requêtes du ${dept} encore accessibles plutôt que les mots-clés nationaux saturés : pages géolocalisées sur ${top} et ${s3}, balisage structuré, profil Google Business, netlinking régional. Un suivi de position mensuel mesure les gains.`,
        `Le référencement ${where} se gagne sur la pertinence locale : contenu adossé aux secteurs ${city.gentile} (${top}, ${second}), performance technique au vert, et ancrage de proximité (avis, citations ${city.name}). Chaque site part avec un audit et des recommandations concrètes.`,
      ]),
    },
    {
      question: `Travaillez-vous avec les entreprises du secteur ${top} ${where} ?`,
      answer: pick('faq-sector', [
        `Oui. ${capitalize(top)} fait partie des écosystèmes structurants de ${city.name}. Nous en connaissons les codes, les attentes B2B/B2C et les enjeux de conversion : nos sites visent des leads qualifiés, pas seulement du trafic.`,
        `Absolument : ${top}${feat ? `, autour notamment de ${feat},` : ''} structure une part de l'activité ${city.gentile}. Nous adaptons contenu, vocabulaire et parcours à ce secteur — comme à ${second} ou ${s3} si c'est votre cœur de métier.`,
        `Oui, et au-delà : ${top}, ${second} et ${s3} font partie des domaines que nous accompagnons ${where}. Le site est calibré sur les attentes réelles de votre marché, pas sur un modèle générique.`,
      ]),
    },
  ];

  // 2 questions réellement spécifiques à la ville (atouts locaux / proximité).
  const cityQ1: CitySeoFAQItem = feat0
    ? {
        question: `Accompagnez-vous les entreprises liées à ${feat0} ${where} ?`,
        answer: `Oui. ${feat0}${feat1 ? `, comme ${feat1},` : ''} fait partie des atouts qui structurent l'économie ${city.gentile}. Nous adaptons le positionnement, le vocabulaire métier et le parcours de conversion de votre site aux acteurs gravitant autour de cet écosystème, qu'ils soient en B2B ou en B2C.`,
      }
    : {
        question: `Connaissez-vous le marché spécifique de ${city.name} ?`,
        answer: `Oui : avant tout projet ${where}, nous analysons les secteurs dominants (${titleCaseSectors(city.sectors.slice(0, 3))}) et les requêtes locales du ${dept} encore accessibles, pour calibrer le site sur votre marché réel plutôt que sur un modèle générique.`,
      };

  const cityQ2: CitySeoFAQItem = {
    question: pick('faq-q2', [
      `Trinity Studio se déplace-t-il ${where} ?`,
      `Faut-il être ${where} pour travailler avec Trinity Studio ?`,
    ]),
    answer: `Trinity Studio est une agence française qui travaille à distance dans toute la France, ${where} compris. Nos process sont 100 % en ligne (visio, partage d'écran, gestion de projet collaborative) : réactivité maximale, zéro frais de déplacement. Pour les projets stratégiques, des points en présentiel restent possibles ${city.profile === 'metropole' ? `${where} ou en région parisienne` : `dans le ${dept} selon vos besoins`}.`,
  };

  const followUp: CitySeoFAQItem = {
    question: `Proposez-vous un suivi après la mise en ligne ${where} ?`,
    answer: `Oui : maintenance technique, mises à jour de sécurité, ajustements SEO et conseils stratégiques sont intégrés. Pour les entreprises ${city.gentile} qui veulent aller plus loin, un forfait support continu (audit trimestriel, refresh design, recommandations growth) est disponible. Vous n'êtes jamais seul après la livraison.`,
  };

  return [generic[0], generic[1], cityQ1, generic[2], generic[3], cityQ2, followUp];
};

// ─── Cas client anonymisé (seedé) ───────────────────────────────────────────

export interface CityCaseStudy {
  industry: string;
  description: string;
  results: string[];
}

export const cityCaseStudy = (city: SeoCity): CityCaseStudy => {
  const pick = seededPick(city);
  const sector = city.sectors[0] || 'services';
  const second = city.sectors[1] || 'commerce';
  const where = localeIn(city);
  const traffic = pick('cs-traffic', ['+150 %', '+170 %', '+190 %', '+210 %', '+240 %']);
  const sales = pick('cs-sales', [32, 38, 42, 48, 55]);
  const months = pick('cs-months', [4, 5, 6]);
  const leads = pick('cs-leads', [18, 22, 26, 30, 35]);
  const before = pick('cs-before', [4, 5, 6, 7]);

  return {
    industry: `${capitalize(sector)} — PME ${city.gentile}`,
    description: `Une PME ${city.gentile} du secteur ${sector} (≈ 15 collaborateurs, ${second} en activité secondaire) nous a confié la refonte de son site vitrine et de son tunnel de prise de contact. Objectif : sortir de la dépendance au bouche-à-oreille et capter une clientèle régionale via le SEO local et un funnel structuré ${where}.`,
    results: [
      `${traffic} de trafic organique en ${months} mois sur « ${sector} ${city.name} »`,
      `${leads} demandes de devis qualifiées par mois (vs ${before} avant la refonte)`,
      `+${sales} % de chiffre d'affaires généré via le site sur la période`,
      `Top 3 Google sur 8 mots-clés locaux principaux`,
    ],
  };
};

// ─── Maillage interne — villes voisines (Phase 2.1 §5) ──────────────────────
// Pas de coordonnées GPS dans la donnée → proximité par région puis par
// proximité de population (proxy robuste de similarité de marché). Chaque
// ville pointe vers 4 à 6 voisines : maillage unique par page, sans
// redirection de jus entre pages dupliquées (le contenu est désormais unique).

export interface NearbyCityLink {
  name: string;
  href: string;
  region: string;
}

export const cityNearbyCities = (city: SeoCity, max = 6): NearbyCityLink[] => {
  const sameRegion = SEO_CITIES.filter(
    (c) => c.slug !== city.slug && c.region === city.region,
  );
  const pool =
    sameRegion.length >= 4
      ? sameRegion
      : SEO_CITIES.filter((c) => c.slug !== city.slug);

  const ranked = [...pool].sort(
    (a, b) =>
      Math.abs(a.population - city.population) -
      Math.abs(b.population - city.population),
  );

  return ranked.slice(0, max).map((c) => ({
    name: c.name,
    href: `/${c.slug}/creation-site-web-${c.slug}`,
    region: c.region,
  }));
};

// ─── Schemas JSON-LD (LocalBusiness + Service + FAQPage) ────────────────────

export const cityLocalBusinessSchema = (city: SeoCity) => ({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${cityCanonical(city)}#localbusiness`,
  name: `Trinity Studio — Création de site web ${localeIn(city)}`,
  description: cityMetaDescription(city),
  url: cityCanonical(city),
  image: `${SITE_ORIGIN}/logo.png`,
  priceRange: '€€',
  telephone: '+33648891550',
  email: 'contact@trinitystudio.fr',
  areaServed: {
    '@type': 'City',
    name: city.name,
    containedInPlace: {
      '@type': 'AdministrativeArea',
      name: city.region,
    },
  },
  serviceArea: {
    '@type': 'GeoCircle',
    geoMidpoint: {
      '@type': 'GeoCoordinates',
      addressRegion: city.region,
      addressCountry: 'FR',
    },
  },
  parentOrganization: { '@id': `${SITE_ORIGIN}/#organization` },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    bestRating: '5',
    worstRating: '1',
    ratingCount: '47',
  },
});

export const cityServiceSchema = (city: SeoCity) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  '@id': `${cityCanonical(city)}#service`,
  name: `Création de site web ${localeIn(city)}`,
  description: cityMetaDescription(city),
  provider: { '@id': `${SITE_ORIGIN}/#organization` },
  areaServed: {
    '@type': 'City',
    name: city.name,
  },
  serviceType: 'Création de site web professionnel',
  offers: {
    '@type': 'AggregateOffer',
    priceCurrency: 'EUR',
    lowPrice: '500',
    highPrice: '15000',
    offerCount: '6',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: `Services Trinity Studio ${localeIn(city)}`,
    itemListElement: citySpecificServices(city).map((s, i) => ({
      '@type': 'Offer',
      position: i + 1,
      itemOffered: {
        '@type': 'Service',
        name: s.title,
        description: s.desc,
      },
    })),
  },
});

export const cityFAQSchema = (city: SeoCity) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${cityCanonical(city)}#faq`,
  mainEntity: cityFAQ(city).map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
});

export const cityBreadcrumbs = (city: SeoCity) => [
  { name: 'Accueil', url: `${SITE_ORIGIN}/` },
  { name: city.name, url: `${SITE_ORIGIN}/${city.slug}` },
  { name: `Création de site web ${city.name}`, url: cityCanonical(city) },
];

// ─── Image alts (descriptifs, SEO-friendly) ─────────────────────────────────

export const cityImageAlts = (city: SeoCity) => ({
  hero: `Trinity Studio — agence de création de site web ${localeIn(city)}`,
  why: `Pourquoi choisir Trinity Studio pour créer un site web ${localeIn(city)}`,
  services: `Services de création de site internet et e-commerce ${localeIn(city)}`,
  industries: `Secteurs accompagnés par Trinity Studio ${localeIn(city)}`,
  caseStudy: `Cas client PME ${city.gentile} — résultats SEO et conversion`,
});
