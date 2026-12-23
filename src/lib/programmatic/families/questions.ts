/**
 * Famille « Questions » : réponses directes aux questions que posent les acheteurs d'une application web.
 *   /questions            hub
 *   /questions/{slug}     réponse courte citable, explications, listes, FAQ, liens utiles
 * Texte rédigé à la main (data/questions.ts). Repères de prix, quand il y en a, repris du modèle publié.
 */
import type { Block, PageContent } from '../pageTypes';
import { bestTitle, crumbs, makePage, methodBlock } from '../common';
import { leadCtx } from '../shared';
import { QUESTIONS } from '../data/questions';
import { QUESTIONS_LIST, QUESTIONS_GROUPS } from '../questions.mjs';

type Meta = { slug: string; name: string; group: number };
const metaOf = (slug: string): Meta => {
  const m = QUESTIONS_LIST.find((x: Meta) => x.slug === slug);
  if (!m || !QUESTIONS[slug]) throw new Error(`Question inconnue ou sans contenu : ${slug}`);
  return m;
};

export async function buildQuestion(p: { slug: string }): Promise<PageContent> {
  const meta = metaOf(p.slug);
  const d = QUESTIONS[p.slug];
  const path = `/questions/${p.slug}`;
  const peers = QUESTIONS_LIST.filter((x: Meta) => x.slug !== p.slug && x.group === meta.group && QUESTIONS[x.slug]).slice(0, 3);

  const blocks: Block[] = [
    ...d.sections.map((s) => ({ type: 'prose', title: s.title, paragraphs: s.paragraphs }) as Block),
    ...(d.table ? [{ type: 'table', title: d.table.title, head: d.table.head, rows: d.table.rows, note: d.table.note } as Block] : []),
    ...(d.list ? [{ type: 'list', title: d.list.title, intro: d.list.intro, items: d.list.items, ordered: d.list.ordered } as Block] : []),
    { type: 'callout', tone: d.callout.tone, title: d.callout.title, text: d.callout.text },
    { type: 'faq', title: 'Questions liées', items: d.faq },
    {
      type: 'links',
      title: 'Aller plus loin',
      items: [
        ...d.links,
        ...peers.map((x: Meta) => ({ label: x.name, href: `/questions/${x.slug}` })),
        { label: 'Estimer mon budget en 2 minutes', href: '/offres/estimateur' },
        { label: 'Toutes les questions', href: '/questions' },
      ],
    },
    methodBlock([d.method ?? 'Repères de prix issus du modèle de chiffrage publié par Trinity Studio (projets de 5 000 à 20 000 €). Les situations décrites sont des cas types : le périmètre exact se fixe lors du cadrage gratuit.']),
  ];

  return makePage({
    family: 'question',
    path,
    title: bestTitle(d.title ?? meta.name, meta.name),
    description: d.description,
    h1: meta.name,
    eyebrow: 'Questions',
    answer: d.answer,
    breadcrumbs: crumbs(['Questions', '/questions'], [meta.name, path]),
    blocks,
    lead: leadCtx('question'),
    keywords: d.keywords,
  });
}

export async function buildQuestionsHub(): Promise<PageContent> {
  const path = '/questions';
  const count = QUESTIONS_LIST.filter((x: Meta) => QUESTIONS[x.slug]).length;
  const blocks: Block[] = [
    ...QUESTIONS_GROUPS.map((g: string, gi: number) => ({
      type: 'links',
      title: g,
      items: QUESTIONS_LIST.filter((x: Meta) => x.group === gi && QUESTIONS[x.slug]).map((x: Meta) => ({ label: x.name, href: `/questions/${x.slug}` })),
    }) as Block),
    { type: 'links', title: 'Autres points d’entrée', items: [{ label: 'Estimer mon budget en 2 minutes', href: '/offres/estimateur' }, { label: 'Applications web par métier', href: '/metiers' }, { label: 'Applications web par fonction', href: '/pour' }, { label: 'Trinity Studio en bref', href: '/trinity-studio-en-bref' }] },
    {
      type: 'faq',
      title: 'Questions fréquentes',
      items: [
        { q: 'Ces réponses sont-elles des devis ?', a: 'Non. Ce sont des repères pour décider. Un devis ferme est établi après un cadrage gratuit de votre situation.' },
        { q: 'Ma question n’est pas listée : comment la poser ?', a: 'Écrivez-nous depuis la page contact : la réponse arrive sous 24 h ouvrées, de la personne qui réaliserait le projet.' },
      ],
    },
    methodBlock(['Les réponses reposent sur l’expérience de projets de 5 000 à 20 000 € et sur le modèle de chiffrage publié par Trinity Studio. Elles sont relues et datées à chaque mise à jour.']),
  ];
  return makePage({
    family: 'question-hub',
    path,
    title: bestTitle('Questions sur les applications web sur-mesure : prix, délais', 'Questions sur les applications web sur-mesure', 'Questions fréquentes'),
    description: `${count} réponses claires aux questions des dirigeants : prix, délais, propriété du code, RGPD, choix du prestataire, sur-mesure ou SaaS.`,
    h1: 'Questions sur les applications web sur-mesure',
    eyebrow: 'Questions',
    answer: `Trinity Studio répond à ${count} questions que posent les dirigeants avant de lancer une application web sur-mesure : prix (de 5 000 à 20 000 €), délais, propriété du code source, hébergement, RGPD, choix du prestataire et comparaison avec les outils du marché.`,
    breadcrumbs: crumbs(['Questions', path]),
    blocks,
    lead: leadCtx('question-hub'),
    keywords: ['questions application web sur mesure', 'faq développement sur mesure', 'prix délai application web', 'propriété code source'],
  });
}
