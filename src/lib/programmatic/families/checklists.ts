/**
 * Famille « Checklists » : listes de contrôle pratiques pour les projets d'application web.
 *   /checklists            hub
 *   /checklists/{slug}     groupes de points à cocher, encadré, FAQ, liens
 * Texte rédigé à la main (data/checklists.ts).
 */
import type { Block, PageContent } from '../pageTypes';
import { bestTitle, crumbs, makePage, methodBlock } from '../common';
import { leadCtx } from '../shared';
import { CHECKLISTS } from '../data/checklists';
import { CHECKLISTS_LIST } from '../checklists.mjs';

type Meta = { slug: string; name: string };

export async function buildChecklist(p: { slug: string }): Promise<PageContent> {
  const meta = (CHECKLISTS_LIST as Meta[]).find((x) => x.slug === p.slug);
  const d = CHECKLISTS[p.slug];
  if (!meta || !d) throw new Error(`Checklist inconnue : ${p.slug}`);
  const path = `/checklists/${p.slug}`;
  const total = d.groups.reduce((n, g) => n + g.items.length, 0);
  const peers = (CHECKLISTS_LIST as Meta[]).filter((x) => x.slug !== p.slug).slice(0, 3);
  const blocks: Block[] = [
    { type: 'prose', title: 'À quoi sert cette liste', paragraphs: [d.intro, `Elle comprend ${total} points répartis en ${d.groups.length} étapes. Cochez ce qui est acquis ; chaque point non coché est une question à traiter.`] },
    ...d.groups.map((g) => ({ type: 'list', title: g.title, items: g.items }) as Block),
    { type: 'callout', tone: d.callout.tone, title: d.callout.title, text: d.callout.text },
    { type: 'faq', title: 'Questions fréquentes', items: d.faq },
    { type: 'links', title: 'Aller plus loin', items: [...d.links, ...peers.map((x) => ({ label: x.name, href: `/checklists/${x.slug}` })), { label: 'Toutes les checklists', href: '/checklists' }, { label: 'Estimer mon budget en 2 minutes', href: '/offres/estimateur' }] },
    methodBlock(['Liste établie par Trinity Studio à partir de projets de 5 000 à 20 000 €. Elle ne remplace ni un conseil juridique, ni un audit de sécurité : adaptez-la à votre situation.']),
  ];
  return makePage({
    family: 'checklist',
    path,
    title: bestTitle(`${meta.name} (${total} points)`, meta.name),
    description: d.description,
    h1: meta.name,
    eyebrow: 'Checklists',
    answer: d.answer,
    breadcrumbs: crumbs(['Checklists', '/checklists'], [meta.name, path]),
    blocks,
    lead: leadCtx('checklist'),
    keywords: d.keywords,
  });
}

export async function buildChecklistsHub(): Promise<PageContent> {
  const path = '/checklists';
  const n = (CHECKLISTS_LIST as Meta[]).length;
  const blocks: Block[] = [
    { type: 'links', title: 'Les checklists', items: (CHECKLISTS_LIST as Meta[]).map((x) => ({ label: x.name, href: `/checklists/${x.slug}` })) },
    { type: 'links', title: 'Autres points d’entrée', items: [{ label: 'Modèles Excel gratuits', href: '/modeles' }, { label: 'Questions fréquentes', href: '/questions' }, { label: 'Comparer avant de choisir', href: '/comparer' }, { label: 'Estimer mon budget', href: '/offres/estimateur' }] },
    { type: 'faq', title: 'Questions fréquentes', items: [{ q: 'Ces checklists sont-elles gratuites ?', a: 'Oui, en lecture libre, sans inscription.' }, { q: 'Remplacent-elles un conseil juridique ou technique ?', a: 'Non : ce sont des aide-mémoire. Pour la conformité ou la sécurité d’un projet sensible, faites-vous accompagner.' }] },
    methodBlock(['Listes établies par Trinity Studio à partir de projets de 5 000 à 20 000 €.']),
  ];
  return makePage({
    family: 'checklist-hub',
    path,
    title: bestTitle('Checklists pour un projet d’application web : devis, recette, RGPD', 'Checklists pour un projet d’application web', 'Checklists projet web'),
    description: `${n} checklists pratiques pour mener un projet d’application web : signer un devis, rédiger le cahier des charges, recette, mise en production, sécurité, RGPD, migration.`,
    h1: 'Checklists pour un projet d’application web',
    eyebrow: 'Checklists',
    answer: `Trinity Studio propose ${n} checklists pour mener un projet d’application web sans oubli : avant de signer un devis, cahier des charges, recette, mise en production, sécurité, RGPD, migration de données, conduite du changement, reprise d’une application et fin de contrat.`,
    breadcrumbs: crumbs(['Checklists', path]),
    blocks,
    lead: leadCtx('checklist-hub'),
    keywords: ['checklist projet web', 'checklist application web', 'liste de contrôle projet informatique', 'check-list développement'],
  });
}
