/**
 * Famille « Pour » : l'application web sur-mesure vue depuis une fonction de l'entreprise.
 *   /pour            hub
 *   /pour/{fonction}  frictions du poste, ce qu'un outil sur-mesure apporte, par où commencer, budget
 * Texte rédigé à la main (data/pour.ts) ; budget et délai viennent du modèle de chiffrage.
 */
import type { Block, LinkItem, PageContent } from '../pageTypes';
import { bestTitle, crumbs, makePage, methodBlock, serviceSchema } from '../common';
import { eurBetween, eurRange, join, weeksRange } from '../format';
import { costParams, estimateFromParams } from '../costModel';
import { L, estimatorBlock, insightOf, leadCtx, names, sizeInfo } from '../shared';
import { POUR } from '../data/pour';
import { POUR_LIST } from '../pour.mjs';

type Meta = { slug: string; name: string };
const metaOf = (slug: string): Meta => {
  const m = POUR_LIST.find((x: Meta) => x.slug === slug);
  if (!m || !POUR[slug]) throw new Error(`Fonction inconnue ou sans contenu : ${slug}`);
  return m;
};
const integ = (slug: string) => Math.max(2, Math.min(6, POUR[slug].integrations.length));
const estimateOf = (slug: string) => estimateFromParams(costParams({ insight: insightOf(POUR[slug].solutions[0]) }), POUR[slug].size, integ(slug));
const link = (slug: string, withBudget = true): LinkItem => ({ label: `Application web pour ${POUR[slug].label}`, href: `/pour/${slug}`, ...(withBudget ? { hint: eurRange(estimateOf(slug).eur) } : {}) });

export async function buildPour(p: { role: string }): Promise<PageContent> {
  const meta = metaOf(p.role);
  const f = POUR[p.role];
  const path = `/pour/${p.role}`;
  const main = f.solutions[0];
  const n = names(main);
  const est = estimateOf(p.role);
  const sizeLabel = sizeInfo(f.size).label;
  const peers = POUR_LIST.filter((x: Meta) => x.slug !== p.role && POUR[x.slug]).slice(0, 4);

  const blocks: Block[] = [
    {
      type: 'facts',
      title: `Application web pour ${f.label} : repères`,
      rows: [
        ['Pour qui', f.who],
        ['Point de départ', `${n.Noun} sur-mesure (base ${eurRange(insightOf(main).costModel.baseEur)})`],
        ['Budget estimé', eurRange(est.eur)],
        ['Délai', weeksRange(est.weeks)],
        ['À brancher', join(f.integrations)],
        ['Livré avec', 'Code source, documentation, hébergement en France'],
      ],
      note: 'Plafond de tous nos projets : 20 000 €. Estimation indicative issue du modèle de chiffrage publié, avant cadrage gratuit.',
    },
    { type: 'prose', title: `Le quotidien d’un ${f.noun}`, paragraphs: [f.context] },
    { type: 'cards', title: 'Quatre frictions qui reviennent', items: f.frictions },
    { type: 'cards', title: 'Ce qu’une application sur-mesure change', intro: 'Les modules d’un premier lot, choisis pour ce poste.', items: f.modules.map((m) => ({ title: m.name, text: m.desc })) },
    { type: 'callout', tone: 'tip', title: 'Par où commencer', text: f.start },
    { type: 'list', title: 'Indicateurs à suivre', intro: 'Ceux que l’outil doit rendre visibles sans assemblage manuel.', items: f.kpis },
    { type: 'list', title: 'Trois erreurs fréquentes', items: f.mistakes },
    estimatorBlock({ title: `Estimez le budget de votre ${n.noun}`, intro: 'Réglez la taille de l’entreprise et le nombre d’intégrations : le calcul est celui du modèle publié.', sol: main, size: f.size, integrations: f.integrations }),
    {
      type: 'faq',
      title: 'Questions fréquentes',
      items: [
        { q: `Combien coûte une application web pour ${f.label} ?`, a: `Comptez ${eurBetween(est.eur)} et ${weeksRange(est.weeks)} pour un premier lot, code source livré et hébergement en France. Le montant dépend surtout du nombre de systèmes à brancher (${join(f.integrations)}).` },
        ...f.faq,
      ],
    },
    {
      type: 'links',
      title: 'Aller plus loin',
      items: [
        { label: `Pack ${n.noun} : planning et budget`, href: `/offres/${main}` },
        L.cost(main),
        L.template(main),
        ...f.solutions.slice(1).map((s) => ({ label: `Pack ${names(s).noun}`, href: `/offres/${s}` })),
        ...f.tasks.map((t) => ({ label: `Automatiser ${t.label} (${f.noun})`, href: `/automatiser/${t.slug}/${p.role}` })),
        { label: 'Estimer mon budget en 2 minutes', href: '/offres/estimateur' },
        ...peers.map((x: Meta) => link(x.slug, false)),
        { label: 'Toutes les fonctions', href: '/pour' },
      ],
    },
    methodBlock([`Budget : ${eurRange(est.eur)} pour ${n.un} sur-mesure, calculé par le modèle de chiffrage publié (solution ${n.noun}, entreprise de ${sizeLabel}, ${integ(p.role)} intégrations). Les situations décrites sont des cas types : le périmètre exact se fixe lors du cadrage gratuit. Aucun gain chiffré n’est promis sans mesure sur votre activité.`]),
  ];

  return makePage({
    family: 'pour',
    path,
    title: bestTitle(`Application web sur-mesure pour ${f.label}`, `Application web pour ${f.label}`, `Outil sur-mesure : ${meta.name}`),
    description: `Application web sur-mesure pour ${f.label} : frictions du poste, modules d’un premier lot, par où commencer. Budget ${eurRange(est.eur)}, ${weeksRange(est.weeks)}. Code source livré.`,
    h1: `Application web sur-mesure pour ${f.label}`,
    eyebrow: 'Par fonction',
    answer: `Une application web sur-mesure pour ${f.label} coûte ${eurBetween(est.eur)} et se livre en ${weeksRange(est.weeks)} pour un premier lot. ${f.summary}`,
    breadcrumbs: crumbs(['Par fonction', '/pour'], [meta.name, path]),
    blocks,
    lead: leadCtx('pour', { solution: main, size: f.size, estimate: eurRange(est.eur) }),
    keywords: [`application web pour ${f.label}`, `outil de gestion ${f.label}`, `${meta.name} outil sur mesure`, `${meta.name} application métier`],
    schemas: [serviceSchema({ url: `https://trinitystudio.fr${path}`, name: `Application web sur-mesure pour ${f.label}`, description: insightOf(main).definition, priceRange: eurRange(est.eur) })],
  });
}

export async function buildPourHub(): Promise<PageContent> {
  const path = '/pour';
  const count = POUR_LIST.filter((x: Meta) => POUR[x.slug]).length;
  const blocks: Block[] = [
    { type: 'links', title: 'Votre fonction', intro: 'Pour chaque poste : ce qui coince, les modules d’un premier lot, par où commencer et le budget.', items: POUR_LIST.filter((x: Meta) => POUR[x.slug]).map((x: Meta) => link(x.slug)) },
    { type: 'links', title: 'Autres points d’entrée', items: [{ label: 'Applications web par métier', href: '/metiers' }, { label: 'Automatiser vos tâches de gestion', href: '/automatiser' }, { label: 'Remplacer Excel, Access ou les e-mails', href: '/remplacer' }, { label: 'Estimer mon budget en 2 minutes', href: '/offres/estimateur' }] },
    {
      type: 'faq',
      title: 'Questions fréquentes',
      items: [
        { q: 'Pourquoi présenter l’offre par fonction ?', a: 'Parce que le besoin naît d’un poste : celui qui relance les impayés, planifie les équipes ou prépare le reporting. Partir de son quotidien évite de décrire un outil abstrait.' },
        { q: 'Mon poste n’est pas listé : puis-je demander un devis ?', a: 'Oui. Les fiches décrivent des fonctions courantes ; le cadrage gratuit part toujours de votre situation.' },
        { q: 'Plusieurs fonctions peuvent-elles partager un même outil ?', a: 'Oui, c’est même l’intérêt : une base commune évite de ressaisir. Chaque fonction y voit ce qui la concerne, avec les droits adaptés.' },
      ],
    },
    methodBlock(['Les budgets reprennent le modèle de chiffrage de Trinity Studio pour la solution la plus adaptée à chaque poste. Estimations indicatives avant cadrage.']),
  ];
  return makePage({
    family: 'pour-hub',
    path,
    title: bestTitle('Application web sur-mesure par fonction : DAF, DRH, logistique', 'Application web sur-mesure par fonction', 'Outils sur-mesure par fonction'),
    description: `${count} fonctions de l’entreprise (DAF, DRH, commercial, logistique, qualité…) et l’application web sur-mesure qui leur convient : frictions, modules, budget.`,
    h1: 'Application web sur-mesure pour chaque fonction de l’entreprise',
    eyebrow: 'Par fonction',
    answer: `Trinity Studio décrit ${count} fonctions (finance, ressources humaines, commercial, logistique, production, qualité, direction…) et l’application web sur-mesure qui allège leur quotidien, entre 5 000 et 20 000 € selon le nombre de systèmes à brancher. Chaque fiche liste les frictions du poste, les modules d’un premier lot et par où commencer.`,
    breadcrumbs: crumbs(['Par fonction', path]),
    blocks,
    lead: leadCtx('pour-hub'),
    keywords: ['application web pour directeur financier', 'outil de gestion pour DRH', 'application sur mesure par fonction', 'outil sur mesure direction commerciale'],
  });
}
