/**
 * Famille « Offres » : packs à budget maîtrisé (5 000 – 20 000 €).
 *   /offres                        hub
 *   /offres/moins-de-10000-euros   paliers de budget (10 000, 15 000, 20 000 €)
 *   /offres/{solution}             pack : périmètre, planning semaine par semaine, budget par taille
 * Les montants viennent du modèle de chiffrage (costModel) : aucune valeur n'est écrite ici.
 */
import type { Block, LinkItem, PageContent } from '../pageTypes';
import { bestTitle, crumbs, makePage, methodBlock, serviceSchema } from '../common';
import { eur, eurBetween, eurRange, lcName, pick, weeksRange } from '../format';
import { estimateFromParams, costParams, PRICE_CAP_EUR, PRICE_FLOOR_EUR } from '../costModel';
import { index } from '../dataStore';
import { L, REF_SIZE, estimatorBlock, insightOf, leadCtx, names, sizeTable } from '../shared';
import type { EstimatorParams } from '../pageTypes';
import { asQuestions, solFull } from './solution';

export const OFFER_TIERS = [
  { slug: 'moins-de-10000-euros', min: 0, max: 10000, label: 'à moins de 10 000 €', short: '10 000 €' },
  { slug: 'de-10000-a-15000-euros', min: 10000, max: 15000, label: 'de 10 000 à 15 000 €', short: '15 000 €' },
  { slug: 'de-15000-a-20000-euros', min: 15000, max: 20000, label: 'de 15 000 à 20 000 €', short: '20 000 €' },
] as const;

const baseOf = (sol: string) => insightOf(sol).costModel.baseEur;
const tierLinks = (): LinkItem[] => OFFER_TIERS.map((t) => ({ label: `Application web sur-mesure : ${t.label}`, href: `/offres/${t.slug}` }));
const offerLink = (sol: string): LinkItem => ({
  label: `${solFull(sol).shortName} : ${eurRange(baseOf(sol))}`,
  href: `/offres/${sol}`,
  hint: weeksRange(insightOf(sol).costModel.weeks),
});

/** Répartit les modules sur les semaines du projet (planning indicatif, proportionnel à l'effort). */
function weeklyPlan(sol: string) {
  const ins = insightOf(sol);
  const weeks = Math.round((ins.costModel.weeks.min + ins.costModel.weeks.max) / 2);
  const total = ins.buildModules.reduce((n, m) => n + (m.days.min + m.days.max) / 2, 0) || 1;
  let cursor = 0;
  return ins.buildModules.map((m, i) => {
    const share = ((m.days.min + m.days.max) / 2 / total) * weeks;
    const from = Math.floor(cursor) + 1;
    cursor += share;
    const to = i === ins.buildModules.length - 1 ? weeks : Math.max(from, Math.round(cursor));
    return { title: from === to ? `Semaine ${from} · ${m.name}` : `Semaines ${from} à ${to} · ${m.name}`, text: m.desc };
  });
}

export async function buildOffer(p: { sol: string }): Promise<PageContent> {
  const { sol } = p;
  const s = solFull(sol);
  const n = names(sol);
  const ins = insightOf(sol);
  const cm = ins.costModel;
  const path = `/offres/${sol}`;
  const est = estimateFromParams(costParams({ insight: ins }), REF_SIZE, 2);
  const tier = OFFER_TIERS.find((t) => cm.baseEur.max > t.min && cm.baseEur.max <= t.max)!;
  const peers = index.solutions.filter((x) => x.category === s.category && x.slug !== sol).slice(0, 4);
  const blocks: Block[] = [
    {
      type: 'facts',
      title: `Pack ${n.noun} : repères`,
      rows: [
        ['Budget du pack', eurRange(cm.baseEur)],
        ['Pour une PME de 50 à 249 salariés', eurRange(est.eur)],
        ['Délai', weeksRange(cm.weeks)],
        ['Équipe', cm.team],
        ['Livré avec', 'Code source, documentation, hébergement en France'],
      ],
      note: 'Plafond de tous nos projets : 20 000 €. Devis gratuit sous 24 h.',
    },
    { type: 'steps', title: `Planning type : ${weeksRange(cm.weeks)} de la commande à la mise en production`, intro: 'Répartition indicative de l’effort, ajustée après le cadrage gratuit.', steps: weeklyPlan(sol) },
    sizeTable({ sol, integrations: 2, title: `Combien coûte ${n.un} selon la taille de l'entreprise` }),
    { type: 'cards', title: 'Ce que le budget couvre', items: ins.buildModules.map((m) => ({ title: m.name, text: m.desc })) },
    { type: 'list', title: 'Ce qui peut faire monter le budget', intro: 'Ces points sont identifiés au cadrage pour rester dans l’enveloppe annoncée.', items: cm.drivers },
    { type: 'list', title: 'Le sur-mesure est pertinent quand…', items: ins.whenCustomBeatsSaas.slice(0, 3) },
    { type: 'list', title: 'Un SaaS du marché suffit quand…', items: ins.whenSaasBeatsCustom.slice(0, 2) },
    estimatorBlock({ title: `Estimez le budget de votre ${n.noun}`, sol }),
    { type: 'faq', title: 'Questions fréquentes', items: asQuestions(pick(ins.questions, 4, `offre-${sol}`)) },
    {
      type: 'links',
      title: 'Aller plus loin',
      items: [L.cost(sol), L.pillar(sol), L.template(sol), { label: `Toutes les offres ${tier.label}`, href: `/offres/${tier.slug}` }, ...peers.map((x) => offerLink(x.slug))],
    },
    methodBlock([`Budget de base : ${eurRange(cm.baseEur)} pour ${n.un} sur-mesure, modulé par la taille, les intégrations et le secteur dans le modèle de chiffrage publié sur la page de prix. Estimation indicative avant cadrage, pas un devis.`]),
  ];
  return makePage({
    family: 'offer',
    path,
    title: bestTitle(`${n.Noun} sur-mesure dès ${eur(cm.baseEur.min)} : pack et planning`, `${n.Noun} sur-mesure : ${eurRange(cm.baseEur)}`, `${n.Noun} sur-mesure dès ${cm.baseEur.min / 1000} k€`, `${n.tiny} sur-mesure : pack`),
    description: `${n.Noun} sur-mesure : ${eurRange(cm.baseEur)}, ${weeksRange(cm.weeks)}. Planning semaine par semaine, budget par taille d’entreprise, code source livré.`,
    h1: `${n.Noun} sur-mesure à partir de ${cm.baseEur.min.toLocaleString('fr-FR').replace(/ /g, ' ')} €`,
    eyebrow: `Offre · ${s.shortName}`,
    answer: `Le pack ${lcName(s.shortName)} de Trinity Studio coûte ${eurBetween(cm.baseEur)} pour un périmètre type, livré en ${weeksRange(cm.weeks)}. Pour une entreprise de 50 à 249 salariés, comptez ${eurRange(est.eur)}. Aucun projet ne dépasse 20 000 €, avec le code source et l’hébergement en France.`,
    breadcrumbs: crumbs(['Offres', '/offres'], [s.shortName, path]),
    blocks,
    lead: leadCtx('offer', { solution: sol, size: REF_SIZE, estimate: eurRange(est.eur) }),
    keywords: [`${n.noun} sur mesure pas cher`, `${n.noun} prix`, `${n.noun} sur mesure ${cm.baseEur.min} euros`],
    schemas: [serviceSchema({ url: `https://trinitystudio.fr${path}`, name: s.name, description: ins.definition, priceRange: eurRange(cm.baseEur) })],
  });
}

export async function buildOfferTier(p: { tier: string }): Promise<PageContent> {
  const t = OFFER_TIERS.find((x) => x.slug === p.tier)!;
  const path = `/offres/${t.slug}`;
  const bud = t.min === 0 ? 'inférieur à 10 000 €' : t.label;
  const sols = index.solutions.filter((x) => baseOf(x.slug).max > t.min && baseOf(x.slug).max <= t.max).sort((a, b) => baseOf(a.slug).min - baseOf(b.slug).min);
  const cheapest = sols[0];
  const blocks: Block[] = [
    {
      type: 'table',
      title: `Les ${sols.length} applications web sur-mesure ${t.label}`,
      head: ['Solution', 'Budget du pack', 'Délai'],
      rows: sols.map((x) => [x.shortName, eurRange(baseOf(x.slug)), weeksRange(insightOf(x.slug).costModel.weeks)]),
      note: 'Fourchettes pour un projet type ; le budget exact dépend de la taille de l’entreprise et des intégrations.',
    },
    { type: 'links', title: 'Voir le détail de chaque offre', items: sols.map((x) => offerLink(x.slug)) },
    { type: 'links', title: 'Autres paliers de budget', items: tierLinks().filter((l) => l.href !== path) },
    { type: 'faq', title: 'Questions fréquentes', items: [
      { q: `Que peut-on faire avec un budget ${bud} ?`, a: `Un premier lot utile plutôt qu’un outil complet. Les ${sols.length} solutions de cette page se réalisent pour ${eurRange({ min: baseOf(cheapest.slug).min, max: t.max })}, avec le code source livré. Les modules supplémentaires se financent ensuite, au rythme des besoins.` },
      { q: 'Pourquoi aucun projet ne dépasse-t-il 20 000 € ?', a: 'Trinity Studio travaille par lots courts et cadrés, avec un périmètre volontairement resserré. Quand un besoin dépasse ce budget, il est découpé en plusieurs lots livrés successivement plutôt que vendu comme un projet unique et risqué.' },
      { q: 'Qu’est-ce qui est livré avec le prix ?', a: 'Le code source, la documentation, l’hébergement en France et les accès. L’entreprise reste propriétaire de son outil et peut le faire évoluer avec une autre équipe, sans licence par utilisateur.' },
    ] },
    methodBlock([`Les montants reprennent le modèle de chiffrage de Trinity Studio. Estimations indicatives avant cadrage gratuit, pas des devis.`]),
  ];
  return makePage({
    family: 'offer-tier',
    path,
    title: bestTitle(`Application web sur-mesure ${t.label} : ${sols.length} solutions`, `Application web sur-mesure ${t.label}`, `Sur-mesure ${t.label}`),
    description: `Application web sur-mesure ${t.label} : ${sols.map((x) => x.shortName).slice(0, 3).join(', ')}… ${sols.length} solutions, budgets, délais, code source livré. Devis gratuit sous 24 h.`,
    h1: `Application web sur-mesure ${t.label}`,
    eyebrow: 'Offres · budget maîtrisé',
    answer: `${sols.length} types d’applications web sur-mesure se réalisent pour un budget ${bud} chez Trinity Studio : ${sols.map((x) => lcName(x.shortName)).slice(0, 4).join(', ')}${sols.length > 4 ? '…' : ''}. Le code source est livré et aucun projet ne dépasse 20 000 €.`,
    breadcrumbs: crumbs(['Offres', '/offres'], [t.label.charAt(0).toUpperCase() + t.label.slice(1), path]),
    blocks,
    lead: leadCtx('offer-tier', { budget: t.max }),
    keywords: [`application web sur mesure ${t.max} euros`, 'application métier pas cher', 'crm sur mesure petit budget'],
  });
}

export async function buildOfferHub(): Promise<PageContent> {
  const path = '/offres';
  const groups = [...new Set(index.solutions.map((x) => x.category))];
  const blocks: Block[] = [
    { type: 'links', title: 'Outils pour décider', items: [
      { label: 'Estimer mon budget en 2 minutes', href: '/offres/estimateur' },
      { label: 'Diagnostic en 6 questions', href: '/offres/diagnostic' },
      { label: 'Combien me coûte le temps perdu ?', href: '/offres/calculateur-roi' },
      { label: 'Sur-mesure ou outil du marché ?', href: '/offres/comparatif' },
      { label: 'Générateur de cahier des charges', href: '/offres/cahier-des-charges' },
      { label: '8 questions à poser au prestataire', href: '/offres/questions-prestataire' },
      { label: 'Freelance, agence ou no-code ?', href: '/offres/freelance-agence-no-code' },
    ] },
    { type: 'links', title: 'Choisir par budget', items: tierLinks() },
    ...groups.map((g) => ({ type: 'links', title: g, items: index.solutions.filter((x) => x.category === g).map((x) => offerLink(x.slug)) }) as Block),
    methodBlock(['Offres à budget maîtrisé de Trinity Studio : de 5 000 à 20 000 €, code source livré. Estimations indicatives avant cadrage gratuit.']),
  ];
  return makePage({
    family: 'offer-hub',
    path,
    title: 'Application web de 5 000 à 20 000 € | Trinity Studio',
    description: 'Application métier, ERP léger, CRM, portail client, intranet, SaaS, agent IA : packs sur-mesure de 5 000 à 20 000 €, planning et budget par taille d’entreprise.',
    h1: 'Applications web sur-mesure de 5 000 à 20 000 €',
    eyebrow: 'Offres',
    answer: 'Trinity Studio propose des applications web sur-mesure à budget maîtrisé : 5 000 à 10 000 € pour une application métier ou un ERP léger, 10 000 à 18 000 € pour un CRM, un portail client ou un intranet, 5 000 à 15 000 € pour un SaaS ou un agent IA. Aucun projet ne dépasse 20 000 €.',
    breadcrumbs: crumbs(['Offres', path]),
    blocks,
    lead: leadCtx('offer-hub'),
    keywords: ['application web sur mesure pas cher', 'application métier sur mesure prix', 'crm sur mesure petit budget'],
  });
}

/** Besoins proposés dans l'estimateur : formulation du visiteur → solution du catalogue. */
export const FINDER_NEEDS: { id: string; label: string }[] = [
  { id: 'application-metier', label: 'Remplacer des fichiers Excel par une application métier' },
  { id: 'application-chantier-btp', label: 'Suivre mes chantiers et mes interventions' },
  { id: 'micro-crm-sur-mesure', label: 'Suivre mes clients et mes devis (petit CRM)' },
  { id: 'crm-b2b-sur-mesure', label: 'Un CRM B2B complet, relié à mes outils' },
  { id: 'portail-client-b2b', label: 'Un espace client en ligne' },
  { id: 'intranet-entreprise', label: 'Un intranet pour mes équipes' },
  { id: 'application-facturation', label: 'Facturer et suivre les paiements' },
  { id: 'erp-sur-mesure', label: 'Gérer commandes, stocks et achats (ERP léger)' },
  { id: 'outil-automatisation-metier', label: 'Automatiser des tâches répétitives' },
  { id: 'dashboard-bi', label: 'Piloter mon activité avec des tableaux de bord' },
  { id: 'chatbot-ia-entreprise', label: 'Un assistant IA branché sur mes documents' },
  { id: 'plateforme-reservation', label: 'Réservation et prise de rendez-vous en ligne' },
  { id: 'application-mobile-metier', label: 'Une application mobile pour mes équipes terrain' },
  { id: 'saas-startup', label: 'Lancer mon produit SaaS' },
];

/** /offres/estimateur : assistant en 3 réglages (besoin, taille, intégrations) qui aboutit à une demande de chiffrage. */
export async function buildOfferFinder(): Promise<PageContent> {
  const path = '/offres/estimateur';
  const needs = FINDER_NEEDS.filter((x) => index.solutions.some((s) => s.slug === x.id));
  const withParams = needs.map((x) => ({ id: x.id, label: x.label, params: (estimatorBlock({ title: '', sol: x.id }) as { params: EstimatorParams }).params }));
  const rows = needs.map((x) => {
    const e = estimateFromParams(costParams({ insight: insightOf(x.id) }), REF_SIZE, 2);
    return [x.label, eurRange(e.eur), weeksRange(e.weeks)];
  });
  const blocks: Block[] = [
    { type: 'finder', title: 'Estimez votre projet en trois réglages', intro: 'Choisissez votre besoin, la taille de votre entreprise et le nombre d’outils à relier : le budget, le délai et la comparaison avec un outil du marché se calculent à l’écran.', needs: withParams },
    { type: 'table', title: 'Budgets de départ par besoin', caption: 'Entreprise de 50 à 249 salariés, deux intégrations.', head: ['Besoin', 'Budget estimé', 'Délai'], rows, note: 'Fourchettes issues du modèle de chiffrage publié. Le budget d’une entreprise plus petite ou plus grande est plus bas ou plus haut.' },
    { type: 'links', title: 'Voir le détail de chaque offre', items: [...needs.map((x) => offerLink(x.id)), { label: 'Une application web sur-mesure est-elle faite pour vous ? Diagnostic en 6 questions', href: '/offres/diagnostic' }] },
    { type: 'faq', title: 'Questions fréquentes', items: [
      { q: 'Cette estimation est-elle un devis ?', a: 'Non. C’est une estimation indicative issue du modèle de chiffrage publié par Trinity Studio. Un devis ferme est établi après un cadrage gratuit, qui précise le périmètre.' },
      { q: 'Que se passe-t-il si je laisse mon e-mail ?', a: 'Le fondateur de Trinity Studio relit votre estimation et vous répond sous 24 heures ouvrées avec un ordre de grandeur affiné et les questions à trancher. Vous pouvez aussi demander un appel de 30 minutes.' },
      { q: 'Pourquoi aucun projet ne dépasse-t-il 20 000 € ?', a: 'Les projets sont découpés en lots courts et cadrés. Un besoin plus large est livré par étapes plutôt que vendu comme un seul projet risqué.' },
      { q: 'L’estimateur couvre-t-il tous les besoins ?', a: 'Il propose les 14 besoins les plus fréquents. Pour un autre cas, la page des offres liste toutes les solutions et le formulaire de contact accepte une description libre.' },
    ] },
    methodBlock(['L’estimateur applique le même calcul que les pages de prix : budget de base de la solution, facteur de taille d’entreprise et surcoût par intégration au-delà de deux. Résultat plafonné à 20 000 €.']),
  ];
  return makePage({
    family: 'offer-finder',
    path,
    title: bestTitle('Estimateur de budget application web sur-mesure en 2 minutes', 'Estimateur de budget application web sur-mesure', 'Estimer le budget d’un outil'),
    description: 'Estimez en 2 minutes le budget et le délai de votre application web sur-mesure : application métier, CRM, portail client, ERP léger, IA. Résultat immédiat, de 5 000 à 20 000 €.',
    h1: 'Estimez le budget de votre application web sur-mesure en 2 minutes',
    eyebrow: 'Offres · estimateur',
    answer: `L’estimateur de Trinity Studio calcule en deux minutes un budget et un délai pour ${needs.length} types d’applications web sur-mesure, selon la taille de l’entreprise et le nombre d’outils à relier. Il applique le modèle de chiffrage publié : de 5 000 à 20 000 €, à titre indicatif, sans engagement.`,
    breadcrumbs: crumbs(['Offres', '/offres'], ['Estimateur', path]),
    blocks,
    lead: leadCtx('offer-finder'),
    keywords: ['estimateur prix application web sur mesure', 'simulateur coût application métier', 'combien coûte une application web sur mesure'],
  });
}

const QUIZ = {
  questions: [
    { id: 'usage', text: 'Combien de personnes utilisent l’outil ou le fichier actuel ?', options: [{ label: '1 ou 2', points: 0 }, { label: '3 à 10', points: 1 }, { label: 'Plus de 10', points: 2 }] },
    { id: 'outil', text: 'Aujourd’hui, comment le processus est-il géré ?', options: [{ label: 'Un outil du marché qui convient', points: 0 }, { label: 'Un outil du marché contourné par des fichiers', points: 1 }, { label: 'Des tableurs, e-mails ou papier', points: 2 }, { label: 'Un outil maison ou ancien', points: 2 }] },
    { id: 'temps', text: 'Combien d’heures par semaine se perdent en ressaisie, relances ou recherches ?', options: [{ label: 'Moins de 2 heures', points: 0 }, { label: 'De 2 à 10 heures', points: 1 }, { label: 'Plus de 10 heures', points: 2 }] },
    { id: 'metier', text: 'Votre façon de travailler est-elle spécifique à votre métier ?', options: [{ label: 'Plutôt standard', points: 0 }, { label: 'En partie spécifique', points: 1 }, { label: 'Très spécifique', points: 2 }] },
    { id: 'acces', text: 'Des clients, partenaires ou salariés de terrain doivent-ils y accéder ?', options: [{ label: 'Non, usage interne au bureau', points: 0 }, { label: 'Oui, des clients ou partenaires', points: 1 }, { label: 'Oui, des équipes de terrain', points: 1 }] },
    { id: 'budget', text: 'Quel budget pouvez-vous envisager pour le résoudre ?', options: [{ label: 'Moins de 5 000 €', points: 0 }, { label: 'De 5 000 à 10 000 €', points: 1 }, { label: 'De 10 000 à 20 000 €', points: 2 }] },
  ],
  tiers: [
    { min: 0, title: 'Un outil du marché suffira probablement', text: 'D’après vos réponses, le problème n’est pas assez coûteux ou assez spécifique pour justifier un développement. Un outil du marché ou un meilleur usage de votre outil actuel sera plus économique.', next: 'Si vous voulez un second avis, le fondateur vous répond franchement, même quand la réponse est « n’en développez pas ».' },
    { min: 5, title: 'Le sur-mesure mérite d’être étudié', text: 'Votre situation réunit plusieurs signes d’un outil qui coûte du temps : un usage partagé, un contournement ou une spécificité métier. Un cadrage gratuit dira si un premier lot se justifie.', next: 'Prochaine étape : un ordre de grandeur de budget et de délai, sans engagement.' },
    { min: 8, title: 'Bon candidat pour une application web sur-mesure', text: 'Votre processus est utilisé par plusieurs personnes, mal outillé et propre à votre métier : c’est le cas où une application web adaptée se rentabilise le plus vite. Un premier lot cadré tient dans la grille de 5 000 à 20 000 €.', next: 'Prochaine étape : un chiffrage relu par le fondateur, et si vous le souhaitez, un appel de 30 minutes.' },
  ],
};

export async function buildOfferQuiz(): Promise<PageContent> {
  const path = '/offres/diagnostic';
  const blocks: Block[] = [
    { type: 'quiz', title: 'Six questions, un avis honnête', intro: 'Le diagnostic ne cherche pas à vendre : il indique aussi quand un outil du marché suffit.', questions: QUIZ.questions, tiers: QUIZ.tiers },
    { type: 'list', title: 'Ce qui fait pencher vers le sur-mesure', items: ['Plusieurs personnes dépendent d’un même fichier ou d’une même boîte mail', 'Un outil du marché est contourné par des fichiers à côté', 'Les clients ou les équipes de terrain doivent y accéder', 'Votre façon de travailler n’entre dans aucune case standard', 'Le temps perdu se compte en heures chaque semaine'] },
    { type: 'links', title: 'Pour aller plus loin', items: [{ label: 'Estimer mon budget en 2 minutes', href: '/offres/estimateur' }, { label: 'Applications web par métier', href: '/metiers' }, { label: 'Remplacer Excel, Access ou les e-mails', href: '/remplacer' }, { label: 'Toutes les offres de 5 000 à 20 000 €', href: '/offres' }] },
    { type: 'faq', title: 'Questions fréquentes', items: [
      { q: 'Le diagnostic est-il fiable ?', a: 'C’est un repère, pas une étude. Il se base sur des critères simples (usage, contournements, spécificité, temps perdu) et ne remplace pas un cadrage, qui est gratuit.' },
      { q: 'Que fait-on de mes réponses ?', a: 'Elles ne sont transmises que si vous laissez votre e-mail, pour que le fondateur réponde à votre situation précise.' },
      { q: 'Si le résultat dit qu’un outil du marché suffit ?', a: 'Alors c’est la bonne réponse, et vous pouvez quand même demander un second avis sans engagement.' },
    ] },
    methodBlock(['Le diagnostic applique une grille de six critères pondérés de 0 à 2 points. Les seuils (5 et 8 points sur 11) sont des repères éditoriaux de Trinity Studio, pas un calcul statistique.']),
  ];
  return makePage({
    family: 'offer-quiz',
    path,
    title: bestTitle('Application web sur-mesure : le diagnostic en 6 questions', 'Diagnostic application web sur-mesure en 6 questions', 'Diagnostic application web sur-mesure'),
    description: 'Une application web sur-mesure est-elle pertinente pour vous ? Répondez à six questions et obtenez un avis honnête, y compris quand un outil du marché suffit.',
    h1: 'Une application web sur-mesure est-elle faite pour vous ?',
    eyebrow: 'Offres · diagnostic',
    answer: 'Le diagnostic de Trinity Studio pose six questions (usage, outil actuel, temps perdu, spécificité du métier, accès extérieurs, budget) et indique si une application web sur-mesure se justifie, si elle mérite d’être étudiée ou si un outil du marché suffit. Il prend deux minutes et ne vend rien.',
    breadcrumbs: crumbs(['Offres', '/offres'], ['Diagnostic', path]),
    blocks,
    lead: leadCtx('offer-quiz'),
    keywords: ['application web sur mesure ou standard', 'faut-il une application web sur mesure', 'diagnostic besoin application web métier'],
  });
}

export async function buildOfferRoi(): Promise<PageContent> {
  const path = '/offres/calculateur-roi';
  const needs = FINDER_NEEDS.filter((x) => index.solutions.some((s) => s.slug === x.id));
  const withParams = needs.map((x) => ({ id: x.id, label: x.label, params: (estimatorBlock({ title: '', sol: x.id }) as { params: EstimatorParams }).params }));
  const blocks: Block[] = [
    { type: 'roi', title: 'Combien vous coûte le temps perdu ?', intro: 'Saisissez le nombre de personnes concernées et le temps perdu chaque semaine : le calcul compare ce coût annuel au budget d’une application web sur-mesure.', needs: withParams },
    { type: 'prose', title: 'Comment lire le résultat', paragraphs: ['Le coût annuel est le produit du nombre de personnes, des heures perdues par semaine, du coût horaire chargé et de 46 semaines travaillées. Le retour sur investissement divise le budget du projet par la part de ce coût que l’outil permet de récupérer.', 'Le coût horaire et la part de temps récupérée sont des hypothèses : prudentes par défaut, elles se modifient. Si le retour dépasse trois ans, un outil du marché sera sans doute plus adapté.'] },
    { type: 'links', title: 'Pour aller plus loin', items: [{ label: 'Estimer mon budget en 2 minutes', href: '/offres/estimateur' }, { label: 'Une application web sur-mesure est-elle faite pour vous ? Diagnostic', href: '/offres/diagnostic' }, { label: 'Remplacer Excel, Access ou les e-mails', href: '/remplacer' }, { label: 'Applications web par métier', href: '/metiers' }] },
    { type: 'faq', title: 'Questions fréquentes', items: [
      { q: 'Quel coût horaire retenir ?', a: 'Le coût chargé d’un salarié (salaire, charges, frais) divisé par ses heures travaillées. La valeur par défaut est une hypothèse modifiable : utilisez celle de votre comptabilité.' },
      { q: 'Peut-on vraiment récupérer la moitié du temps perdu ?', a: 'Cela dépend du cas. La ressaisie et les relances se suppriment presque entièrement, les recherches et les contrôles moins. Testez plusieurs valeurs : le cadrage gratuit sert aussi à la fixer.' },
      { q: 'Le calcul inclut-il la maintenance ?', a: 'Non, il compare le budget de départ au temps récupéré. La maintenance annuelle se retrouve dans l’estimateur et dans les pages de prix.' },
    ] },
    methodBlock(['Le budget reprend le modèle de chiffrage de Trinity Studio (deux intégrations, taille d’entreprise déduite du nombre de personnes concernées). Le coût horaire et la part de temps récupérée sont des hypothèses saisies par le visiteur, sans valeur statistique.']),
  ];
  return makePage({
    family: 'offer-roi',
    path,
    title: bestTitle('Calculateur : combien coûte le temps perdu sur Excel ?', 'Calculateur de retour sur investissement outil', 'Calculateur ROI application web sur-mesure'),
    description: 'Calculez le coût annuel du temps perdu en ressaisie et en relances, et le retour sur investissement d’une application web sur-mesure de 5 000 à 20 000 €.',
    h1: 'Combien vous coûte le temps perdu avec vos outils actuels ?',
    eyebrow: 'Offres · calculateur',
    answer: 'Le calculateur de Trinity Studio convertit le temps perdu chaque semaine en coût annuel, puis le compare au budget d’une application web sur-mesure (de 5 000 à 20 000 €) pour donner un délai de retour sur investissement. Le coût horaire et la part de temps récupérée sont des hypothèses que vous modifiez.',
    breadcrumbs: crumbs(['Offres', '/offres'], ['Calculateur', path]),
    blocks,
    lead: leadCtx('offer-roi'),
    keywords: ['calculateur roi application web sur mesure', 'coût temps perdu excel', 'retour sur investissement application métier'],
  });
}

export async function buildOfferCompare(): Promise<PageContent> {
  const path = '/offres/comparatif';
  const blocks: Block[] = [
    {
      type: 'table',
      title: 'Tableur, outil du marché, ERP ou sur-mesure : le comparatif',
      caption: 'Comparaison qualitative : le bon choix dépend de votre situation, pas d’un classement.',
      head: ['Critère', 'Tableur', 'Outil du marché', 'ERP du marché', 'Sur-mesure'],
      rows: [
        ['Mise en route', 'Immédiate', 'Quelques jours à quelques semaines', 'Plusieurs mois', 'Quelques semaines pour un premier lot'],
        ['Adaptation à votre métier', 'Totale mais fragile', 'Limitée au standard de l’éditeur', 'Paramétrable, avec intégrateur', 'Complète, conçue autour de votre circuit'],
        ['Travail à plusieurs', 'Mauvais au-delà de quelques personnes', 'Bon', 'Bon', 'Bon, avec des droits par rôle'],
        ['Coût récurrent', 'Aucun', 'Licences par utilisateur', 'Licences et intégration', 'Maintenance annuelle, pas de licence par poste'],
        ['Propriété du code', 'Sans objet', 'Non', 'Non', 'Oui, code source livré'],
        ['Évolutions', 'Libres mais risquées', 'Selon la feuille de route de l’éditeur', 'Via l’intégrateur', 'Par lots, décidées par vous'],
        ['Dépendance', 'À la personne qui maîtrise le fichier', 'À l’éditeur', 'À l’éditeur et à l’intégrateur', 'À Trinity pour la maintenance, avec code et documentation livrés'],
      ],
      note: 'Les budgets de Trinity Studio vont de 5 000 à 20 000 € ; les prix des outils du marché dépendent de chaque éditeur et ne sont pas détaillés ici.',
    },
    {
      type: 'cards',
      title: 'Quand choisir quoi',
      items: [
        { title: 'Restez sur un tableur', text: 'Si une seule personne l’utilise, ou pour une analyse ponctuelle, le tableur est le bon outil.' },
        { title: 'Prenez un outil du marché', text: 'Si votre processus est standard et qu’un éditeur le couvre bien : c’est le plus rapide et souvent le moins cher.' },
        { title: 'Prenez un ERP', text: 'Si vous avez besoin d’un seul outil pour la comptabilité, les achats, les ventes et le stock, et que vos processus sont proches de ceux de l’éditeur.' },
        { title: 'Faites développer sur mesure', text: 'Si votre processus est spécifique, utilisé par plusieurs personnes, ou doit être ouvert à des clients : et si le budget reste dans une grille de 5 000 à 20 000 €.' },
      ],
    },
    { type: 'callout', tone: 'tip', title: 'Un avis honnête', text: 'Certains besoins se traitent très bien sans développement. Le diagnostic en six questions et l’estimateur vous disent lequel est le vôtre, et le fondateur répond franchement, même quand la réponse est « n’en développez pas ».' },
    { type: 'links', title: 'Pour décider', items: [{ label: 'Diagnostic en 6 questions', href: '/offres/diagnostic' }, { label: 'Estimer mon budget en 2 minutes', href: '/offres/estimateur' }, { label: 'Combien me coûte le temps perdu ?', href: '/offres/calculateur-roi' }, { label: 'Remplacer Excel, Access ou les e-mails', href: '/remplacer' }, { label: 'Applications web par métier', href: '/metiers' }] },
    { type: 'faq', title: 'Questions fréquentes', items: [
      { q: 'Le sur-mesure est-il plus cher qu’un outil du marché ?', a: 'À l’achat, souvent oui. Sur plusieurs années, cela dépend du nombre d’utilisateurs : les pages de prix comparent le coût sur cinq ans avec des outils de référence, selon des hypothèses publiées.' },
      { q: 'Peut-on commencer par un outil du marché puis passer au sur-mesure ?', a: 'Oui, c’est un parcours courant. Les données se reprennent, et l’usage de l’outil du marché sert de cahier des charges.' },
      { q: 'Et si mon besoin dépasse 20 000 € ?', a: 'Aucun projet de Trinity Studio ne dépasse 20 000 €. Un besoin plus large est découpé en lots livrés l’un après l’autre.' },
    ] },
    methodBlock(['Le tableau est une comparaison qualitative rédigée par Trinity Studio. Il ne cite aucun produit ni aucun prix d’éditeur.']),
  ];
  return makePage({
    family: 'offer-compare',
    path,
    title: bestTitle('Sur-mesure ou outil du marché : le comparatif', 'Application web sur-mesure ou du marché : comparatif', 'Sur-mesure ou outil du marché'),
    description: 'Tableur, outil du marché, ERP ou application web sur-mesure : comparatif honnête, critères de choix et cas où il vaut mieux ne pas développer.',
    h1: 'Tableur, outil du marché, ERP ou sur-mesure : lequel choisir ?',
    eyebrow: 'Offres · comparatif',
    answer: 'Le tableur convient à un usage individuel, un outil du marché à un processus standard, un ERP à un besoin global proche de ses processus, et le sur-mesure à un processus spécifique, partagé ou ouvert à des clients, pour 5 000 à 20 000 € chez Trinity Studio. Certains besoins se traitent sans développement, et nous le disons.',
    breadcrumbs: crumbs(['Offres', '/offres'], ['Comparatif', path]),
    blocks,
    lead: leadCtx('offer-compare'),
    keywords: ['application web sur mesure ou outil du marché', 'sur mesure vs saas', 'sur mesure ou erp', 'tableur ou application web métier'],
  });
}

export async function buildOfferSpec(): Promise<PageContent> {
  const path = '/offres/cahier-des-charges';
  const blocks: Block[] = [
    {
      type: 'specbuilder',
      title: 'Générez votre cahier des charges en deux minutes',
      intro: 'Cochez les modules dont vous avez besoin : le document se construit sous vos yeux. Copiez-le, téléchargez-le, ou envoyez-le pour un chiffrage.',
      solutionName: 'application web métier sur-mesure',
      modules: [
        { name: 'Comptes et droits par rôle', desc: 'qui voit et modifie quoi : direction, équipe, clients, partenaires', days: 4 },
        { name: 'Fiches et base de données', desc: 'clients, dossiers, produits ou chantiers, avec historique des modifications', days: 6 },
        { name: 'Circuit de validation', desc: 'étapes, relances automatiques et traçabilité des décisions', days: 5 },
        { name: 'Tableau de bord', desc: 'indicateurs de suivi mis à jour en temps réel, sans ressaisie', days: 4 },
        { name: 'Import et export', desc: 'reprise de vos fichiers Excel ou CSV, export pour la comptabilité', days: 3 },
        { name: 'Documents et PDF', desc: 'devis, bons, rapports générés à partir de vos modèles', days: 4 },
        { name: 'Notifications', desc: 'e-mails ou alertes lors des événements importants', days: 2 },
        { name: 'Espace client', desc: 'accès sécurisé pour que vos clients suivent leurs dossiers', days: 6 },
        { name: 'Connexion à vos outils', desc: 'comptabilité, messagerie, agenda, par interface (API)', days: 5 },
      ],
      entities: ['Utilisateurs', 'Clients', 'Dossiers', 'Documents'],
      integrations: [],
      compliance: ['RGPD : registre des traitements, durées de conservation, droits des personnes', 'Hébergement en France'],
      weeks: 'à valider ensemble après cadrage',
      budget: `${eur(PRICE_FLOOR_EUR)} à ${eur(PRICE_CAP_EUR)}`,
    },
    {
      type: 'steps',
      title: 'Comment l’utiliser',
      steps: [
        { title: 'Cochez les modules', text: 'Retirez ce qui n’est pas indispensable : un premier lot court coûte moins cher et se livre plus vite.' },
        { title: 'Complétez les zones « à compléter »', text: 'Votre situation actuelle, votre objectif mesurable et vos utilisateurs : ce sont les trois informations qui comptent le plus.' },
        { title: 'Envoyez-le', text: 'Le fondateur le lit, vous répond avec un chiffrage par lot et dit franchement si le sur-mesure est le bon choix.' },
      ],
    },
    { type: 'callout', tone: 'tip', title: 'Un cadrage vaut mieux qu’un devis à l’aveugle', text: 'Un cahier des charges, même court, évite les malentendus. Les estimations du document sont indicatives : le chiffrage définitif est fait par lot, après échange.' },
    { type: 'links', title: 'Aller plus loin', items: [{ label: 'Estimer mon budget en 2 minutes', href: '/offres/estimateur' }, { label: 'Diagnostic en 6 questions', href: '/offres/diagnostic' }, { label: 'Calculateur de retour sur investissement', href: '/offres/calculateur-roi' }, { label: 'Sur-mesure ou outil du marché ?', href: '/offres/comparatif' }, { label: 'Applications web par métier', href: '/metiers' }] },
    { type: 'faq', title: 'Questions fréquentes', items: [
      { q: 'Faut-il un cahier des charges pour demander un devis ?', a: 'Non. Un échange suffit pour démarrer. Ce document sert à clarifier vos idées et à accélérer le chiffrage.' },
      { q: 'Le document est-il engageant ?', a: 'Non. L’envoyer ne vous engage à rien : vous recevez une réponse et un chiffrage par lot.' },
      { q: 'Mes données sont-elles conservées ?', a: 'Le document est généré dans votre navigateur. Il n’est transmis que si vous choisissez de l’envoyer.' },
    ] },
    methodBlock(['Les jours-homme par module sont des ordres de grandeur indicatifs fixés par Trinity Studio, pas un engagement. Le budget affiché est la grille générale de 5 000 à 20 000 €.']),
  ];
  return makePage({
    family: 'offer-spec',
    path,
    title: bestTitle('Cahier des charges outil : générateur gratuit', 'Générateur de cahier des charges outil', 'Cahier des charges outil'),
    description: 'Générez un cahier des charges d’application web sur-mesure en cochant les modules : modèle prêt à copier, télécharger ou envoyer pour chiffrage.',
    h1: 'Générateur de cahier des charges pour votre application web sur-mesure',
    eyebrow: 'Offres · cahier des charges',
    answer: 'Cochez les modules utiles (comptes, fiches, validation, tableau de bord, import, documents, espace client) et le cahier des charges se construit sous vos yeux, en huit sections prêtes à compléter. Il se copie, se télécharge ou s’envoie pour un chiffrage par lot, dans une grille de 5 000 à 20 000 €.',
    breadcrumbs: crumbs(['Offres', '/offres'], ['Cahier des charges', path]),
    blocks,
    lead: leadCtx('offer-spec'),
    keywords: ['cahier des charges outil', 'modèle cahier des charges application', 'générateur cahier des charges'],
  });
}

export async function buildOfferChecklist(): Promise<PageContent> {
  const path = '/offres/questions-prestataire';
  const qa = (q: string, a: string) => ({ q, a });
  const blocks: Block[] = [
    {
      type: 'cards',
      title: 'Les questions à poser avant de signer',
      items: [
        { title: 'Le code source est-il livré ?', text: 'Sans le code, vous dépendez du prestataire pour toujours. Exigez-le par écrit, avec la documentation.' },
        { title: 'Le chiffrage est-il fait par lot ?', text: 'Un devis par lot livré permet d’arrêter ou de réorienter sans tout perdre.' },
        { title: 'Où sont hébergées les données ?', text: 'Hébergement en France ou dans l’Union européenne, sauvegardes et sortie des données prévues au contrat.' },
        { title: 'Qui assure la maintenance ?', text: 'Précisez le coût annuel, les délais de correction et ce qui est inclus.' },
        { title: 'Quel est le plafond du budget ?', text: 'Un budget maximum écrit protège des dérives. Chez Trinity Studio, aucun projet ne dépasse 20 000 €.' },
        { title: 'Puis-je parler à qui développe ?', text: 'Vous gagnez du temps quand vous échangez directement avec la personne qui construit l’outil.' },
        { title: 'Quelle est la première version utilisable ?', text: 'Demandez une date et un périmètre précis pour un premier lot que vos équipes peuvent déjà utiliser.' },
        { title: 'Que se passe-t-il si on arrête ?', text: 'Réversibilité : export des données, reprise du code, transfert de compétences.' },
      ],
    },
    { type: 'callout', tone: 'tip', title: 'Un bon prestataire aime ces questions', text: 'Si les réponses restent vagues, c’est un signal. Posez-les aussi à Trinity Studio : nous y répondons par écrit, avant tout engagement.' },
    { type: 'links', title: 'Pour avancer', items: [{ label: 'Générateur de cahier des charges', href: '/offres/cahier-des-charges' }, { label: 'Estimer mon budget en 2 minutes', href: '/offres/estimateur' }, { label: 'Sur-mesure ou outil du marché ?', href: '/offres/comparatif' }, { label: 'Diagnostic en 6 questions', href: '/offres/diagnostic' }] },
    { type: 'faq', title: 'Questions fréquentes', items: [
      qa('Combien de prestataires faut-il consulter ?', 'Deux ou trois suffisent. Au-delà, comparer devient plus coûteux que le gain espéré.'),
      qa('Un devis fixe est-il préférable à un temps passé ?', 'Un prix par lot, avec un plafond, donne de la visibilité sans figer ce qui peut évoluer.'),
      qa('Dois-je rédiger un cahier des charges avant de contacter un prestataire ?', 'Non, mais un document court accélère le chiffrage. Le générateur en produit un en deux minutes.'),
    ] },
    methodBlock(['Ces questions sont une liste de contrôle rédigée par Trinity Studio, sans statistique ni étude citée.']),
  ];
  return makePage({
    family: 'offer-checklist',
    path,
    title: bestTitle('Application web sur-mesure : 8 questions à poser au prestataire', 'Application web sur-mesure : questions au prestataire', 'Questions au prestataire outil'),
    description: 'Code source, chiffrage par lot, hébergement, maintenance, réversibilité : les huit questions à poser avant de signer une application web sur-mesure.',
    h1: 'Application web sur-mesure : 8 questions à poser avant de signer',
    eyebrow: 'Offres · avant de signer',
    answer: 'Avant de signer, demandez si le code source est livré, si le chiffrage est fait par lot, où sont hébergées les données, qui assure la maintenance, quel est le plafond du budget, si vous parlez à qui développe, quelle est la première version utilisable et ce qui se passe si vous arrêtez.',
    breadcrumbs: crumbs(['Offres', '/offres'], ['Questions au prestataire', path]),
    blocks,
    lead: leadCtx('offer-checklist'),
    keywords: ['choisir prestataire application web sur mesure', 'questions avant de signer développement d’applications web', 'checklist prestataire développement'],
  });
}

export async function buildOfferWho(): Promise<PageContent> {
  const path = '/offres/freelance-agence-no-code';
  const blocks: Block[] = [
    {
      type: 'table',
      title: 'Freelance, agence, ESN, no-code ou Trinity Studio : le comparatif',
      caption: 'Comparaison qualitative des profils types : chaque cas individuel peut différer.',
      head: ['Critère', 'Freelance', 'Agence', 'ESN / grand intégrateur', 'No-code', 'Trinity Studio'],
      rows: [
        ['Interlocuteur', 'La personne qui développe', 'Un chef de projet, puis une équipe', 'Plusieurs niveaux', 'Vous-même', 'Le fondateur, qui développe'],
        ['Budget', 'Variable, selon le profil', 'Souvent plus élevé : structure et marge', 'Le plus élevé', 'Faible au départ, abonnements ensuite', '5 000 à 20 000 €, plafond écrit'],
        ['Code source livré', 'À demander', 'À demander', 'Rarement', 'Non, la plateforme reste propriétaire', 'Oui, avec documentation'],
        ['Continuité', 'Dépend d’une personne seule', 'Bonne, avec rotation des équipes', 'Bonne, mais coûteuse', 'Dépend de la plateforme', 'Maintenance annuelle proposée'],
        ['Adaptation à vos règles', 'Totale', 'Totale', 'Totale', 'Limitée à ce que l’outil permet', 'Totale, par lots'],
        ['Délai de démarrage', 'Variable', 'Souvent plusieurs semaines de cadrage', 'Plusieurs mois', 'Immédiat', 'Cadrage gratuit puis premier lot'],
      ],
      note: 'Comparaison de profils types, sans citer d’acteur précis. Les budgets de Trinity Studio vont de 5 000 à 20 000 € ; les autres colonnes dépendent du prestataire.',
    },
    {
      type: 'cards',
      title: 'Quand choisir quoi',
      items: [
        { title: 'Le no-code', text: 'Pour tester une idée, ou un besoin simple porté par une seule équipe, sans exigence de propriété ni de volumétrie.' },
        { title: 'Un freelance', text: 'Pour un périmètre précis et bien défini, si la personne est fiable et que vous exigez code et documentation.' },
        { title: 'Une agence ou une ESN', text: 'Pour de gros projets multi-équipes qui exigent une structure, des comités et un budget conséquent.' },
        { title: 'Trinity Studio', text: 'Pour une application web métier ou un portail sur-mesure à budget maîtrisé, avec un interlocuteur unique qui développe et une propriété du code.' },
      ],
    },
    { type: 'callout', tone: 'tip', title: 'Un avis honnête', text: 'Si votre projet dépasse 20 000 € ou demande une équipe nombreuse, Trinity Studio n’est pas le bon choix et nous le dirons. Le diagnostic et l’estimateur vous aident à le savoir avant tout engagement.' },
    { type: 'links', title: 'Pour décider', items: [{ label: '8 questions à poser au prestataire', href: '/offres/questions-prestataire' }, { label: 'Sur-mesure ou outil du marché ?', href: '/offres/comparatif' }, { label: 'Estimer mon budget en 2 minutes', href: '/offres/estimateur' }, { label: 'Diagnostic en 6 questions', href: '/offres/diagnostic' }, { label: 'Générateur de cahier des charges', href: '/offres/cahier-des-charges' }] },
    { type: 'faq', title: 'Questions fréquentes', items: [
      { q: 'Un freelance est-il moins cher qu’une agence ?', a: 'Souvent, mais pas toujours. La différence tient surtout à la structure : avec un freelance, vous dépendez d’une personne ; avec une agence, vous payez aussi la coordination.' },
      { q: 'Le no-code suffit-il pour une application web métier ?', a: 'Pour un besoin simple, oui. Quand les règles se complexifient, que les utilisateurs se multiplient ou que vous voulez posséder le code, ses limites apparaissent.' },
      { q: 'Pourquoi un interlocuteur unique ?', a: 'Les consignes ne se perdent pas entre commercial, chef de projet et développeur : vous parlez à la personne qui construit.' },
    ] },
    methodBlock(['Le tableau est une comparaison qualitative de profils types rédigée par Trinity Studio. Il ne nomme aucun concurrent et ne cite aucun prix de marché.']),
  ];
  return makePage({
    family: 'offer-who',
    path,
    title: bestTitle('Freelance, agence, ESN ou no-code : que choisir ?', 'Freelance, agence ou no-code : que choisir ?', 'Freelance, agence ou no-code'),
    description: 'Freelance, agence, ESN, no-code ou Trinity Studio : comparatif honnête par critère et cas où chaque option est la bonne pour une application web sur-mesure.',
    h1: 'Freelance, agence, ESN ou no-code : qui choisir pour votre outil ?',
    eyebrow: 'Offres · choisir son prestataire',
    answer: 'Le no-code convient à un besoin simple, un freelance à un périmètre précis, une agence ou une ESN aux gros projets multi-équipes, et Trinity Studio aux applications web métier sur-mesure à budget maîtrisé, entre 5 000 et 20 000 €, avec un interlocuteur unique et le code livré. Au-delà de 20 000 €, nous ne sommes pas le bon choix.',
    breadcrumbs: crumbs(['Offres', '/offres'], ['Freelance, agence ou no-code', path]),
    blocks,
    lead: leadCtx('offer-who'),
    keywords: ['freelance ou agence développement d’applications web', 'agence ou no-code', 'choisir prestataire développement sur mesure', 'esn ou freelance'],
  });
}
