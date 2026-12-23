/**
 * Famille « Métier × tâche » : une tâche de gestion vue depuis un métier précis.
 *   /metiers/{metier}/{tache}
 * La tâche (circuit, règles, ce qui reste humain) vient de data/automatiser.ts ; le contexte (irritants,
 * étapes d'une affaire, modules, intégrations, questions) vient de data/metiers.ts. Les éléments
 * secondaires sont choisis selon le couple pour limiter les répétitions entre pages voisines.
 */
import type { Block, PageContent } from '../pageTypes';
import { bestTitle, crumbs, howToSchema, makePage, methodBlock, serviceSchema } from '../common';
import { eurBetween, eurRange, join, weeksRange } from '../format';
import { costParams, estimateFromParams } from '../costModel';
import { estimatorBlock, insightOf, leadCtx, names, sizeInfo } from '../shared';
import { AUTOMATISER } from '../data/automatiser';
import { METIERS } from '../data/metiers';
import { METIERS_LIST } from '../metiers.mjs';

const seed = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 11);
function pick<T>(arr: T[], k: number, key: string): T[] {
  const start = seed(key) % arr.length;
  return Array.from({ length: Math.min(k, arr.length) }, (_, i) => arr[(start + i) % arr.length]);
}

export async function buildMetierTache(p: { metier: string; task: string }): Promise<PageContent> {
  const meta = METIERS_LIST.find((x: { slug: string }) => x.slug === p.metier) as { slug: string; name: string } | undefined;
  const m = METIERS[p.metier];
  const a = AUTOMATISER[p.task];
  if (!meta || !m || !a) throw new Error(`Couple inconnu : ${p.metier} / ${p.task}`);
  const path = `/metiers/${p.metier}/${p.task}`;
  const main = a.solutions[0];
  const n = names(main);
  const integrations = [...new Set([...a.integrations.slice(0, 2), ...m.integrations])];
  const integ = Math.max(2, Math.min(6, integrations.length));
  const est = estimateFromParams(costParams({ insight: insightOf(main) }), m.size, integ);
  const sizeLabel = sizeInfo(m.size).label;
  const key = `${p.metier}/${p.task}`;
  const pains = pick(m.pains, 2, key);
  const steps = pick(m.flow.steps, 3, key + 'f');
  const modules = pick(m.modules, 2, key + 'm');
  const rules = pick(a.rules, 2, key + 'r');
  const signs = pick(a.signs, 3, key + 's');
  const metierName = meta.name;

  const blocks: Block[] = [
    {
      type: 'facts',
      title: `Automatiser ${a.label} : ${metierName}`,
      rows: [
        ['Pour qui', m.who],
        ['Tâche confiée à l’application', a.name],
        ['Budget estimé', eurRange(est.eur)],
        ['Délai', weeksRange(est.weeks)],
        ['À brancher', join(integrations)],
        ['Livré avec', 'Code source, documentation, hébergement en France'],
      ],
      note: 'Plafond de tous nos projets : 20 000 €. Estimation indicative issue du modèle de chiffrage publié, avant cadrage gratuit.',
    },
    { type: 'prose', title: `${a.name} chez les ${m.plural}`, paragraphs: [a.pain] },
    { type: 'cards', title: `Ce qui coince déjà chez les ${m.plural}`, items: pains },
    { type: 'list', title: `Où la tâche s’insère dans une affaire (${m.flow.title.toLowerCase()})`, intro: 'Trois étapes du circuit habituel du métier, là où elle intervient.', items: steps.map((s) => `${s.title} : ${s.text}`) },
    { type: 'list', title: 'Le circuit automatisé en cinq étapes', intro: 'Chaque étape se déclenche sans intervention ; la personne garde les décisions. Le détail est dans la fiche complète.', items: a.flow.map((x) => x.title), ordered: true },
    { type: 'cards', title: 'Ce que l’application décide seule', items: rules },
    { type: 'callout', tone: 'tip', title: 'Ce qui reste humain', text: a.human },
    { type: 'cards', title: `Modules d’un premier lot pour ${metierName.toLowerCase()}`, items: modules.map((x) => ({ title: x.name, text: x.desc })) },
    { type: 'list', title: 'Signes qu’il est temps de s’y mettre', items: signs },
    estimatorBlock({ title: `Estimez le budget de votre ${n.noun}`, intro: 'Réglez la taille de l’entreprise et le nombre d’intégrations : le calcul est celui du modèle publié.', sol: main, size: m.size, integrations }),
    {
      type: 'faq',
      title: 'Questions fréquentes',
      items: [
        { q: `Combien coûte d’automatiser ${a.label} dans ${m.who} ?`, a: `Comptez ${eurBetween(est.eur)} et ${weeksRange(est.weeks)} pour un premier lot, code source livré et hébergement en France. Le montant dépend surtout du nombre de systèmes à brancher.` },
        a.faq[0],
        m.faq[0],
      ],
    },
    {
      type: 'links',
      title: 'Aller plus loin',
      items: [
        { label: `Automatiser ${a.label} : la fiche complète`, href: `/automatiser/${p.task}` },
        { label: `Application web pour ${metierName.toLowerCase()}`, href: `/metiers/${p.metier}` },
        { label: `Pack ${n.noun} : planning et budget`, href: `/offres/${main}` },
        { label: 'Estimer mon budget en 2 minutes', href: '/offres/estimateur' },
        { label: 'Toutes les tâches à automatiser', href: '/automatiser' },
      ],
    },
    methodBlock([`Budget : ${eurRange(est.eur)} pour ${n.un} sur-mesure, calculé par le modèle de chiffrage publié (solution ${n.noun}, entreprise de ${sizeLabel}, ${integ} intégrations). Le circuit et les situations décrits sont des cas types, ajustés lors du cadrage gratuit.`]),
  ];

  return makePage({
    family: 'metier-tache',
    path,
    title: bestTitle(`Automatiser ${a.label} : ${metierName}, application sur-mesure`, `Automatiser ${a.label} : ${metierName}`, `${a.name} : ${metierName}`),
    description: `Automatiser ${a.label} dans ${m.who} : ce qui coince, le circuit automatisé, ce qui reste humain. Budget ${eurRange(est.eur)}, ${weeksRange(est.weeks)}. Code source livré.`,
    h1: `Automatiser ${a.label} : ${metierName.toLowerCase()}`,
    eyebrow: 'Par métier',
    answer: `Pour ${m.who}, automatiser ${a.label} avec une application web sur-mesure coûte ${eurBetween(est.eur)} et se livre en ${weeksRange(est.weeks)} pour un premier lot. ${a.summary}`,
    breadcrumbs: crumbs(['Métiers', '/metiers'], [metierName, `/metiers/${p.metier}`], [a.name, path]),
    blocks,
    lead: leadCtx('metier-tache', { solution: main, size: m.size, estimate: eurRange(est.eur) }),
    keywords: [`automatiser ${a.label} ${m.plural}`, `${a.name} ${metierName.toLowerCase()}`, `${a.name} pour ${m.plural}`, `application ${a.label} ${metierName.toLowerCase()}`],
    schemas: [
      serviceSchema({ url: `https://trinitystudio.fr${path}`, name: `Automatiser ${a.label} : ${metierName}`, description: insightOf(main).definition, priceRange: eurRange(est.eur) }),
      howToSchema({ url: `https://trinitystudio.fr${path}`, name: `Automatiser ${a.label}`, steps: a.flow }),
    ],
  });
}
