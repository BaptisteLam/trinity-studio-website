/**
 * Famille « Métiers » : application web sur-mesure pour un métier précis (plombier-chauffagiste, cabinet
 * d'avocats, transporteur…).
 *   /metiers            hub (par grande famille de métiers)
 *   /metiers/{metier}   irritants du métier, circuit d'une affaire, modules, budget, comparaison avec le marché
 * Le texte métier est écrit à la main (data/metiers.ts) ; budgets, délais et coûts sur 5 ans viennent
 * du modèle de chiffrage de la solution principale du métier : aucune valeur n'est écrite ici.
 */
import type { Block, LinkItem, PageContent } from '../pageTypes';
import { bestTitle, crumbs, makePage, methodBlock, serviceSchema } from '../common';
import { cap, eurBetween, eurRange, join, lcFirst, weeksRange } from '../format';
import { costParams, crossingSentence, estimateFromParams } from '../costModel';
import { index } from '../dataStore';
import { L, estimatorBlock, insightOf, leadCtx, names, sizeInfo, tcoBlock } from '../shared';
import { solFull } from './solution';
import { METIERS } from '../data/metiers';
import { METIERS_LIST, METIER_GROUPS } from '../metiers.mjs';
import { METIERS_AUTOMATISER } from '../metiers-automatiser.mjs';
import { AUTOMATISER } from '../data/automatiser';

type MetierMeta = { slug: string; name: string; group: number };

/** « Électricien » → « électricien », mais « ESN et… » garde son sigle. */
const lcMetier = (s: string) => (/^[A-ZÀ-Ý][a-zà-ÿ]/.test(s) ? lcFirst(s) : s);
const metaOf = (slug: string): MetierMeta => {
  const m = METIERS_LIST.find((x: MetierMeta) => x.slug === slug);
  if (!m || !METIERS[slug]) throw new Error(`Métier inconnu ou sans contenu : ${slug}`);
  return m;
};
const integrationsCount = (slug: string) => Math.max(2, Math.min(6, METIERS[slug].integrations.length));

/** Budget de départ d'un métier : solution principale, taille de référence du métier. */
function estimateOf(slug: string) {
  const m = METIERS[slug];
  return estimateFromParams(costParams({ insight: insightOf(m.solutions[0]) }), m.size, integrationsCount(slug));
}

const metierLink = (slug: string, withBudget = true): LinkItem => {
  const meta = metaOf(slug);
  return { label: meta.name, href: `/metiers/${slug}`, ...(withBudget ? { hint: eurRange(estimateOf(slug).eur) } : {}) };
};

export async function buildMetier(p: { metier: string }): Promise<PageContent> {
  const meta = metaOf(p.metier);
  const m = METIERS[p.metier];
  const path = `/metiers/${p.metier}`;
  const lc = lcMetier(meta.name);
  const main = m.solutions[0];
  const n = names(main);
  const ins = insightOf(main);
  const est = estimateOf(p.metier);
  const sizeLabel = sizeInfo(m.size).label;
  const tco = tcoBlock({ sol: main, size: m.size, integrations: integrationsCount(p.metier), title: 'Sur-mesure ou outil du marché : le coût sur 5 ans', intro: `Comparaison avec les outils de référence de ce domaine, pour une entreprise de ${sizeLabel}.` });
  const peers = METIERS_LIST.filter((x: MetierMeta) => x.group === meta.group && x.slug !== p.metier && METIERS[x.slug]).slice(0, 4);

  const blocks: Block[] = [
    {
      type: 'facts',
      title: `Outil pour ${lc} : repères`,
      rows: [
        ['Profil type', cap(m.who)],
        ['Point de départ', `${n.Noun} sur-mesure (base ${eurRange(ins.costModel.baseEur)})`],
        ['Budget estimé', eurRange(est.eur)],
        ['Délai', weeksRange(est.weeks)],
        ['À brancher', join(m.integrations)],
        ['Livré avec', 'Code source, documentation, hébergement en France'],
      ],
      note: 'Plafond de tous nos projets : 20 000 €. Estimation indicative issue du modèle de chiffrage publié, avant cadrage gratuit.',
    },
    { type: 'cards', title: `Ce qui coince au quotidien chez les ${m.plural}`, items: m.pains },
    { type: 'steps', title: m.flow.title, intro: 'Le circuit type, tel que l’outil le traite de bout en bout.', steps: m.flow.steps },
    { type: 'cards', title: 'Ce que gère un premier lot', intro: 'Quatre modules livrés d’abord ; les suivants viennent quand les premiers servent vraiment.', items: m.modules.map((x) => ({ title: x.name, text: x.desc })) },
    { type: 'list', title: 'Les objets que l’outil doit connaître', intro: 'Le modèle de données part du vocabulaire du métier, pas d’un schéma générique.', items: m.entities.map(cap) },
    {
      type: 'table',
      title: `Quelles offres pour les ${m.plural}`,
      head: ['Solution', 'Budget du pack', 'Délai'],
      rows: m.solutions.map((s) => [solFull(s).shortName, eurRange(insightOf(s).costModel.baseEur), weeksRange(insightOf(s).costModel.weeks)]),
      note: 'Fourchettes de base pour un projet type ; le budget exact dépend de la taille de l’entreprise et des intégrations.',
    },
    estimatorBlock({ title: `Estimez le budget de votre ${n.noun}`, intro: `Réglez la taille de l’entreprise et le nombre d’intégrations : le calcul est celui du modèle publié.`, sol: main, size: m.size, integrations: m.integrations }),
    tco.block,
    { type: 'callout', tone: 'info', title: 'Ce que dit le calcul', text: crossingSentence(tco.crossing, sizeLabel) },
    { type: 'callout', tone: 'tip', title: 'Quand un outil du marché suffit', text: m.saas },
    {
      type: 'faq',
      title: 'Questions fréquentes',
      items: [
        { q: `Combien coûte une application web sur-mesure pour ${lc} ?`, a: `Pour ${m.who}, comptez ${eurBetween(est.eur)} et ${weeksRange(est.weeks)} pour un premier lot, avec le code source livré et l’hébergement en France. Le budget exact dépend du nombre d’intégrations et du périmètre retenu au cadrage, qui est gratuit.` },
        ...m.faq,
      ],
    },
    {
      type: 'links',
      title: 'Aller plus loin',
      items: [
        { label: `Pack ${n.noun} : planning et budget`, href: `/offres/${main}` },
        L.cost(main),
        L.template(main),
        L.pillar(main),
        ...(METIERS_AUTOMATISER as [string, string][]).filter(([mm]) => mm === p.metier).map(([, t]) => ({ label: `Automatiser ${AUTOMATISER[t].label}`, href: `/metiers/${p.metier}/${t}` })),
        ...m.solutions.slice(1).map((s) => ({ label: `Pack ${names(s).noun}`, href: `/offres/${s}` })),
        ...(m.industry && index.industries.some((i) => i.slug === m.industry) ? [L.industry(m.industry)] : []),
        { label: 'Estimer mon budget en 2 minutes', href: '/offres/estimateur' },
        ...peers.map((x: MetierMeta) => metierLink(x.slug, false)),
        { label: 'Tous les métiers', href: '/metiers' },
      ],
    },
    methodBlock([`Budget : ${eurRange(est.eur)} pour ${n.un} sur-mesure, calculé par le modèle de chiffrage publié (solution ${n.noun}, entreprise de ${sizeLabel}, ${integrationsCount(p.metier)} intégrations). Les descriptions de métier sont rédigées par Trinity Studio à partir de cas rencontrés ; elles décrivent des situations types et non une entreprise en particulier.`]),
  ];

  const first = m.modules.slice(0, 2).map((x) => lcFirst(x.name)).join(' et ');
  return makePage({
    family: 'metier',
    path,
    title: bestTitle(`Application web sur-mesure pour ${lc} : prix et modules`, `Application web sur-mesure pour ${lc}`, `Application web sur-mesure ${lc}`, `Outil pour ${lc} sur-mesure`, `Outil ${lc}`),
    description: `Application web sur-mesure pour ${lc} : ${m.modules.slice(0, 3).map((x) => lcFirst(x.name)).join(', ')}. Budget ${eurRange(est.eur)}, ${weeksRange(est.weeks)}. Code source livré, hébergement en France.`,
    h1: `Outil de gestion sur-mesure pour ${lc}`,
    eyebrow: `Métier · ${meta.name}`,
    answer: `Pour ${m.who}, une application web sur-mesure coûte ${eurBetween(est.eur)} et se livre en ${weeksRange(est.weeks)}. Le premier lot traite en priorité ${first}. Le code source est livré, l’hébergement est en France et aucun projet de Trinity Studio ne dépasse 20 000 €.`,
    breadcrumbs: crumbs(['Métiers', '/metiers'], [meta.name, path]),
    blocks,
    lead: leadCtx('metier', { solution: main, industry: m.industry, metier: p.metier, size: m.size, estimate: eurRange(est.eur) }),
    keywords: [`outil ${lc}`, `outil de gestion ${lc}`, `application sur mesure ${lc}`, `outil ${lc} sur mesure prix`],
    schemas: [serviceSchema({ url: `https://trinitystudio.fr${path}`, name: `Application web sur-mesure pour ${lc}`, description: ins.definition, priceRange: eurRange(est.eur) })],
  });
}

export async function buildMetierHub(): Promise<PageContent> {
  const path = '/metiers';
  const blocks: Block[] = [
    ...METIER_GROUPS.map((g: string, gi: number) => ({
      type: 'links',
      title: g,
      items: METIERS_LIST.filter((x: MetierMeta) => x.group === gi && METIERS[x.slug]).map((x: MetierMeta) => metierLink(x.slug)),
    }) as Block),
    { type: 'links', title: 'Votre métier n’est pas dans la liste ?', intro: 'Les mêmes solutions s’adaptent à d’autres métiers : le plus simple est de partir du besoin.', items: [{ label: 'Estimer mon budget en 2 minutes', href: '/offres/estimateur' }, { label: 'Toutes les offres de 5 000 à 20 000 €', href: '/offres' }, { label: 'Outils par secteur', href: '/secteurs' }] },
    {
      type: 'faq',
      title: 'Questions fréquentes',
      items: [
        { q: 'Pourquoi une application web par métier plutôt qu’un outil générique ?', a: 'Parce que le vocabulaire, le circuit d’une affaire et les documents à produire diffèrent d’un métier à l’autre. Une application web qui parle le langage du métier est adoptée plus vite par les équipes, ce qui est la première condition de réussite.' },
        { q: 'Mon métier n’est pas listé : puis-je quand même demander un devis ?', a: 'Oui. Les fiches décrivent des métiers courants, mais le cadrage gratuit part toujours de votre situation. Il suffit de décrire en quelques lignes ce qui coince aujourd’hui.' },
        { q: 'Les budgets affichés sont-ils des devis ?', a: 'Non. Ce sont des estimations indicatives issues du modèle de chiffrage publié, par métier et taille d’entreprise. Un devis ferme est établi après un cadrage gratuit.' },
      ],
    },
    methodBlock(['Les budgets de chaque métier reprennent le modèle de chiffrage de Trinity Studio pour la solution la plus adaptée, à la taille d’entreprise la plus courante dans ce métier. Estimations indicatives avant cadrage.']),
  ];
  return makePage({
    family: 'metier-hub',
    path,
    title: bestTitle('Application web sur-mesure par métier : budgets et modules', 'Application web sur-mesure par métier'),
    description: 'Application web sur-mesure pour plombier, cabinet d’avocats, transporteur, agence immobilière, organisme de formation… Budgets, modules et délais par métier.',
    h1: 'Applications web sur-mesure par métier',
    eyebrow: 'Métiers',
    answer: `Trinity Studio décrit ${METIERS_LIST.filter((x: MetierMeta) => METIERS[x.slug]).length} métiers pour lesquels une application web sur-mesure se réalise entre 5 000 et 20 000 € : bâtiment, immobilier, transport, industrie, services aux entreprises, formation. Chaque fiche donne les irritants du métier, les modules d’un premier lot, le budget et le délai.`,
    breadcrumbs: crumbs(['Métiers', path]),
    blocks,
    lead: leadCtx('metier-hub'),
    keywords: ['application web sur mesure par métier', 'application métier sur mesure', 'outil de gestion sur mesure petit budget'],
  });
}
