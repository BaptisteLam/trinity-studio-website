/**
 * Famille « Remplacer » : quitter un outil du quotidien (Excel, Access, e-mails…) pour une application web sur-mesure.
 *   /remplacer            hub
 *   /remplacer/{outil}    limites de l'outil, signes qu'il faut changer, quand le garder, reprise des données, budget
 * Texte rédigé à la main (data/remplacer.ts) ; budget, délai et coût sur 5 ans viennent du modèle de chiffrage.
 */
import type { Block, LinkItem, PageContent } from '../pageTypes';
import { bestTitle, crumbs, makePage, methodBlock, serviceSchema } from '../common';
import { eurBetween, eurRange, join, weeksRange } from '../format';
import { costParams, crossingSentence, estimateFromParams } from '../costModel';
import { L, estimatorBlock, insightOf, leadCtx, names, sizeInfo, tcoBlock } from '../shared';
import { REMPLACER } from '../data/remplacer';
import { REMPLACER_LIST } from '../remplacer.mjs';

type Meta = { slug: string; name: string };
const metaOf = (slug: string): Meta => {
  const m = REMPLACER_LIST.find((x: Meta) => x.slug === slug);
  if (!m || !REMPLACER[slug]) throw new Error(`Outil inconnu ou sans contenu : ${slug}`);
  return m;
};
const integ = (slug: string) => Math.max(2, Math.min(6, REMPLACER[slug].integrations.length));
const estimateOf = (slug: string) => estimateFromParams(costParams({ insight: insightOf(REMPLACER[slug].solutions[0]) }), REMPLACER[slug].size, integ(slug));
const link = (slug: string, withBudget = true): LinkItem => ({ label: `Remplacer ${metaOf(slug).name}`, href: `/remplacer/${slug}`, ...(withBudget ? { hint: eurRange(estimateOf(slug).eur) } : {}) });

export async function buildRemplacer(p: { tool: string }): Promise<PageContent> {
  const meta = metaOf(p.tool);
  const r = REMPLACER[p.tool];
  const path = `/remplacer/${p.tool}`;
  const main = r.solutions[0];
  const n = names(main);
  const est = estimateOf(p.tool);
  const sizeLabel = sizeInfo(r.size).label;
  const tco = tcoBlock({ sol: main, size: r.size, integrations: integ(p.tool), title: 'Sur-mesure ou outil du marché : le coût sur 5 ans', intro: `Comparaison avec les outils de référence de ce domaine, pour une entreprise de ${sizeLabel}.` });
  const peers = REMPLACER_LIST.filter((x: Meta) => x.slug !== p.tool && REMPLACER[x.slug]).slice(0, 4);

  const blocks: Block[] = [
    {
      type: 'facts',
      title: `Remplacer ${meta.name} : repères`,
      rows: [
        ['Point de départ', `${n.Noun} sur-mesure (base ${eurRange(insightOf(main).costModel.baseEur)})`],
        ['Budget estimé', eurRange(est.eur)],
        ['Délai', weeksRange(est.weeks)],
        ['À brancher', join(r.integrations)],
        ['Reprise des données', 'Nettoyage, import et contrôle avant la bascule'],
        ['Livré avec', 'Code source, documentation, hébergement en France'],
      ],
      note: 'Plafond de tous nos projets : 20 000 €. Estimation indicative issue du modèle de chiffrage publié, avant cadrage gratuit.',
    },
    { type: 'prose', title: `Pourquoi ${meta.name} s’est imposé`, paragraphs: [r.why] },
    { type: 'cards', title: `Là où ${meta.name} atteint ses limites`, items: r.limits },
    { type: 'list', title: 'Cinq signes qu’il est temps de changer', items: r.signs },
    { type: 'callout', tone: 'tip', title: `Quand garder ${meta.name}`, text: r.keep },
    { type: 'steps', title: 'Comment se passe la reprise', intro: 'Une migration par lots, sans arrêt de l’activité.', steps: r.steps },
    estimatorBlock({ title: `Estimez le budget de votre ${n.noun}`, intro: 'Réglez la taille de l’entreprise et le nombre d’intégrations : le calcul est celui du modèle publié.', sol: main, size: r.size, integrations: r.integrations }),
    tco.block,
    { type: 'callout', tone: 'info', title: 'Ce que dit le calcul', text: crossingSentence(tco.crossing, sizeLabel) },
    {
      type: 'faq',
      title: 'Questions fréquentes',
      items: [
        { q: `Combien coûte le remplacement de ${meta.name} par une application web sur-mesure ?`, a: `Comptez ${eurBetween(est.eur)} et ${weeksRange(est.weeks)} pour un premier lot, code source livré et hébergement en France. Le budget exact dépend du périmètre et des intégrations, fixés au cadrage gratuit.` },
        ...r.faq,
      ],
    },
    {
      type: 'links',
      title: 'Aller plus loin',
      items: [
        { label: `Pack ${n.noun} : planning et budget`, href: `/offres/${main}` },
        L.cost(main),
        L.template(main),
        ...r.solutions.slice(1).map((s) => ({ label: `Pack ${names(s).noun}`, href: `/offres/${s}` })),
        { label: 'Estimer mon budget en 2 minutes', href: '/offres/estimateur' },
        { label: 'Applications web par métier', href: '/metiers' },
        ...peers.map((x: Meta) => link(x.slug, false)),
        { label: 'Tous les outils à remplacer', href: '/remplacer' },
      ],
    },
    methodBlock([`Budget : ${eurRange(est.eur)} pour ${n.un} sur-mesure, calculé par le modèle de chiffrage publié (solution ${n.noun}, entreprise de ${sizeLabel}, ${integ(p.tool)} intégrations). Les descriptions d’outils sont rédigées par Trinity Studio à partir de situations rencontrées ; elles ne qualifient aucun produit précis ni ses tarifs.`]),
  ];

  return makePage({
    family: 'remplacer',
    path,
    title: bestTitle(`Remplacer ${meta.name} par une application web sur-mesure`, `Remplacer ${meta.name} : application web sur-mesure`, `Remplacer ${meta.name} : budget`, `Remplacer ${meta.name}`),
    description: `Quitter ${r.label} pour une application web sur-mesure : limites, signes qu’il faut changer, reprise des données. Budget ${eurRange(est.eur)}, ${weeksRange(est.weeks)}. Code source livré.`,
    h1: `Remplacer ${meta.name} par une application web sur-mesure`,
    eyebrow: 'Remplacer',
    answer: `Remplacer ${r.label} par une application web sur-mesure coûte ${eurBetween(est.eur)} et se livre en ${weeksRange(est.weeks)} pour un premier lot. Les données sont reprises, nettoyées et contrôlées avant la bascule. Le code source est livré, l’hébergement est en France et aucun projet de Trinity Studio ne dépasse 20 000 €.`,
    breadcrumbs: crumbs(['Remplacer', '/remplacer'], [meta.name, path]),
    blocks,
    lead: leadCtx('remplacer', { solution: main, size: r.size, estimate: eurRange(est.eur) }),
    keywords: [`remplacer ${meta.name}`, `alternative à ${meta.name} sur mesure`, `quitter ${meta.name} outil`, `${meta.name} application web métier sur mesure`],
    schemas: [serviceSchema({ url: `https://trinitystudio.fr${path}`, name: `Remplacer ${meta.name} par une application web sur-mesure`, description: insightOf(main).definition, priceRange: eurRange(est.eur) })],
  });
}

export async function buildRemplacerHub(): Promise<PageContent> {
  const path = '/remplacer';
  const blocks: Block[] = [
    { type: 'links', title: 'Quel outil voulez-vous remplacer ?', intro: 'Pour chacun : ses limites, les signes qu’il faut changer, la reprise des données et le budget.', items: REMPLACER_LIST.filter((x: Meta) => REMPLACER[x.slug]).map((x: Meta) => link(x.slug)) },
    { type: 'links', title: 'Autres points d’entrée', items: [{ label: 'Estimer mon budget en 2 minutes', href: '/offres/estimateur' }, { label: 'Applications web par métier', href: '/metiers' }, { label: 'Toutes les offres de 5 000 à 20 000 €', href: '/offres' }] },
    {
      type: 'faq',
      title: 'Questions fréquentes',
      items: [
        { q: 'Faut-il tout remplacer d’un coup ?', a: 'Non. Un premier lot couvre le flux qui coûte le plus de temps ; l’ancien outil reste consultable pendant la bascule.' },
        { q: 'Mes données seront-elles reprises ?', a: 'Oui : elles sont nettoyées, importées et contrôlées avant la bascule, avec un rapport de ce qui n’a pas pu l’être.' },
        { q: 'Dois-je renoncer à l’ancien outil ?', a: 'Pas forcément. Un tableur reste utile pour analyser ; il cesse seulement de servir de base commune.' },
      ],
    },
    methodBlock(['Les budgets reprennent le modèle de chiffrage de Trinity Studio pour la solution la plus adaptée à chaque situation. Estimations indicatives avant cadrage.']),
  ];
  return makePage({
    family: 'remplacer-hub',
    path,
    title: bestTitle('Remplacer Excel, Access, e-mails : application web sur-mesure', 'Remplacer ses outils par une application web sur-mesure', 'Remplacer ses outils par un outil'),
    description: 'Excel, Access, Airtable, e-mails, papier : quand et comment remplacer vos outils du quotidien par une application web sur-mesure. Budgets de 5 000 à 20 000 €.',
    h1: 'Remplacer vos outils par une application web sur-mesure',
    eyebrow: 'Remplacer',
    answer: `Trinity Studio détaille ${REMPLACER_LIST.filter((x: Meta) => REMPLACER[x.slug]).length} situations où une application web sur-mesure remplace Excel, Access, Airtable, les e-mails ou le papier, entre 5 000 et 20 000 €. Chaque fiche donne les limites de l’outil, les signes qu’il faut changer, la reprise des données et le budget.`,
    breadcrumbs: crumbs(['Remplacer', path]),
    blocks,
    lead: leadCtx('remplacer-hub'),
    keywords: ['remplacer excel par un outil', 'quitter excel', 'remplacer access sur mesure', 'migrer fichiers excel vers application'],
  });
}
