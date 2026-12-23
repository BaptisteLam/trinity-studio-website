/**
 * Famille « Automatiser pour… » : une tâche de gestion vue depuis le poste qui la porte.
 *   /automatiser/{tache}/{fonction}
 * Croise la fiche tâche (data/automatiser.ts) et la fiche fonction (data/pour.ts) : le sujet, les chiffres de
 * départ et le circuit viennent de la tâche, le quotidien, les indicateurs et les pièges viennent du poste.
 * Les éléments secondaires (frictions, modules, règles) sont choisis selon le couple pour que deux pages
 * voisines ne se répètent pas.
 */
import type { Block, PageContent } from '../pageTypes';
import { bestTitle, crumbs, howToSchema, makePage, methodBlock, serviceSchema } from '../common';
import { eurBetween, eurRange, join, weeksRange } from '../format';
import { costParams, estimateFromParams } from '../costModel';
import { estimatorBlock, insightOf, leadCtx, names } from '../shared';
import { AUTOMATISER } from '../data/automatiser';
import { POUR } from '../data/pour';

const seed = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
/** Choisit k éléments d'une liste de façon déterministe selon le couple. */
function pick<T>(arr: T[], k: number, key: string): T[] {
  const start = seed(key) % arr.length;
  return Array.from({ length: Math.min(k, arr.length) }, (_, i) => arr[(start + i) % arr.length]);
}

export async function buildAutomatiserPour(p: { task: string; role: string }): Promise<PageContent> {
  const a = AUTOMATISER[p.task];
  const f = POUR[p.role];
  if (!a || !f) throw new Error(`Couple inconnu : ${p.task} / ${p.role}`);
  const path = `/automatiser/${p.task}/${p.role}`;
  const main = a.solutions[0];
  const n = names(main);
  const integ = Math.max(2, Math.min(6, a.integrations.length));
  const est = estimateFromParams(costParams({ insight: insightOf(main) }), a.size, integ);
  const key = `${p.task}/${p.role}`;
  const frictions = pick(f.frictions, 2, key);
  const modules = pick(f.modules, 2, key + 'm');
  const rules = pick(a.rules, 2, key + 'r');
  const signs = pick(a.signs, 3, key + 's');
  const kpis = pick(f.kpis, 3, key + 'k');
  const mistakes = pick(f.mistakes, 2, key + 'e');

  const blocks: Block[] = [
    {
      type: 'facts',
      title: `Automatiser ${a.label} pour ${f.label} : repères`,
      rows: [
        ['Pour qui', f.who],
        ['Tâche confiée à l’application', a.name],
        ['Budget estimé', eurRange(est.eur)],
        ['Délai', weeksRange(est.weeks)],
        ['À brancher', join(a.integrations)],
        ['Livré avec', 'Code source, documentation, hébergement en France'],
      ],
      note: 'Plafond de tous nos projets : 20 000 €. Estimation indicative issue du modèle de chiffrage publié, avant cadrage gratuit.',
    },
    { type: 'prose', title: `Pourquoi ${a.label} pèse sur ${f.label}`, paragraphs: [f.context, a.pain] },
    { type: 'cards', title: `Ce qui coince au quotidien pour ${f.label}`, items: frictions },
    { type: 'list', title: 'Le circuit automatisé en cinq étapes', intro: 'Les étapes se déclenchent sans intervention ; la personne ne garde que les décisions. Le détail est dans la fiche complète.', items: a.flow.map((x) => x.title), ordered: true },
    { type: 'cards', title: `Ce que l’application décide seule`, items: rules },
    { type: 'callout', tone: 'tip', title: 'Ce qui reste humain', text: a.human },
    { type: 'cards', title: `Modules utiles à ${f.label}`, intro: 'Ceux d’un premier lot, à combiner avec l’automatisation.', items: modules.map((m) => ({ title: m.name, text: m.desc })) },
    { type: 'list', title: `Signes qu’il est temps de s’y mettre`, items: signs },
    { type: 'list', title: `Indicateurs à suivre après la mise en service`, items: kpis },
    { type: 'list', title: 'Erreurs à éviter', items: mistakes },
    estimatorBlock({ title: `Estimez le budget de votre ${n.noun}`, intro: 'Réglez la taille de l’entreprise et le nombre d’intégrations : le calcul est celui du modèle publié.', sol: main, size: a.size, integrations: a.integrations }),
    {
      type: 'faq',
      title: 'Questions fréquentes',
      items: [
        { q: `Combien coûte d’automatiser ${a.label} ?`, a: `Comptez ${eurBetween(est.eur)} et ${weeksRange(est.weeks)} pour un premier lot, code source livré et hébergement en France. Le montant dépend surtout du nombre de systèmes à brancher.` },
        a.faq[0],
        f.faq[0],
      ],
    },
    {
      type: 'links',
      title: 'Aller plus loin',
      items: [
        { label: `Automatiser ${a.label} : la fiche complète`, href: `/automatiser/${p.task}` },
        { label: `Application web pour ${f.label}`, href: `/pour/${p.role}` },
        { label: `Pack ${n.noun} : planning et budget`, href: `/offres/${main}` },
        { label: 'Estimer mon budget en 2 minutes', href: '/offres/estimateur' },
        { label: 'Toutes les tâches à automatiser', href: '/automatiser' },
      ],
    },
    methodBlock([`Budget : ${eurRange(est.eur)} pour ${n.un} sur-mesure, calculé par le modèle de chiffrage publié (solution ${n.noun}, ${integ} intégrations). Le circuit et les situations décrits sont des cas types, ajustés lors du cadrage gratuit.`]),
  ];

  return makePage({
    family: 'automatiser-pour',
    path,
    title: bestTitle(`Automatiser ${a.label} pour ${f.label} : application sur-mesure`, `Automatiser ${a.label} : ${f.noun}`, `${f.noun} : ${a.name}`),
    description: `Automatiser ${a.label} quand on est ${f.noun} : ce qui coince, le circuit automatisé, ce qui reste humain. Budget ${eurRange(est.eur)}, ${weeksRange(est.weeks)}. Code source livré.`,
    h1: `Automatiser ${a.label} : le point de vue de ${f.label}`,
    eyebrow: 'Automatiser',
    answer: `Pour ${f.label}, automatiser ${a.label} avec une application web sur-mesure coûte ${eurBetween(est.eur)} et se livre en ${weeksRange(est.weeks)} pour un premier lot. ${a.summary}`,
    breadcrumbs: crumbs(['Automatiser', '/automatiser'], [a.name, `/automatiser/${p.task}`], [f.noun, path]),
    blocks,
    lead: leadCtx('automatiser-pour', { solution: main, size: a.size, estimate: eurRange(est.eur) }),
    keywords: [`automatiser ${a.label} ${f.noun}`, `${a.name} ${f.noun}`, `${a.name} pour ${f.noun}`, `outil ${a.label} ${f.noun}`],
    schemas: [
      serviceSchema({ url: `https://trinitystudio.fr${path}`, name: `Automatiser ${a.label} pour ${f.label}`, description: insightOf(main).definition, priceRange: eurRange(est.eur) }),
      howToSchema({ url: `https://trinitystudio.fr${path}`, name: `Automatiser ${a.label}`, steps: a.flow }),
    ],
  });
}
