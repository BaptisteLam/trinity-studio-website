/**
 * Familles « solution » : hub solution × secteur, solution × ville, solution × secteur × ville,
 * pages de coût (solution, taille, secteur, secteur × taille, ville) et cahiers des charges.
 *
 * Règle d'unicité : chaque famille puise dans des CHAMPS DE DONNÉES DIFFÉRENTS d'un même
 * bloc solution × secteur (hub : problème, scénarios, pièges ; coût : facteurs, tailles ;
 * local : KPI, conformité, ancrage local ; cahier des charges : objets métier, intégrations)
 * afin que des pages voisines ne se recopient pas.
 */
import type { PageContent, Block, LinkItem } from '../pageTypes';
import { bestTitle, crumbs, makePage, methodBlock, serviceSchema, howToSchema } from '../common';
import { deCity, eur, eurBetween, eurRange, join, lcName, locative, ofIndustry, pick, sentence, weeksRange } from '../format';
import { estimateFromParams, costParams } from '../costModel';
import { cityOf, getCity, getSolutionIndustry, index, industryInsights, industryOf, solutionName } from '../dataStore';
import type { CompanySize, SolutionIndustryBlock } from '../dataTypes';
import {
  L, REF_SIZE, SIZE_SLUGS, crossingSentence, estimatorBlock, industriesForSolution, insightOf, leadCtx, moduleTable, names, sizeInfo, sizeTable, tcoBlock,
} from '../shared';

const firstSentence = (s: string): string => (s.match(/^.*?[.!?](\s|$)/)?.[0] ?? s).trim();
const solFull = (slug: string) => index.solutions.find((s) => s.slug === slug)!;
const asQuestions = (arr: { q: string; a: string }[]) => arr.map((x) => ({ q: x.q, a: x.a }));
/** « Les données … » → « les données … » sauf sigle en tête (« SaaS », « ERP »). */
const lcFirstSafe = (x: string): string => (/^[A-ZÀ-Ý]{2}/.test(x) ? x : x.charAt(0).toLowerCase() + x.slice(1));

function needSI(b: SolutionIndustryBlock | undefined, sol: string, ind: string): SolutionIndustryBlock {
  if (!b || b.relevance < 1) throw new Error(`Bloc solution×secteur absent: ${sol} × ${ind}`);
  return b;
}

/* ───────────────────────────  HUB solution × secteur  ─────────────────────── */

export async function buildSolIndustry(p: { sol: string; industry: string }): Promise<PageContent> {
  const { sol, industry } = p;
  const s = solFull(sol);
  const n = names(sol);
  const ind = industryOf(industry)!;
  const of = ofIndustry(ind.nameLong);
  const insight = insightOf(sol);
  const si = needSI(await getSolutionIndustry(sol, industry), sol, industry);
  const path = `/solutions/${sol}/${industry}`;
  const cp = costParams({ insight, industryBudgetFactor: si.budgetFactor, industryWeeksFactor: si.weeksFactor });
  const est = estimateFromParams(cp, REF_SIZE, si.integrations.length);
  const seed = path;

  const procs = index.processes.filter((x) => x.solution === sol && x.industries.includes(industry)).slice(0, 6);
  const cities = index.cities.filter((c) => index.cityIndustry[c.slug]?.[industry]).slice(0, 8);
  const others = industriesForSolution(sol, 2).filter((x) => x.slug !== industry).slice(0, 6);

  const links: LinkItem[] = [
    ...(si.relevance >= 2 ? [L.costIndustry(sol, industry)] : [L.cost(sol)]),
    ...(si.relevance >= 2 ? [{ label: `Cahier des charges : ${n.noun} ${of}`, href: `/cahier-des-charges/${sol}/${industry}` }] : []),
    L.industry(industry),
    L.pillar(sol),
    ...procs.map((x) => ({ label: `Processus : ${x.name}`, href: `/processus/${x.slug}/${industry}` })),
  ];
  const blocks: Block[] = [
    {
      type: 'facts',
      title: `${n.Noun} ${of} : repères`,
      rows: [
        ['Budget indicatif (50 à 249 salariés)', eurRange(est.eur)],
        ['Délai de réalisation', weeksRange(est.weeks)],
        ['Objets métier à modéliser', join(si.entities.slice(0, 5))],
        ['Système à connecter en priorité', si.integrations[0]],
        ['Écart de complexité vs projet standard', `${si.budgetFactor >= 1 ? '+' : '−'}${Math.abs(Math.round((si.budgetFactor - 1) * 100))} % de budget`],
      ],
      note: si.budgetWhy,
    },
    { type: 'prose', title: `Le problème à résoudre dans ${ind.nameLong}`, paragraphs: [si.problem] },
    { type: 'cards', title: 'Trois situations de travail concrètes', items: si.scenarios },
    { type: 'list', title: 'Pièges à éviter dans ce secteur', items: si.pitfalls },
    {
      type: 'faq',
      title: 'Questions fréquentes',
      items: [...asQuestions(si.questions), ...asQuestions(pick(insight.questions, 2, seed))],
    },
    { type: 'links', title: `Aller plus loin : ${n.noun} ${of}`, items: links },
  ];
  if (cities.length && si.relevance >= 2) {
    blocks.push({
      type: 'links',
      title: `${n.Noun} ${of} : territoires où le secteur est implanté`,
      items: cities.map((c) => ({ label: `${c.name}`, href: `/solutions/${sol}/${industry}-${c.slug}` })),
    });
  }
  if (others.length) {
    blocks.push({ type: 'links', title: `${n.Noun} dans d'autres secteurs`, items: others.map((o) => L.solIndustry(sol, o.slug)) });
  }
  blocks.push(methodBlock([`Le budget indicatif applique le modèle de chiffrage Trinity Studio (${eurRange(insight.costModel.baseEur)} pour un projet type, ajusté par un facteur sectoriel de ${si.budgetFactor.toString().replace('.', ',')} et par la taille de l'entreprise). La page prix détaille le budget par taille.`]));

  return makePage({
    family: 'sol-industry',
    path,
    title: bestTitle(`${n.Noun} pour ${ind.name} : cas d'usage et budget`, `${n.Noun} pour ${ind.name} : cas d'usage`, `${n.Noun} ${ind.name}`, `${n.Noun} ${of}`, `${n.Noun} ${ind.short}`, `${n.tiny} ${ind.short}`),
    description: `${sentence(si.headline)} Budget ${eurRange(est.eur)}, ${weeksRange(est.weeks)} : scénarios, pièges et périmètre pour ${ind.nameLong}.`,
    h1: `${n.Noun} sur-mesure pour ${ind.nameLong}`,
    eyebrow: `${s.shortName} · ${ind.name}`,
    answer: `${sentence(si.headline)} Pour ${ind.nameLong}, ${n.un} sur-mesure coûte ${eurBetween(est.eur)} dans une entreprise de 50 à 249 salariés, pour un délai de ${weeksRange(est.weeks)}. Les objets métier à modéliser en priorité sont ${join(si.entities.slice(0, 3))}.`,
    breadcrumbs: crumbs(['Solutions', '/solutions'], [s.shortName, `/solutions/${sol}`], [ind.name, path]),
    blocks,
    lead: leadCtx('sol-industry', { solution: sol, industry, size: REF_SIZE, estimate: eurRange(est.eur) }),
    keywords: [`${n.noun} ${ind.name.toLowerCase()}`, `${n.noun} sur-mesure`, `outil ${ind.name.toLowerCase()} sur-mesure`],
    schemas: [serviceSchema({ url: `https://trinitystudio.fr${path}`, name: `${n.Noun} sur-mesure pour ${ind.nameLong}`, description: si.headline, priceRange: eurRange(est.eur) })],
  });
}

/* ────────────────────────────  solution × ville  ──────────────────────────── */

export async function buildSolCity(p: { sol: string; city: string }): Promise<PageContent> {
  const { sol, city } = p;
  const s = solFull(sol);
  const n = names(sol);
  const c = cityOf(city)!;
  const cm = await getCity(city);
  if (!cm) throw new Error(`Fiche ville absente: ${city}`);
  const insight = insightOf(sol);
  const path = `/solutions/${sol}-${city}`;
  const where = locative(c.prep, c.name);
  const cp = costParams({ insight, cityFactor: cm.costFactor });
  const est = estimateFromParams(cp, REF_SIZE, 3);
  const nat = estimateFromParams(costParams({ insight }), REF_SIZE, 3);
  const delta = Math.round((cm.costFactor - 1) * 100);
  const fits = (cm.industries || []).filter((h) => (index.siRelevance[sol]?.[h.industry] ?? 0) >= 2).slice(0, 4);

  const blocks: Block[] = [
    {
      type: 'facts',
      title: `${n.Noun} ${where} : repères`,
      rows: [
        ['Budget indicatif (50 à 249 salariés)', eurRange(est.eur)],
        ['Délai de réalisation', weeksRange(est.weeks)],
        [`Niveau de prix ${where} vs moyenne nationale`, delta === 0 ? 'équivalent' : `${delta > 0 ? '+' : '−'}${Math.abs(delta)} %`],
        ['Bassin économique', firstSentence(cm.fabric)],
        ['Modalité de collaboration', firstSentence(cm.collaboration)],
      ],
    },
    { type: 'prose', title: `Le tissu économique ${where} et ce qu'il change pour ${n.un}`, paragraphs: [cm.fabric] },
    { type: 'prose', title: `L'écosystème numérique ${where}`, paragraphs: [cm.digitalEcosystem] },
  ];
  if (fits.length) {
    blocks.push({
      type: 'cards',
      title: `Secteurs ${where} où ${n.un} sur-mesure a du sens`,
      items: fits.map((h) => ({ title: industryOf(h.industry)?.name ?? h.industry, text: h.hook })),
    });
  }
  blocks.push(
    sizeTable({ sol, cityFactor: cm.costFactor, integrations: 3, title: `Budget ${n.dun} ${where}, selon la taille de l'entreprise`, note: `Niveau de prix local appliqué : ${cm.costFactor.toString().replace('.', ',')} × la référence nationale.` }),
    { type: 'list', title: `Sur-mesure ou SaaS : quand le sur-mesure l'emporte`, items: [...pick(insight.whenCustomBeatsSaas, 2, path), ...pick(insight.whenSaasBeatsCustom, 1, path).map((x) => `À l'inverse, un SaaS reste préférable quand ${lcFirstSafe(x)}`)] },
    { type: 'prose', title: `Travailler avec Trinity Studio depuis ${c.name}`, paragraphs: [cm.collaboration] },
    estimatorBlock({ title: `Estimez le budget ${n.dun} ${where}`, sol, cityFactor: cm.costFactor }),
    {
      type: 'faq',
      title: 'Questions fréquentes',
      items: [
        { q: `Combien coûte ${n.un} sur-mesure ${where} ?`, a: `Pour une entreprise de 50 à 249 salariés, ${n.un} sur-mesure ${where} coûte ${eurBetween(est.eur)}, pour ${weeksRange(est.weeks)} de réalisation. Le niveau de prix local (${cm.costFactor.toString().replace('.', ',')} fois la moyenne nationale, dont la référence est ${eurRange(nat.eur)}) explique l'écart ; les intégrations, la conformité et le nombre d'utilisateurs font varier le total.` },
        { q: `Faut-il un prestataire installé ${where} pour ${n.un} ?`, a: cm.collaboration },
        ...asQuestions(pick(insight.questions, 1, path)),
      ],
    },
    {
      type: 'links',
      title: `${n.Noun} : pour aller plus loin`,
      items: [L.pillar(sol), L.cost(sol), L.template(sol), L.city(city), ...industriesForSolution(sol, 2).slice(0, 4).map((i) => L.solIndustry(sol, i.slug))],
    },
    methodBlock([`Le niveau de prix local est un facteur de ${cm.costFactor.toString().replace('.', ',')} appliqué au modèle de chiffrage national. Les repères économiques ${deCity(c.name)} sont volontairement limités à des éléments établis.`]),
  );

  return makePage({
    family: 'sol-city',
    path,
    title: bestTitle(`${n.Noun} sur-mesure ${where} : prix et délais`, `${n.Noun} sur-mesure ${where}`, `${n.Noun} ${where}`, `${n.tiny} sur-mesure ${c.name}`, `${n.tiny} ${c.name}`),
    description: `${n.Noun} sur-mesure ${where} : ${eurRange(est.eur)}, ${weeksRange(est.weeks)}. Niveau de prix local, secteurs concernés et estimateur pour PME et ETI.`,
    h1: `${n.Noun} sur-mesure ${where}`,
    eyebrow: `${s.shortName} · ${c.name}`,
    answer: `${n.Un} sur-mesure ${where} coûte en général ${eurBetween(est.eur)} pour une entreprise de 50 à 249 salariés, pour un délai de ${weeksRange(est.weeks)}. ${firstSentence(cm.fabric)} Le niveau de prix local est ${delta === 0 ? 'proche de la moyenne nationale' : `${Math.abs(delta)} % ${delta > 0 ? 'au-dessus' : 'en dessous'} de la moyenne nationale`}.`,
    breadcrumbs: crumbs(['Solutions', '/solutions'], [s.shortName, `/solutions/${sol}`], [c.name, path]),
    blocks,
    lead: leadCtx('sol-city', { solution: sol, city, size: REF_SIZE, estimate: eurRange(est.eur) }),
    keywords: [`${n.noun} ${c.name}`, `${n.noun} sur-mesure ${where}`, `développeur ${n.noun} ${c.name}`],
    schemas: [serviceSchema({ url: `https://trinitystudio.fr${path}`, name: `${n.Noun} sur-mesure ${where}`, description: firstSentence(cm.fabric), areaServed: c.name, priceRange: eurRange(est.eur) })],
  });
}

/* ─────────────────────────  solution × secteur × ville  ────────────────────── */

export async function buildSolIndustryCity(p: { sol: string; industry: string; city: string }): Promise<PageContent> {
  const { sol, industry, city } = p;
  const s = solFull(sol);
  const n = names(sol);
  const ind = industryOf(industry)!;
  const of = ofIndustry(ind.nameLong);
  const c = cityOf(city)!;
  const [cm, siRaw] = await Promise.all([getCity(city), getSolutionIndustry(sol, industry)]);
  if (!cm) throw new Error(`Fiche ville absente: ${city}`);
  const si = needSI(siRaw, sol, industry);
  const hook = (cm.industries || []).find((h) => h.industry === industry);
  if (!hook) throw new Error(`Aucun ancrage local ${industry} à ${city}`);
  const insight = insightOf(sol);
  const path = `/solutions/${sol}/${industry}-${city}`;
  const where = locative(c.prep, c.name);
  const cp = costParams({ insight, industryBudgetFactor: si.budgetFactor, industryWeeksFactor: si.weeksFactor, cityFactor: cm.costFactor });
  const est = estimateFromParams(cp, REF_SIZE, si.integrations.length);
  // Le bloc solution × secteur est partagé par toutes les villes : on n'en montre qu'une
  // sélection propre à chaque ville (graine = chemin), le reste de la page est local.
  const kpis = pick(si.kpis, 2, path);
  const integ = pick(si.integrations, 3, path);
  const scenario = pick(si.scenarios, 1, `${path}#s`)[0];
  const compliance = pick(si.compliance, 1, `${path}#c`)[0];
  const others = (cm.industries || []).filter((h) => h.industry !== industry).slice(0, 2);
  const siblings = index.cities.filter((x) => x.slug !== city && index.cityIndustry[x.slug]?.[industry]).slice(0, 5);
  const blocks: Block[] = [
    {
      type: 'facts',
      title: `${n.Noun} ${of} ${where} : repères`,
      rows: [
        ['Budget indicatif (50 à 249 salariés)', eurRange(est.eur)],
        ['Délai de réalisation', weeksRange(est.weeks)],
        ['Acteurs locaux du secteur', join(hook.entities)],
        ['Niveau de prix local', `× ${cm.costFactor.toString().replace('.', ',')} vs moyenne nationale`],
        ['Contrainte de conformité à cadrer', compliance],
      ],
    },
    { type: 'prose', title: `${ind.name} ${where} : le contexte local`, paragraphs: [hook.hook] },
    { type: 'prose', title: `Un cas d’usage typique : ${lcName(scenario.title)}`, paragraphs: [scenario.text] },
    { type: 'table', title: `Indicateurs à viser`, head: ['Indicateur', 'Objectif réaliste'], rows: kpis.map((k) => [k.name, k.target]), note: 'Objectifs de cadrage, pas des résultats constatés chez un client.' },
    { type: 'list', title: `Systèmes à connecter en priorité`, items: integ },
    ...(others.length ? ([{ type: 'cards', title: `Autres secteurs implantés ${where}`, items: others.map((h) => ({ title: industryOf(h.industry)?.name ?? h.industry, text: firstSentence(h.hook) })) }] as Block[]) : []),
    { type: 'prose', title: `Compétences et collaboration ${where}`, paragraphs: [pick([cm.talentPool, cm.collaboration], 1, path)[0], `${insight.whenCustomBeatsSaas[0]} ${insight.successMetrics[0]}`] },
    sizeTable({ sol, industryBudget: si.budgetFactor, industryWeeks: si.weeksFactor, cityFactor: cm.costFactor, integrations: si.integrations.length, title: `Budget selon la taille de l'entreprise (${ind.name}, ${c.name})` }),
    estimatorBlock({ title: `Estimez votre projet ${where}`, sol, industry, industryBudget: si.budgetFactor, industryWeeks: si.weeksFactor, cityFactor: cm.costFactor, integrations: si.integrations }),
    {
      type: 'faq',
      title: 'Questions fréquentes',
      items: [
        { q: `Quel budget pour ${n.un} ${of} ${where} ?`, a: `${n.Un} sur-mesure ${of} ${where} coûte ${eurBetween(est.eur)} pour une entreprise de 50 à 249 salariés, pour un délai de ${weeksRange(est.weeks)}. Le niveau de prix local (${cm.costFactor.toString().replace('.', ',')} fois la moyenne nationale) et ${si.integrations.length} intégrations, notamment ${join(integ.slice(0, 2))}, sont pris en compte.` },
        ...asQuestions(pick(si.questions, 1, `${path}#q`)),
      ],
    },
    {
      type: 'links',
      title: 'Pages liées',
      items: [
        { label: `${n.Noun} ${of} : cas d'usage et périmètre`, href: `/solutions/${sol}/${industry}` },
        L.costIndustry(sol, industry),
        { label: `${ind.name} ${where} : panorama`, href: `/secteurs/${industry}/${city}` },
        { label: `${n.Noun} sur-mesure ${where}`, href: `/solutions/${sol}-${city}` },
        ...siblings.map((x) => ({ label: `${n.Noun} ${of} ${locative(x.prep, x.name)}`, href: `/solutions/${sol}/${industry}-${x.slug}` })),
      ],
    },
    methodBlock([`Budget = fourchette de base de la solution × facteur de taille × facteur sectoriel (${si.budgetFactor.toString().replace('.', ',')}) × niveau de prix local (${cm.costFactor.toString().replace('.', ',')}). Les acteurs locaux cités sont des repères de contexte, pas des références clients.`]),
  ];

  return makePage({
    family: 'sol-industry-city',
    path,
    title: bestTitle(`${n.Noun} ${ind.name} ${where} : budget et conformité`, `${n.Noun} ${ind.name} ${where}`, `${n.Noun} ${ind.short} ${where}`, `${s.shortName} ${ind.short} ${c.name}`, `${n.tiny} ${ind.short} ${c.name}`),
    description: `${n.Noun} ${of} ${where} : ${eurRange(est.eur)}, ${weeksRange(est.weeks)}. Contexte local, indicateurs à viser, conformité et intégrations.`,
    h1: `${n.Noun} sur-mesure pour ${ind.nameLong} ${where}`,
    eyebrow: `${s.shortName} · ${ind.name} · ${c.name}`,
    answer: `${firstSentence(hook.hook)} ${n.Un} sur-mesure ${of} ${where} coûte ${eurBetween(est.eur)} pour 50 à 249 salariés, pour un délai de ${weeksRange(est.weeks)} ; contrainte de conformité à cadrer en premier : ${lcFirstSafe(compliance.replace(/\.$/, ''))}.`,
    breadcrumbs: crumbs(['Solutions', '/solutions'], [s.shortName, `/solutions/${sol}`], [ind.name, `/solutions/${sol}/${industry}`], [c.name, path]),
    blocks,
    lead: leadCtx('sol-industry-city', { solution: sol, industry, city, size: REF_SIZE, estimate: eurRange(est.eur) }),
    keywords: [`${n.noun} ${ind.name.toLowerCase()} ${c.name}`, `outil ${ind.name.toLowerCase()} ${c.name}`],
    schemas: [serviceSchema({ url: `https://trinitystudio.fr${path}`, name: `${n.Noun} sur-mesure pour ${ind.nameLong} ${where}`, description: si.headline, areaServed: c.name, priceRange: eurRange(est.eur) })],
  });
}

/* ───────────────────────────────  COÛT  ───────────────────────────────────── */

export async function buildCostSol(p: { sol: string }): Promise<PageContent> {
  const { sol } = p;
  const s = solFull(sol);
  const n = names(sol);
  const insight = insightOf(sol);
  const path = `/cout/${sol}`;
  const t = tcoBlock({ sol, size: REF_SIZE, title: `Coût cumulé sur 5 ans : sur-mesure ou SaaS (${sizeInfo(REF_SIZE).label})`, intro: undefined });
  const cm = insight.costModel;
  const inds = industriesForSolution(sol, 3).slice(0, 8);
  const blocks: Block[] = [
    {
      type: 'facts',
      title: `Prix ${n.dun} sur-mesure : repères`,
      rows: [
        ['Budget d’un projet type', eurRange(cm.baseEur)],
        ['Délai de réalisation', weeksRange(cm.weeks)],
        ['Maintenance annuelle', `${cm.maintenancePct.min} à ${cm.maintenancePct.max} % du budget initial`],
        ['Équipe type', cm.team],
        ['Coût d’une intégration supplémentaire', eurRange(cm.perIntegrationEur)],
      ],
    },
    { type: 'prose', title: `Qu'est-ce qu'${n.un} sur-mesure ?`, paragraphs: [insight.definition] },
    sizeTable({ sol, integrations: 3, title: `Budget ${n.dun} selon la taille de l'entreprise` }),
    { type: 'list', title: 'Ce qui fait varier le prix', items: cm.drivers },
    moduleTable({ sol, size: REF_SIZE, title: 'Où va le budget : répartition par module', intro: `Répartition indicative pour une entreprise de ${sizeInfo(REF_SIZE).label}.` }),
    t.block,
    {
      type: 'compare',
      title: 'Sur-mesure ou SaaS : les critères qui tranchent',
      left: 'Sur-mesure',
      right: 'SaaS du marché',
      rows: [
        { criterion: `Coût cumulé sur 5 ans (${sizeInfo(REF_SIZE).label})`, left: `${eur(t.custom5)} : construction et 5 ans de maintenance`, right: `${t.saas5.map((x) => `${x.label} ${eur(x.value)}`).join(' ; ')} : licences seules. ${crossingSentence(t.crossing, sizeInfo(REF_SIZE).label)}` },
        { criterion: 'Quand c’est le meilleur choix', left: insight.whenCustomBeatsSaas[0], right: insight.whenSaasBeatsCustom[0] },
        { criterion: 'Propriété du code et des données', left: 'Le code source et les données vous appartiennent, hébergement au choix.', right: 'Données hébergées chez l’éditeur, dépendance à sa feuille de route et à ses tarifs.' },
      ],
    },
    { type: 'list', title: 'Le sur-mesure est le bon choix quand…', items: insight.whenCustomBeatsSaas },
    { type: 'list', title: 'Un SaaS du marché est préférable quand…', items: insight.whenSaasBeatsCustom },
    estimatorBlock({ title: `Simulez le budget de votre ${n.noun}`, sol }),
    { type: 'faq', title: 'Questions fréquentes sur le prix', items: asQuestions(insight.questions) },
    {
      type: 'links',
      title: `Le prix selon votre secteur et votre taille`,
      items: [
        ...SIZE_SLUGS.map((z) => ({ label: `Prix pour ${sizeInfo(z).label}`, href: `/cout/${sol}/${z}` })),
        ...inds.map((i) => L.costIndustry(sol, i.slug)),
        L.pillar(sol),
        L.template(sol),
      ],
    },
    methodBlock([`Le budget de base reprend la fourchette publiée par Trinity Studio pour ${n.un} sur-mesure (${eurRange(cm.baseEur)}), modulée par la taille de l’entreprise, le nombre d’intégrations et le secteur. Les prix de licences SaaS sont des ordres de grandeur issus des offres publiques (${insight.saasReferences.map((r) => r.name).join(', ')}), à vérifier auprès de chaque éditeur.`]),
  ];
  const est = estimateFromParams(costParams({ insight }), REF_SIZE, 3);
  return makePage({
    family: 'cost-sol',
    path,
    title: bestTitle(`Prix ${n.dun} sur-mesure en 2026 : ${eurRange(cm.baseEur)}`, `Prix ${n.dun} sur-mesure : ${eurRange(cm.baseEur)}`, `Prix ${n.dun} sur-mesure en 2026`, `Prix ${n.dun} sur-mesure`, `Prix ${n.noun} sur-mesure`),
    description: `Combien coûte ${n.un} sur-mesure ? ${eurRange(cm.baseEur)} pour un projet type. Budget par taille, répartition par module, coût sur 5 ans face au SaaS.`,
    h1: `Combien coûte ${n.un} sur-mesure ?`,
    eyebrow: `Prix · ${s.shortName}`,
    answer: `${n.Un} sur-mesure coûte ${eurBetween(cm.baseEur)} pour un périmètre type, pour un délai de ${weeksRange(cm.weeks)}. Pour une entreprise de 50 à 249 salariés, comptez ${eurRange(est.eur)}. ${crossingSentence(t.crossing, sizeInfo(REF_SIZE).label)}`,
    breadcrumbs: crumbs(['Prix', '/cout'], [s.shortName, path]),
    blocks,
    lead: leadCtx('cost-sol', { solution: sol, size: REF_SIZE, estimate: eurRange(est.eur) }),
    keywords: [`prix ${n.noun} sur-mesure`, `coût ${n.dun}`, `combien coûte ${n.un}`],
    schemas: [serviceSchema({ url: `https://trinitystudio.fr${path}`, name: s.name, description: insight.definition, priceRange: eurRange(cm.baseEur) })],
  });
}

export async function buildCostSize(p: { sol: string; size: string }): Promise<PageContent> {
  const { sol } = p;
  const size = p.size as CompanySize;
  const s = solFull(sol);
  const n = names(sol);
  const insight = insightOf(sol);
  const sz = insight.sizes[size];
  const zi = sizeInfo(size);
  const path = `/cout/${sol}/${size}`;
  const est = estimateFromParams(costParams({ insight }), size, 3);
  const t = tcoBlock({ sol, size, title: `Coût cumulé sur 5 ans pour ${zi.label}` });
  const intRows = [1, 3, 5, 8].map((n) => {
    const e = estimateFromParams(costParams({ insight }), size, n);
    return [`${n} intégration${n > 1 ? 's' : ''}`, eurRange(e.eur), weeksRange(e.weeks)];
  });
  const blocks: Block[] = [
    {
      type: 'facts',
      title: `${n.Noun} pour ${zi.label} : repères`,
      rows: [
        ['Budget estimé', eurRange(est.eur)],
        ['Délai', weeksRange(est.weeks)],
        ['Utilisateurs typiques', sz.users],
        ['Maintenance annuelle', eurRange(est.maintenanceYearEur)],
        ['Facteur de budget vs projet type', `× ${sz.budgetFactor.toString().replace('.', ',')}`],
      ],
    },
    {
      type: 'cards',
      title: `Ce que couvre un projet pour ${zi.label}`,
      items: [
        { title: 'Périmètre réaliste', text: sz.scope },
        { title: 'Déploiement', text: sz.rollout },
        { title: 'Risque n°1', text: sz.risk },
        { title: 'Gouvernance', text: sz.governance },
      ],
    },
    { type: 'table', title: 'Effet du nombre d’intégrations sur le budget', head: ['Intégrations externes', 'Budget', 'Délai'], rows: intRows },
    t.block,
    moduleTable({ sol, size, title: `Répartition du budget par module (${zi.label})` }),
    estimatorBlock({ title: `Ajustez le budget pour ${zi.label}`, sol, size }),
    {
      type: 'faq',
      title: 'Questions fréquentes',
      items: [
        { q: `Quel budget prévoir pour ${n.un} sur-mesure dans une entreprise de ${zi.label} ?`, a: `Pour une entreprise de ${zi.label}, prévoyez ${eurRange(est.eur)} et ${weeksRange(est.weeks)} pour un périmètre standard avec trois intégrations. ${sz.scope}` },
        { q: `Combien coûte la maintenance ${n.dun} pour ${zi.label} ?`, a: `La maintenance ${n.dun} sur-mesure pour ${zi.label} coûte ${eurBetween(est.maintenanceYearEur)} par an, soit ${insight.costModel.maintenancePct.min} à ${insight.costModel.maintenancePct.max} % du budget initial : correctifs, mises à jour de sécurité et évolutions courantes.` },
        ...asQuestions(pick(insight.questions, 3, path)),
      ],
    },
    { type: 'links', title: 'Autres tailles et secteurs', items: [L.cost(sol), ...SIZE_SLUGS.filter((z) => z !== size).map((z) => ({ label: `Prix pour ${sizeInfo(z).label}`, href: `/cout/${sol}/${z}` })), ...industriesForSolution(sol, 3).slice(0, 5).map((i) => L.costIndustry(sol, i.slug)), L.pillar(sol)] },
    methodBlock([`Le facteur de taille (${sz.budgetFactor.toString().replace('.', ',')}) et le nombre d’utilisateurs (${est.users} en milieu de fourchette) sont des hypothèses de cadrage, ajustables dans le simulateur.`]),
  ];
  return makePage({
    family: 'cost-size',
    path,
    title: bestTitle(`${n.Noun} pour ${zi.label} : prix ${eurRange(est.eur)}`, `Prix ${n.dun} pour ${zi.label}`, `${n.Noun} pour ${zi.label} : prix`, `Prix ${n.noun} (${zi.label})`, `Prix ${n.tiny} (${zi.label})`),
    description: `${n.Noun} sur-mesure pour une entreprise de ${zi.label} : ${eurRange(est.eur)}, ${weeksRange(est.weeks)}. Périmètre, déploiement, risques et coût sur 5 ans face au SaaS.`,
    h1: `Prix ${n.dun} sur-mesure pour une entreprise de ${zi.label}`,
    eyebrow: `Prix · ${s.shortName} · ${zi.label}`,
    answer: `Pour une entreprise de ${zi.label}, ${n.un} sur-mesure coûte ${eurBetween(est.eur)}, pour un délai de ${weeksRange(est.weeks)}. ${sz.scope} ${crossingSentence(t.crossing, zi.label)}`,
    breadcrumbs: crumbs(['Prix', '/cout'], [s.shortName, `/cout/${sol}`], [zi.label, path]),
    blocks,
    lead: leadCtx('cost-size', { solution: sol, size, estimate: eurRange(est.eur) }),
    keywords: [`prix ${n.noun} ${zi.label}`, `budget ${n.noun} ${zi.short}`],
    schemas: [serviceSchema({ url: `https://trinitystudio.fr${path}`, name: `${n.Noun} sur-mesure — ${zi.label}`, description: sz.scope, priceRange: eurRange(est.eur) })],
  });
}

export async function buildCostIndustry(p: { sol: string; industry: string }): Promise<PageContent> {
  const { sol, industry } = p;
  const s = solFull(sol);
  const n = names(sol);
  const ind = industryOf(industry)!;
  const of = ofIndustry(ind.nameLong);
  const insight = insightOf(sol);
  const ii = industryInsights[industry];
  const si = needSI(await getSolutionIndustry(sol, industry), sol, industry);
  const path = `/cout/${sol}/${industry}`;
  const cp = costParams({ insight, industryBudgetFactor: si.budgetFactor, industryWeeksFactor: si.weeksFactor });
  const est = estimateFromParams(cp, REF_SIZE, si.integrations.length);
  const blocks: Block[] = [
    {
      type: 'facts',
      title: `Prix ${n.dun} ${of} : repères`,
      rows: [
        ['Budget indicatif (50 à 249 salariés)', eurRange(est.eur)],
        ['Délai', weeksRange(est.weeks)],
        ['Facteur sectoriel', `× ${si.budgetFactor.toString().replace('.', ',')} vs projet type`],
        ['Intégrations typiques', join(si.integrations)],
        ['Maintenance annuelle', eurRange(est.maintenanceYearEur)],
      ],
      note: si.budgetWhy,
    },
    { type: 'prose', title: `Pourquoi le prix diffère dans ${ind.nameLong}`, paragraphs: [si.budgetWhy, ii.budgetContext] },
    sizeTable({ sol, industryBudget: si.budgetFactor, industryWeeks: si.weeksFactor, integrations: si.integrations.length, title: `Budget selon la taille de l’entreprise (${ind.name})` }),
    { type: 'list', title: `Contraintes ${of} qui pèsent sur le budget`, items: si.compliance },
    tcoBlock({ sol, size: REF_SIZE, industryBudget: si.budgetFactor, integrations: si.integrations.length, title: `Coût cumulé sur 5 ans (${ind.name}, ${sizeInfo(REF_SIZE).label})` }).block,
    estimatorBlock({ title: `Simulez le budget ${n.dun} ${of}`, sol, industry, industryBudget: si.budgetFactor, industryWeeks: si.weeksFactor, integrations: si.integrations }),
    { type: 'faq', title: 'Questions fréquentes sur le prix', items: [...asQuestions(si.questions), ...asQuestions(pick(ii.questions, 2, path))] },
    {
      type: 'links',
      title: 'Approfondir',
      items: [
        { label: `${n.Noun} ${of} : cas d’usage et périmètre`, href: `/solutions/${sol}/${industry}` },
        ...SIZE_SLUGS.map((z) => ({ label: `Prix pour ${sizeInfo(z).label} — ${ind.name}`, href: `/cout/${sol}/${industry}/${z}` })),
        L.cost(sol),
        { label: `Cahier des charges : ${n.noun} ${of}`, href: `/cahier-des-charges/${sol}/${industry}` },
      ],
    },
    methodBlock([`Budget = fourchette de base ${n.dun} sur-mesure × facteur de taille × facteur sectoriel de ${si.budgetFactor.toString().replace('.', ',')}. ${ii.budgetContext}`]),
  ];
  return makePage({
    family: 'cost-industry',
    path,
    title: bestTitle(`Prix ${n.dun} ${ind.name} : ${eurRange(est.eur)}`, `Prix ${n.dun} ${of}`, `Prix ${n.dun} (${ind.name})`, `Prix ${n.noun} ${ind.name}`, `Prix ${n.noun} ${ind.short}`, `Prix ${n.tiny} ${ind.short}`),
    description: `Combien coûte ${n.un} ${of} ? ${eurRange(est.eur)} pour 50 à 249 salariés. Facteurs de prix, contraintes sectorielles, coût sur 5 ans.`,
    h1: `Combien coûte ${n.un} sur-mesure ${of} ?`,
    eyebrow: `Prix · ${s.shortName} · ${ind.name}`,
    answer: `${n.Un} sur-mesure ${of} coûte ${eurBetween(est.eur)} pour une entreprise de 50 à 249 salariés, pour un délai de ${weeksRange(est.weeks)}. ${si.budgetWhy}`,
    breadcrumbs: crumbs(['Prix', '/cout'], [s.shortName, `/cout/${sol}`], [ind.name, path]),
    blocks,
    lead: leadCtx('cost-industry', { solution: sol, industry, size: REF_SIZE, estimate: eurRange(est.eur) }),
    keywords: [`prix ${n.noun} ${ind.name.toLowerCase()}`, `coût ${n.dun} ${of}`],
    schemas: [serviceSchema({ url: `https://trinitystudio.fr${path}`, name: `${n.Noun} sur-mesure pour ${ind.nameLong}`, description: si.budgetWhy, priceRange: eurRange(est.eur) })],
  });
}

export async function buildCostIndustrySize(p: { sol: string; industry: string; size: string }): Promise<PageContent> {
  const { sol, industry } = p;
  const size = p.size as CompanySize;
  const s = solFull(sol);
  const n = names(sol);
  const ind = industryOf(industry)!;
  const of = ofIndustry(ind.nameLong);
  const zi = sizeInfo(size);
  const insight = insightOf(sol);
  const sz = insight.sizes[size];
  const si = needSI(await getSolutionIndustry(sol, industry), sol, industry);
  const path = `/cout/${sol}/${industry}/${size}`;
  const cp = costParams({ insight, industryBudgetFactor: si.budgetFactor, industryWeeksFactor: si.weeksFactor });
  const est = estimateFromParams(cp, size, si.integrations.length);
  const t = tcoBlock({ sol, size, industryBudget: si.budgetFactor, integrations: si.integrations.length, title: `Coût cumulé sur 5 ans (${ind.name}, ${zi.label})` });
  // Les 3 pages de taille d'un même couple solution × secteur montrent chacune un scénario,
  // une question et un piège différents (index de la taille), jamais les mêmes.
  const k = Math.max(0, SIZE_SLUGS.indexOf(size));
  const scenario = si.scenarios[k % si.scenarios.length];
  const question = si.questions[k % si.questions.length];
  const pitfall = si.pitfalls[k % si.pitfalls.length];
  const blocks: Block[] = [
    {
      type: 'facts',
      title: `${n.Noun} ${of} pour ${zi.label} : repères`,
      rows: [
        ['Budget estimé', eurRange(est.eur)],
        ['Délai', weeksRange(est.weeks)],
        ['Utilisateurs typiques', sz.users],
        ['Maintenance annuelle', eurRange(est.maintenanceYearEur)],
        ['Intégrations prises en compte', join(si.integrations)],
      ],
      note: si.budgetWhy,
    },
    {
      type: 'cards',
      title: `Périmètre et risque pour ${zi.label}`,
      items: [
        { title: 'Périmètre réaliste', text: sz.scope },
        { title: 'Risque n°1 à cette taille', text: sz.risk },
        { title: `Piège propre au secteur`, text: pitfall },
      ],
    },
    { type: 'prose', title: `Un premier lot typique : ${lcName(scenario.title)}`, paragraphs: [scenario.text] },
    t.block,
    estimatorBlock({ title: `Ajustez le budget (${ind.name}, ${zi.label})`, sol, industry, size, industryBudget: si.budgetFactor, industryWeeks: si.weeksFactor, integrations: si.integrations }),
    {
      type: 'faq',
      title: 'Questions fréquentes',
      items: [
        { q: `Quel budget pour ${n.un} ${of} dans une entreprise de ${zi.label} ?`, a: `${n.Un} sur-mesure ${of} coûte ${eurBetween(est.eur)} pour une entreprise de ${zi.label}, pour un délai de ${weeksRange(est.weeks)}, avec ${si.integrations.length} intégrations (${join(si.integrations.slice(0, 3))}). ${si.budgetWhy}` },
        { q: question.q, a: question.a },
      ],
    },
    {
      type: 'links',
      title: 'Autres configurations',
      items: [
        L.costIndustry(sol, industry),
        ...SIZE_SLUGS.filter((z) => z !== size).map((z) => ({ label: `${ind.name} — ${sizeInfo(z).label}`, href: `/cout/${sol}/${industry}/${z}` })),
        { label: `Prix pour ${zi.label} (tous secteurs)`, href: `/cout/${sol}/${size}` },
        { label: `${n.Noun} ${of} : cas d’usage`, href: `/solutions/${sol}/${industry}` },
      ],
    },
    methodBlock([`${crossingSentence(t.crossing, zi.label)} Facteur de taille : ${sz.budgetFactor.toString().replace('.', ',')} ; facteur sectoriel : ${si.budgetFactor.toString().replace('.', ',')}.`]),
  ];
  return makePage({
    family: 'cost-industry-size',
    path,
    title: bestTitle(`Prix ${n.dun} ${ind.name} (${zi.label})`, `Prix ${n.noun} ${ind.short} (${zi.label})`, `Prix ${s.shortName} ${ind.short} (${zi.label})`, `Prix ${n.tiny} ${ind.short} (${zi.label})`),
    description: `${n.Noun} sur-mesure ${of} pour une entreprise de ${zi.label} : ${eurRange(est.eur)}, ${weeksRange(est.weeks)}. Périmètre, risque, premier lot et coût sur 5 ans face au SaaS.`,
    h1: `Prix ${n.dun} ${of} pour une entreprise de ${zi.label}`,
    eyebrow: `Prix · ${s.shortName} · ${ind.name} · ${zi.label}`,
    answer: `Dans une entreprise de ${zi.label} ${of}, ${n.un} sur-mesure coûte ${eurBetween(est.eur)}, pour un délai de ${weeksRange(est.weeks)}. ${sz.scope} ${crossingSentence(t.crossing, zi.label)}`,
    breadcrumbs: crumbs(['Prix', '/cout'], [s.shortName, `/cout/${sol}`], [ind.name, `/cout/${sol}/${industry}`], [zi.label, path]),
    blocks,
    lead: leadCtx('cost-industry-size', { solution: sol, industry, size, estimate: eurRange(est.eur) }),
    keywords: [`prix ${n.noun} ${ind.name.toLowerCase()} ${zi.short}`, `budget ${n.noun} ${ind.name.toLowerCase()}`],
    schemas: [serviceSchema({ url: `https://trinitystudio.fr${path}`, name: `${n.Noun} sur-mesure pour ${ind.nameLong} — ${zi.label}`, description: sz.scope, priceRange: eurRange(est.eur) })],
  });
}

export async function buildCostCity(p: { sol: string; city: string }): Promise<PageContent> {
  const { sol, city } = p;
  const s = solFull(sol);
  const n = names(sol);
  const c = cityOf(city)!;
  const cm = await getCity(city);
  if (!cm) throw new Error(`Fiche ville absente: ${city}`);
  const insight = insightOf(sol);
  const path = `/cout/${sol}/${city}`;
  const where = locative(c.prep, c.name);
  const est = estimateFromParams(costParams({ insight, cityFactor: cm.costFactor }), REF_SIZE, 3);
  const nat = estimateFromParams(costParams({ insight }), REF_SIZE, 3);
  const delta = Math.round((cm.costFactor - 1) * 100);
  const peers = index.cities.filter((x) => x.slug !== city && x.regionSlug === c.regionSlug && index.costCities.includes(x.slug));
  const peerPool = pick(peers, Math.min(4, peers.length), path);
  const peerRows = (await Promise.all(peerPool.map(async (x) => ({ x, m: await getCity(x.slug) })))).filter((y) => y.m).map((y) => {
    const e = estimateFromParams(costParams({ insight, cityFactor: y.m!.costFactor }), REF_SIZE, 3);
    return [y.x.name, eurRange(e.eur), `× ${y.m!.costFactor.toString().replace('.', ',')}`];
  });
  const hits = (cm.industries || []).filter((h) => (index.siRelevance[sol]?.[h.industry] ?? 0) >= 2).slice(0, 3);
  const blocks: Block[] = [
    {
      type: 'facts',
      title: `Prix ${n.dun} ${where} : repères`,
      rows: [
        ['Budget indicatif ' + where + ' (50 à 249 salariés)', eurRange(est.eur)],
        ['Référence nationale', eurRange(nat.eur)],
        ['Écart local', delta === 0 ? 'équivalent' : `${delta > 0 ? '+' : '−'}${Math.abs(delta)} %`],
        ['Délai', weeksRange(est.weeks)],
      ],
    },
    sizeTable({ sol, cityFactor: cm.costFactor, integrations: 3, title: `Budget selon la taille ${where}` }),
    ...(peerRows.length ? ([{ type: 'table', title: `Comparer avec d'autres villes (${c.region})`, head: ['Ville', 'Budget (50 à 249 salariés)', 'Niveau de prix'], rows: [[c.name, eurRange(est.eur), `× ${cm.costFactor.toString().replace('.', ',')}`], ...peerRows], note: `Référence nationale : ${eurRange(nat.eur)}.` }] as Block[]) : []),
    { type: 'prose', title: `Pourquoi le niveau de prix ${where} diffère de la moyenne`, paragraphs: [cm.talentPool, cm.collaboration] },
    ...(hits.length ? ([{ type: 'cards', title: `Secteurs ${where} où ${n.un} sur-mesure est souvent demandé`, items: hits.map((h) => ({ title: industryOf(h.industry)?.name ?? h.industry, text: `${n.Noun} : ${lcName(insight.successMetrics[1 % insight.successMetrics.length].replace(/\.$/, ''))}.` })) }] as Block[]) : []),
    { type: 'prose', title: `Ce que ${n.un} comprend ${where}`, paragraphs: [`Les modules qui pèsent le plus dans le budget : ${join(insight.buildModules.slice(0, 4).map((m) => lcName(m.name)))}. Une intégration supplémentaire ajoute ${eurRange(insight.costModel.perIntegrationEur)} au chiffrage.`] },
    estimatorBlock({ title: `Simulez le budget ${n.dun} ${where}`, sol, cityFactor: cm.costFactor }),
    {
      type: 'faq',
      title: 'Questions fréquentes',
      items: [
        { q: `Combien coûte ${n.un} sur-mesure ${where} ?`, a: `${n.Un} sur-mesure ${where} coûte ${eurBetween(est.eur)} pour une entreprise de 50 à 249 salariés (référence nationale : ${eurRange(nat.eur)}), pour un délai de ${weeksRange(est.weeks)}. ${delta === 0 ? 'Le niveau de prix local est équivalent à la moyenne.' : `Le niveau de prix local est ${Math.abs(delta)} % ${delta > 0 ? 'au-dessus' : 'en dessous'} de la moyenne nationale.`}` },
        ...asQuestions(pick(insight.questions, 1, path)),
      ],
    },
    { type: 'links', title: 'Pages liées', items: [{ label: `${n.Noun} ${where} : marché local et secteurs`, href: `/solutions/${sol}-${city}` }, L.cost(sol), L.city(city), L.pillar(sol)] },
    methodBlock([`Niveau de prix local : ${cm.costFactor.toString().replace('.', ',')} × la référence nationale, estimé à partir de la densité du marché tech local et du recours à des équipes à distance.`]),
  ];
  return makePage({
    family: 'cost-city',
    path,
    title: bestTitle(`Prix ${n.dun} sur-mesure ${where} : ${eurRange(est.eur)}`, `Prix ${n.dun} sur-mesure ${where}`, `Prix ${n.dun} ${where}`, `Prix ${n.noun} ${c.name}`, `Prix ${n.tiny} ${c.name}`),
    description: `Prix ${n.dun} sur-mesure ${where} : ${eurRange(est.eur)} pour 50 à 249 salariés (${delta >= 0 ? '+' : '−'}${Math.abs(delta)} % par rapport à la moyenne nationale). Budget par taille et simulateur.`,
    h1: `Prix ${n.dun} sur-mesure ${where}`,
    eyebrow: `Prix · ${s.shortName} · ${c.name}`,
    answer: `${n.Un} sur-mesure ${where} coûte ${eurBetween(est.eur)} pour une entreprise de 50 à 249 salariés, soit ${delta === 0 ? 'le niveau de la moyenne nationale' : `${Math.abs(delta)} % ${delta > 0 ? 'de plus' : 'de moins'} que la moyenne nationale`} (${eurRange(nat.eur)}). Délai : ${weeksRange(est.weeks)}.`,
    breadcrumbs: crumbs(['Prix', '/cout'], [s.shortName, `/cout/${sol}`], [c.name, path]),
    blocks,
    lead: leadCtx('cost-city', { solution: sol, city, size: REF_SIZE, estimate: eurRange(est.eur) }),
    keywords: [`prix ${n.noun} ${c.name}`, `coût ${n.dun} ${c.name}`],
    schemas: [serviceSchema({ url: `https://trinitystudio.fr${path}`, name: `${n.Noun} sur-mesure ${where}`, description: cm.collaboration, areaServed: c.name, priceRange: eurRange(est.eur) })],
  });
}

/* ────────────────────────  CAHIER DES CHARGES (modèle)  ────────────────────── */

async function templateBlocks(sol: string, industry?: string) {
  const insight = insightOf(sol);
  const s = solFull(sol);
  const n = names(sol);
  const ind = industry ? industryOf(industry)! : undefined;
  const si = industry ? needSI(await getSolutionIndustry(sol, industry), sol, industry) : undefined;
  const cp = costParams({ insight, industryBudgetFactor: si?.budgetFactor, industryWeeksFactor: si?.weeksFactor });
  const est = estimateFromParams(cp, REF_SIZE, si?.integrations.length ?? 3);
  const modules = insight.buildModules;
  const entities = si?.entities ?? [];
  const integrations = si?.integrations ?? [];
  const compliance = si?.compliance ?? [];
  const steps = [
    { title: 'Contexte et objectifs', text: si ? `Décrire le contexte de l’entreprise dans ${ind!.nameLong} et l’objectif mesurable. Point de départ courant : ${lcName(si.problem.split('. ')[0].replace(/\.$/, ''))}.` : `Décrire la situation actuelle, les irritants et l’objectif mesurable ${n.du}. Exemple d’indicateur : ${lcName(insight.successMetrics[0].replace(/\.$/, ''))}.` },
    { title: 'Utilisateurs et rôles', text: `Lister les profils qui utiliseront l’outil et leurs droits. Pour une PME (50–249 salariés), comptez ${insight.sizes[REF_SIZE].users}. ${insight.sizes[REF_SIZE].governance}` },
    { title: 'Périmètre fonctionnel', text: `Modules à cadrer : ${join(modules.map((m) => m.name.toLowerCase()))}.${entities.length ? ` Objets métier à modéliser : ${join(entities)}.` : ''}` },
    { title: 'Données et intégrations', text: integrations.length ? `Systèmes à connecter : ${join(integrations)}. Précisez pour chacun le sens des flux, la fréquence et le propriétaire de la donnée.` : `Lister les systèmes existants (ERP, annuaire, messagerie) et le sens des flux. Une intégration supplémentaire coûte ${eurRange(insight.costModel.perIntegrationEur)}.` },
    { title: 'Contraintes et conformité', text: compliance.length ? `À intégrer dès le cadrage : ${join(compliance)}.` : `Hébergement, RGPD, sauvegardes, journalisation, accessibilité et niveaux de service attendus.` },
    { title: 'Planning et jalons', text: `Prévoir ${weeksRange(est.weeks)} en sprints, avec une première version utilisable avant la moitié du planning et un point de pilotage hebdomadaire.` },
    { title: 'Budget et modèle contractuel', text: `Budget indicatif : ${eurRange(est.eur)} ; maintenance annuelle : ${eurRange(est.maintenanceYearEur)}. Exigez le code source, la réversibilité et un devis par lot.` },
    { title: 'Critères de sélection du prestataire', text: `Comparer sur : références comparables, qualité du cadrage, transparence du chiffrage, hébergement et sécurité, transfert de compétences. ${insight.whenCustomBeatsSaas[0]}` },
  ];
  return { insight, s, n, ind, si, est, steps, modules };
}

export async function buildTemplate(p: { sol: string; industry?: string }): Promise<PageContent> {
  const { sol, industry } = p;
  const { insight, s, n, ind, si, est, steps, modules } = await templateBlocks(sol, industry);
  const path = industry ? `/cahier-des-charges/${sol}/${industry}` : `/cahier-des-charges/${sol}`;
  const of = ind ? ` ${ofIndustry(ind.nameLong)}` : '';
  /** « d'un CRM B2B du BTP et de la construction » */
  const dunName = `${n.dun}${of}`;
  const blocks: Block[] = [
    {
      type: 'facts',
      title: 'Ce que contient le modèle',
      rows: [
        ['Sections', '8 sections prêtes à adapter'],
        ['Modules cadrés', String(modules.length)],
        ['Budget indicatif', eurRange(est.eur)],
        ['Délai indicatif', weeksRange(est.weeks)],
        ...(si ? ([['Objets métier du secteur', join(si.entities)]] as [string, string][]) : []),
      ],
    },
    { type: 'steps', title: `Les 8 sections du cahier des charges ${dunName}`, steps },
    {
      type: 'specbuilder',
      title: 'Générez votre cahier des charges',
      intro: 'Cochez les modules utiles : le document se construit sous vos yeux, à copier ou à envoyer pour chiffrage.',
      solutionName: s.shortName,
      industryName: ind?.name,
      modules: modules.map((m) => ({ name: m.name, desc: m.desc, days: Math.round((m.days.min + m.days.max) / 2) })),
      entities: si?.entities ?? [],
      integrations: si?.integrations ?? [],
      compliance: si?.compliance ?? [],
      weeks: weeksRange(est.weeks),
      budget: eurRange(est.eur),
    },
    {
      type: 'faq',
      title: 'Questions fréquentes',
      items: [
        { q: `Que doit contenir le cahier des charges ${dunName} ?`, a: `Le cahier des charges ${dunName} compte huit sections : contexte et objectifs, utilisateurs et rôles, périmètre fonctionnel, données et intégrations, contraintes et conformité, planning, budget et contrat, critères de sélection du prestataire. Les modules à cadrer sont ${join(modules.map((m) => lcName(m.name)))}.` },
        ...(si ? asQuestions(pick(si.questions, 2, path)) : asQuestions(pick(insight.questions, 3, path))),
      ],
    },
    { type: 'links', title: 'Pages liées', items: [industry ? L.costIndustry(sol, industry) : L.cost(sol), L.pillar(sol), ...(industry ? [{ label: `${n.Noun}${of} : cas d’usage`, href: `/solutions/${sol}/${industry}` }] : industriesForSolution(sol, 2).slice(0, 5).map((i) => ({ label: `Cahier des charges : ${n.noun} ${ofIndustry(industryOf(i.slug)!.nameLong)}`, href: `/cahier-des-charges/${sol}/${i.slug}` })))] },
    methodBlock([`Modules et efforts issus du modèle de chiffrage Trinity Studio pour ${n.un} sur-mesure. Le document généré est un point de départ à valider avec vos équipes.`]),
  ];
  return makePage({
    family: industry ? 'template-industry' : 'template',
    path,
    title: ind
      ? bestTitle(`Cahier des charges ${n.noun} ${ind.name} : modèle`, `Cahier des charges ${n.noun} (${ind.name})`, `Cahier des charges ${n.noun} ${ind.short}`, `Cahier des charges ${n.tiny} ${ind.short}`)
      : bestTitle(`Cahier des charges ${n.dun} : modèle gratuit`, `Cahier des charges ${n.dun} : modèle`, `Cahier des charges ${n.noun}`),
    description: `Modèle de cahier des charges ${dunName} en 8 sections, avec générateur : modules, intégrations, conformité, budget ${eurRange(est.eur)} et planning.`,
    h1: `Cahier des charges ${dunName} : modèle et générateur`,
    eyebrow: `Modèle · ${s.shortName}${ind ? ` · ${ind.name}` : ''}`,
    answer: `Le cahier des charges ${dunName} tient en 8 sections : contexte, utilisateurs, périmètre, intégrations, conformité, planning, budget et critères de sélection. Ce modèle cadre ${modules.length} modules, un budget indicatif de ${eurRange(est.eur)} et un délai de ${weeksRange(est.weeks)}${si ? `, avec les objets métier ${join(si.entities.slice(0, 3))}` : ''}.`,
    breadcrumbs: crumbs(['Cahiers des charges', '/cahier-des-charges'], [s.shortName, `/cahier-des-charges/${sol}`], ...(industry ? ([[ind!.name, path]] as [string, string][]) : [])),
    blocks,
    lead: leadCtx(industry ? 'template-industry' : 'template', { solution: sol, industry, size: REF_SIZE, estimate: eurRange(est.eur) }),
    keywords: [`cahier des charges ${n.noun}${ind ? ` ${ind.name.toLowerCase()}` : ''}`, `modèle cahier des charges ${n.noun}`],
    schemas: [howToSchema({ url: `https://trinitystudio.fr${path}`, name: `Rédiger le cahier des charges ${dunName}`, steps })],
  });
}

// Utilitaires exportés pour les autres familles
export { firstSentence, solFull, asQuestions, needSI };
