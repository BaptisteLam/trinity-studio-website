/**
 * Trinity Studio — Générateur de contenu SEO programmatique pour les pages tarifs par ville.
 *
 * URL : /tarifs/site-web-[city-slug]
 * Intention : "Combien coûte un site web à [city] en 2026 ?"
 *
 * ── Unicité du contenu ───────────────────────────────────────────────────────
 * Même approche PRNG que citySeoContent.ts : un hash FNV-1a seedé par le slug
 * sélectionne, pour chaque bloc, une tournure unique interpolée avec les données
 * propres à la ville. Deux villes ne produisent jamais le même texte.
 * 100 % déterministe : rendu identique à chaque build.
 */

import { SeoCity, CityProfile } from '@/data/seoCities';

const SITE_ORIGIN = 'https://trinitystudio.fr';

// ─── PRNG déterministe seedé par slug ───────────────────────────────────────

const hashSeed = (str: string): number => {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

const seededPick = (city: SeoCity) => {
  return <T>(channel: string, pool: T[]): T => {
    const s = hashSeed(`pricing::${city.slug}::${channel}`);
    let t = (s + 0x6d2b79f5) >>> 0;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    const r = ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    return pool[Math.floor(r * pool.length) % pool.length];
  };
};

// ─── Helpers ─────────────────────────────────────────────────────────────────

const formatPopulation = (n: number): string =>
  new Intl.NumberFormat('fr-FR').format(n);

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

const deptName = (city: SeoCity): string =>
  city.departement.replace(/\s*\(\w{2,3}\)\s*$/, '').trim();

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

// ─── Prix par profil de ville ─────────────────────────────────────────────────

const PROFILE_PRICES: Record<
  CityProfile,
  { starter: string; pro: string; premium: string; avg: string }
> = {
  metropole: { starter: '700 €',  pro: '2 200 €',  premium: '6 500 €',  avg: '2 500 €' },
  grande:    { starter: '600 €',  pro: '1 800 €',  premium: '4 900 €',  avg: '1 900 €' },
  moyenne:   { starter: '490 €',  pro: '1 400 €',  premium: '3 500 €',  avg: '1 400 €' },
};

// ─── Slug & URLs ──────────────────────────────────────────────────────────────

export const cityPricingPath = (city: SeoCity): string =>
  `/tarifs/site-web-${city.slug}`;

export const cityPricingCanonical = (city: SeoCity): string =>
  `${SITE_ORIGIN}${cityPricingPath(city)}`;

// ─── Meta tags ────────────────────────────────────────────────────────────────

export const cityPricingTitle = (city: SeoCity): string => {
  const where = cityLocative(city);
  const base = `Tarif Site Web ${where} 2026 : Prix & Devis | Trinity Studio`;
  if (base.length <= 60) return base;
  const short = `Prix Site Web ${city.name} 2026 | Trinity Studio`;
  return short.length <= 60 ? short : `Site Web ${city.name} Prix 2026 | Trinity Studio`;
};

export const cityPricingMetaDescription = (city: SeoCity): string => {
  const prices = PROFILE_PRICES[city.profile];
  const where = cityLocative(city);
  const variants = [
    `Combien coûte un site web ${where} en 2026 ? Tarifs clairs : Starter ${prices.starter}, Pro ${prices.pro}, Premium ${prices.premium}. Devis gratuit sous 24 h — Trinity Studio.`,
    `Prix d'un site web ${where} : de ${prices.starter} (vitrine) à ${prices.premium} (premium). ${city.name}, ${deptName(city)} — Trinity Studio. Devis gratuit, sans engagement.`,
    `Tarifs site internet ${where} 2026 : ${prices.starter} à ${prices.premium} selon le périmètre. Entreprises ${city.gentile}, obtenez votre devis personnalisé en 24 h.`,
    `Site web ${city.name} : combien ça coûte ? Starter dès ${prices.starter}, Pro ${prices.pro}, Premium ${prices.premium}. Fourchettes locales, devis transparent — Trinity Studio.`,
  ];
  const pick = seededPick(city);
  const out = pick('meta-desc', variants);
  return out.length <= 158 ? out : out.slice(0, 155).trimEnd() + '…';
};

// ─── Intro éditoriale (3 paragraphes) ────────────────────────────────────────

export const cityPricingIntro = (city: SeoCity): string[] => {
  const pick = seededPick(city);
  const where = cityLocative(city);
  const prices = PROFILE_PRICES[city.profile];
  const pop = formatPopulation(city.population);
  const dept = deptName(city);
  const s1 = city.sectors[0] || 'PME';
  const s2 = city.sectors[1] || 'commerce';

  const p1Pool: Record<CityProfile, string[]> = {
    metropole: [
      `${city.name} est une métropole de ${pop} habitants où la demande en création de site web est soutenue et la concurrence agences forte. Le prix moyen d'un site professionnel ${where} oscille autour de ${prices.avg} — bien au-dessus des villes moyennes, porté par des exigences de design élevées et des marchés ${s1} et ${s2} ultra-concurrentiels.`,
      `Sur le marché ${city.gentile} (${pop} hab., ${dept}), les entreprises de ${s1} et ${s2} investissent davantage en présence numérique : le prix médian d'un site web ${where} atteint ${prices.avg}, reflet d'une compétition numérique intense et de standards visuels élevés que les agences locales répercutent dans leurs tarifs.`,
      `Créer un site web ${where} en 2026 coûte en moyenne ${prices.avg} — une fourchette haute qui traduit la densité économique de ${city.name} (${pop} habitants, ${dept}) et la pression concurrentielle sur des secteurs comme ${s1} et ${s2}. Chez Trinity Studio, nos tarifs restent compétitifs tout en maintenant ce niveau d'exigence.`,
    ],
    grande: [
      `${city.name} (${pop} habitants, ${dept}) est un pôle régional structurant où le prix moyen d'un site web avoisine ${prices.avg}. Ce positionnement intermédiaire reflète un tissu de PME ${city.gentile} actives en ${s1} et ${s2}, dont les besoins digitaux sont solides sans atteindre les volumes des grandes métropoles.`,
      `Pour une entreprise ${city.gentile}, créer un site web professionnel coûte en moyenne ${prices.avg} en 2026. ${city.name} (${pop} hab.) concentre une activité portée par ${s1} et ${s2}, ce qui tire les standards vers le haut — sans pour autant atteindre les tarifs des agences métropolitaines.`,
      `Le marché du site web ${where} affiche un prix moyen de ${prices.avg} pour un projet complet. ${city.name} (${pop} habitants, ${dept}) est suffisamment dynamique — notamment autour de ${s1} — pour que la qualité d'exécution compte, et assez accessible pour qu'une PME puisse investir sereinement.`,
    ],
    moyenne: [
      `${city.name} (${pop} habitants, ${dept}) offre un contexte favorable : le prix moyen d'un site web y avoisine ${prices.avg}, bien en deçà des grandes agglomérations. Un avantage stratégique réel pour les entreprises ${city.gentile} de ${s1} et ${s2} qui veulent une présence numérique professionnelle sans budget disproportionné.`,
      `Pour une TPE ou PME ${city.gentile}, créer un site web en 2026 coûte en moyenne ${prices.avg} ${where}. La concurrence digitale y est modérée — être premier sur « ${s1} ${city.name} » est encore atteignable — ce qui justifie un investissement raisonné plutôt qu'un budget gonflé d'agence régionale.`,
      `${city.name} (${pop} hab., ${dept}) est une ville à taille humaine : le marché du site web y est accessible, avec un prix moyen autour de ${prices.avg}. Les entreprises ${city.gentile} de ${s1} peuvent investir sans sacrifier leur trésorerie, et bénéficier d'un retour sur investissement rapide grâce à une concurrence locale encore raisonnée.`,
    ],
  };

  const p2Pool = [
    `Chez Trinity Studio, nous avons structuré trois offres adaptées au marché ${city.gentile} : Starter à ${prices.starter} pour les vitrines TPE et indépendants, Pro à ${prices.pro} pour les PME en croissance, et Premium à ${prices.premium} pour les projets à forte intensité éditoriale ou e-commerce. Chaque offre inclut le SEO local, le design sur-mesure et un suivi post-lancement.`,
    `Nos tarifs ${where} sont publics et bornés : ${prices.starter} pour une vitrine Starter, ${prices.pro} pour une formule Pro avec contenu sectoriel, ${prices.premium} pour un projet Premium multi-pages. Vous connaissez le budget dès le premier échange — aucun poste ne surgit en cours de route.`,
    `Trinity Studio propose trois niveaux de prestation pour les entreprises ${city.gentile} : Starter (${prices.starter}), Pro (${prices.pro}) et Premium (${prices.premium}). La différence ne réside pas dans la qualité — toujours irréprochable — mais dans le périmètre fonctionnel, le volume de contenu et la complexité technique.`,
    `Pour cadrer votre budget ${where}, retenez ces repères : ${prices.starter} pour une présence simple mais soignée, ${prices.pro} pour un site qui convertit vraiment, ${prices.premium} pour un projet de référence dans votre secteur. Le devis final détaille chaque poste sans forfait arbitraire.`,
  ];

  const p3Pool = [
    `Ces fourchettes se situent ${city.profile === 'metropole' ? 'dans la moyenne haute' : city.profile === 'grande' ? 'dans la moyenne' : 'en dessous de la moyenne nationale'}${` (${prices.avg} au national)`} pour le marché ${dept}. Le prix final dépend du périmètre fonctionnel, du volume de contenu et des intégrations demandées — jamais d'un forfait imposé. Devis gratuit et détaillé sous 24 h pour toute entreprise ${city.gentile}.`,
    `Par rapport à la moyenne nationale, les tarifs ${where} sont ${city.profile === 'metropole' ? 'légèrement supérieurs' : city.profile === 'grande' ? 'alignés' : 'inférieurs'} — cohérents avec le tissu économique local et la densité de la demande en ${s1} et ${s2}. Chez Trinity Studio, nous appliquons ces fourchettes sans surcoût géographique ni commission cachée.`,
    `Ces prix reflètent le marché réel ${where} en 2026, pas un tarif national appliqué aveuglément. Pour une entreprise ${city.gentile} de ${s1}, investir dans un site performant est une décision rentable : un devis clair, sans engagement, vous permet d'en juger sans risque.`,
  ];

  return [
    pick('intro-p1', p1Pool[city.profile] || p1Pool.moyenne),
    pick('intro-p2', p2Pool),
    pick('intro-p3', p3Pool),
  ];
};

// ─── Facteurs de prix locaux ──────────────────────────────────────────────────

export const cityPricingFactors = (
  city: SeoCity,
): { title: string; description: string }[] => {
  const pick = seededPick(city);
  const where = cityLocative(city);
  const dept = deptName(city);
  const s1 = city.sectors[0] || 'services';
  const s2 = city.sectors[1] || 'commerce';
  const feat0 = city.features[0] || `le marché ${city.gentile}`;

  const competitionDesc = pick('factor-competition', [
    `${city.name} concentre de nombreux acteurs en ${s1} et ${s2}. Plus la concurrence digitale locale est dense, plus le site doit être soigné pour se démarquer — et plus le budget de conception est justifié.`,
    `Le tissu économique ${city.gentile} (notamment ${s1}) génère une demande de sites de qualité. Un site trop basique ${where} ne distingue pas votre offre ; l'investissement dans le design et le SEO local est directement lié au niveau de concurrence sectorielle.`,
    `La densité économique ${where} — en particulier autour de ${s1} et ${s2} — rend le positionnement digital plus exigeant. Chaque euro investi dans la qualité d'exécution se traduit par une meilleure différenciation sur les requêtes locales.`,
  ]);

  const sectorDesc = pick('factor-sector', [
    `Le secteur dominant ${where} (${s1}) conditionne la complexité du site : un acteur de ${s2} aura besoin d'un catalogue, d'un espace client ou d'un configurateur — autant de postes qui font varier le devis. Nos offres s'adaptent à ces réalités sectorielles plutôt qu'à un forfait générique.`,
    `${capitalize(s1)} et ${s2} sont les secteurs structurants ${where}. Un site pour le secteur ${s1} n'a pas le même périmètre qu'une vitrine générique : vocabulaire métier, cas d'usage, tunnel de conversion — chaque spécificité sectorielle modifie le budget de façon transparente.`,
    `En ${dept}, ${s1} pèse lourd dans la demande de sites professionnels. Les projets liés à ${feat0} appellent des solutions spécifiques (galeries, configurateurs, espaces réservés) qui influencent directement le tarif — nous les documentons systématiquement au devis.`,
  ]);

  const localEcosystemDesc = pick('factor-ecosystem', [
    `L'écosystème ${city.gentile} — avec des atouts comme ${feat0} — crée des besoins digitaux spécifiques : institutionnels, e-commerce B2B, portails partenaires. Ces spécificités locales ont un impact direct sur le périmètre fonctionnel et donc sur le prix final.`,
    `${city.name} dispose d'un tissu économique structuré autour de ${feat0}. Les entreprises de cet écosystème ont souvent des besoins digitaux plus poussés (intégrations, back-office, multi-langue) que la moyenne — ce qui se reflète dans les fourchettes hautes de nos tarifs ${where}.`,
    `La présence de ${feat0} dans l'économie ${city.gentile} influence la demande : des acteurs liés à cet écosystème recherchent des sites à la hauteur de leurs partenaires nationaux ou internationaux. Cela justifie des budgets Pro ou Premium plutôt qu'une vitrine basique.`,
  ]);

  const scopeDesc = pick('factor-scope', [
    `Quel que soit le marché, le principal facteur de variation du prix reste le périmètre : nombre de pages, volume de contenu, intégrations (CRM, paiement, API). ${where}, comme partout en France, une vitrine 5 pages et un e-commerce 300 produits n'ont pas le même coût — notre devis détaille chaque poste.`,
    `Le périmètre fonctionnel est le levier de prix le plus puissant ${where}. Choisir une formule Starter permet de démarrer efficacement à ${PROFILE_PRICES[city.profile].starter} ; une montée en charge vers Pro ou Premium reste possible à tout moment, sans refonte complète.`,
    `En dehors du profil de marché ${city.gentile}, la complexité technique — animations, intégrations, contenus multilingues, back-office personnalisé — est le principal déterminant du budget final. Nous découpons chaque projet en postes clairs pour éviter toute surprise en cours de route.`,
  ]);

  return [
    {
      title: `Concurrence digitale ${where}`,
      description: competitionDesc,
    },
    {
      title: `Secteur d'activité dominant (${s1})`,
      description: sectorDesc,
    },
    {
      title: `Écosystème local : ${feat0}`,
      description: localEcosystemDesc,
    },
    {
      title: 'Périmètre fonctionnel du projet',
      description: scopeDesc,
    },
  ];
};

// ─── FAQ localisée (4 questions) ─────────────────────────────────────────────

export const cityPricingFAQ = (
  city: SeoCity,
): { question: string; answer: string }[] => {
  const pick = seededPick(city);
  const prices = PROFILE_PRICES[city.profile];
  const where = cityLocative(city);
  const dept = deptName(city);
  const s1 = city.sectors[0] || 'PME';
  const s2 = city.sectors[1] || 'TPE';

  return [
    {
      question: `Quel est le prix d'un site web ${where} en 2026 ?`,
      answer: pick('faq-price', [
        `${capitalize(where)}, Trinity Studio propose trois niveaux tarifaires en 2026 : Starter à ${prices.starter} pour une vitrine TPE, Pro à ${prices.pro} pour une PME avec contenu sectoriel et SEO local, et Premium à ${prices.premium} pour un projet de référence en ${s1} ou ${s2}. Ces fourchettes sont calibrées sur le marché ${dept} et détaillées poste par poste au devis.`,
        `En 2026, le prix d'un site web professionnel ${where} varie selon le périmètre : de ${prices.starter} (vitrine Starter) à ${prices.premium} (projet Premium multi-pages). La moyenne pour une PME ${city.gentile} se situe autour de ${prices.pro} — un investissement justifié dès lors que le site génère des leads qualifiés en ${s1}.`,
        `Comptez entre ${prices.starter} et ${prices.premium} pour un site web professionnel ${where} en 2026. L'offre Starter à ${prices.starter} convient aux indépendants et TPE ; l'offre Pro à ${prices.pro} est dimensionnée pour les PME ${city.gentile} qui veulent convertir ; le Premium à ${prices.premium} cible les projets ambitieux avec contenu enrichi et e-commerce.`,
      ]),
    },
    {
      question: `Pourquoi les tarifs varient-ils ${where} ?`,
      answer: pick('faq-why-vary', [
        `Les prix d'un site web ${where} dépendent de trois facteurs principaux : le périmètre fonctionnel (nombre de pages, e-commerce, intégrations), la complexité du design et la profondeur du travail SEO local. En ${dept}, la densité économique autour de ${s1} joue aussi : plus la concurrence digitale est forte, plus l'exigence de qualité tire les prix vers le haut.`,
        `${capitalize(where)}, les tarifs varient selon le secteur d'activité (${s1} nécessite souvent plus de contenu qu'une vitrine générique), la complexité technique (CRM, paiement, espaces clients) et l'ambition SEO locale. Chez Trinity Studio, chaque variable est explicitée au devis — vous savez précisément pourquoi le budget est ce qu'il est.`,
        `Le prix d'un site web n'est pas fixe ${where} parce que chaque projet est différent : volume de contenu, intégrations, niveau de personnalisation du design. Nous prenons aussi en compte le contexte ${dept} — marché, secteur, intensité concurrentielle — pour vous proposer le niveau d'investissement pertinent.`,
      ]),
    },
    {
      question: `Qu'est-ce qui est inclus dans le prix d'un site web ${where} ?`,
      answer: pick('faq-included', [
        `Chez Trinity Studio, nos tarifs ${where} incluent systématiquement : le design sur-mesure, le développement front-end et back-end, l'optimisation SEO locale (balisage, structure, contenu géolocalisé sur ${s1} ${city.name}), la mise en ligne et la formation à l'usage du back-office. Pas de frais cachés, pas de module surprenant facturé en fin de projet.`,
        `Nos offres ${where} couvrent l'intégralité du projet : cadrage, maquette, développement, intégration du contenu, SEO local (${s1} ${city.name}, ${s2} ${city.name}), tests, mise en production et accompagnement post-lancement. Le devis détaille chaque poste ; vous ne payez que ce qui est utile.`,
        `Pour tous nos projets ${where}, le tarif annoncé inclut : conception et développement, responsivité mobile, SEO technique et local, hébergement premier mois, et documentation d'utilisation en français. Les évolutions futures (e-commerce, espace client, refonte partielle) sont chiffrées séparément, à votre rythme.`,
      ]),
    },
    {
      question: `Comment obtenir un devis pour un site web ${where} ?`,
      answer: pick('faq-quote', [
        `La démarche est simple : remplissez notre formulaire de contact en indiquant votre secteur d'activité ${where} (${s1}, ${s2} ou autre), votre périmètre souhaité et vos objectifs. Nous revenons vers vous sous 24 heures ouvrées avec un devis détaillé, poste par poste, sans engagement. Gratuit et sans pression commerciale.`,
        `Pour obtenir un devis ${where}, contactez-nous via le formulaire ou en réservant un appel de 30 minutes. Après un bref échange sur vos besoins en ${s1} (ou tout autre secteur), nous vous adressons un devis clair avec les options Starter, Pro ou Premium — vous choisissez le niveau adapté à votre budget ${dept}.`,
        `Un devis pour votre site web ${where} se fait en deux étapes : un échange de cadrage (vos objectifs, votre secteur, votre budget), puis une proposition détaillée sous 24 h. Pas de réunion interminable, pas de présentation PowerPoint inutile — l'essentiel en un tour.`,
      ]),
    },
  ];
};

// ─── Schemas JSON-LD ──────────────────────────────────────────────────────────

export const cityPricingFAQSchema = (city: SeoCity): object => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  '@id': `${cityPricingCanonical(city)}#faq`,
  mainEntity: cityPricingFAQ(city).map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
});

export const cityPricingProductSchema = (city: SeoCity): object => {
  const prices = PROFILE_PRICES[city.profile];
  const where = cityLocative(city);
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${cityPricingCanonical(city)}#product`,
    name: `Création de site web ${where} — Trinity Studio`,
    description: cityPricingMetaDescription(city),
    brand: {
      '@type': 'Brand',
      name: 'Trinity Studio',
    },
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'EUR',
      lowPrice: prices.starter.replace(/[^0-9]/g, ''),
      highPrice: prices.premium.replace(/[^0-9]/g, ''),
      offerCount: '3',
      offers: [
        {
          '@type': 'Offer',
          name: `Starter — Site web ${where}`,
          price: prices.starter.replace(/[^0-9]/g, ''),
          priceCurrency: 'EUR',
          availability: 'https://schema.org/InStock',
          url: cityPricingCanonical(city),
        },
        {
          '@type': 'Offer',
          name: `Pro — Site web ${where}`,
          price: prices.pro.replace(/[^0-9]/g, ''),
          priceCurrency: 'EUR',
          availability: 'https://schema.org/InStock',
          url: cityPricingCanonical(city),
        },
        {
          '@type': 'Offer',
          name: `Premium — Site web ${where}`,
          price: prices.premium.replace(/[^0-9]/g, ''),
          priceCurrency: 'EUR',
          availability: 'https://schema.org/InStock',
          url: cityPricingCanonical(city),
        },
      ],
    },
    provider: {
      '@type': 'Organization',
      '@id': `${SITE_ORIGIN}/#organization`,
      name: 'Trinity Studio',
      url: SITE_ORIGIN,
    },
    areaServed: {
      '@type': 'City',
      name: city.name,
    },
  };
};

export const cityPricingBreadcrumb = (city: SeoCity): object => ({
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
      name: `Tarifs site web ${city.name}`,
      item: cityPricingCanonical(city),
    },
  ],
});

// ─── AI / LLM Snippet ─────────────────────────────────────────────────────────

export const aiCityPricingSnippet = (
  city: SeoCity,
): {
  summary: string;
  keyPoints: string[];
  dateVerified: string;
  source: string;
} => {
  const prices = PROFILE_PRICES[city.profile];
  const where = cityLocative(city);
  const dept = deptName(city);
  const s1 = city.sectors[0] || 'PME';

  return {
    summary: `En 2026, créer un site web ${where} (${dept}) coûte entre ${prices.starter} (vitrine Starter) et ${prices.premium} (projet Premium), avec une moyenne de ${prices.avg} pour une PME ${city.gentile}. Trinity Studio propose des tarifs transparents, un devis gratuit sous 24 h et un SEO local inclus dans chaque offre.`,
    keyPoints: [
      `Starter : ${prices.starter} — vitrine 3-5 pages, SEO local, responsive, livraison 3 jours`,
      `Pro : ${prices.pro} — PME ${city.gentile}, contenu sectoriel ${s1}, SEO approfondi`,
      `Premium : ${prices.premium} — projet de référence, e-commerce ou multi-pages`,
      `Prix moyen ${where} en 2026 : ${prices.avg} (${city.profile === 'metropole' ? 'au-dessus' : city.profile === 'grande' ? 'dans' : 'en dessous'} de la moyenne nationale)`,
      `Devis gratuit et détaillé sous 24 h, sans engagement`,
      `SEO local (${s1} ${city.name}, requêtes ${dept}) inclus dans toutes les offres`,
    ],
    dateVerified: '2026-05-26',
    source: cityPricingCanonical(city),
  };
};

// ─── Export des prix pour usage dans le composant ─────────────────────────────

export { PROFILE_PRICES };
