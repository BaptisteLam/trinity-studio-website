/**
 * Famille « Automatiser » : une tâche répétitive de gestion confiée à une application web sur-mesure.
 *   /automatiser            hub
 *   /automatiser/{tache}    ce qui s'automatise, le circuit déclencheur → action, ce qui reste humain, budget
 * Texte rédigé à la main (data/automatiser.ts) ; budget et délai viennent du modèle de chiffrage.
 */
import type { Block, LinkItem, PageContent } from '../pageTypes';
import { bestTitle, crumbs, howToSchema, makePage, methodBlock, serviceSchema } from '../common';
import { eurBetween, eurRange, join, weeksRange } from '../format';
import { costParams, estimateFromParams } from '../costModel';
import { L, estimatorBlock, insightOf, leadCtx, names, sizeInfo } from '../shared';
import { AUTOMATISER } from '../data/automatiser';
import { AUTOMATISER_LIST, AUTOMATISER_GROUPS } from '../automatiser.mjs';

type Meta = { slug: string; name: string; group: number };
const metaOf = (slug: string): Meta => {
  const m = AUTOMATISER_LIST.find((x: Meta) => x.slug === slug);
  if (!m || !AUTOMATISER[slug]) throw new Error(`Tâche inconnue ou sans contenu : ${slug}`);
  return m;
};
const integ = (slug: string) => Math.max(2, Math.min(6, AUTOMATISER[slug].integrations.length));
const estimateOf = (slug: string) => estimateFromParams(costParams({ insight: insightOf(AUTOMATISER[slug].solutions[0]) }), AUTOMATISER[slug].size, integ(slug));
const link = (slug: string, withBudget = true): LinkItem => ({ label: `Automatiser ${AUTOMATISER[slug].label}`, href: `/automatiser/${slug}`, ...(withBudget ? { hint: eurRange(estimateOf(slug).eur) } : {}) });

export async function buildAutomatiser(p: { task: string }): Promise<PageContent> {
  const meta = metaOf(p.task);
  const a = AUTOMATISER[p.task];
  const path = `/automatiser/${p.task}`;
  const main = a.solutions[0];
  const n = names(main);
  const est = estimateOf(p.task);
  const sizeLabel = sizeInfo(a.size).label;
  const peers = AUTOMATISER_LIST.filter((x: Meta) => x.slug !== p.task && x.group === meta.group && AUTOMATISER[x.slug]).slice(0, 4);

  const blocks: Block[] = [
    {
      type: 'facts',
      title: `Automatiser ${a.label} : repères`,
      rows: [
        ['Tâche confiée à l’application', a.name],
        ['Base de départ', `${n.Noun} sur-mesure (base ${eurRange(insightOf(main).costModel.baseEur)})`],
        ['Budget estimé', eurRange(est.eur)],
        ['Délai', weeksRange(est.weeks)],
        ['À brancher', join(a.integrations)],
        ['Livré avec', 'Code source, documentation, hébergement en France'],
      ],
      note: 'Plafond de tous nos projets : 20 000 €. Estimation indicative issue du modèle de chiffrage publié, avant cadrage gratuit.',
    },
    { type: 'prose', title: `Pourquoi ${a.label} reste manuel`, paragraphs: [a.pain] },
    { type: 'steps', title: 'Le circuit automatisé, de bout en bout', intro: 'Chaque étape se déclenche sans intervention, sauf là où une décision humaine est volontairement gardée.', steps: a.flow },
    { type: 'cards', title: 'Ce que l’application décide seule', items: a.rules },
    { type: 'callout', tone: 'tip', title: 'Ce qui reste humain', text: a.human },
    { type: 'list', title: 'Quatre signes qu’il est temps d’automatiser', items: a.signs },
    estimatorBlock({ title: `Estimez le budget de votre ${n.noun}`, intro: 'Réglez la taille de l’entreprise et le nombre d’intégrations : le calcul est celui du modèle publié.', sol: main, size: a.size, integrations: a.integrations }),
    {
      type: 'faq',
      title: 'Questions fréquentes',
      items: [
        { q: `Combien coûte l’automatisation de ${a.label} ?`, a: `Comptez ${eurBetween(est.eur)} et ${weeksRange(est.weeks)} pour un premier lot, code source livré et hébergement en France. Le montant dépend surtout du nombre de systèmes à brancher (${join(a.integrations)}).` },
        ...a.faq,
      ],
    },
    {
      type: 'links',
      title: 'Aller plus loin',
      items: [
        { label: `Pack ${n.noun} : planning et budget`, href: `/offres/${main}` },
        L.cost(main),
        L.template(main),
        ...a.solutions.slice(1).map((s) => ({ label: `Pack ${names(s).noun}`, href: `/offres/${s}` })),
        { label: 'Estimer mon budget en 2 minutes', href: '/offres/estimateur' },
        { label: 'Combien me coûte le temps perdu ?', href: '/offres/calculateur-roi' },
        ...peers.map((x: Meta) => link(x.slug, false)),
        { label: 'Toutes les tâches à automatiser', href: '/automatiser' },
      ],
    },
    methodBlock([`Budget : ${eurRange(est.eur)} pour ${n.un} sur-mesure, calculé par le modèle de chiffrage publié (solution ${n.noun}, entreprise de ${sizeLabel}, ${integ(p.task)} intégrations). Le circuit décrit est un exemple type : il est ajusté à vos règles lors du cadrage gratuit. Aucun gain de temps chiffré n’est promis sans mesure sur votre activité.`]),
  ];

  return makePage({
    family: 'automatiser',
    path,
    title: bestTitle(`Automatiser ${a.label} : application web sur-mesure`, `Automatiser ${a.label} sur-mesure`, `Automatiser ${a.label}`),
    description: `Automatiser ${a.label} avec une application web sur-mesure : circuit complet, règles, ce qui reste humain. Budget ${eurRange(est.eur)}, ${weeksRange(est.weeks)}. Code source livré.`,
    h1: `Automatiser ${a.label} avec une application web sur-mesure`,
    eyebrow: 'Automatiser',
    answer: `Automatiser ${a.label} avec une application web sur-mesure coûte ${eurBetween(est.eur)} et se livre en ${weeksRange(est.weeks)} pour un premier lot. ${a.summary} Une personne garde la main sur les cas particuliers.`,
    breadcrumbs: crumbs(['Automatiser', '/automatiser'], [meta.name, path]),
    blocks,
    lead: leadCtx('automatiser', { solution: main, size: a.size, estimate: eurRange(est.eur) }),
    keywords: [`automatiser ${a.label}`, `automatisation ${a.label} sur mesure`, `${meta.name} application web`, `${meta.name} automatique PME`],
    schemas: [
      serviceSchema({ url: `https://trinitystudio.fr${path}`, name: `Automatiser ${a.label} avec une application web sur-mesure`, description: insightOf(main).definition, priceRange: eurRange(est.eur) }),
      howToSchema({ url: `https://trinitystudio.fr${path}`, name: `Automatiser ${a.label}`, steps: a.flow }),
    ],
  });
}

export async function buildAutomatiserHub(): Promise<PageContent> {
  const path = '/automatiser';
  const count = AUTOMATISER_LIST.filter((x: Meta) => AUTOMATISER[x.slug]).length;
  const blocks: Block[] = [
    ...AUTOMATISER_GROUPS.map((g: string, gi: number) => ({
      type: 'links',
      title: g,
      items: AUTOMATISER_LIST.filter((x: Meta) => x.group === gi && AUTOMATISER[x.slug]).map((x: Meta) => link(x.slug)),
    }) as Block),
    { type: 'links', title: 'Autres points d’entrée', items: [{ label: 'Estimer mon budget en 2 minutes', href: '/offres/estimateur' }, { label: 'Combien me coûte le temps perdu ?', href: '/offres/calculateur-roi' }, { label: 'Remplacer Excel, Access ou les e-mails', href: '/remplacer' }, { label: 'Applications web par métier', href: '/metiers' }] },
    {
      type: 'faq',
      title: 'Questions fréquentes',
      items: [
        { q: 'Que veut dire automatiser une tâche de gestion ?', a: 'C’est confier à une application web les étapes qui suivent toujours la même règle (relances, rappels, calculs, génération de documents), et ne laisser à une personne que les cas qui demandent un jugement.' },
        { q: 'Faut-il automatiser toute la tâche d’un coup ?', a: 'Non. Un premier lot automatise l’étape la plus répétitive, mesure ce qu’elle apporte, puis les suivantes sont ajoutées si elles se justifient.' },
        { q: 'Quelle différence avec un outil d’automatisation du marché ?', a: 'Un assistant d’enchaînement relie des outils existants ; une application sur-mesure porte vos règles, vos données et vos droits d’accès au même endroit. Les deux se combinent souvent.' },
      ],
    },
    methodBlock(['Les budgets de chaque tâche reprennent le modèle de chiffrage de Trinity Studio pour la solution la plus adaptée. Estimations indicatives avant cadrage.']),
  ];
  return makePage({
    family: 'automatiser-hub',
    path,
    title: bestTitle('Automatiser ses tâches de gestion : application web sur-mesure', 'Automatiser ses tâches de gestion sur-mesure', 'Automatiser ses tâches de gestion'),
    description: `${count} tâches de gestion à automatiser avec une application web sur-mesure : relances, devis, planning, stocks, paie… Circuit, budget et délai pour chacune.`,
    h1: 'Automatiser vos tâches de gestion avec une application web sur-mesure',
    eyebrow: 'Automatiser',
    answer: `Trinity Studio détaille ${count} tâches de gestion répétitives (relances, devis, planning, stocks, rappels, reporting) qu’une application web sur-mesure prend en charge, entre 5 000 et 20 000 € selon le nombre de systèmes à brancher. Chaque fiche décrit le circuit automatisé, ce qui reste humain et le budget.`,
    breadcrumbs: crumbs(['Automatiser', path]),
    blocks,
    lead: leadCtx('automatiser-hub'),
    keywords: ['automatiser tâches de gestion', 'automatisation PME sur mesure', 'automatiser relances factures', 'application web automatisation'],
  });
}
