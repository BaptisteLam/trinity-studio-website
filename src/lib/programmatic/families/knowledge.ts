/**
 * Familles « connaissance » (les plus citables par les assistants IA) :
 * alternatives à un outil, intégrations, migrations, conformité, glossaire, tarifs développeurs.
 */
import type { Block, LinkItem, PageContent } from '../pageTypes';
import { bestTitle, crumbs, definedTermSchema, howToSchema, makePage, methodBlock, serviceSchema } from '../common';
import { cap, deName, eur, eurBetween, eurRange, join, lcFirst, lcName, locative, num, ofIndustry, pick, weeksRange } from '../format';
import { estimateFromParams, costParams, PRICE_CAP_EUR, USERS_BY_SIZE } from '../costModel';
import {
  getCity, getCompetitor, getExpertise, getGlossaryTerm, getLegacy, getRegulation, getSolutionIndustry, getTool, getToolFlow,
  index, industryInsights, industryOf, regionMarkets, solutionInsights, solutionName,
} from '../dataStore';
import { L, REF_SIZE, SIZE_SLUGS, estimatorBlock, industriesForSolution, insightOf, leadCtx, names, sizeInfo, solutionsForIndustry } from '../shared';
import { asQuestions, firstSentence, solFull } from './solution';
import { expertiseCityAllowed } from '../enumerate.mjs';

/** Hypothèse de coût d'un jour-homme de développement (publiée dans le bloc méthode). */
export const DAY_RATE = { min: 550, max: 750 };
/** Prix plancher d'un projet commandé seul (grille 5 000 – 20 000 €). */
const PROJECT_MIN_EUR = 5000;
/** Un connecteur commandé seul est un projet à part entière : il ne descend pas sous le plancher de la grille. */
const standalone = (c: { min: number; max: number }) => ({ min: Math.max(PROJECT_MIN_EUR, c.min), max: Math.max(PROJECT_MIN_EUR + 2000, c.max) });
const dayCost = (days: { min: number; max: number }) => ({ min: Math.round((days.min * DAY_RATE.min) / 500) * 500, max: Math.round((days.max * DAY_RATE.max) / 500) * 500 });
const dec = (n: number) => n.toString().replace('.', ',');
const tjmBetween = (r: { min: number; max: number }, f = 1) => eurBetween({ min: Math.round((r.min * f) / 10) * 10, max: Math.round((r.max * f) / 10) * 10 });

/* ─────────────────────────────  ALTERNATIVES  ─────────────────────────────── */

export async function buildAltComp(p: { comp: string }): Promise<PageContent> {
  const c = await getCompetitor(p.comp);
  if (!c) throw new Error(`Concurrent absent: ${p.comp}`);
  const path = `/alternative/${p.comp}`;
  const sol = c.solutions[0];
  const s = solFull(sol);
  const insight = insightOf(sol);
  const rows = SIZE_SLUGS.map((z) => {
    const est = estimateFromParams(costParams({ insight }), z, 3);
    const build = (est.eur.min + est.eur.max) / 2;
    const maint = (est.maintenanceYearEur.min + est.maintenanceYearEur.max) / 2;
    const custom5 = Math.round(build + maint * 5);
    const seats = c.seats?.[z] ?? USERS_BY_SIZE[z];
    if (!c.perUserMonthEur) return [sizeInfo(z).label, num(seats), eur(custom5), 'tarif sur devis'];
    const perMonth = (c.perUserMonthEur.min + c.perUserMonthEur.max) / 2;
    const saas5 = Math.round(perMonth * seats * 12 * 5);
    return [sizeInfo(z).label, num(seats), eur(custom5), `${eur(saas5)} (${num(c.perUserMonthEur.min)}–${num(c.perUserMonthEur.max)} € par licence et par mois)`];
  });
  const others = index.competitors.filter((x) => x.slug !== p.comp && x.solutions.some((y) => c.solutions.includes(y))).slice(0, 8);
  const inds = index.industries.filter((i) => c.solutions.some((y) => (index.siRelevance[y]?.[i.slug] ?? 0) >= 2)).slice(0, 8);
  const blocks: Block[] = [
    {
      type: 'facts',
      title: `${c.name} : repères`,
      rows: [
        ['Éditeur', c.vendor],
        ['Catégorie', c.category],
        ['Modèle de tarification', firstSentence(c.pricing)],
        ...(c.perUserMonthEur ? ([['Ordre de grandeur par utilisateur', `${num(c.perUserMonthEur.min)} – ${num(c.perUserMonthEur.max)} € par mois`]] as [string, string][]) : []),
        ['Alternative sur-mesure', `${s.shortName} : ${eurRange(insight.costModel.baseEur)}`],
        ['Informations vérifiées en', c.asOf],
      ],
    },
    { type: 'list', title: `Points forts ${deName(c.name)}`, items: c.strengths },
    { type: 'list', title: `Limites ${deName(c.name)}`, items: c.limits },
    { type: 'prose', title: `Pour qui ${c.name} est le bon choix`, paragraphs: [c.idealFor] },
    { type: 'prose', title: `Quand quitter ${c.name} pour du sur-mesure`, paragraphs: [c.whenToLeave] },
    {
      type: 'compare',
      title: `${c.name} ou ${lcName(s.shortName)} sur-mesure`,
      left: c.name,
      right: 'Sur-mesure',
      rows: [
        { criterion: 'Tarification', left: c.pricing, right: `${eurRange(insight.costModel.baseEur)} pour un projet type, puis ${insight.costModel.maintenancePct.min} à ${insight.costModel.maintenancePct.max} % par an de maintenance, sans licence par utilisateur.` },
        { criterion: 'Idéal pour', left: c.idealFor, right: insight.whenCustomBeatsSaas[0] },
        { criterion: 'Sortie et données', left: c.migration, right: 'Code source livré et données dans une base que vous contrôlez.' },
      ],
    },
    { type: 'table', title: `Coût cumulé sur 5 ans : ${c.name} ou sur-mesure`, head: ['Taille', 'Licences facturées', 'Sur-mesure (5 ans)', c.name + ' (licences, 5 ans)'], rows, note: 'Hypothèses : budget médian du sur-mesure avec maintenance annuelle médiane ; licences au milieu de la fourchette indiquée, hors options, formation et migration.' },
    { type: 'faq', title: 'Questions fréquentes', items: [...asQuestions(c.questions), ...asQuestions(pick(insight.questions, 2, path))] },
    {
      type: 'links',
      title: 'Aller plus loin',
      items: [L.cost(sol), L.pillar(sol), L.template(sol), ...others.map((o) => ({ label: `Alternative à ${o.name}`, href: `/alternative/${o.slug}` })), ...inds.map((i) => ({ label: `Alternative à ${c.name} — ${i.name}`, href: `/alternative/${p.comp}/${i.slug}` }))],
    },
    methodBlock([`Informations sur ${c.name} vérifiées en ${c.asOf} à partir des offres publiques ; les tarifs évoluent, confirmez-les auprès de l'éditeur. Trinity Studio n'est affilié à aucun éditeur cité.`]),
  ];
  const est = estimateFromParams(costParams({ insight }), REF_SIZE, 3);
  return makePage({
    family: 'alt-comp',
    path,
    title: bestTitle(`Alternative à ${c.name} : sur-mesure ou autre outil ?`, `Alternative à ${c.name} : sur-mesure ou SaaS ?`, `Alternative à ${c.name}`),
    description: `Alternative à ${c.name} : forces, limites, coût sur 5 ans et moment où le sur-mesure devient préférable. Comparatif chiffré pour PME et ETI.`,
    h1: `Alternative à ${c.name} : quand passer au sur-mesure ?`,
    eyebrow: `Alternative · ${c.name}`,
    answer: `${firstSentence(c.idealFor)} ${firstSentence(c.whenToLeave)} Une alternative sur-mesure (${lcName(s.shortName)}) se situe entre ${eurRange(est.eur)} pour 50 à 249 salariés, sans licence par utilisateur.`,
    breadcrumbs: crumbs(['Alternatives', '/alternative'], [c.name, path]),
    blocks,
    lead: leadCtx('alt-comp', { solution: sol, size: REF_SIZE, estimate: eurRange(est.eur) }),
    keywords: [`alternative ${c.name}`, `${c.name} sur-mesure`, `remplacer ${c.name}`],
  });
}

export async function buildAltIndustry(p: { comp: string; industry: string }): Promise<PageContent> {
  const c = await getCompetitor(p.comp);
  if (!c) throw new Error(`Concurrent absent: ${p.comp}`);
  const ind = industryOf(p.industry)!;
  const ii = industryInsights[p.industry];
  const sol = [...c.solutions].sort((a, b) => (index.siRelevance[b]?.[p.industry] ?? 0) - (index.siRelevance[a]?.[p.industry] ?? 0))[0];
  const s = solFull(sol);
  const si = await getSolutionIndustry(sol, p.industry);
  if (!si) throw new Error(`Bloc SI absent ${sol}×${p.industry}`);
  const insight = insightOf(sol);
  const path = `/alternative/${p.comp}/${p.industry}`;
  const est = estimateFromParams(costParams({ insight, industryBudgetFactor: si.budgetFactor, industryWeeksFactor: si.weeksFactor }), REF_SIZE, si.integrations.length);
  const blocks: Block[] = [
    {
      type: 'facts',
      title: `${c.name} ${ofIndustry(ind.nameLong)} : repères`,
      rows: [
        ['Outil comparé', `${c.name} (${c.vendor})`],
        ['Alternative sur-mesure', `${s.shortName} ${ofIndustry(ind.nameLong)}`],
        ['Budget indicatif (50 à 249 salariés)', eurRange(est.eur)],
        ['Délai', weeksRange(est.weeks)],
        ['Objets métier à reprendre', join(si.entities)],
      ],
    },
    { type: 'prose', title: `Pourquoi les acteurs ${ofIndustry(ind.nameLong)} quittent ${c.name}`, paragraphs: [c.whenToLeave, ii.buyingMistakes[0]] },
    { type: 'list', title: `Ce que ${c.name} couvre mal ${ofIndustry(ind.nameLong)}`, items: c.limits },
    { type: 'list', title: `Systèmes à reconnecter ${ofIndustry(ind.nameLong)} après la migration`, items: si.integrations },
    { type: 'prose', title: 'Déclencheurs de projet en 2026', paragraphs: ii.triggers2026.slice(0, 2) },
    { type: 'prose', title: `Sortir ${deName(c.name)} sans rupture`, paragraphs: [c.migration] },
    estimatorBlock({ title: `Chiffrez votre alternative à ${c.name}`, sol, industry: p.industry, industryBudget: si.budgetFactor, industryWeeks: si.weeksFactor, integrations: si.integrations }),
    { type: 'faq', title: 'Questions fréquentes', items: [...asQuestions(c.questions.slice(0, 2)), ...asQuestions(pick(ii.questions, 2, path))] },
    { type: 'links', title: 'Pages liées', items: [{ label: `Alternative à ${c.name} (tous secteurs)`, href: `/alternative/${p.comp}` }, L.costIndustry(sol, p.industry), { label: `${s.shortName} ${ofIndustry(ind.nameLong)} : cas d’usage`, href: `/solutions/${sol}/${p.industry}` }, L.industry(p.industry)] },
    methodBlock([`Informations sur ${c.name} vérifiées en ${c.asOf}. Budget : modèle de chiffrage Trinity Studio pour ${lcName(s.shortName)}, facteur sectoriel ${dec(si.budgetFactor)}.`]),
  ];
  return makePage({
    family: 'alt-industry',
    path,
    title: bestTitle(`Alternative à ${c.name} pour ${ind.name}`, `Alternative à ${c.name} (${ind.short})`, `Alternative ${c.name} ${ind.short}`),
    description: `Alternative à ${c.name} ${ofIndustry(ind.nameLong)} : pourquoi migrer, systèmes à reconnecter, budget ${eurRange(est.eur)} et déclencheurs 2026.`,
    h1: `Alternative à ${c.name} ${ofIndustry(ind.nameLong)}`,
    eyebrow: `Alternative · ${c.name} · ${ind.name}`,
    answer: `${cap(ind.nameLong)} quittent ${c.name} surtout quand ${lcFirst(firstSentence(c.whenToLeave)).replace(/^quand /i, '')} Une alternative sur-mesure (${lcName(s.shortName)}) coûte ${eurRange(est.eur)} pour 50 à 249 salariés et se livre en ${weeksRange(est.weeks)}.`,
    breadcrumbs: crumbs(['Alternatives', '/alternative'], [c.name, `/alternative/${p.comp}`], [ind.name, path]),
    blocks,
    lead: leadCtx('alt-industry', { solution: sol, industry: p.industry, size: REF_SIZE, estimate: eurRange(est.eur) }),
    keywords: [`alternative ${c.name} ${ind.name.toLowerCase()}`, `remplacer ${c.name}`],
  });
}

/* ───────────────────────────────  INTÉGRATIONS  ───────────────────────────── */

export async function buildIntegrationPair(p: { a: string; b: string }): Promise<PageContent> {
  const [ta, tb] = await Promise.all([getTool(p.a), getTool(p.b)]);
  if (!ta || !tb) throw new Error(`Outil absent: ${p.a}/${p.b}`);
  const flow = await getToolFlow(ta.category, tb.category);
  const path = `/integrations/${p.a}-${p.b}`;
  const days = { min: Math.round((ta.effortDays.min + tb.effortDays.min) * 0.6), max: Math.round((ta.effortDays.max + tb.effortDays.max) * 0.6) };
  // Connecteur entre deux outils existants, commandé comme un projet autonome.
  const cost = standalone(dayCost(days));
  const common = ta.relatedSolutions.filter((x) => tb.relatedSolutions.includes(x));
  const blocks: Block[] = [
    {
      type: 'facts',
      title: `Intégrer ${ta.name} et ${tb.name} : repères`,
      rows: [
        [`Interfaces disponibles côté ${ta.name}`, ta.interfaces.join(', ')],
        [`Interfaces disponibles côté ${tb.name}`, tb.interfaces.join(', ')],
        ['Effort d’un connecteur sur-mesure', `${days.min} à ${days.max} jours-homme`],
        ['Budget du connecteur (projet autonome)', eurRange(cost)],
        ['Maintenance annuelle', `${eur(Math.round(cost.min * 0.15))} à ${eur(Math.round(cost.max * 0.2))}`],
      ],
    },
    ...(flow ? ([{ type: 'prose', title: `Ce que l’on synchronise entre ${ta.name} et ${tb.name}`, paragraphs: [flow.overview] }] as Block[]) : []),
    ...(flow
      ? ([{ type: 'table', title: 'Flux de données typiques', head: ['Flux', 'Sens', 'Fréquence', 'Point d’attention'], rows: flow.flows.map((f) => [f.name, f.direction === 'A→B' ? `${ta.name} → ${tb.name}` : f.direction === 'B→A' ? `${tb.name} → ${ta.name}` : `${ta.name} ⇄ ${tb.name}`, f.frequency, f.note]) }] as Block[])
      : []),
    { type: 'prose', title: `Côté ${ta.name} : ce que l’API permet vraiment`, paragraphs: [ta.integration] },
    { type: 'prose', title: `Côté ${tb.name} : ce que l’API permet vraiment`, paragraphs: [tb.integration] },
    { type: 'list', title: `Pièges d’intégration côté ${ta.name}`, items: ta.pitfalls },
    { type: 'list', title: `Pièges d’intégration côté ${tb.name}`, items: tb.pitfalls },
    ...(flow ? ([{ type: 'list', title: 'Risques classiques de la synchronisation', items: flow.risks }, { type: 'prose', title: 'Architecture recommandée', paragraphs: [flow.pattern] }] as Block[]) : []),
    { type: 'faq', title: 'Questions fréquentes', items: [
      { q: `Combien coûte l’intégration ${deName(ta.name)} avec ${tb.name} ?`, a: `Un connecteur sur-mesure demande ${days.min} à ${days.max} jours-homme. Commandé comme un projet autonome, il coûte environ ${eurRange(cost)}, plus ${eur(Math.round(cost.min * 0.15))} à ${eur(Math.round(cost.max * 0.2))} par an de maintenance. Le total dépend du nombre de flux et de la qualité des données à nettoyer.` },
      ...asQuestions(ta.questions.slice(0, 2)), ...asQuestions(tb.questions.slice(0, 2)),
    ] },
    {
      type: 'links',
      title: 'Pages liées',
      items: [
        { label: `Intégrations ${ta.name}`, href: `/integrations/${p.a}` }, { label: `Intégrations ${tb.name}`, href: `/integrations/${p.b}` },
        ...common.map((x) => ({ label: `${ta.name} dans ${names(x).un} sur-mesure`, href: `/integrations/${p.a}/${x}` })),
        ...common.slice(0, 2).map((x) => L.cost(x)),
      ],
    },
    methodBlock([`Effort = 60 % de la somme des efforts moyens d’un connecteur ${ta.name} (${ta.effortDays.min}–${ta.effortDays.max} j) et ${tb.name} (${tb.effortDays.min}–${tb.effortDays.max} j) ; coût = jours-homme × ${DAY_RATE.min} à ${DAY_RATE.max} €, avec un minimum de 5 000 € pour un connecteur commandé seul. Les capacités d’API décrites peuvent évoluer : vérifiez la documentation officielle de chaque éditeur.`]),
  ];
  return makePage({
    family: 'integration-pair',
    path,
    title: bestTitle(`Intégration ${ta.name} + ${tb.name} : coût et pièges`, `Intégration ${ta.name} + ${tb.name}`, `${ta.name} + ${tb.name}`),
    description: `Connecter ${ta.name} à ${tb.name} : flux à synchroniser, capacités d’API réelles, effort ${days.min}–${days.max} jours-homme (${eurRange(cost)}) et pièges.`,
    h1: `Intégrer ${ta.name} avec ${tb.name}`,
    eyebrow: `Intégration · ${ta.name} · ${tb.name}`,
    answer: `Intégrer ${ta.name} et ${tb.name} revient à synchroniser ${flow ? join(flow.flows.slice(0, 3).map((f) => f.name.toLowerCase())) : 'les données communes'}. Un connecteur sur-mesure demande environ ${days.min} à ${days.max} jours-homme, soit ${eurRange(cost)} commandé comme un projet autonome. Côté ${ta.name}, ${firstSentence(ta.integration).replace(/\.$/, '').replace(/^(L['’]|Le |La |Les |Un |Une |Des |Selon |Il |Elle )/, (m) => m.toLowerCase())}.`,
    breadcrumbs: crumbs(['Intégrations', '/integrations'], [`${ta.name} + ${tb.name}`, path]),
    blocks,
    lead: leadCtx('integration-pair', { solution: common[0], estimate: eurRange(cost) }),
    keywords: [`intégration ${ta.name} ${tb.name}`, `connecteur ${ta.name} ${tb.name}`, `synchroniser ${ta.name} ${tb.name}`],
    schemas: [serviceSchema({ url: `https://trinitystudio.fr${path}`, name: `Connecteur ${ta.name} ${tb.name}`, description: flow?.overview ?? '', priceRange: eurRange(cost) })],
  });
}

export async function buildIntegrationTool(p: { tool: string }): Promise<PageContent> {
  const t = await getTool(p.tool);
  if (!t) throw new Error(`Outil absent: ${p.tool}`);
  const path = `/integrations/${p.tool}`;
  const cost = dayCost(t.effortDays);
  const pairLinks: LinkItem[] = [];
  for (const [ca, cb] of index.toolCategoryPairs) {
    if (t.noPairs) break;
    if (t.category === ca) for (const x of index.tools.filter((y) => y.category === cb && !y.noPairs)) pairLinks.push({ label: `${t.name} + ${x.name}`, href: `/integrations/${p.tool}-${x.slug}` });
    if (t.category === cb) for (const x of index.tools.filter((y) => y.category === ca && !y.noPairs)) pairLinks.push({ label: `${x.name} + ${t.name}`, href: `/integrations/${x.slug}-${p.tool}` });
  }
  const links: LinkItem[] = [
    ...pairLinks,
    ...t.relatedSolutions.map((s) => ({ label: `${t.name} dans ${names(s).un} sur-mesure`, href: `/integrations/${p.tool}/${s}` })),
  ];
  const blocks: Block[] = [
    { type: 'facts', title: `${t.name} : repères d’intégration`, rows: [['Éditeur', t.vendor], ['Interfaces', t.interfaces.join(', ')], ['Effort d’un connecteur', `${t.effortDays.min} à ${t.effortDays.max} jours-homme`], ['Coût ajouté à un projet sur-mesure', eurRange(cost)], ['Connecteur commandé seul', eurRange(standalone(cost))]] },
    { type: 'prose', title: `Qu’est-ce que ${t.name} ?`, paragraphs: [t.whatItIs] },
    { type: 'prose', title: `Intégrer ${t.name} : ce que l’API permet vraiment`, paragraphs: [t.integration] },
    { type: 'list', title: `Flux les plus souvent synchronisés avec ${t.name}`, items: t.commonFlows },
    { type: 'list', title: 'Pièges d’intégration', items: t.pitfalls },
    { type: 'faq', title: 'Questions fréquentes', items: asQuestions(t.questions) },
    { type: 'links', title: `Connecter ${t.name}`, items: links },
    methodBlock([`Capacités d’API décrites d’après la documentation publique de l’éditeur ; elles évoluent, vérifiez la version que vous utilisez. Coût = jours-homme × ${DAY_RATE.min} à ${DAY_RATE.max} € ; un connecteur commandé seul est facturé 5 000 € minimum.`]),
  ];
  return makePage({
    family: 'integration-tool',
    path,
    title: bestTitle(`Intégrer ${t.name} : API, coût et pièges`, `Intégrer ${t.name} : API et coût`, `Intégration ${t.name}`),
    description: `Intégrer ${t.name} à votre SI : interfaces réelles (${t.interfaces.slice(0, 3).join(', ')}), flux à synchroniser, effort ${t.effortDays.min}–${t.effortDays.max} jours-homme et pièges.`,
    h1: `Intégrer ${t.name} à votre système d’information`,
    eyebrow: `Intégration · ${t.name}`,
    answer: `${firstSentence(t.whatItIs)} Intégré à une application web sur-mesure, le connecteur ajoute ${t.effortDays.min} à ${t.effortDays.max} jours-homme (${eurRange(cost)}) ; commandé seul, il coûte ${eurRange(standalone(cost))}. ${firstSentence(t.integration)}`,
    breadcrumbs: crumbs(['Intégrations', '/integrations'], [t.name, path]),
    blocks,
    lead: leadCtx('integration-tool', { solution: t.relatedSolutions[0], estimate: eurRange(standalone(cost)) }),
    keywords: [`intégration ${t.name}`, `API ${t.name}`, `connecteur ${t.name}`],
  });
}

export async function buildIntegrationSolution(p: { tool: string; sol: string }): Promise<PageContent> {
  const t = await getTool(p.tool);
  if (!t) throw new Error(`Outil absent: ${p.tool}`);
  const s = solFull(p.sol);
  const insight = insightOf(p.sol);
  const path = `/integrations/${p.tool}/${p.sol}`;
  const cost = dayCost(t.effortDays);
  const est = estimateFromParams(costParams({ insight }), REF_SIZE, 3);
  const withTool = estimateFromParams(costParams({ insight }), REF_SIZE, 4);
  const blocks: Block[] = [
    { type: 'facts', title: `${t.name} dans ${names(p.sol).un} sur-mesure`, rows: [['Effort de l’intégration', `${t.effortDays.min} à ${t.effortDays.max} jours-homme`], ['Coût ajouté au projet', eurRange(cost)], ['Budget du projet avec cette intégration (50–249 salariés)', eurRange(withTool.eur)], ['Interfaces côté ' + t.name, t.interfaces.join(', ')]] },
    { type: 'prose', title: `Pourquoi connecter ${t.name} à ${names(p.sol).un}`, paragraphs: [insight.definition, t.whatItIs] },
    { type: 'list', title: `Flux ${t.name} à prévoir dans ${names(p.sol).un}`, items: t.commonFlows },
    { type: 'prose', title: `Ce que permet l’API de ${t.name}`, paragraphs: [t.integration] },
    { type: 'list', title: 'Pièges à anticiper', items: t.pitfalls },
    { type: 'table', title: `Modules ${names(p.sol).du} concernés`, head: ['Module', 'Rôle', 'Effort'], rows: insight.buildModules.slice(0, 4).map((m) => [m.name, m.desc, `${Math.round((m.days.min + m.days.max) / 2)} j-h`]) },
    estimatorBlock({ title: `Chiffrez votre ${lcName(s.shortName)} connecté à ${t.name}`, sol: p.sol, integrations: [t.name] }),
    { type: 'faq', title: 'Questions fréquentes', items: [
      { q: `Combien coûte la connexion de ${t.name} à ${names(p.sol).un} ?`, a: `L’intégration ajoute ${t.effortDays.min} à ${t.effortDays.max} jours-homme, soit environ ${eurRange(cost)}. Le projet complet passe de ${eurRange(est.eur)} à ${eurRange(withTool.eur)} pour 50 à 249 salariés.` },
      ...asQuestions(t.questions.slice(0, 2)), ...asQuestions(pick(insight.questions, 2, path)),
    ] },
    { type: 'links', title: 'Pages liées', items: [{ label: `Intégrations ${t.name}`, href: `/integrations/${p.tool}` }, L.pillar(p.sol), L.cost(p.sol), L.template(p.sol)] },
    methodBlock([`Le surcoût correspond à l’effort moyen d’un connecteur ${t.name} (${t.effortDays.min}–${t.effortDays.max} j) × ${DAY_RATE.min} à ${DAY_RATE.max} € par jour-homme.`]),
  ];
  return makePage({
    family: 'integration-solution',
    path,
    title: bestTitle(`${t.name} et ${names(p.sol).noun} sur-mesure : intégration`, `Connecter ${t.name} à ${names(p.sol).un}`, `${t.name} + ${names(p.sol).noun} sur-mesure`, `${t.name} et ${names(p.sol).noun}`, `${t.name} + ${names(p.sol).tiny}`),
    description: `Connecter ${t.name} à ${names(p.sol).un} sur-mesure : flux, API, effort ${t.effortDays.min}–${t.effortDays.max} jours-homme et budget total du projet.`,
    h1: `${t.name} et ${lcName(s.shortName)} sur-mesure : comment les connecter`,
    eyebrow: `Intégration · ${t.name} · ${s.shortName}`,
    answer: `Connecter ${t.name} à ${names(p.sol).un} sur-mesure ajoute ${t.effortDays.min} à ${t.effortDays.max} jours-homme, soit environ ${eurRange(cost)}. Le projet complet passe alors de ${eurRange(est.eur)} à ${eurRange(withTool.eur)} pour une entreprise de 50 à 249 salariés.`,
    breadcrumbs: crumbs(['Intégrations', '/integrations'], [t.name, `/integrations/${p.tool}`], [s.shortName, path]),
    blocks,
    lead: leadCtx('integration-solution', { solution: p.sol, size: REF_SIZE, estimate: eurRange(withTool.eur) }),
    keywords: [`${t.name} ${lcName(s.shortName)}`, `intégrer ${t.name} application web sur-mesure`],
  });
}

/* ─────────────────────────────────  MIGRATION  ─────────────────────────────── */

// Reprise de données menée à temps partiel pendant le lot : 1 000 à 1 600 € par semaine calendaire.
const migCost = (w: { min: number; max: number }) => ({ min: Math.round((w.min * 1000) / 500) * 500, max: Math.round((w.max * 1600) / 500) * 500 });

export async function buildMigration(p: { legacy: string }): Promise<PageContent> {
  const l = await getLegacy(p.legacy);
  if (!l) throw new Error(`Situation absente: ${p.legacy}`);
  const path = `/migration/${p.legacy}`;
  const cost = migCost(l.effortWeeks);
  const blocks: Block[] = [
    { type: 'facts', title: `Migrer ${l.name} : repères`, rows: [['Durée de migration', weeksRange(l.effortWeeks)], ['Reprise des données (en plus du nouvel outil)', eurRange(cost)], ['Situation de départ', l.kind === 'application-vieillissante' ? 'application vieillissante' : l.kind.replace(/-/g, ' ')], ['Solutions cibles', join(l.relatedSolutions.map((s) => lcName(solutionName(s))))]] },
    { type: 'prose', title: `Les signes qu’il est temps de quitter ${l.name}`, paragraphs: [l.signals] },
    { type: 'list', title: 'Les problèmes qui s’accumulent', items: l.problems },
    { type: 'steps', title: 'Migrer sans rupture d’activité : 5 étapes', steps: l.steps },
    { type: 'prose', title: 'Récupérer les données existantes', paragraphs: [l.dataExtraction] },
    { type: 'list', title: 'Risques à maîtriser', items: l.risks },
    { type: 'faq', title: 'Questions fréquentes', items: asQuestions(l.questions) },
    { type: 'links', title: 'Vers quelle solution migrer ?', items: [...l.relatedSolutions.map((s) => ({ label: `Migrer ${l.name} vers ${lcName(solutionName(s))}`, href: `/migration/${p.legacy}/${s}` })), ...l.relatedSolutions.map((s) => L.cost(s))] },
    methodBlock([`Budget de migration = durée × 1 000 à 1 600 € par semaine : la reprise des données est menée à temps partiel pendant le lot de développement. Estimation indicative avant audit de l’existant.`]),
  ];
  return makePage({
    family: 'migration',
    path,
    title: bestTitle(`Migrer ${l.name} : méthode, durée et coût`, `Migrer ${l.name} : méthode et coût`, `Migrer ${l.name}`),
    description: `Quitter ${l.name} pour une application web sur-mesure : signes, méthode en 5 étapes, récupération des données en ${weeksRange(l.effortWeeks)}, et budget.`,
    h1: `Comment migrer ${l.name} vers une application web sur-mesure`,
    eyebrow: `Migration · ${l.name}`,
    answer: `Migrer ${l.name} vers une application web sur-mesure prend ${weeksRange(l.effortWeeks)} et environ ${eurRange(cost)} de reprise des données, en plus du nouvel outil (5 000 à 20 000 € par lot). ${firstSentence(l.signals)}`,
    breadcrumbs: crumbs(['Migration', '/migration'], [l.name, path]),
    blocks,
    lead: leadCtx('migration', { solution: l.relatedSolutions[0], estimate: eurRange(cost) }),
    keywords: [`migrer ${l.name}`, `remplacer ${l.name}`, `quitter ${l.name}`],
    schemas: [howToSchema({ url: `https://trinitystudio.fr${path}`, name: `Migrer ${l.name} vers une application web sur-mesure`, steps: l.steps })],
  });
}

export async function buildMigrationSolution(p: { legacy: string; sol: string }): Promise<PageContent> {
  const l = await getLegacy(p.legacy);
  if (!l) throw new Error(`Situation absente: ${p.legacy}`);
  const s = solFull(p.sol);
  const insight = insightOf(p.sol);
  const path = `/migration/${p.legacy}/${p.sol}`;
  const mig = migCost(l.effortWeeks);
  const est = estimateFromParams(costParams({ insight }), REF_SIZE, 3);
  const total = { min: Math.min(PRICE_CAP_EUR - 2000, est.eur.min + mig.min), max: Math.min(PRICE_CAP_EUR, est.eur.max + mig.max) };
  const blocks: Block[] = [
    { type: 'facts', title: `${l.name} vers ${lcName(s.shortName)} : repères`, rows: [['Budget du nouvel outil (50–249 salariés)', eurRange(est.eur)], ['Budget de migration des données', eurRange(mig)], ['Total indicatif', eurRange(total)], ['Durée cumulée', `${l.effortWeeks.min + est.weeks.min} à ${l.effortWeeks.max + est.weeks.max} semaines`]] },
    { type: 'prose', title: `Pourquoi ${lcName(s.shortName)} remplace ${l.name}`, paragraphs: [l.signals, insight.definition] },
    { type: 'table', title: `Ce que ${l.name} ne sait pas faire, et où le retrouver`, head: ['Problème constaté', 'Réponse dans le nouvel outil'], rows: l.problems.slice(0, 3).map((pr, i) => [pr, `${insight.buildModules[i % insight.buildModules.length].name} : ${insight.buildModules[i % insight.buildModules.length].desc}`]) },
    { type: 'steps', title: 'Plan de migration', steps: l.steps },
    estimatorBlock({ title: `Chiffrez le passage ${deName(l.name)} à ${names(p.sol).un}`, sol: p.sol }),
    { type: 'faq', title: 'Questions fréquentes', items: [
      { q: `Combien coûte le passage ${deName(l.name)} à ${names(p.sol).un} ?`, a: `Comptez ${eurRange(total)} au total pour une entreprise de 50 à 249 salariés : ${eurRange(est.eur)} pour le nouvel outil et ${eurRange(mig)} pour la reprise des données (${weeksRange(l.effortWeeks)}).` },
      ...asQuestions(l.questions.slice(0, 2)), ...asQuestions(pick(insight.questions, 2, path)),
    ] },
    { type: 'links', title: 'Pages liées', items: [{ label: `Migrer ${l.name}`, href: `/migration/${p.legacy}` }, L.cost(p.sol), L.pillar(p.sol), L.template(p.sol)] },
    methodBlock([`Total = budget du nouvel outil (modèle de chiffrage) + migration (durée × 1 000 à 1 600 € par semaine), plafonné à 20 000 € par lot.`]),
  ];
  return makePage({
    family: 'migration-solution',
    path,
    title: bestTitle(`Migrer ${l.name} vers ${names(p.sol).un} sur-mesure`, `Migrer ${l.name} vers ${names(p.sol).un}`, `${l.name} vers ${names(p.sol).noun} sur-mesure`, `${cap(l.name)} vers ${names(p.sol).noun}`, `${cap(l.name)} vers ${names(p.sol).tiny}`),
    description: `Passer ${deName(l.name)} à ${names(p.sol).un} sur-mesure : plan de migration, budget total ${eurRange(total)} et durée.`,
    h1: `Migrer ${deName(l.name)} vers ${names(p.sol).un} sur-mesure`,
    eyebrow: `Migration · ${l.name} · ${s.shortName}`,
    answer: `Passer ${deName(l.name)} à ${names(p.sol).un} sur-mesure coûte environ ${eurRange(total)} pour 50 à 249 salariés : ${eurRange(est.eur)} pour le nouvel outil et ${eurRange(mig)} pour la migration des données, sur ${l.effortWeeks.min + est.weeks.min} à ${l.effortWeeks.max + est.weeks.max} semaines.`,
    breadcrumbs: crumbs(['Migration', '/migration'], [l.name, `/migration/${p.legacy}`], [s.shortName, path]),
    blocks,
    lead: leadCtx('migration-solution', { solution: p.sol, size: REF_SIZE, estimate: eurRange(total) }),
    keywords: [`migrer ${l.name} ${lcName(s.shortName)}`, `remplacer ${l.name}`],
  });
}

/* ─────────────────────────────────  CONFORMITÉ  ────────────────────────────── */

export async function buildCompliance(p: { reg: string }): Promise<PageContent> {
  const r = await getRegulation(p.reg);
  if (!r) throw new Error(`Réglementation absente: ${p.reg}`);
  const path = `/conformite/${p.reg}`;
  const inds = Object.values(r.industries).filter((x) => x.applicability >= 2).sort((a, b) => b.applicability - a.applicability);
  const blocks: Block[] = [
    { type: 'facts', title: `${r.name} : repères`, rows: [['Autorité de référence', r.authority], ['Portée', r.scope], ['Secteurs directement concernés', String(inds.length)]] },
    { type: 'prose', title: `Ce que ${r.name} change pour un outil métier`, paragraphs: [r.softwareImpact] },
    { type: 'list', title: 'Exigences concrètes à intégrer', items: r.requirements },
    { type: 'prose', title: 'Calendrier et statut', paragraphs: [r.timeline] },
    { type: 'faq', title: 'Questions fréquentes', items: asQuestions(r.questions) },
    { type: 'links', title: `${r.name} : impact par secteur`, items: inds.map((x) => ({ label: `${r.name} ${ofIndustry(industryOf(x.industry)?.nameLong ?? x.industry)}`, href: `/conformite/${p.reg}/${x.industry}` })) },
    methodBlock([`Sources : textes et sites officiels de ${r.authority}. La réglementation évolue : vérifiez le calendrier et le périmètre auprès de l’autorité avant toute décision. Cette page n’est pas un avis juridique.`]),
  ];
  return makePage({
    family: 'compliance',
    path,
    title: bestTitle(`${r.name} et outil métier : exigences`, `${r.name} : exigences applicatives`, r.name),
    description: `${r.name} : ce que la réglementation impose à un outil métier, exigences concrètes, calendrier et impact par secteur.`,
    h1: `${r.name} : ce que votre outil doit respecter`,
    eyebrow: `Conformité · ${r.name}`,
    answer: `${r.scope} Pour un outil métier, ${lcFirst(firstSentence(r.softwareImpact))}`,
    breadcrumbs: crumbs(['Conformité', '/conformite'], [r.name, path]),
    blocks,
    lead: leadCtx('compliance'),
    keywords: [r.name.toLowerCase(), `${r.name} outil`, `conformité ${r.name}`],
  });
}

export async function buildComplianceIndustry(p: { reg: string; industry: string }): Promise<PageContent> {
  const r = await getRegulation(p.reg);
  const ri = r?.industries[p.industry];
  if (!r || !ri) throw new Error(`Couple conformité absent: ${p.reg}/${p.industry}`);
  const ind = industryOf(p.industry)!;
  const path = `/conformite/${p.reg}/${p.industry}`;
  const sols = solutionsForIndustry(p.industry, 3).slice(0, 5);
  const blocks: Block[] = [
    { type: 'facts', title: `${r.name} ${ofIndustry(ind.nameLong)} : repères`, rows: [['Applicabilité', ri.applicability >= 3 ? 'centrale' : 'directe'], ['Autorité de référence', r.authority], ['Actions côté outil', String(ri.actions.length)]] },
    { type: 'prose', title: `Ce que ${r.name} implique ${ofIndustry(ind.nameLong)}`, paragraphs: [ri.implication] },
    { type: 'list', title: 'Actions concrètes côté outil', items: ri.actions },
    { type: 'list', title: `Exigences générales de ${r.name} à garder en tête`, items: pick(r.requirements, 3, path) },
    { type: 'prose', title: 'Calendrier', paragraphs: [r.timeline] },
    { type: 'faq', title: 'Questions fréquentes', items: [...asQuestions(pick(r.questions, 2, path)), ...asQuestions(pick(industryInsights[p.industry].questions, 2, path))] },
    { type: 'links', title: 'Solutions concernées', items: [...sols.map((x) => L.solIndustry(x.slug, p.industry)), { label: `${r.name} (tous secteurs)`, href: `/conformite/${p.reg}` }, L.industry(p.industry)] },
    methodBlock([`Sources : ${r.authority}. Cette page n’est pas un avis juridique ; vérifiez le périmètre exact de votre entreprise.`]),
  ];
  return makePage({
    family: 'compliance-industry',
    path,
    title: bestTitle(`${r.name} ${ind.name} : impact sur votre outil`, `${r.name} ${ind.name} : impact outil`, `${r.name} (${ind.short})`),
    description: `${r.name} ${ofIndustry(ind.nameLong)} : ce que ça implique pour vos outils, actions concrètes et calendrier.`,
    h1: `${r.name} ${ofIndustry(ind.nameLong)} : impact sur vos outils`,
    eyebrow: `Conformité · ${r.name} · ${ind.name}`,
    answer: `${firstSentence(ri.implication)} ${ri.actions[0]}.`,
    breadcrumbs: crumbs(['Conformité', '/conformite'], [r.name, `/conformite/${p.reg}`], [ind.name, path]),
    blocks,
    lead: leadCtx('compliance-industry', { industry: p.industry }),
    keywords: [`${r.name} ${ind.name.toLowerCase()}`, `conformité ${r.name} ${ind.name.toLowerCase()}`],
  });
}

/* ─────────────────────────────────  GLOSSAIRE  ─────────────────────────────── */

export async function buildGlossary(p: { term: string }): Promise<PageContent> {
  const g = await getGlossaryTerm(p.term);
  if (!g) throw new Error(`Terme absent: ${p.term}`);
  const path = `/glossaire/${p.term}`;
  const related = g.related.map((x) => index.glossary.find((y) => y.slug === x)).filter(Boolean) as { slug: string; term: string }[];
  const blocks: Block[] = [
    { type: 'prose', title: `Pourquoi « ${g.term} » compte pour un dirigeant ou une DSI`, paragraphs: [g.whyItMatters] },
    { type: 'callout', tone: 'info', title: 'Exemple concret', text: g.example },
    { type: 'callout', tone: 'warn', title: 'Erreur fréquente', text: g.commonMistake },
    { type: 'faq', title: 'Questions fréquentes', items: asQuestions(g.questions) },
    { type: 'links', title: 'Termes voisins et solutions liées', items: [...related.map((x) => ({ label: x.term, href: `/glossaire/${x.slug}` })), ...g.relatedSolutions.map((s) => L.pillar(s))] },
    methodBlock([`Définition rédigée par Trinity Studio, agence de développement d’applications web sur-mesure. Catégorie : ${g.category}.`]),
  ];
  return makePage({
    family: 'glossary',
    path,
    title: bestTitle(`${g.term}${g.expansion && !g.term.includes('(') ? ` (${g.expansion})` : ''} : définition`, `${g.term} : définition et exemples`, `${g.term} : définition`, g.term),
    description: `${g.term} : définition, intérêt pour une PME ou une ETI, exemple concret et erreur fréquente.`,
    h1: `${g.term}${g.expansion ? ` : ${g.expansion}` : ''} — définition`,
    eyebrow: `Glossaire · ${g.category}`,
    answer: g.definition,
    breadcrumbs: crumbs(['Glossaire', '/glossaire'], [g.term, path]),
    blocks,
    lead: leadCtx('glossary', { solution: g.relatedSolutions[0] }),
    keywords: [g.term.toLowerCase(), `définition ${g.term.toLowerCase()}`, `qu'est-ce que ${g.term.toLowerCase()}`],
    schemas: [definedTermSchema({ url: `https://trinitystudio.fr${path}`, term: g.term, definition: g.definition })],
  });
}

/* ───────────────────────  TARIFS DÉVELOPPEURS (benchmark)  ─────────────────── */

const tjm = (r: { min: number; max: number }, f = 1) => eurRange({ min: Math.round((r.min * f) / 10) * 10, max: Math.round((r.max * f) / 10) * 10 });

export async function buildBenchmark(p: { stack: string }): Promise<PageContent> {
  const e = await getExpertise(p.stack);
  if (!e) throw new Error(`Expertise absente: ${p.stack}`);
  const path = `/tarifs-developpeur/${p.stack}`;
  const regionRows = index.regions.map((r) => {
    const f = regionMarkets[r.slug]?.costFactor ?? 1;
    return [r.name, tjm(e.pricing.tjmFreelance, f), tjm(e.pricing.tjmAgency, f), dec(f)];
  });
  const blocks: Block[] = [
    { type: 'facts', title: `Tarifs ${e.role} en France : repères 2026`, rows: [['TJM freelance', `${tjm(e.pricing.tjmFreelance)} par jour`], ['TJM agence', `${tjm(e.pricing.tjmAgency)} par jour`], ['MVP au forfait', eurRange(e.pricing.mvpFixed)]], note: e.pricing.note },
    { type: 'table', title: `TJM ${e.role} par région (estimation)`, head: ['Région', 'Freelance', 'Agence', 'Niveau de prix'], rows: regionRows, note: 'Niveau de prix = multiplicateur régional appliqué à la référence nationale.' },
    { type: 'compare', title: 'Freelance, agence ou équipe interne', left: 'Freelance', right: 'Agence', rows: [{ criterion: 'Atouts et limites', left: e.hiring.freelance, right: e.hiring.agency }, { criterion: 'Équipe interne', left: e.hiring.inHouse, right: 'Recruter suppose un besoin continu et un accompagnement technique.' }] },
    { type: 'faq', title: 'Questions fréquentes', items: asQuestions(e.questions) },
    { type: 'links', title: 'Aller plus loin', items: [{ label: `${e.name} : quand le choisir`, href: `/expertise/${p.stack}` }, ...index.regions.slice(0, 13).map((r) => ({ label: `${e.role} — ${r.name}`, href: `/tarifs-developpeur/${p.stack}/${r.slug}` }))] },
    methodBlock([e.pricing.note, `Les régions sont pondérées par un facteur de niveau de prix (de ${dec(Math.min(...index.regions.map((r) => regionMarkets[r.slug]?.costFactor ?? 1)))} à ${dec(Math.max(...index.regions.map((r) => regionMarkets[r.slug]?.costFactor ?? 1)))}).`]),
  ];
  return makePage({
    family: 'benchmark',
    path,
    title: bestTitle(`Tarif ${e.role} en France : TJM 2026`, `TJM ${e.role} en France`, `TJM ${e.name} en France`),
    description: `Combien coûte un ${e.role} ? TJM freelance ${tjm(e.pricing.tjmFreelance)}, agence ${tjm(e.pricing.tjmAgency)}, MVP ${eurRange(e.pricing.mvpFixed)}. Par région.`,
    h1: `Tarif d’un ${e.role} en France : TJM et budget 2026`,
    eyebrow: `Tarifs · ${e.name}`,
    answer: `En France, un ${e.role} facture entre ${tjm(e.pricing.tjmFreelance)} par jour en freelance et entre ${tjm(e.pricing.tjmAgency)} par jour en agence (estimation 2026). Un MVP au forfait se situe entre ${eurRange(e.pricing.mvpFixed)}.`,
    breadcrumbs: crumbs(['Tarifs développeurs', '/tarifs-developpeur'], [e.name, path]),
    blocks,
    lead: leadCtx('benchmark', { stack: p.stack }),
    keywords: [`tarif ${e.role}`, `TJM ${e.role}`, `prix ${e.role}`, `combien coûte un ${e.role}`],
  });
}

/** « en Bretagne », « dans le Grand Est », « dans les Hauts-de-France ». */
const REGION_IN: Record<string, string> = { 'grand-est': 'dans le Grand Est', 'hauts-de-france': 'dans les Hauts-de-France', 'pays-de-la-loire': 'dans les Pays de la Loire' };
/** « de Bretagne », « d'Occitanie », « du Grand Est », « des Hauts-de-France ». */
const REGION_OF: Record<string, string> = { 'grand-est': 'du Grand Est', 'hauts-de-france': 'des Hauts-de-France', 'pays-de-la-loire': 'des Pays de la Loire', 'centre-val-de-loire': 'du Centre-Val de Loire' };
const regionIn = (slug: string, name: string) => REGION_IN[slug] ?? `en ${name}`;
const regionOf = (slug: string, name: string) => REGION_OF[slug] ?? (/^[AEIOUYÎÉ]/i.test(name) ? `d’${name}` : `de ${name}`);

export async function buildBenchmarkRegion(p: { stack: string; region: string }): Promise<PageContent> {
  const e = await getExpertise(p.stack);
  if (!e) throw new Error(`Expertise absente: ${p.stack}`);
  const rm = regionMarkets[p.region];
  if (!rm) throw new Error(`Région absente: ${p.region}`);
  const path = `/tarifs-developpeur/${p.stack}/${p.region}`;
  const inR = regionIn(p.region, rm.name);
  const ofR = regionOf(p.region, rm.name);
  const cities = index.cities.filter((c) => c.regionSlug === p.region).slice(0, 8);
  const cityData = (await Promise.all(cities.map(async (c) => ({ c, m: await getCity(c.slug) })))).filter((x) => x.m);
  const fitInd = e.industryFit.filter((f) => cities.some((c) => index.cityIndustry[c.slug]?.[f.industry])).slice(0, 2);
  const mvp = { min: Math.round((e.pricing.mvpFixed.min * rm.costFactor) / 500) * 500, max: Math.round((e.pricing.mvpFixed.max * rm.costFactor) / 500) * 500 };
  const blocks: Block[] = [
    { type: 'facts', title: `${cap(e.role)} ${inR} : repères`, rows: [['TJM freelance', tjm(e.pricing.tjmFreelance, rm.costFactor)], ['TJM agence', tjm(e.pricing.tjmAgency, rm.costFactor)], ['MVP au forfait', eurRange(mvp)], ['Niveau de prix régional', `× ${dec(rm.costFactor)}`]] },
    { type: 'prose', title: `Le marché numérique ${ofR}`, paragraphs: [rm.overview] },
    { type: 'list', title: 'Pôles et acteurs du territoire', items: rm.poles },
    ...(cityData.length ? ([{ type: 'table', title: `TJM ${e.name} par ville ${inR}`, head: ['Ville', 'Freelance', 'Agence'], rows: cityData.map((x) => [x.c.name, `${tjm(e.pricing.tjmFreelance, x.m!.costFactor)} / jour`, `${tjm(e.pricing.tjmAgency, x.m!.costFactor)} / jour`]), note: 'Estimations 2026 : référence nationale × niveau de prix local de chaque ville.' }] as Block[]) : []),
    ...(fitInd.length ? ([{ type: 'cards', title: `Où ${e.name} est le plus utilisé ${inR}`, items: fitInd.map((f) => ({ title: industryOf(f.industry)?.name ?? f.industry, text: f.why })) }] as Block[]) : []),
    { type: 'faq', title: 'Questions fréquentes', items: [{ q: `Combien coûte un ${e.role} ${inR} ?`, a: `${cap(inR)}, un ${e.role} coûte ${tjmBetween(e.pricing.tjmFreelance, rm.costFactor)} par jour en freelance et ${tjmBetween(e.pricing.tjmAgency, rm.costFactor)} en agence, soit un niveau de prix de ${dec(rm.costFactor)} fois la référence nationale (estimation 2026). Un MVP au forfait y coûte ${eurBetween(mvp)}.` }, ...asQuestions(pick(e.questions, 1, path))] },
    { type: 'links', title: 'Pages liées', items: [{ label: `Tarif ${e.role} en France`, href: `/tarifs-developpeur/${p.stack}` }, { label: `${e.name} : expertise`, href: `/expertise/${p.stack}` }, ...cities.filter((c) => expertiseCityAllowed(index, c.slug)).slice(0, 6).map((c) => ({ label: `${cap(e.role)} ${locative(c.prep, c.name)}`, href: `/expertise/${p.stack}/${c.slug}` }))] },
    methodBlock([e.pricing.note, `Facteur régional ${dec(rm.costFactor)} appliqué à la référence nationale.`]),
  ];
  return makePage({
    family: 'benchmark-region',
    path,
    title: bestTitle(`Tarif ${e.role} ${inR} : TJM 2026`, `TJM ${e.role} ${inR}`, `TJM ${e.name} ${inR}`, `TJM ${e.name} ${rm.name}`),
    description: `TJM d’un ${e.role} ${inR} : freelance ${tjm(e.pricing.tjmFreelance, rm.costFactor)}, agence ${tjm(e.pricing.tjmAgency, rm.costFactor)}. Tarifs par ville, marché régional et secteurs.`,
    h1: `Tarif d’un ${e.role} ${inR}`,
    eyebrow: `Tarifs · ${e.name} · ${rm.name}`,
    answer: `${cap(inR)}, un ${e.role} facture ${tjmBetween(e.pricing.tjmFreelance, rm.costFactor)} par jour en freelance et ${tjmBetween(e.pricing.tjmAgency, rm.costFactor)} en agence (estimation 2026, niveau de prix ${dec(rm.costFactor)} fois la référence nationale). ${firstSentence(rm.overview)}`,
    breadcrumbs: crumbs(['Tarifs développeurs', '/tarifs-developpeur'], [e.name, `/tarifs-developpeur/${p.stack}`], [rm.name, path]),
    blocks,
    lead: leadCtx('benchmark-region', { stack: p.stack }),
    keywords: [`tarif ${e.role} ${rm.name}`, `TJM ${e.role} ${rm.name}`],
  });
}

void industriesForSolution; void cap; void num; void serviceSchema; void sizeInfo; void solutionInsights;
