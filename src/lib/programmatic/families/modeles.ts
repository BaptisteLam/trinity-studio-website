/**
 * Famille « Modèles » : tableurs Excel gratuits à télécharger (public/modeles/*.xlsx), un par besoin courant.
 *   /modeles            hub
 *   /modeles/{slug}     description, colonnes, mode d'emploi, limites du tableur, passage à une application web
 * Contenu : data/modeles.json, généré avec les fichiers par scripts/modeles/build.py.
 */
import type { Block, PageContent } from '../pageTypes';
import { bestTitle, crumbs, makePage, methodBlock } from '../common';
import { leadCtx } from '../shared';
import { MODELES_LIST, MODELES_GROUPS } from '../modeles.mjs';
import data from '../data/modeles.json';

type Meta = { slug: string; name: string; group: number };
type Item = { slug: string; name: string; intro: string; columns: string[]; steps: string[]; limits: { title: string; text: string }[]; next: { label: string; href: string }[]; faq: { q: string; a: string }[]; alert: string | null };
const ITEMS = data.items as Item[];

export async function buildModele(p: { slug: string }): Promise<PageContent> {
  const d = ITEMS.find((x) => x.slug === p.slug);
  const meta = (MODELES_LIST as Meta[]).find((x) => x.slug === p.slug);
  if (!d || !meta) throw new Error(`Modèle inconnu : ${p.slug}`);
  const path = `/modeles/${p.slug}`;
  const file = `/modeles/${p.slug}.xlsx`;
  const peers = (MODELES_LIST as Meta[]).filter((x) => x.slug !== p.slug && x.group === meta.group).slice(0, 3);
  const blocks: Block[] = [
    { type: 'callout', tone: 'info', title: 'Télécharger le modèle gratuit', text: `Fichier Excel « ${d.name} » (.xlsx), sans inscription ni e-mail. Il fonctionne aussi dans les tableurs compatibles. Deux feuilles : les données et le mode d’emploi.` },
    { type: 'links', title: 'Téléchargement', items: [{ label: `Télécharger « ${d.name} » (.xlsx)`, href: file }] },
    { type: 'list', title: 'Colonnes du tableau', intro: 'Les colonnes bleutées se calculent seules ; les autres se remplissent.', items: d.columns },
    { type: 'steps', title: 'Comment l’utiliser', steps: d.steps.map((s, i) => ({ title: `Étape ${i + 1}`, text: s })) },
    ...(d.alert ? [{ type: 'callout', tone: 'tip', title: 'Alerte intégrée', text: `Les lignes concernées passent en orange : ${d.alert.toLowerCase()}.` } as Block] : []),
    { type: 'cards', title: 'Là où un tableur atteint ses limites', items: d.limits.map((l) => ({ title: l.title, text: l.text })) },
    { type: 'callout', tone: 'info', title: 'Quand passer à une application web', text: 'Un tableur suffit tant qu’une personne le tient à jour. Dès que plusieurs personnes l’utilisent, que des rappels s’oublient ou qu’il faut recopier des données d’un fichier à l’autre, une application web sur-mesure prend le relais. Prix à partir de 5 000 € ; cadrage gratuit.' },
    { type: 'faq', title: 'Questions fréquentes', items: d.faq },
    { type: 'links', title: 'Aller plus loin', items: [...d.next, ...peers.map((x) => ({ label: `Modèle : ${x.name}`, href: `/modeles/${x.slug}` })), { label: 'Tous les modèles gratuits', href: '/modeles' }] },
    methodBlock(['Modèle conçu par Trinity Studio à partir de cas types. Les seuils et exemples sont indicatifs : adaptez-les à votre activité. Ce n’est pas un conseil juridique, comptable ou fiscal.']),
  ];
  return makePage({
    family: 'modele',
    path,
    title: bestTitle(`Modèle Excel gratuit : ${d.name}`, `${d.name} : modèle Excel`, d.name),
    description: `${d.intro} Modèle Excel gratuit à télécharger, avec mode d’emploi et limites du tableur.`,
    h1: `Modèle Excel gratuit : ${d.name}`,
    eyebrow: 'Modèles',
    answer: `${d.intro} Le modèle Excel gratuit « ${d.name} » se télécharge sans inscription ; il contient des formules, des listes déroulantes et un mode d’emploi.`,
    breadcrumbs: crumbs(['Modèles', '/modeles'], [d.name, path]),
    blocks,
    lead: leadCtx('modele'),
    keywords: [`modèle excel ${d.name.toLowerCase()}`, `${d.name.toLowerCase()} excel gratuit`, `tableau excel ${d.name.toLowerCase()}`, `${d.name.toLowerCase()} xlsx`],
  });
}

export async function buildModelesHub(): Promise<PageContent> {
  const path = '/modeles';
  const n = ITEMS.length;
  const blocks: Block[] = [
    ...(MODELES_GROUPS as string[]).map((g, gi) => ({ type: 'links', title: g, items: (MODELES_LIST as Meta[]).filter((x) => x.group === gi).map((x) => ({ label: x.name, href: `/modeles/${x.slug}` })) }) as Block).filter((b) => (b as { items: unknown[] }).items.length),
    { type: 'links', title: 'Autres points d’entrée', items: [{ label: 'Automatiser une tâche', href: '/automatiser' }, { label: 'Remplacer un tableur par une application web', href: '/remplacer' }, { label: 'Audit de dépendance à Excel', href: '/audit-excel-gratuit' }] },
    { type: 'faq', title: 'Questions fréquentes', items: [{ q: 'Les modèles sont-ils vraiment gratuits ?', a: 'Oui : téléchargement direct, sans inscription ni e-mail. Vous pouvez les modifier et les utiliser dans votre entreprise.' }, { q: 'Pourquoi proposer des tableurs alors que vous créez des applications web ?', a: 'Parce qu’un tableur bien fait suffit souvent au début. Quand il ne suffit plus, vous savez exactement ce qu’il faut reprendre dans une application.' }] },
    methodBlock(['Modèles conçus par Trinity Studio à partir de cas types ; seuils et exemples indicatifs.']),
  ];
  return makePage({
    family: 'modele-hub',
    path,
    title: bestTitle('Modèles Excel gratuits pour PME : devis, stock, trésorerie', 'Modèles Excel gratuits pour PME', 'Modèles Excel gratuits'),
    description: `${n} modèles Excel gratuits à télécharger : suivi des devis, stock, trésorerie, congés, contrats, RGPD. Avec mode d’emploi et limites.`,
    h1: 'Modèles Excel gratuits pour PME',
    eyebrow: 'Modèles',
    answer: `Trinity Studio met à disposition ${n} modèles Excel gratuits pour les PME : suivi des devis, relance des factures, stock, planning, congés, trésorerie, contrats, RGPD et rentabilité. Chaque modèle se télécharge sans inscription.`,
    breadcrumbs: crumbs(['Modèles', path]),
    blocks,
    lead: leadCtx('modele-hub'),
    keywords: ['modèle excel gratuit pme', 'tableau excel gratuit', 'modèles excel entreprise', 'template excel suivi'],
  });
}
