/**
 * Trinity Studio — Générateur de contenu PAA × Ville.
 *
 * Produit le contenu complet des pages /faq/[question-slug]-[city-slug]
 * (environ 20 × 100 = 2 000 pages indexables).
 *
 * Stratégie de différenciation :
 *   - PRNG déterministe seedé par `${q.slug}::${city.slug}` → chaque
 *     combinaison question × ville produit un contenu unique.
 *   - 3 variantes minimum par bloc et par catégorie, avec interpolation
 *     des données de la ville (nom, région, secteurs, gentilé).
 *   - Réponses longues ~500 mots, découpées en 3 paragraphes.
 *   - Schemas JSON-LD : FAQPage + BreadcrumbList.
 *   - AI snippet structuré pour les moteurs conversationnels.
 *
 * Sprint 2 — programme SEO programmatique Trinity Studio.
 */

import { PAAQuestion } from '@/data/paaQuestions';
import { SeoCity } from '@/data/seoCities';

const SITE_ORIGIN = 'https://trinitystudio.fr';

// ─── PRNG déterministe (FNV-1a → mulberry32-like) ───────────────────────────

const hashSeed = (str: string): number => {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

/**
 * Crée un sélecteur déterministe seedé par la paire question × ville.
 * Chaque "canal" (nom de bloc) produit un tirage différent, évitant
 * la corrélation entre blocs d'une même page.
 */
const seededPick = (q: PAAQuestion, city: SeoCity) => {
  const base = hashSeed(`${q.slug}::${city.slug}`);
  return <T>(channel: string, pool: T[]): T => {
    const s = hashSeed(`${base}::${channel}`);
    let t = (s + 0x6d2b79f5) >>> 0;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    const r = ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    return pool[Math.floor(r * pool.length) % pool.length];
  };
};

// ─── Helpers locatifs ───────────────────────────────────────────────────────

const cityLocative = (city: SeoCity): string => {
  switch (city.prep) {
    case 'au':   return `au ${city.name.replace(/^Le\s+/, '')}`;
    case 'aux':  return `aux ${city.name.replace(/^Les\s+/, '')}`;
    case "à L'": return `à L'${city.name.replace(/^L['']/, '')}`;
    case 'à La': return `à ${city.name}`;
    default:     return `à ${city.name}`;
  }
};

const formatPop = (n: number): string =>
  new Intl.NumberFormat('fr-FR').format(n);

const priceTier = (city: SeoCity): 'metropole' | 'standard' =>
  city.population >= 300_000 ? 'metropole' : 'standard';

// ─── URLs ────────────────────────────────────────────────────────────────────

/** /faq/combien-coute-un-site-web-paris */
export const paaPath = (q: PAAQuestion, city: SeoCity): string =>
  `/faq/${q.slug}-${city.slug}`;

/** https://trinitystudio.fr/faq/... */
export const paaCanonical = (q: PAAQuestion, city: SeoCity): string =>
  `${SITE_ORIGIN}${paaPath(q, city)}`;

// ─── Meta tags ───────────────────────────────────────────────────────────────

/**
 * `<title>` ≤ 60 caractères.
 * Format : "{question} à {city} | Trinity Studio"
 * Tronqué intelligemment si trop long.
 */
export const paaTitle = (q: PAAQuestion, city: SeoCity): string => {
  const loc = cityLocative(city);
  const full = `${q.question.replace(/\s*\?$/, '')} ${loc} | Trinity Studio`;
  if (full.length <= 60) return full;
  // Variante courte avec juste la ville
  const short = `${q.question.replace(/\s*\?$/, '')} ${city.name} | Trinity Studio`;
  return short.length <= 60 ? short : short.slice(0, 57) + '...';
};

/**
 * `meta description` ≤ 155 caractères.
 * Variée par la paire question × ville, avec bénéfice concret.
 */
export const paaMetaDescription = (q: PAAQuestion, city: SeoCity): string => {
  const pick = seededPick(q, city);
  const loc = cityLocative(city);
  const top = city.sectors[0] ?? 'les PME';
  const tier = priceTier(city);

  const variants = [
    `Réponse complète : ${q.question.toLowerCase().replace(/\s*\?$/, '')} ${loc}. Conseils d'experts Trinity Studio, tarifs 2026, exemples concrets. Devis gratuit 24 h.`,
    `${q.question} Réponse détaillée pour les entreprises ${city.gentile} (${tier === 'metropole' ? 'marché concurrentiel' : `secteur ${top}`}). Trinity Studio, agence web française.`,
    `Tout savoir sur : ${q.question.toLowerCase().replace(/\s*\?$/, '')} — contexte ${city.name}, chiffres 2026, recommandations Trinity Studio. Devis sans engagement.`,
    `Guide pratique ${loc} : ${q.question.toLowerCase().replace(/\?$/, '').trim()}. Réponse adaptée au marché ${city.gentile}, données actualisées, Trinity Studio.`,
  ];

  const out = pick('meta', variants);
  return out.length <= 155 ? out : out.slice(0, 152).trimEnd() + '...';
};

// ─── Réponses longues (~500 mots, 3 paragraphes) ─────────────────────────────

/**
 * Génère 3 paragraphes de réponse (~500 mots au total) pour une question PAA.
 * Contenu localisé (ville, région, secteurs) et varié par PRNG.
 */
export const paaAnswer = (q: PAAQuestion, city: SeoCity): string[] => {
  const pick = seededPick(q, city);
  const loc = cityLocative(city);
  const pop = formatPop(city.population);
  const s1 = city.sectors[0] ?? 'les services';
  const s2 = city.sectors[1] ?? 'le commerce';
  const top3 = city.sectors.slice(0, 3).join(', ');
  const tier = priceTier(city);
  const localCtx =
    tier === 'metropole'
      ? `${city.name} est une métropole de ${pop} habitants où la concurrence numérique est intense`
      : `${city.name} (${pop} habitants, ${city.region}) est un marché local à fort potentiel avec une concurrence encore accessible`;

  switch (q.category) {
    // ── Prix ──────────────────────────────────────────────────────────────
    case 'prix': {
      const ranges: Record<string, { lo: string; hi: string }> = {
        'combien-coute-un-site-web': { lo: '500 €', hi: '15 000 €' },
        'combien-coute-la-maintenance-d-un-site-web': { lo: '50 €/mois', hi: '300 €/mois' },
        'combien-coute-une-refonte-de-site-web': { lo: '900 €', hi: '8 000 €' },
        'combien-coute-un-nom-de-domaine': { lo: '8 €/an', hi: '25 €/an' },
        'combien-coute-une-application-mobile': { lo: '5 000 €', hi: '80 000 €' },
      };
      const r = ranges[q.slug] ?? { lo: '500 €', hi: '10 000 €' };
      const metropoleMod =
        tier === 'metropole'
          ? `Sur le marché ${city.gentile}, les prestataires locaux affichent souvent des tarifs supérieurs de 20 à 40 % par rapport à la moyenne nationale.`
          : `Sur un marché comme ${city.name}, les agences locales proposent généralement des tarifs alignés sur la moyenne nationale, parfois plus compétitifs que les grandes métropoles.`;

      return pick('prix-answer', [
        [
          `La question du budget est souvent la première posée par les entreprises ${city.gentile} qui lancent un projet web. ${localCtx}, ce qui influence directement les tarifs pratiqués. Pour ${q.question.toLowerCase().replace(/\?$/, '').trim()}, la fourchette s'étend typiquement de ${r.lo} à ${r.hi} selon le périmètre fonctionnel, le type de prestataire et la profondeur du projet. ${metropoleMod}`,
          `Les principaux facteurs qui font varier ce budget ${loc} sont : la complexité fonctionnelle (vitrine, e-commerce, application), le niveau de personnalisation graphique, les intégrations tierces (CRM, ERP, paiement) et le volume de contenu à produire. Une agence web comme Trinity Studio pratique la transparence tarifaire : chaque devis détaille les postes sans frais cachés ni engagement long terme, adapté aux réalités des entreprises du secteur ${s1}.`,
          `Pour les entreprises de ${city.name} actives dans ${s2} ou ${s1}, l'investissement dans un site web performant se rentabilise rapidement dès lors que le site est correctement optimisé pour le SEO local. Trinity Studio propose des devis gratuits sous 24 heures, calibrés sur votre secteur et vos objectifs commerciaux réels. N'hésitez pas à décrire votre projet pour obtenir une estimation précise.`,
        ],
        [
          `${localCtx}. La question ${q.question.toLowerCase().replace(/\?$/, '').trim()} n'a pas de réponse unique : la fourchette ${r.lo}–${r.hi} recouvre des réalités très différentes selon la nature du projet, le niveau d'exigence graphique et les fonctionnalités souhaitées. ${metropoleMod}`,
          `${city.name} concentre une économie portée par ${top3}. Les entreprises locales ont des besoins spécifiques : présence locale forte, tunnel de conversion optimisé, intégrations sectorielles. Ces besoins influencent le budget final. Pour une vitrine TPE simple, comptez vers le bas de la fourchette ; pour un e-commerce avec logistique ou une application métier, orientez-vous vers le haut.`,
          `Chez Trinity Studio, nous avons accompagné de nombreuses entreprises ${city.gentile} dans la définition de leur budget web. Notre approche : cadrage gratuit, devis poste par poste, et adaptation au marché ${city.region}. Le meilleur investissement est celui qui correspond à vos objectifs — ni surdimensionné, ni insuffisant. Contactez-nous pour une estimation sous 24 h.`,
        ],
        [
          `Estimer un budget web ${loc} exige de bien comprendre le marché local. ${localCtx}. En réponse à ${q.question.toLowerCase().replace(/\?$/, '').trim()}, retenez cette fourchette indicative : ${r.lo} à ${r.hi}. Ce chiffre évolue selon les fonctionnalités attendues, le calendrier et l'expérience du prestataire.`,
          `Les secteurs dominants de ${city.name} — ${top3} — génèrent des attentes très variées en termes de présence digitale. Une entreprise de ${s1} aura des besoins différents d'un acteur de ${s2}. Le budget doit refléter ces réalités concrètes, pas un forfait standard. ${metropoleMod}`,
          `Trinity Studio fournit des devis transparents adaptés au contexte ${city.gentile} : chaque ligne budgétaire est expliquée, sans surprise en cours de projet. Que votre besoin soit une vitrine rapide ou une plateforme complexe, nous calibrons la prestation à votre budget réel. Devis gratuit en 24 h — sans engagement.`,
        ],
      ]);
    }

    // ── Délai ─────────────────────────────────────────────────────────────
    case 'delai': {
      const isGoogleDelay = q.slug === 'combien-de-temps-pour-remonter-dans-google';

      if (isGoogleDelay) {
        return pick('delai-google-answer', [
          [
            `Le référencement naturel est un investissement à moyen terme. ${localCtx}. Pour remonter sur des requêtes locales comme « ${s1} ${city.name} » ou « ${s2} ${city.name} », comptez généralement 3 à 6 mois avant de voir des résultats significatifs dans les SERPs Google, et 6 à 12 mois pour des positions stables en top 3 sur des mots-clés concurrentiels.`,
            `Cette durée dépend de plusieurs facteurs propres au marché ${city.gentile} : l'ancienneté du domaine, la qualité du contenu existant, le niveau de concurrence sur vos mots-clés prioritaires (${s1}, ${s2}), et la cadence des actions d'optimisation mises en place. Un site lancé avec de bonnes bases techniques peut progresser plus vite qu'un site refondé depuis zéro.`,
            `Trinity Studio intègre le SEO local dès la conception de chaque site ${loc} : balisage Schema.org, contenu géolocalisé ciblant les requêtes du bassin ${city.region}, profil Google Business optimisé, et plan d'acquisition de liens régionaux. Ces actions de fond réduisent significativement le délai avant d'atteindre une visibilité locale concrète. Devis gratuit sous 24 h.`,
          ],
          [
            `Combien de temps faut-il pour remonter dans Google ${loc} ? La réponse honnête : 3 à 6 mois pour les premières progressions notables, 6 à 12 mois pour une stabilisation en première page sur vos requêtes cibles. ${localCtx} — un marché où la concurrence digitale est déjà bien installée sur ${s1} et ${s2}.`,
            `Plusieurs leviers accélèrent cette progression pour les entreprises de ${city.name} : l'optimisation technique (Core Web Vitals, structure sémantique, balises hreflang si multilingue), la création de contenus ciblant des requêtes de longue traîne encore accessibles dans le ${city.region}, et le développement de la notoriété locale via les citations et avis Google.`,
            `Notre approche chez Trinity Studio part d'un audit initial des positions de départ et des opportunités locales. Nous construisons ensuite un plan d'actions sur 3 mois avec des KPIs mesurables — trafic organique, positions sur les requêtes ${city.name}, leads entrants. L'objectif est de montrer des résultats concrets, pas juste du trafic.`,
          ],
          [
            `La patience est de mise en SEO, mais elle peut être raccourcie par une stratégie bien pensée. ${localCtx}. Sur des requêtes locales comme « ${s1} ${city.name} » ou des termes de longue traîne spécifiques à votre secteur, des premières améliorations sont visibles en 2 à 4 mois avec un travail rigoureux.`,
            `Les facteurs qui jouent en votre faveur ${loc} : une concurrence locale parfois moins aguerrie sur le SEO technique qu'à Paris ou Lyon, une intention de recherche clairement locale qui favorise les sites ancrés dans ${city.region}, et un profil Google Business bien renseigné qui booste rapidement la visibilité locale sans attendre les effets du SEO organique.`,
            `Trinity Studio livre chaque site avec un audit SEO de départ et un suivi mensuel des positions sur les requêtes prioritaires ${city.name}. Nous vous montrons concrètement où vous en êtes et ce que chaque action apporte. C'est la différence entre un travail de fond et un effet d'annonce.`,
          ],
        ]);
      }

      // Délai de création de site
      return pick('delai-creation-answer', [
        [
          `La durée de création d'un site web dépend directement de sa complexité. ${localCtx}. Pour une entreprise ${city.gentile} dans le secteur ${s1}, une vitrine professionnelle peut être livrée en 3 à 5 jours ouvrés avec Trinity Studio ; un e-commerce structuré demande 2 à 4 semaines ; une application web sur-mesure peut nécessiter 4 à 8 semaines selon les fonctionnalités.`,
          `Ces délais s'expliquent par le processus de création : cadrage (1 jour), maquette et validation (2 à 4 jours), développement (3 à 15 jours selon la complexité), intégration de contenu et tests (2 à 3 jours), mise en ligne et optimisation technique (1 jour). Chaque étape est validée avec vous avant de passer à la suivante — pas de mauvaise surprise à la livraison.`,
          `Pour les entreprises de ${city.name} actives dans ${s2}, nous conseillons de prévoir un délai de validation plus long si plusieurs parties prenantes sont impliquées dans les retours. Notre règle : nous tenons les délais annoncés au devis, sans dérive de planning. Un interlocuteur unique pilote votre projet du cadrage à la mise en ligne.`,
        ],
        [
          `Créer un site web ${loc} : combien de temps prévoir ? La réponse dépend de votre périmètre. Pour une vitrine TPE simple avec 5 à 7 pages, comptez 3 à 7 jours. Pour un e-commerce avec catalogue, paiement et back-office, prévoyez 3 à 5 semaines. Pour une application métier sur-mesure, le chantier peut s'étendre de 6 semaines à 3 mois.`,
          `${city.name} compte ${pop} habitants et un tissu économique structuré autour de ${top3}. Selon votre secteur, les attentes fonctionnelles varient : un acteur de ${s1} privilégiera un site rapide et optimisé SEO local ; un commerçant de ${s2} aura besoin d'un catalogue et d'un tunnel de paiement rodé. Ces besoins métier influencent directement le délai de production.`,
          `Chez Trinity Studio, nos sprints sont courts et calibrés pour ne pas bloquer votre activité. Vous validez chaque jalon, vous pouvez ajuster en cours de route, et vous disposez d'un site en ligne dans les délais annoncés. Pour les entreprises ${city.gentile} qui ont besoin d'une mise en ligne rapide, nous pouvons prioriser les essentiels et livrer une V1 opérationnelle en quelques jours.`,
        ],
        [
          `Le délai de création d'un site web est souvent sous-estimé — ou à l'inverse surestimé par des agences qui allongent les plannings pour justifier leurs tarifs. ${localCtx}. Notre expérience avec les entreprises de ${city.region} nous a appris que la qualité n'est pas liée à la durée : c'est la méthode qui fait la différence.`,
          `Pour un projet ${loc} dans le secteur ${s1} : comptez 3 à 5 jours pour une vitrine professionnelle propre et optimisée, 2 à 4 semaines pour un e-commerce fonctionnel, 4 à 8 semaines pour un développement applicatif. Ces fourchettes incluent les allers-retours de validation avec vous — nous ne « livrons » pas un site sans votre accord à chaque étape.`,
          `La vraie question n'est pas seulement « combien de temps », mais « quelle V1 minimale est viable pour commencer à générer des résultats ? ». Trinity Studio aide les entreprises ${city.gentile} à prioriser l'essentiel pour un lancement rapide, puis à itérer. Devis gratuit sous 24 h avec planning détaillé.`,
        ],
      ]);
    }

    // ── Technique ─────────────────────────────────────────────────────────
    case 'technique': {
      // Pools spécifiques par question technique
      const techAnswers: Record<string, string[][]> = {
        'quel-cms-choisir-pour-mon-site-web': [
          [
            `Choisir un CMS est une décision structurante pour votre présence en ligne. ${localCtx} — ce qui signifie que le CMS retenu doit être pérenne, maintenable et performant pour le SEO local. Les trois options les plus courantes pour les entreprises de ${city.name} : WordPress (flexibilité maximale, excellent SEO), Shopify (e-commerce clé en main), et les solutions headless comme Next.js ou Webflow (performance et personnalisation maximales).`,
            `WordPress représente encore environ 40 % du web mondial et reste le choix dominant pour les sites vitrine, les blogs et les sites B2B dans les secteurs ${s1} et ${s2}. Sa communauté, ses extensions et son potentiel SEO sont imbattables. Shopify s'impose dès que votre cœur de métier est la vente en ligne, avec un tunnel de paiement robuste et des intégrations logistiques natives.`,
            `Trinity Studio travaille principalement avec React/Next.js et Webflow pour les projets premium, et WordPress pour les projets orientés contenu. ${city.name} concentre des entreprises exigeantes sur la performance — nous recommandons toujours de choisir le CMS en fonction de votre usage réel, pas de la mode. Consultation gratuite pour trouver la solution adaptée à votre secteur ${s1}.`,
          ],
          [
            `La question du CMS ${loc} revient souvent dans nos échanges avec des entreprises ${city.gentile} qui comparent leurs options. La réponse dépend de votre usage : si vous publiez régulièrement du contenu, WordPress reste imbattable en termes de facilité d'édition. Si vous vendez des produits, Shopify ou WooCommerce sont mieux adaptés. Si vous cherchez une performance maximale, un développement React/Next.js s'impose.`,
            `Pour les entreprises de ${city.name} actives dans ${s1} et ${s2}, voici notre grille de décision : vitrine avec blog → WordPress ; boutique en ligne → Shopify ; site institutionnel design-driven → Webflow ; application métier → Next.js. Ces recommandations sont aussi guidées par le SEO : WordPress et Next.js offrent les meilleures options de contrôle sémantique.`,
            `Le piège à éviter : choisir un CMS en fonction du tarif de la mise en production, sans penser aux coûts de maintenance et d'évolution. Wix ou Squarespace semblent abordables au départ mais rendent la migration coûteuse. Trinity Studio conseille des solutions pérennes, exportables, adaptées à votre marché ${city.region}. Devis gratuit avec recommandation CMS incluse.`,
          ],
          [
            `Quel CMS pour votre projet ${loc} ? ${localCtx}. Il n'y a pas de CMS universel — chaque solution a ses forces selon le contexte. Pour les entreprises ${city.gentile} du secteur ${s1}, nous observons une majorité de projets WordPress (blog, vitrine, B2B) et Shopify (e-commerce). Les projets nécessitant une performance maximale ou une logique applicative migrent vers Next.js.`,
            `Les critères de choix qui comptent vraiment : la facilité de mise à jour en interne (qui va gérer le site au quotidien ?), la robustesse SEO (structure des URLs, balises, vitesse), la pérennité de la solution (évitez les outils sans communauté active) et la compatibilité avec vos outils existants (CRM, ERP, newsletter). Ces critères varient selon que vous êtes une TPE de ${s2} ou une PME de ${s1}.`,
            `Chez Trinity Studio, notre conseil est toujours ancré dans votre réalité opérationnelle ${loc}. Nous ne recommandons pas un CMS parce qu'il est tendance : nous évaluons vos contraintes, votre équipe interne et vos objectifs SEO avant de préconiser. La réunion de cadrage est gratuite et sans engagement.`,
          ],
        ],
        'c-est-quoi-un-site-responsive': [
          [
            `Un site web responsive est un site dont la mise en page s'adapte automatiquement à la taille et à l'orientation de l'écran de l'utilisateur — ordinateur, tablette ou smartphone. ${localCtx} : plus de 65 % des recherches Google y sont effectuées depuis un mobile, ce qui fait du responsive design un prérequis absolu, pas une option.`,
            `Techniquement, le responsive repose sur des grilles fluides CSS (Flexbox, Grid), des images adaptatives et des media queries qui réorganisent les blocs de contenu selon la largeur d'écran. Pour les entreprises de ${city.name} actives dans ${s1} et ${s2}, cela signifie concrètement : menus repliables sur mobile, images compressées pour les connexions lentes, boutons d'action (appel, devis) accessibles d'un pouce.`,
            `Google pénalise dans ses résultats de recherche les sites non-responsives depuis 2015 (Mobile-First Indexing). Pour une entreprise ${city.gentile}, un site non responsive perd des positions sur « ${s1} ${city.name} » directement au profit de concurrents mieux optimisés. Trinity Studio livre 100 % de ses sites en responsive natif, avec des tests sur les appareils les plus courants utilisés dans le bassin ${city.region}.`,
          ],
          [
            `La définition d'un site responsive : c'est un site qui s'affiche correctement quel que soit l'appareil utilisé pour le consulter. ${city.name} (${pop} habitants) est une ville dont la population utilise massivement le mobile pour ses recherches locales — «${s2} ${city.name}», «${s1} ${city.name}» — ce qui rend le responsive design absolument fondamental pour votre visibilité.`,
            `En pratique, un site responsive repose sur trois piliers : une grille CSS fluide (les éléments se redimensionnent proportionnellement), des points de rupture (breakpoints) qui réorganisent la mise en page à 768 px, 480 px et 320 px, et des images servies dans la taille optimale selon l'écran. Ces techniques évitent le zoom horizontal agaçant et les textes illisibles sur mobile.`,
            `Pour les entreprises ${city.gentile}, un site non responsive génère un taux de rebond mobile élevé : les visiteurs repartent aussitôt sans convertir. Trinity Studio intègre le responsive dès le cadrage — ce n'est pas un ajout après coup. Chaque composant est conçu « mobile first » : l'expérience mobile est parfaite, l'expérience desktop l'est aussi.`,
          ],
          [
            `Un site responsive, c'est simplement un site web « intelligent » qui détecte automatiquement l'écran du visiteur et adapte sa mise en page en conséquence. Sans responsive, votre site s'affiche en miniature sur iPhone ou avec un défilement horizontal inconfortable. Dans une ville comme ${city.name}, où ${pop} habitants utilisent massivement leurs smartphones, c'est une condition non négociable.`,
            `Les avantages du responsive vont au-delà de l'esthétique : Google référence en priorité la version mobile des sites (Mobile-First Indexing), un site responsive réduit les coûts car vous n'avez qu'une seule base de code à maintenir (vs une version desktop et une version mobile séparées), et l'expérience utilisateur unifiée réduit le taux de rebond, ce qui profite au SEO local sur les requêtes ${city.name}.`,
            `Tous les sites livrés par Trinity Studio sont nativement responsives — c'est un standard de base, pas une option payante. Nous testons systématiquement sur les appareils les plus courants utilisés par les clients potentiels de votre secteur ${s1} dans le bassin ${city.region}. Un responsive mal exécuté nuit autant qu'un site non responsive.`,
          ],
        ],
        'combien-de-pages-pour-un-site-vitrine': [
          [
            `Le nombre de pages d'un site vitrine impacte directement votre référencement SEO et l'expérience de vos visiteurs. ${localCtx}. Pour une entreprise ${city.gentile} du secteur ${s1}, un site vitrine efficace comprend typiquement 6 à 8 pages essentielles : accueil (H1 localisé ${city.name}), présentation des services, page « À propos », page de réalisations ou portfolio, page de contact, et idéalement une section blog pour le SEO de long terme.`,
            `Chaque page supplémentaire bien ciblée est une opportunité SEO supplémentaire. Pour les entreprises de ${city.name}, nous recommandons d'ajouter des pages dédiées aux services les plus recherchés localement : si votre activité couvre ${s1} et ${s2}, une page par service avec le nom de la ville dans l'URL (ex : /service-${city.slug}) permet de capter des requêtes à forte intention locale.`,
            `La règle d'or : la qualité prime sur la quantité. 6 pages bien rédigées, optimisées pour le SEO local ${city.region} et structurées pour la conversion valent mieux que 20 pages fines sans contenu utile. Trinity Studio calibre l'arborescence de votre site sur les requêtes réellement tapées par vos clients potentiels ${city.gentile}.`,
          ],
          [
            `Combien de pages pour votre site vitrine ${loc} ? La réponse juste est : autant que nécessaire pour couvrir vos services et vos cibles SEO, ni plus ni moins. Pour la plupart des TPE et PME ${city.gentile} du secteur ${s1}, 5 à 8 pages constituent la colonne vertébrale d'un site qui performe.`,
            `Structure recommandée pour un site vitrine ${city.name} : 1) Accueil — présentation générale et valeur ajoutée principale ; 2) Services — une page par service majeur ou une page structurée en sections ; 3) À propos — crédibilité et storytelling ; 4) Réalisations / portfolio — preuve sociale ; 5) Blog — alimentation régulière pour le SEO ; 6) Contact — conversion. Cette structure offre un maillage interne naturel qui favorise le référencement sur ${s2} et ${s1}.`,
            `Pour les entreprises de ${city.region}, nous recommandons également d'envisager des pages géolocalisées si vous couvrez plusieurs zones : une page « ${s1} ${city.name} » et une page « ${s2} ${city.name} » permettent de capter des volumes de recherche distincts avec un effort réduit. Trinity Studio construit ces architectures de contenu dès le départ pour maximiser la visibilité locale.`,
          ],
          [
            `La question du nombre de pages cache souvent une vraie question de stratégie SEO. ${localCtx} : chaque page bien optimisée est une entrée dans Google pour capter des requêtes locales. Pour un site vitrine à ${city.name}, l'essentiel tient en 6 pages, mais la progression se construit avec le temps via le blog et les pages de services géolocalisées.`,
            `Voici la structure minimale efficace pour une entreprise ${city.gentile} : Accueil (ciblant « [votre activité] ${city.name} »), page Services découpée par offre, page À propos avec signaux de confiance, page Réalisations, page Contact (avec formulaire et numéro cliquable sur mobile), et optionnellement une page Tarifs si vous opérez dans un secteur où la transparence tarifaire est valorisée comme ${s1} ou ${s2}.`,
            `Trinity Studio inclut systématiquement une analyse des mots-clés locaux de ${city.name} dans le cadrage : nous identifions quelles pages créer dès le départ pour capter les requêtes à fort potentiel de votre marché ${city.region}. L'arborescence n'est jamais décidée au hasard ou copiée d'un template générique.`,
          ],
        ],
        'quelle-difference-site-vitrine-e-commerce': [
          [
            `Site vitrine ou e-commerce ? C'est l'une des premières questions que se posent les entreprises ${city.gentile} qui lancent leur présence en ligne. ${localCtx}, les deux types de sites ont des objectifs fondamentalement différents. Un site vitrine présente votre entreprise, vos services et vos coordonnées — son but est de générer des contacts (appels, formulaires, visites en point de vente). Un site e-commerce, lui, vend directement en ligne.`,
            `La différence clé se situe dans le tunnel de conversion. Sur un site vitrine, le visiteur découvre votre offre, juge votre crédibilité et vous contacte. Sur un e-commerce, il sélectionne un produit, l'ajoute au panier, paye en ligne et suit sa commande. Ces deux parcours impliquent des technologies différentes : le site vitrine peut tourner sur WordPress ou Webflow, l'e-commerce requiert Shopify, WooCommerce ou une solution sur-mesure avec passerelle de paiement.`,
            `Pour les entreprises du secteur ${s1} à ${city.name}, le choix dépend de votre modèle : si vous vendez des produits physiques ou numériques directement au consommateur, l'e-commerce s'impose. Si vous vendez une prestation de service, un site vitrine bien optimisé avec un formulaire de devis est plus efficace et moins coûteux à maintenir. Trinity Studio vous aide à trancher selon votre marché réel.`,
          ],
          [
            `La distinction entre site vitrine et site e-commerce va au-delà du simple tunnel d'achat. ${city.name} (${pop} habitants) concentre des entreprises de ${top3} avec des modèles commerciaux très différents — et le bon choix de format web impacte directement la performance digitale.`,
            `Un site vitrine est conçu pour présenter, convaincre et déclencher un contact. Son KPI principal est le nombre de leads entrants (appels, formulaires, RDV). Un site e-commerce est conçu pour vendre : son KPI est le chiffre d'affaires en ligne, le panier moyen et le taux de retour client. Ces objectifs différents impliquent des architectures de page, des CTA et des analyses très différentes.`,
            `Pour les entreprises ${city.gentile}, notre recommandation est souvent hybride : démarrer par un site vitrine solide avec SEO local, mesurer les résultats pendant 6 mois, puis envisager d'ajouter un module e-commerce si la demande le justifie. Cette approche réduit le risque et l'investissement initial. Trinity Studio accompagne cette progression à chaque étape.`,
          ],
          [
            `Vitrine ou e-commerce ${loc} — deux stratégies web, deux niveaux d'investissement, deux logiques de conversion. ${localCtx}, la grande majorité des TPE et PME de ${s1} et ${s2} démarrent par un site vitrine qui les rend visibles localement avant d'envisager la vente en ligne.`,
            `Le site vitrine couvre les besoins fondamentaux : présence Google, crédibilité en ligne, tunnel de prise de contact. Son budget de départ est généralement entre 500 € et 3 000 €. L'e-commerce nécessite un investissement plus important (catalogue, paiement, gestion des stocks, retours) — comptez entre 1 000 € et 10 000 € selon la profondeur fonctionnelle.`,
            `La décision dépend de votre canal de vente actuel : si vos clients passent par le téléphone, une vitrine suffit. Si une part de votre chiffre d'affaires peut se faire en ligne (produits, cours, réservations), l'e-commerce devient pertinent. Trinity Studio réalise les deux types de projets et vous conseille objectivement selon votre secteur ${city.region}.`,
          ],
        ],
        'faut-il-un-hebergement-pour-son-site-web': [
          [
            `Oui, tout site web nécessite un hébergement pour être accessible sur Internet. ${localCtx} — ce qui signifie que le choix d'un hébergeur de qualité est crucial pour votre visibilité Google et l'expérience de vos visiteurs. Sans hébergement, votre site n'existe tout simplement pas sur le web.`,
            `Les options disponibles pour une entreprise ${city.gentile} vont de l'hébergement mutualisé (3 à 10 €/mois, adapté aux sites vitrine avec trafic modéré) au VPS (15 à 80 €/mois, pour des sites à trafic moyen ou des e-commerces) jusqu'au serveur dédié ou cloud (100 €/mois et plus, pour les applications à fort trafic). Pour la plupart des entreprises de ${s1} à ${city.name}, un hébergement mutualisé performant ou un VPS suffisent largement.`,
            `Trinity Studio intègre l'hébergement dans ses offres globales : nous recommandons des solutions adaptées à votre trafic réel et supervisons la mise en ligne, les sauvegardes automatiques et la sécurité. Vous n'avez pas à gérer un panel d'hébergement en solo — c'est compris dans notre accompagnement technique.`,
          ],
          [
            `L'hébergement est le « loyer » de votre présence en ligne : impossible de s'en passer. Pour les entreprises de ${city.name} qui lancent ou renouvellent leur site web, la question de l'hébergement cache des enjeux importants : vitesse de chargement (impact direct sur le SEO et le taux de conversion), disponibilité (uptime), sécurité et sauvegardes.`,
            `Les acteurs du secteur ${s1} ${loc} ont généralement besoin d'un hébergement mutualisé ou d'un VPS selon le trafic attendu. Budget indicatif : 3 à 10 €/mois pour un site vitrine standard, 15 à 50 €/mois pour un e-commerce ou un site à fort trafic, 50 à 150 €/mois pour une application web avec base de données lourde. Ces coûts sont souvent mutualisés dans le forfait maintenance proposé par votre agence.`,
            `Chez Trinity Studio, nous gérons l'hébergement pour nos clients ${city.gentile} sur des serveurs européens (conformité RGPD), avec monitoring 24/7, sauvegardes quotidiennes et certificat SSL inclus. Vous n'avez pas à vous soucier de la technique — nous nous occupons de l'infrastructure pour que vous puissiez vous concentrer sur votre activité ${s2}.`,
          ],
          [
            `L'hébergement web est une dépense inévitable mais souvent mal comprise. ${localCtx}. Pour les entreprises ${city.gentile} qui créent ou renouvellent leur site, voici ce qu'il faut savoir : l'hébergement détermine en partie la vitesse de votre site (Core Web Vitals), ce qui impacte directement votre positionnement Google sur les requêtes locales ${city.name}.`,
            `Ne confondez pas hébergement et nom de domaine : le domaine (votre adresse web, ex : monentreprise.fr) coûte 8 à 20 €/an ; l'hébergement (le serveur qui stocke et sert votre site) coûte 3 à 150 €/mois selon les ressources. Pour ${s1} à ${city.name}, un hébergement mutualisé chez un acteur sérieux (OVH, Infomaniak, o2switch) offre un très bon rapport qualité-prix.`,
            `Trinity Studio inclut la gestion d'hébergement dans ses offres globales : sélection du serveur adapté, configuration, migration depuis votre hébergeur actuel si nécessaire, et supervision continue. Pas besoin de vous plonger dans les panneaux d'administration — nous gérons la technique pour que votre site soit toujours rapide et disponible.`,
          ],
        ],
        'quelle-difference-wordpress-wix': [
          [
            `WordPress vs Wix : deux philosophies très différentes de la création web. ${localCtx}, où les entreprises ${city.gentile} cherchent des outils pérennes et performants pour leur présence en ligne. WordPress est un CMS open source (gratuit, auto-hébergé) utilisé par 40 % des sites sur le web : il offre une liberté totale de personnalisation, un excellent SEO et une communauté immense. Wix est un éditeur SaaS (abonnement mensuel) qui héberge votre site sur ses propres serveurs.`,
            `Les différences concrètes pour une entreprise de ${s1} ou ${s2} à ${city.name} : avec WordPress, vous possédez votre site et pouvez le migrer chez n'importe quel hébergeur ; avec Wix, vous louez votre présence en ligne sur les serveurs de Wix. WordPress requiert des compétences techniques ou un prestataire pour les mises à jour ; Wix est plus accessible en autonomie mais vous enferme dans son écosystème.`,
            `Pour les objectifs de SEO local sur ${city.name} et ${city.region}, WordPress reste supérieur grâce au contrôle fin des balises, des URLs, du balisage structuré et des sitemaps. Trinity Studio travaille principalement avec WordPress, React/Next.js et Webflow pour des raisons de performance et de pérennité — nous vous expliquerons pourquoi Wix n'est pas notre recommandation pour une entreprise ${city.gentile} ambitieuse.`,
          ],
          [
            `La comparaison WordPress / Wix revient souvent lors de nos échanges avec des entreprises ${city.gentile}. Résumé en une phrase : WordPress est un outil professionnel pour ceux qui veulent contrôle et performance ; Wix est un outil grand public pour ceux qui veulent de la simplicité sans contrainte technique immédiate — mais avec des limites à terme.`,
            `Pour les entreprises de ${city.name} actives dans ${s1} et ${s2}, les limitations de Wix se font sentir rapidement : impossibilité de migrer le contenu facilement, performance moindre sur le SEO technique, coûts mensuels croissants avec les options (boutique, réservation, emails), et personnalisation du code restreinte. WordPress offre à l'inverse une extensibilité quasi illimitée avec ses 60 000 extensions.`,
            `Notre conseil pratique ${loc} : si vous avez besoin d'un site professionnel qui vous appartient, qui peut évoluer et qui performe sur Google, choisissez WordPress (avec un professionnel pour la configuration) ou Webflow. Si vous cherchez juste une page d'atterrissage rapide à tester, Wix peut dépanner temporairement. Trinity Studio vous aide à faire le bon choix selon votre ambition à 3 ans.`,
          ],
          [
            `WordPress ou Wix pour votre entreprise ${loc} ? La distinction fondamentale : propriété vs location. Avec WordPress auto-hébergé, vous êtes propriétaire de votre site, de votre contenu et de vos données. Avec Wix, vous louez votre présence sur les serveurs de Wix — si vous arrêtez de payer ou si Wix ferme ses portes, vous perdez tout.`,
            `Sur le plan SEO local ${city.name}, WordPress prend l'avantage : contrôle total des balises meta, des URLs structurées, du balisage Schema.org, de la vitesse via le cache et le CDN. Wix a fait des progrès mais reste en retrait sur le SEO technique, ce qui impacte votre visibilité sur les requêtes locales du bassin ${city.region}.`,
            `Pour les entreprises ${city.gentile} du secteur ${s1}, notre recommandation est claire : investissez dans un WordPress bien configuré (ou une alternative moderne comme Next.js) plutôt que dans un abonnement Wix dont les coûts s'accumulent sans vous appartenir. Trinity Studio propose des audits gratuits de vos outils existants avant tout nouveau projet.`,
          ],
        ],
      };

      // Utiliser les pools spécifiques si disponibles, sinon fallback générique
      const specificAnswers = techAnswers[q.slug];
      if (specificAnswers) {
        return pick('tech-specific', specificAnswers);
      }

      // Fallback générique pour les questions techniques sans pool dédié
      return pick('tech-generic-answer', [
        [
          `${q.question} est une question technique que se posent régulièrement les dirigeants d'entreprises ${city.gentile}. ${localCtx}. La réponse directe : ${q.shortAnswer}`,
          `Pour les entreprises de ${city.name} actives dans ${s1} et ${s2}, les implications pratiques sont importantes : comprendre ce concept vous aide à mieux dialoguer avec votre prestataire web, à prendre des décisions éclairées sur votre infrastructure, et à identifier rapidement les problèmes éventuels sur votre présence en ligne.`,
          `Trinity Studio explique systématiquement ces enjeux techniques en langage clair à ses clients ${city.gentile}. Notre approche : pas de jargon inutile, des recommandations pragmatiques adaptées à votre taille d'entreprise et à votre secteur ${s1}. Consultez-nous gratuitement pour démêler vos questions techniques.`,
        ],
        [
          `La réponse à ${q.question.toLowerCase().replace(/\?$/, '').trim()} dépend de votre contexte. ${localCtx}. En synthèse : ${q.shortAnswer}`,
          `Pour concrétiser, prenons le cas d'une entreprise de ${s1} à ${city.name} : ces enjeux techniques se traduisent par des choix concrets sur votre budget, votre planning et votre stratégie de visibilité. Bien maîtriser ces aspects évite des dépenses inutiles et des regrets lors des évolutions de votre site.`,
          `Chez Trinity Studio, nous vulgarisons ces concepts pour que nos clients ${city.gentile} puissent être de vrais partenaires dans leur projet web, pas juste des signataires de devis. Un projet bien compris est un projet livré sans mauvaise surprise — c'est notre philosophie pour chaque réalisation en ${city.region}.`,
        ],
      ]);
    }

    // ── Agence ──────────────────────────────────────────────────────────────
    case 'agence': {
      const agencyAnswers: Record<string, string[][]> = {
        'faut-il-un-site-web-pour-son-entreprise': [
          [
            `La question peut sembler rhétorique en 2026, mais elle mérite une vraie réponse. ${localCtx}. Pour les entreprises ${city.gentile} dans les secteurs ${s1} et ${s2}, ne pas avoir de site web représente un manque à gagner concret : 70 à 80 % des consommateurs recherchent une entreprise en ligne avant de la contacter, même pour des achats locaux.`,
            `Un site web n'est pas juste une carte de visite digitale : c'est un commercial disponible 24h/24, 7j/7, capable de répondre aux questions de vos prospects, de présenter vos réalisations et de déclencher des demandes de devis sans que vous soyez disponible. Pour une entreprise de ${city.name} dans le secteur ${s1}, ce canal d'acquisition fonctionne même quand vous dormez.`,
            `Sans site web, votre entreprise est aussi invisible que si elle n'était pas dans l'annuaire téléphonique il y a 30 ans. Les clients potentiels ${city.gentile} qui cherchent votre service sur Google verront vos concurrents, pas vous. Trinity Studio aide les entreprises de ${city.region} à se lancer ou à refondre leur présence en ligne pour capter cette demande locale inexploitée.`,
          ],
          [
            `Faut-il un site web pour son entreprise ${loc} en 2026 ? La réponse est oui, avec une nuance : un site qui ne sert à rien vaut moins qu'une présence Google Business soignée. Mais un site bien construit surpasse tous les autres canaux d'acquisition organique sur le long terme pour les entreprises du secteur ${s1} à ${city.name}.`,
            `Les données parlent : 81 % des acheteurs font des recherches en ligne avant tout achat, même en magasin physique. À ${city.name} (${pop} habitants), vos clients potentiels cherchent « ${s1} ${city.name} », « ${s2} ${city.name} » — si votre entreprise n'apparaît pas, ce sont vos concurrents qui récupèrent ces prospects qualifiés.`,
            `Trinity Studio a accompagné de nombreuses entreprises ${city.gentile} qui fonctionnaient uniquement sur recommandation. Dans tous les cas, la mise en ligne d'un site optimisé a généré de nouveaux clients qui n'auraient jamais trouvé l'entreprise autrement. C'est un investissement à ROI mesurable — devis gratuit pour estimer le vôtre.`,
          ],
          [
            `La question « faut-il un site web ? » cache souvent une autre question : « est-ce que ça vaut vraiment l'investissement pour mon activité ${loc} ? ». Réponse directe pour les entreprises ${city.gentile} : oui, si vous souhaitez continuer à croître. Non si vous êtes à plein régime et ne pouvez pas absorber plus de clients — mais c'est rarement le cas.`,
            `Le marché local de ${city.name} est structuré autour de ${top3}. Dans ces secteurs, la visibilité digitale est devenue un facteur de crédibilité : un prospect qui ne trouve pas votre site se demandera si votre entreprise est sérieuse. Cela joue autant que le bouche-à-oreille, qui atteint ses limites à partir d'un certain volume d'activité.`,
            `Notre conseil concret : commencez par un site vitrine simple, bien référencé localement, avec un formulaire de contact optimisé. Mesurez les résultats sur 3 mois. Puis itérez. Trinity Studio propose des sites vitrine opérationnels en 3 jours pour les entreprises ${city.gentile} qui veulent se lancer sans surinvestir.`,
          ],
        ],
        'vaut-il-mieux-agence-ou-freelance': [
          [
            `Agence web ou freelance pour votre projet ${loc} ? Cette question n'a pas de réponse universelle, mais elle a une réponse adaptée à votre situation. ${localCtx}. Pour une TPE du secteur ${s1}, un freelance expérimenté offre souvent plus de réactivité et des tarifs plus compétitifs. Pour une PME structurée qui a besoin d'accompagnement stratégique, de continuité et d'une équipe pluridisciplinaire, une agence s'impose.`,
            `Les avantages d'une agence web pour les entreprises ${city.gentile} : une équipe complète (designer, développeur, expert SEO, chef de projet), une garantie de continuité si un intervenant change, une responsabilité contractuelle claire, et souvent des process plus structurés. Les inconvénients : des tarifs supérieurs, parfois moins de personnalisation et un interlocuteur qui n'est pas toujours le même.`,
            `Les avantages d'un freelance : tarifs généralement 20 à 40 % inférieurs à une agence, interlocuteur unique et réactif, souplesse d'organisation. Les risques : dépendance à une seule personne (maladie, surcharge, changement d'activité), absence de compétences pluridisciplinaires pour les projets complexes. Trinity Studio est une agence à taille humaine qui combine les avantages des deux : tarifs compétitifs, interlocuteur dédié, équipe solide.`,
          ],
          [
            `La comparaison agence / freelance ${loc} dépend de trois critères : la complexité du projet, votre budget et votre besoin de continuité. ${city.name} (${pop} habitants) concentre une offre variée — freelances locaux, agences régionales, agences nationales — avec des profils et des tarifs très différents.`,
            `Pour un site vitrine simple à ${city.name} dans le secteur ${s2} : un freelance bien référencé peut parfaitement convenir si vous vérifiez ses références et sa disponibilité sur le long terme. Pour un projet e-commerce, une application métier ou une stratégie SEO locale ambitieuse sur ${s1} : l'agence s'impose pour la pluridisciplinarité et la gestion de projet structurée.`,
            `Trinity Studio se positionne intentionnellement à mi-chemin : une vraie équipe, des tarifs transparents sans la prime « grande agence », et un interlocuteur dédié tout au long du projet. Nos références ${city.region} sont disponibles sur demande. Devis gratuit pour comparer avec les offres que vous avez reçues.`,
          ],
          [
            `Choisir entre une agence et un freelance ${loc} : voici notre analyse sans langue de bois. Une agence comme Trinity Studio n'est pas objectivement supérieure à un bon freelance dans tous les cas — mais elle l'est dans certaines situations précises : projets complexes nécessitant design + développement + SEO, besoin de continuité sur 12-24 mois, PME qui veulent un partenaire et pas juste un exécutant.`,
            `Les entreprises de ${city.name} dans le secteur ${s1} nous demandent souvent comment comparer les devis d'une agence et d'un freelance. Notre conseil : comparez les livrables réels (pas juste le prix), vérifiez les références sectorielles et demandez un plan de projet détaillé. Un freelance à 800 € qui livre exactement ce qu'il faut vaut mieux qu'une agence à 3 000 € qui livre un site générique.`,
            `Ce que Trinity Studio apporte concrètement aux entreprises ${city.gentile} : la rigueur d'une agence (process, contrat, garantie), la réactivité d'un partenaire humain (pas de ticket de support impersonnel), et une expertise SEO locale centrée sur ${city.name} et ${city.region}. Devis comparatif disponible sous 24 h.`,
          ],
        ],
        'comment-choisir-son-agence-web': [
          [
            `Choisir son agence web ${loc} est une décision importante : c'est un partenariat qui s'inscrit dans la durée. ${localCtx}. Les critères de sélection qui comptent vraiment ne sont pas forcément ceux qui semblent les plus évidents. Voici notre guide pratique pour les entreprises ${city.gentile}.`,
            `Les 5 critères clés à évaluer : 1) Le portfolio — cherchez des réalisations dans votre secteur (${s1}, ${s2}) et vérifiez les performances réelles (vitesse, SEO) pas juste le design. 2) Les références clients — contactez les anciens clients directement. 3) La transparence tarifaire — un devis flou cache toujours des surcoûts. 4) La maîtrise du SEO local — une agence qui ne parle pas de ${city.name} dans sa stratégie vous propose un site sans visibilité. 5) La clarté du process — vous devez comprendre qui fait quoi et quand.`,
            `Red flags à éviter ${loc} : une agence qui promet la première page Google en 30 jours, des contrats d'engagement longs sans clause de sortie, des tarifs anormalement bas (souvent synonymes de templates non maintenus), une incapacité à expliquer ses choix techniques. Trinity Studio publie ses tarifs, ses méthodes et ses références — transparence totale avant signature.`,
          ],
          [
            `Comment choisir son agence web ${loc} sans se tromper ? La question mérite une réponse structurée. ${city.name} compte plusieurs agences et freelances web — toutes ne sont pas au même niveau en termes de compétences SEO, de process projet et de qualité de livraison.`,
            `Méthode pratique pour sélectionner : demandez un devis détaillé (pas une enveloppe globale), exigez des références de clients similaires à votre profil (${s1}, taille d'entreprise), posez la question des délais de livraison réels et des pénalités de retard, et demandez comment sera géré votre site après la mise en ligne. Les réponses à ces questions vous diront plus sur la qualité de l'agence que n'importe quelle présentation commerciale.`,
            `Trinity Studio répond à toutes ces questions avant signature : portfolio sectoriel, références clients disponibles, planning détaillé avec jalons, tarifs transparents et accompagnement post-livraison documenté. Nous accompagnons des entreprises ${city.gentile} depuis plusieurs années — vos questions méritent des réponses directes.`,
          ],
          [
            `La sélection d'une agence web ${loc} est souvent rendue difficile par des argumentaires similaires (« équipe expérimentée », « solutions sur-mesure », « accompagnement personnalisé ») et des devis difficiles à comparer. Voici comment s'y retrouver.`,
            `Critères objectifs à comparer pour les entreprises de ${city.name} dans ${s1} : la performance réelle des sites livrés (PageSpeed Insights sur les réalisations), la qualité du SEO des sites clients (positions sur des requêtes locales testables), la réactivité en phase de devis (indicateur de la réactivité future), et la clarté des CGV (propriété du code, conditions de sortie du contrat).`,
            `Chez Trinity Studio, nous encourageons nos prospects ${city.gentile} à comparer nos devis avec ceux de la concurrence — c'est sain. Ce que nous promettons : des délais tenus, un code qui vous appartient, un accompagnement SEO local centré sur ${city.name} et ${city.region}, et une transparence totale sur chaque poste budgétaire. Demandez votre devis gratuit pour commencer la comparaison.`,
          ],
        ],
      };

      const specificAgencyAnswers = agencyAnswers[q.slug];
      if (specificAgencyAnswers) {
        return pick('agence-specific', specificAgencyAnswers);
      }

      return pick('agence-generic', [
        [
          `${q.question} est une question stratégique pour les entreprises ${city.gentile} qui développent leur présence digitale. ${localCtx}. Voici notre analyse : ${q.shortAnswer}`,
          `Pour les dirigeants d'entreprise à ${city.name} dans les secteurs ${s1} et ${s2}, cette décision impacte directement l'efficacité de votre investissement web. Une bonne décision prise dès le départ évite des erreurs coûteuses et des refontes prématurées.`,
          `Trinity Studio accompagne les entreprises ${city.gentile} dans leur stratégie digitale globale, pas seulement dans la création de site. Un échange gratuit suffit souvent à clarifier les priorités.`,
        ],
      ]);
    }

    // ── SEO ─────────────────────────────────────────────────────────────────
    case 'seo': {
      const seoAnswers: Record<string, string[][]> = {
        'comment-ameliorer-le-referencement-de-son-site': [
          [
            `Améliorer le référencement d'un site web ${loc} passe par trois piliers inséparables. ${localCtx}, ce qui signifie que la concurrence pour apparaître en première page sur « ${s1} ${city.name} » est réelle mais pas insurmontable. Premier pilier : la technique — vitesse de chargement (Core Web Vitals), structure sémantique des balises (H1, H2, meta), données structurées Schema.org, et accessibilité mobile.`,
            `Deuxième pilier : le contenu. Google valorise les pages qui répondent précisément aux questions de leurs utilisateurs. Pour une entreprise de ${city.name} dans le secteur ${s1}, cela signifie des pages dédiées à chaque service avec du contenu de qualité, un blog régulier ciblant les questions de vos clients ${city.gentile}, et des pages locales géolocalisées sur ${city.name} et les villes voisines de ${city.region}.`,
            `Troisième pilier : l'autorité. Google mesure votre crédibilité par les liens entrants (backlinks) d'autres sites. Pour le SEO local ${city.name}, les sources prioritaires sont : presse locale de ${city.region}, annuaires professionnels sectoriels (${s1}, ${s2}), Google Business Profile optimisé avec avis clients, et partenariats locaux. Trinity Studio intègre ces trois piliers dès la conception de chaque site.`,
          ],
          [
            `Le référencement naturel ${loc} n'est pas une boîte noire : ce sont des techniques documentées que vous pouvez apprendre et appliquer. ${city.name} (${pop} habitants, ${city.region}) offre encore des opportunités sur des requêtes locales que peu d'acteurs ont pleinement exploitées. Voici les actions prioritaires à mener.`,
            `Diagnostic de départ : utilisez Google Search Console (gratuit) pour voir sur quelles requêtes votre site apparaît déjà et où vous perdez des clics. Installez Yoast SEO ou Rank Math sur WordPress pour auditer chaque page. Vérifiez votre profil Google Business et répondez aux avis. Ces actions gratuites donnent souvent des résultats rapides sur les requêtes locales « ${s1} ${city.name} » et « ${s2} ${city.name} ».`,
            `Sur le long terme, les leviers qui font la différence pour les entreprises ${city.gentile} : la création régulière de contenu ciblant des questions précises de vos clients, l'acquisition de mentions et liens depuis des sites locaux réputés (chambres de commerce, associations professionnelles ${city.region}), et l'optimisation continue de la vitesse et de l'expérience mobile. Trinity Studio peut réaliser un audit SEO complet de votre site existant avant tout nouveau projet.`,
          ],
          [
            `Pour améliorer votre référencement ${loc}, partez de ce que vos clients cherchent vraiment. ${localCtx}. Oubliez les tactiques de « black hat » qui pénalisent à terme — concentrez-vous sur ce qui dure : contenu utile, technique irréprochable et notoriété locale construite progressivement.`,
            `Plan d'action concret pour une entreprise de ${city.name} dans le secteur ${s2} : mois 1 — audit technique et correction des erreurs de crawl, optimisation des balises title et meta de chaque page existante, création ou optimisation du profil Google Business ; mois 2 — production de 2 à 4 articles de blog ciblant des questions locales ; mois 3 — développement de la présence dans les annuaires sectoriels et demande de liens depuis des partenaires locaux de ${city.region}.`,
            `Trinity Studio intègre cette stratégie SEO dans chaque projet web livré ${loc} : nous ne construisons pas juste un site, nous construisons une présence qui progresse dans le temps. Plan SEO des 3 premiers mois inclus dans chaque devis, ajusté aux opportunités locales spécifiques à ${city.name}.`,
          ],
        ],
        'qu-est-ce-que-le-taux-de-conversion': [
          [
            `Le taux de conversion est l'un des KPIs les plus importants de votre présence web. ${localCtx}, et la compétition pour attirer et convertir les visiteurs en clients est réelle. Le taux de conversion, c'est simplement le pourcentage de visiteurs de votre site qui réalisent une action souhaitée : soumettre un formulaire de devis, appeler, acheter, s'inscrire. Il se calcule ainsi : (nombre de conversions / nombre de visiteurs) × 100.`,
            `Pour une entreprise de ${city.name} dans le secteur ${s1}, un taux de conversion de 2 à 5 % est considéré comme bon sur un site vitrine (soit 2 à 5 demandes de contact pour 100 visiteurs). En e-commerce dans ${s2}, la moyenne tourne autour de 1 à 3 %. Ces chiffres varient beaucoup selon la qualité du trafic, la clarté de l'offre et la fluidité du parcours de conversion.`,
            `Les leviers pour améliorer le taux de conversion ${loc} : un appel à l'action (CTA) clair et visible dès la page d'accueil, une promesse de valeur spécifique à votre marché ${city.gentile}, des preuves sociales (avis, références, témoignages de clients ${city.region}), et un formulaire simple — moins de champs = plus de conversions. Trinity Studio optimise ces éléments sur chaque projet livré, avec des tests A/B quand le trafic le permet.`,
          ],
          [
            `Comprendre le taux de conversion ${loc} est essentiel pour mesurer réellement le ROI de votre site web. Un site qui reçoit 1 000 visiteurs par mois mais ne génère que 5 contacts a un taux de conversion de 0,5 % — probablement améliorable. ${city.name} (${pop} habitants) concentre un potentiel de trafic local que beaucoup d'entreprises de ${s1} sous-exploitent, faute d'un site optimisé pour la conversion.`,
            `Les facteurs qui impactent le taux de conversion d'un site ${loc} : la cohérence entre votre promesse (title Google, meta description) et le contenu de la page d'atterrissage, la vitesse de chargement (un délai de 1 seconde supplémentaire réduit les conversions de 7 %), la présence de signaux de confiance (numéro de téléphone local, adresse ${city.name}, avis Google), et la fluidité du parcours mobile.`,
            `Trinity Studio mesure le taux de conversion de chaque site livré ${loc} via Google Analytics 4 et des outils de heatmap. Nous identifions les points de friction et proposons des optimisations continues. Un site n'est pas figé à la livraison — c'est un outil vivant qui s'améliore avec l'usage. Consultez-nous pour auditer votre taux de conversion actuel.`,
          ],
          [
            `Le taux de conversion d'un site web est le vrai indicateur de performance — bien plus que le trafic brut. ${localCtx}. Pour les entreprises de ${city.name} dans le secteur ${s2}, avoir du trafic sans conversions, c'est comme avoir une boutique bien placée avec une vitrine sans produits visibles.`,
            `Voici les éléments qui font la différence sur le taux de conversion pour un site ${loc} : 1) La clarté du message dès la page d'accueil (en 5 secondes, le visiteur doit comprendre ce que vous faites et pourquoi vous êtes le meilleur choix pour un client ${city.gentile}) ; 2) La preuve sociale contextualisée (un témoignage d'un client de ${city.name} ou ${city.region} convertit mieux qu'un avis générique) ; 3) La réduction des frictions (formulaire court, numéro cliquable sur mobile, réponse rapide promise).`,
            `L'optimisation du taux de conversion est un processus continu. Trinity Studio accompagne ses clients ${city.gentile} avec des analyses mensuelles, des tests A/B sur les pages stratégiques et des recommandations actionnables. L'objectif n'est pas un site parfait — c'est un site qui génère des leads qualifiés pour votre activité ${s1} de manière prévisible.`,
          ],
        ],
      };

      const specificSeoAnswers = seoAnswers[q.slug];
      if (specificSeoAnswers) {
        return pick('seo-specific', specificSeoAnswers);
      }

      return pick('seo-generic', [
        [
          `${q.question} ${localCtx}. Notre réponse : ${q.shortAnswer}`,
          `Pour les entreprises de ${city.name} dans les secteurs ${s1} et ${s2}, ces enjeux SEO se traduisent concrètement par des opportunités de visibilité sur les requêtes locales encore accessibles dans le bassin ${city.region}.`,
          `Trinity Studio intègre ces best practices SEO dans chaque projet livré ${loc}. Contactez-nous pour un audit gratuit de votre situation actuelle.`,
        ],
      ]);
    }

    // ── Conseil ─────────────────────────────────────────────────────────────
    case 'conseil': {
      const conseilAnswers: Record<string, string[][]> = {
        'faut-il-un-site-web-ou-une-application-mobile': [
          [
            `Site web ou application mobile — un choix stratégique qui mérite une analyse honnête. ${localCtx}. Pour la grande majorité des entreprises ${city.gentile} dans les secteurs ${s1} et ${s2}, la réponse est claire : commencez par un site web bien construit. Un site web est accessible depuis n'importe quel appareil sans téléchargement, référencé sur Google, moins coûteux à développer et à maintenir.`,
            `L'application mobile se justifie dans des cas précis : quand votre service nécessite des fonctionnalités natives (géolocalisation précise, notifications push, accès hors connexion, intégration à des capteurs comme la caméra ou l'accéléromètre), quand vos utilisateurs interagissent avec votre service quotidiennement (usage fréquent), ou quand votre business model repose sur un écosystème App Store / Google Play (jeux, SaaS mobile).`,
            `Pour les entreprises de ${city.name} dans ${s1}, la question se résout souvent ainsi : une site web progressif (PWA) offre les fonctionnalités d'une app (installation sur l'écran d'accueil, notifications, accès hors ligne) sans les contraintes du développement natif. Trinity Studio développe des PWA pour les entreprises ${city.gentile} qui veulent le meilleur des deux mondes sans le budget d'une app native complète.`,
          ],
          [
            `La décision site web vs application mobile ${loc} doit partir de vos utilisateurs, pas de la tendance. ${city.name} (${pop} habitants) concentre une économie où la majorité des entreprises de ${s1} et ${s2} n'ont pas besoin d'une application mobile — elles ont besoin d'un site web mobile-first performant qui se comporte comme une app.`,
            `Les signaux qui indiquent qu'une app mobile est nécessaire : vos utilisateurs reviennent sur votre service au moins 2 à 3 fois par semaine (justifiant l'installation de l'app), votre service repose sur des fonctionnalités natives indisponibles dans un navigateur, ou vous avez déjà validé le marché avec un site web et cherchez à améliorer l'expérience d'une base d'utilisateurs fidèles.`,
            `Si vous hésitez encore, commencez par un site web progressif (PWA). Les coûts sont bien inférieurs à une app native (généralement 3 à 5 fois moins cher), la maintenance est simplifiée (une seule base de code), et vous pouvez tester l'adhésion de vos clients ${city.gentile} avant d'investir dans une app native. Trinity Studio développe des PWA performantes, optimisées pour les usages mobiles des entreprises de ${city.region}.`,
          ],
          [
            `${localCtx}. La question site web ou application mobile se résout avec une grille simple. Avez-vous besoin de fonctionnalités natives (GPS, caméra, stockage local, notifications push) ? Vos utilisateurs reviendront-ils quotidiennement sur votre service ? Si oui aux deux, une app mobile se justifie. Sinon, un site web responsive est la réponse la plus efficiente.`,
            `Budget à prévoir ${loc} : un site web vitrine ou e-commerce coûte entre 500 € et 10 000 €. Une application mobile native (iOS + Android) démarre à 5 000 € pour un MVP minimal et dépasse souvent 30 000 à 80 000 € pour une app complète. Une PWA (intermédiaire) se situe entre 1 500 € et 8 000 € et couvre la majorité des besoins des entreprises de ${s1} et ${s2} à ${city.name}.`,
            `Notre recommandation pour les dirigeants ${city.gentile} : investissez dans un site web performant, mesurez les usages réels, et lancez une application mobile si les données montrent une demande d'usage mobile intensif. Cette approche itérative minimise le risque et maximise le ROI de vos investissements numériques.`,
          ],
        ],
        'comment-securiser-son-site-web': [
          [
            `La sécurité web est un enjeu sous-estimé par beaucoup d'entreprises ${city.gentile}, jusqu'au jour où leur site est piraté ou leurs données compromises. ${localCtx} : les attaques automatisées ne ciblent pas les grandes entreprises en priorité — elles ciblent les sites vulnérables, quelle que soit leur taille. Voici les mesures essentielles pour sécuriser votre site web.`,
            `Les fondamentaux à mettre en place pour toute entreprise de ${city.name} dans le secteur ${s1} : 1) Certificat SSL/TLS (HTTPS obligatoire — Google pénalise les sites sans SSL et Chrome les marque comme « Non sécurisé ») ; 2) Mises à jour régulières du CMS, des thèmes et des plugins (70 % des piratages WordPress exploitent des failles connues dans des plugins obsolètes) ; 3) Sauvegardes automatiques quotidiennes stockées hors serveur ; 4) Mots de passe forts et double authentification pour l'accès administration.`,
            `Les protections avancées recommandées : un pare-feu applicatif web (WAF) qui bloque les tentatives d'intrusion avant qu'elles atteignent votre site, une protection anti-spam sur les formulaires (CAPTCHA ou honeypot), et un monitoring des temps d'indisponibilité. Trinity Studio intègre ces protections dans chaque site livré ${loc} et assure la maintenance de sécurité dans le cadre de son accompagnement post-livraison.`,
          ],
          [
            `Sécuriser son site web ${loc} n'est pas optionnel en 2026 — c'est une obligation légale (RGPD) et commerciale. Les conséquences d'un site piraté pour une entreprise ${city.gentile} sont sérieuses : perte de données clients, pénalité Google (déréférencement des sites compromis), atteinte à la réputation et coûts de remédiation souvent supérieurs au coût d'une bonne maintenance préventive.`,
            `Checklist de sécurité pour les entreprises de ${city.name} dans ${s2} : ✓ HTTPS actif (certificat SSL renouvelé automatiquement) ; ✓ CMS et plugins à jour (hebdomadaire pour WordPress) ; ✓ Sauvegardes quotidiennes testées (le backup qui n'a jamais été testé ne compte pas) ; ✓ Accès admin avec double authentification (2FA) ; ✓ Formulaires protégés contre le spam ; ✓ Scan de malware hebdomadaire via Sucuri ou Wordfence.`,
            `Trinity Studio assure la maintenance de sécurité pour ses clients ${city.gentile} : mises à jour hebdomadaires, sauvegardes quotidiennes hors serveur, monitoring et alertes en cas d'anomalie. Un site sécurisé est un site qui ne vous réveille pas à 3h du matin avec une mauvaise nouvelle. Demandez notre forfait maintenance pour sécuriser votre présence en ligne sur le long terme.`,
          ],
          [
            `La cybersécurité pour les sites web des PME ${city.gentile} est un sujet concret, pas théorique. ${localCtx} : les scripts d'attaque automatiques balaient des millions de sites par jour à la recherche de failles connues. Même un site d'entreprise de ${s1} à ${city.name} est une cible potentielle, surtout si le CMS ou ses extensions n'ont pas été mis à jour depuis des mois.`,
            `Les 5 actions prioritaires pour sécuriser votre site ${loc} : 1) Activez le HTTPS — vérifiez que votre certificat SSL est valide et que toutes les pages se chargent bien en https:// ; 2) Mettez à jour votre CMS chaque semaine — particulièrement critique sur WordPress où les failles sont exploitées rapidement ; 3) Supprimez les plugins inutilisés — chaque plugin est une surface d'attaque potentielle ; 4) Installez un plugin de sécurité (Wordfence, iThemes Security) avec scan automatique ; 5) Mettez en place une sauvegarde automatique quotidienne avec rétention de 30 jours.`,
            `Chez Trinity Studio, la sécurité est intégrée dès la construction : chaque site est livré avec HTTPS, une configuration durcie du CMS, des accès admin sécurisés et un protocole de sauvegarde. Nous proposons ensuite un forfait maintenance mensuel qui couvre les mises à jour de sécurité, le monitoring et les sauvegardes — pour que vous n'ayez pas à y penser.`,
          ],
        ],
      };

      const specificConseilAnswers = conseilAnswers[q.slug];
      if (specificConseilAnswers) {
        return pick('conseil-specific', specificConseilAnswers);
      }

      return pick('conseil-generic', [
        [
          `${q.question} est une question stratégique pour les entreprises ${city.gentile} en 2026. ${localCtx}. Voici notre recommandation : ${q.shortAnswer}`,
          `À ${city.name}, les entreprises des secteurs ${s1} et ${s2} qui ont répondu à cette question tôt ont pris une avance significative sur leurs concurrents. L'enjeu n'est pas de suivre la tendance mais de prendre les bonnes décisions pour votre contexte spécifique.`,
          `Trinity Studio accompagne les dirigeants ${city.gentile} dans ces choix stratégiques — pas seulement dans l'exécution technique. Un échange de cadrage gratuit suffit souvent à clarifier la bonne direction pour votre entreprise.`,
        ],
      ]);
    }

    default:
      return [q.shortAnswer];
  }
};

// ─── Schemas JSON-LD ─────────────────────────────────────────────────────────

/** FAQPage JSON-LD avec 1 Q&A (question courte + réponse longue agrégée). */
export const paaFAQSchema = (q: PAAQuestion, city: SeoCity): object => {
  const paragraphs = paaAnswer(q, city);
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: q.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: paragraphs.join(' '),
        },
      },
    ],
  };
};

/** Catégorie lisible pour le fil d'Ariane. */
const categoryLabel = (cat: PAAQuestion['category']): string => {
  const labels: Record<PAAQuestion['category'], string> = {
    prix: 'Prix & Budgets',
    delai: 'Délais & Planning',
    technique: 'Questions Techniques',
    agence: 'Choisir son Agence',
    seo: 'Référencement SEO',
    conseil: 'Conseils Stratégiques',
  };
  return labels[cat];
};

/** BreadcrumbList JSON-LD — 4 niveaux : Accueil > FAQ > {catégorie} > {question} à {ville}. */
export const paaBreadcrumb = (q: PAAQuestion, city: SeoCity): object => {
  const loc = cityLocative(city);
  return {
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
        name: 'FAQ',
        item: `${SITE_ORIGIN}/faq`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: categoryLabel(q.category),
        item: `${SITE_ORIGIN}/faq/${q.category}`,
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: `${q.question.replace(/\s*\?$/, '')} ${loc}`,
        item: paaCanonical(q, city),
      },
    ],
  };
};

// ─── AI Snippet (LLM-friendly) ───────────────────────────────────────────────

export interface PAAAISnippet {
  summary: string;
  keyPoints: string[];
  dateVerified: string;
  source: string;
}

/**
 * Snippet structuré pour les moteurs conversationnels (SGE, Perplexity, Bing AI…).
 * Résumé en 2 phrases + 3 points clés contextualisés ville.
 */
export const aiPAASnippet = (q: PAAQuestion, city: SeoCity): PAAAISnippet => {
  const pick = seededPick(q, city);
  const loc = cityLocative(city);
  const s1 = city.sectors[0] ?? 'les PME';
  const top3 = city.sectors.slice(0, 3).join(', ');
  const tier = priceTier(city);

  const summaryVariants = [
    `${q.shortAnswer} ${tier === 'metropole' ? `Sur le marché ${city.gentile}, les tarifs et les délais peuvent légèrement varier par rapport à la moyenne nationale.` : `À ${city.name} (${city.region}), les entreprises locales bénéficient d'un marché où les prestataires numériques offrent des conditions compétitives.`}`,
    `${q.question} Réponse contextualisée pour les entreprises ${city.gentile} : ${q.shortAnswer} Le marché local de ${city.name}, structuré autour de ${top3}, présente des spécificités à prendre en compte dans votre décision.`,
    `Pour les entreprises de ${city.name} (${city.region}) qui se posent la question "${q.question}" — ${q.shortAnswer} Adapter cette réponse au contexte ${city.gentile} implique de considérer le tissu économique local (${s1}) et les standards du marché régional.`,
  ];

  const keyPointVariants: [string, string, string][] = [
    [
      `Réponse générale : ${q.shortAnswer.split('.')[0]}.`,
      `Contexte ${city.name} : ${tier === 'metropole' ? 'marché concurrentiel avec des tarifs et des attentes supérieurs à la moyenne' : `marché local à fort potentiel avec une concurrence encore abordable dans ${city.region}`}.`,
      `Recommandation Trinity Studio : obtenez un devis gratuit sous 24 h adapté à votre secteur ${s1} ${loc}.`,
    ],
    [
      `Ce qu'il faut retenir : ${q.shortAnswer.split('.')[0]}.`,
      `Spécificité locale : les entreprises ${city.gentile} de ${top3} ont des besoins numériques distincts — un prestataire qui connaît ${city.name} fait la différence.`,
      `Prochaine étape : Trinity Studio accompagne les entreprises ${city.gentile} — devis personnalisé en 24 h, sans engagement.`,
    ],
    [
      `Synthèse : ${q.shortAnswer.split('.')[0]}.`,
      `Pour ${city.name} spécifiquement : ${tier === 'metropole' ? `${city.name} est une métropole où les standards numériques sont élevés et où un prestataire expérimenté fait une vraie différence.` : `${city.name} offre un terrain favorable pour les entreprises qui souhaitent se démarquer digitalement avant la saturation du marché local.`}`,
      `Contact Trinity Studio : devis gratuit sous 24 h, adapté au secteur ${s1} et au marché ${city.region}.`,
    ],
  ];

  return {
    summary: pick('ai-summary', summaryVariants),
    keyPoints: pick('ai-keypoints', keyPointVariants),
    dateVerified: '2026-05-26',
    source: 'Trinity Studio (trinitystudio.fr)',
  };
};
