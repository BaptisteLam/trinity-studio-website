/**
 * Famille « Comparer » : choix « A ou B ? » sans produit tiers nommé.
 *   /comparer            hub
 *   /comparer/{slug}     réponse courte, tableau de comparaison, quand choisir l'un ou l'autre, FAQ
 * Texte rédigé à la main (data/comparer.ts).
 */
import type { Block, PageContent } from '../pageTypes';
import { bestTitle, crumbs, makePage, methodBlock } from '../common';
import { leadCtx } from '../shared';
import { COMPARER } from '../data/comparer';
import { COMPARER_LIST, COMPARER_GROUPS } from '../comparer.mjs';

type Meta = { slug: string; name: string; group: number };

export async function buildComparer(p: { slug: string }): Promise<PageContent> {
  const meta = (COMPARER_LIST as Meta[]).find((x) => x.slug === p.slug);
  const d = COMPARER[p.slug];
  if (!meta || !d) throw new Error(`Comparaison inconnue : ${p.slug}`);
  const path = `/comparer/${p.slug}`;
  const peers = (COMPARER_LIST as Meta[]).filter((x) => x.slug !== p.slug && x.group === meta.group).slice(0, 3);
  const blocks: Block[] = [
    { type: 'prose', title: 'Le point de départ', paragraphs: d.intro },
    { type: 'compare', title: `${d.left} ou ${d.right.charAt(0).toLowerCase()}${d.right.slice(1)} : critère par critère`, left: d.left, right: d.right, rows: d.rows },
    { type: 'list', title: `Choisir : ${d.left.toLowerCase()}`, intro: 'Cette option est plus adaptée si…', items: d.whenLeft },
    { type: 'list', title: `Choisir : ${d.right.charAt(0).toLowerCase()}${d.right.slice(1)}`, intro: 'Cette option est plus adaptée si…', items: d.whenRight },
    { type: 'callout', tone: d.callout.tone, title: d.callout.title, text: d.callout.text },
    { type: 'faq', title: 'Questions fréquentes', items: d.faq },
    { type: 'links', title: 'Aller plus loin', items: [...d.links, ...peers.map((x) => ({ label: x.name, href: `/comparer/${x.slug}` })), { label: 'Toutes les comparaisons', href: '/comparer' }] },
    methodBlock(['Comparaison rédigée par Trinity Studio à partir de projets de 5 000 à 20 000 €. Elle décrit des cas types, sans citer de produit : les critères se vérifient sur vos propres données lors du cadrage gratuit.']),
  ];
  return makePage({
    family: 'comparer',
    path,
    title: bestTitle(`${meta.name} : comment choisir ?`, meta.name),
    description: d.description,
    h1: `${meta.name} : comment choisir ?`,
    eyebrow: 'Comparer',
    answer: d.answer,
    breadcrumbs: crumbs(['Comparer', '/comparer'], [meta.name, path]),
    blocks,
    lead: leadCtx('comparer'),
    keywords: d.keywords,
  });
}

export async function buildComparerHub(): Promise<PageContent> {
  const path = '/comparer';
  const n = (COMPARER_LIST as Meta[]).length;
  const blocks: Block[] = [
    ...(COMPARER_GROUPS as string[]).map((g, gi) => ({ type: 'links', title: g, items: (COMPARER_LIST as Meta[]).filter((x) => x.group === gi).map((x) => ({ label: x.name, href: `/comparer/${x.slug}` })) }) as Block),
    { type: 'links', title: 'Autres points d’entrée', items: [{ label: 'Sur-mesure ou SaaS : calculateur', href: '/sur-mesure-ou-saas' }, { label: 'Sur-mesure, SaaS, no-code : comparatif', href: '/sur-mesure-saas-no-code-comparatif' }, { label: 'Questions fréquentes', href: '/questions' }, { label: 'Estimer mon budget', href: '/offres/estimateur' }] },
    { type: 'faq', title: 'Questions fréquentes', items: [{ q: 'Ces comparaisons sont-elles neutres ?', a: 'Elles indiquent aussi les cas où l’autre option est meilleure. Nous vendons des applications sur-mesure, mais préférons vous dire quand ce n’est pas la bonne réponse.' }, { q: 'Peut-on discuter de son cas ?', a: 'Oui : le cadrage est gratuit et la réponse arrive sous 24 h ouvrées.' }] },
    methodBlock(['Comparaisons rédigées par Trinity Studio, sans produit tiers cité.']),
  ];
  return makePage({
    family: 'comparer-hub',
    path,
    title: bestTitle('Comparer : sur-mesure, Excel, ERP, freelance, forfait', 'Comparer avant de choisir', 'Comparatifs'),
    description: `${n} comparaisons honnêtes pour décider : sur-mesure ou Excel, ERP, CRM, freelance ou agence, forfait ou régie, web ou mobile.`,
    h1: 'Comparer avant de choisir',
    eyebrow: 'Comparer',
    answer: `Trinity Studio propose ${n} comparaisons pour décider sans idée préconçue : sur-mesure ou Excel, ERP ou CRM du marché, freelance ou agence, forfait ou régie, web ou mobile, hébergement, refonte. Chacune indique aussi quand l’autre option est la bonne.`,
    breadcrumbs: crumbs(['Comparer', path]),
    blocks,
    lead: leadCtx('comparer-hub'),
    keywords: ['comparatif application web sur mesure', 'sur mesure ou excel', 'freelance ou agence', 'forfait ou régie'],
  });
}
