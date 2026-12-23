/**
 * Familles thématiques et locales : expertises (stack × secteur × ville), processus métier,
 * panoramas secteur et ville, pages d'index.
 *
 * Une page locale n'est jamais « un gabarit + un nom de ville » : elle croise un bloc
 * d'expertise / de processus / de secteur écrit à la main avec le bloc de ville écrit à la
 * main, et n'affiche que l'INTERSECTION réelle des deux (secteurs présents dans la ville ET
 * pertinents pour la techno, etc.).
 */
import type { Block, LinkItem, PageContent } from '../pageTypes';
import { bestDesc, bestTitle, crumbs, datasetSchema, makePage, methodBlock, serviceSchema } from '../common';
import { DATASET_CSV, DATASET_JSON, UPDATED_LABEL, cap, eurBetween, eurRange, join, lcFirst, lcName, locative, ofIndustry, pick, weeksRange } from '../format';
import { estimateFromParams, costParams } from '../costModel';
import {
  cityOf, getCity, getExpertise, getProcess, getSolutionIndustry, index, industryInsights, industryOf, regionMarkets, solutionName,
} from '../dataStore';
import { L, REF_SIZE, estimatorBlock, insightOf, leadCtx, names, solutionsForIndustry } from '../shared';
import { expertiseCityAllowed } from '../enumerate.mjs';
import { asQuestions, firstSentence, solFull } from './solution';

const dec = (n: number) => n.toString().replace('.', ',');
const tjm = (r: { min: number; max: number }, f = 1) => eurRange({ min: Math.round((r.min * f) / 10) * 10, max: Math.round((r.max * f) / 10) * 10 });
const tjmBetween = (r: { min: number; max: number }, f = 1) => eurBetween({ min: Math.round((r.min * f) / 10) * 10, max: Math.round((r.max * f) / 10) * 10 });
const topCities = (n: number, filter: (slug: string) => boolean = () => true) => index.cities.filter((c) => filter(c.slug)).slice(0, n);

/* ──────────────────────────────  EXPERTISES  ──────────────────────────────── */

export async function buildExpertise(p: { stack: string }): Promise<PageContent> {
  const e = await getExpertise(p.stack);
  if (!e) throw new Error(`Expertise absente: ${p.stack}`);
  const path = `/expertise/${p.stack}`;
  const blocks: Block[] = [
    { type: 'facts', title: `${e.name} : repères`, rows: [['Profil recherché', e.role], ['TJM freelance', `${tjm(e.pricing.tjmFreelance)} par jour`], ['TJM agence', `${tjm(e.pricing.tjmAgency)} par jour`], ['MVP au forfait', eurRange(e.pricing.mvpFixed)]], note: e.pricing.note },
    { type: 'prose', title: `Qu’est-ce que ${e.name} ?`, paragraphs: [e.definition] },
    { type: 'list', title: `Quand choisir ${e.name} en B2B`, items: e.bestFor },
    { type: 'list', title: `Quand éviter ${e.name}`, items: e.notFor },
    { type: 'list', title: 'Projets B2B typiques', items: e.typicalProjects },
    { type: 'table', title: `Alternatives à ${e.name}`, head: ['Alternative', 'Quand elle est meilleure'], rows: e.alternatives.map((a) => [a.name, a.whenBetter]) },
    { type: 'list', title: 'Pièges de projet', items: e.pitfalls },
    { type: 'faq', title: 'Questions fréquentes', items: asQuestions(e.questions) },
    {
      type: 'links',
      title: `${e.name} : aller plus loin`,
      items: [
        { label: `Tarif ${e.role} en France`, href: `/tarifs-developpeur/${p.stack}` },
        ...e.industryFit.filter((f) => index.solutions.some((x) => (index.siRelevance?.[x.slug]?.[f.industry] ?? 0) >= 2)).map((f) => ({ label: `${e.name} ${ofIndustry(industryOf(f.industry)?.nameLong ?? f.industry)}`, href: `/expertise/${p.stack}/${f.industry}` })),
        ...e.relatedSolutions.map((s) => L.pillar(s)),
        ...topCities(10, (slug) => expertiseCityAllowed(index, slug)).map((c) => ({ label: `${cap(e.role)} ${locative(c.prep, c.name)}`, href: `/expertise/${p.stack}/${c.slug}` })),
      ],
    },
    methodBlock([e.pricing.note]),
  ];
  return makePage({
    family: 'expertise',
    path,
    title: bestTitle(`${e.name} en entreprise : quand le choisir, tarifs`, `${e.name} en entreprise : usages et tarifs`, `${e.name} : usages B2B et tarifs`, `${e.name} en entreprise`),
    description: `${e.name} pour un projet B2B : cas d’usage, limites, alternatives et tarifs (TJM ${tjm(e.pricing.tjmFreelance)} freelance). Guide pour PME et ETI.`,
    h1: `${e.name} : quand le choisir pour un projet B2B`,
    eyebrow: `Expertise · ${e.name}`,
    answer: `${firstSentence(e.definition)} En France, un ${e.role} facture ${tjmBetween(e.pricing.tjmFreelance)} par jour en freelance et ${tjmBetween(e.pricing.tjmAgency)} en agence (estimation 2026).`,
    breadcrumbs: crumbs(['Expertises', '/expertise'], [e.name, path]),
    blocks,
    lead: leadCtx('expertise', { stack: p.stack }),
    keywords: [e.name.toLowerCase(), `développeur ${e.name}`, `${e.name} entreprise`],
  });
}

export async function buildExpertiseIndustry(p: { stack: string; industry: string }): Promise<PageContent> {
  const e = await getExpertise(p.stack);
  if (!e) throw new Error(`Expertise absente: ${p.stack}`);
  const ind = industryOf(p.industry)!;
  const ii = industryInsights[p.industry];
  const fit = e.industryFit.find((f) => f.industry === p.industry);
  if (!fit) throw new Error(`Pas d'usage ${p.stack} × ${p.industry}`);
  const path = `/expertise/${p.stack}/${p.industry}`;
  const sols = solutionsForIndustry(p.industry, 2).filter((x) => e.relatedSolutions.includes(x.slug));
  const sol = (sols[0] ?? solutionsForIndustry(p.industry, 2)[0]).slug;
  const si = await getSolutionIndustry(sol, p.industry);
  const blocks: Block[] = [
    { type: 'facts', title: `${e.name} ${ofIndustry(ind.nameLong)} : repères`, rows: [['Pourquoi cette techno ici', firstSentence(fit.why)], ['TJM freelance', `${tjm(e.pricing.tjmFreelance)} par jour`], ['Projet type', lcName(solutionName(sol))], ['Réglementation structurante', ii.regulation[0]]] },
    { type: 'prose', title: `Pourquoi ${e.name} est utilisé ${ofIndustry(ind.nameLong)}`, paragraphs: [fit.why, ii.buyingProcess] },
    { type: 'list', title: `Projets ${e.name} fréquents ${ofIndustry(ind.nameLong)}`, items: pick(e.typicalProjects, 2, path) },
    { type: 'list', title: 'Déclencheurs de projet en 2026', items: ii.triggers2026 },
    { type: 'list', title: `Pièges de ${e.name} dans ce secteur`, items: [...pick(e.pitfalls, 2, path), ii.buyingMistakes[0]] },
    ...(si ? ([estimatorBlock({ title: `Chiffrez ${names(sol).un} en ${e.name}`, sol, industry: p.industry, industryBudget: si.budgetFactor, industryWeeks: si.weeksFactor, integrations: si.integrations })] as Block[]) : []),
    { type: 'faq', title: 'Questions fréquentes', items: [...asQuestions(pick(e.questions, 2, path)), ...asQuestions(pick(ii.questions, 2, path))] },
    { type: 'links', title: 'Pages liées', items: [{ label: `${e.name} : expertise`, href: `/expertise/${p.stack}` }, { label: `Tarif ${e.role}`, href: `/tarifs-developpeur/${p.stack}` }, L.industry(p.industry), ...sols.slice(0, 3).map((x) => L.solIndustry(x.slug, p.industry))] },
    methodBlock([e.pricing.note]),
  ];
  return makePage({
    family: 'expertise-industry',
    path,
    title: bestTitle(`${e.name} pour ${ind.name} : cas d’usage et tarifs`, `${e.name} pour ${ind.name} : cas d’usage`, `${e.name} ${ind.name}`, `${e.name} ${ofIndustry(ind.nameLong)}`),
    description: `${e.name} ${ofIndustry(ind.nameLong)} : pourquoi ce choix technique, projets fréquents, déclencheurs 2026 et tarifs.`,
    h1: `${e.name} ${ofIndustry(ind.nameLong)} : cas d’usage`,
    eyebrow: `Expertise · ${e.name} · ${ind.name}`,
    answer: `${fit.why} Un ${e.role} facture ${tjmBetween(e.pricing.tjmFreelance)} par jour en freelance et ${tjmBetween(e.pricing.tjmAgency)} en agence (estimation 2026).`,
    breadcrumbs: crumbs(['Expertises', '/expertise'], [e.name, `/expertise/${p.stack}`], [ind.name, path]),
    blocks,
    lead: leadCtx('expertise-industry', { stack: p.stack, industry: p.industry, solution: sol }),
    keywords: [`${e.name.toLowerCase()} ${ind.name.toLowerCase()}`, `développeur ${e.name} ${ind.name.toLowerCase()}`],
  });
}

export async function buildExpertiseCity(p: { stack: string; city: string }): Promise<PageContent> {
  const e = await getExpertise(p.stack);
  const cm = await getCity(p.city);
  if (!e || !cm) throw new Error(`Données absentes: ${p.stack}/${p.city}`);
  const c = cityOf(p.city)!;
  const path = `/expertise/${p.stack}/${p.city}`;
  const where = locative(c.prep, c.name);
  const f = cm.costFactor;
  const delta = Math.round((f - 1) * 100);
  // Intersection réelle : secteurs implantés dans la ville ET où la techno a un usage.
  const hits = (cm.industries || []).map((h) => ({ h, fit: e.industryFit.find((x) => x.industry === h.industry) })).filter((x) => x.fit).slice(0, 3);
  // Villes de la même région pour comparer les TJM (composition propre à chaque page).
  const peers = index.cities.filter((x) => x.slug !== p.city && x.regionSlug === c.regionSlug).slice(0, 5);
  const peerData = (await Promise.all(peers.map(async (x) => ({ x, m: await getCity(x.slug) })))).filter((y) => y.m);
  const peerRows = peerData.map((y) => [y.x.name, `${tjm(e.pricing.tjmFreelance, y.m!.costFactor)} / jour`, `${tjm(e.pricing.tjmAgency, y.m!.costFactor)} / jour`]);
  const mvp = { min: Math.round((e.pricing.mvpFixed.min * f) / 500) * 500, max: Math.round((e.pricing.mvpFixed.max * f) / 500) * 500 };
  const blocks: Block[] = [
    { type: 'facts', title: `${cap(e.role)} ${where} : repères`, rows: [['TJM freelance local', `${tjm(e.pricing.tjmFreelance, f)} par jour`], ['TJM agence local', `${tjm(e.pricing.tjmAgency, f)} par jour`], ['Niveau de prix vs national', delta === 0 ? 'équivalent' : `${delta > 0 ? '+' : '−'}${Math.abs(delta)} %`], ['MVP au forfait (estimation locale)', eurRange(mvp)]] },
    { type: 'prose', title: `Le marché tech ${where}`, paragraphs: [cm.digitalEcosystem] },
    ...(hits.length ? ([{ type: 'cards', title: `Où ${e.name} sert les entreprises ${where}`, items: hits.map((x) => ({ title: industryOf(x.h.industry)?.name ?? x.h.industry, text: `${firstSentence(x.h.hook)} ${x.fit!.why}` })) }] as Block[]) : []),
    { type: 'list', title: `Projets ${e.name} typiques pour une PME ou une ETI`, items: pick(e.typicalProjects, 2, path) },
    ...(peerRows.length ? ([{ type: 'table', title: `TJM ${e.name} : comparaison dans la région ${c.region}`, head: ['Ville', 'Freelance', 'Agence'], rows: [[c.name, `${tjm(e.pricing.tjmFreelance, f)} / jour`, `${tjm(e.pricing.tjmAgency, f)} / jour`], ...peerRows], note: 'Estimations 2026 : TJM national × niveau de prix local.' }] as Block[]) : []),
    { type: 'prose', title: `Recruter un ${e.role} ${where}`, paragraphs: [cm.talentPool, `En freelance : ${lcName(firstSentence(e.hiring.freelance))} En agence : ${lcName(firstSentence(e.hiring.agency))}`] },
    { type: 'prose', title: `Travailler avec Trinity Studio depuis ${c.name}`, paragraphs: [cm.collaboration] },
    { type: 'faq', title: 'Questions fréquentes', items: [{ q: `Combien coûte un ${e.role} ${where} ?`, a: `${cap(where)}, un ${e.role} coûte ${tjmBetween(e.pricing.tjmFreelance, f)} par jour en freelance et ${tjmBetween(e.pricing.tjmAgency, f)} en agence (estimation 2026). Le niveau de prix local est ${delta === 0 ? 'équivalent à' : `${Math.abs(delta)} % ${delta > 0 ? 'au-dessus de' : 'en dessous de'}`} la moyenne nationale ; un MVP au forfait coûte ${eurBetween(mvp)}.` }, ...asQuestions(pick(e.questions, 1, path))] },
    { type: 'links', title: 'Pages liées', items: [{ label: `${e.name} : expertise`, href: `/expertise/${p.stack}` }, { label: `Tarif ${e.role} en France`, href: `/tarifs-developpeur/${p.stack}` }, L.city(p.city), ...e.relatedSolutions.slice(0, 3).map((s) => ({ label: `${names(s).Noun} sur-mesure ${where}`, href: `/solutions/${s}-${p.city}` })), ...peerData.filter((y) => expertiseCityAllowed(index, y.x.slug)).slice(0, 3).map((y) => ({ label: `${cap(e.role)} ${locative(y.x.prep, y.x.name)}`, href: `/expertise/${p.stack}/${y.x.slug}` }))] },
    methodBlock([`TJM local = TJM national × ${dec(f)} (niveau de prix estimé du territoire). ${e.pricing.note}`]),
  ];
  return makePage({
    family: 'expertise-city',
    path,
    title: bestTitle(`${cap(e.role)} ${where} : tarifs 2026`, `${cap(e.role)} ${where}`, `${e.name} ${where} : tarifs`, `${e.name} ${c.name}`),
    description: `${cap(e.role)} ${where} : TJM ${tjm(e.pricing.tjmFreelance, f)} en freelance, ${tjm(e.pricing.tjmAgency, f)} en agence. Marché tech local, projets typiques, comparaison régionale.`,
    h1: `${cap(e.role)} ${where} : tarifs et marché`,
    eyebrow: `Expertise · ${e.name} · ${c.name}`,
    answer: `${cap(where)}, un ${e.role} facture ${tjmBetween(e.pricing.tjmFreelance, f)} par jour en freelance et ${tjmBetween(e.pricing.tjmAgency, f)} en agence (estimation 2026, ${delta === 0 ? 'niveau national' : `${Math.abs(delta)} % ${delta > 0 ? 'au-dessus' : 'en dessous'} de la moyenne`}). ${firstSentence(cm.talentPool)}`,
    breadcrumbs: crumbs(['Expertises', '/expertise'], [e.name, `/expertise/${p.stack}`], [c.name, path]),
    blocks,
    lead: leadCtx('expertise-city', { stack: p.stack, city: p.city }),
    keywords: [`${e.role} ${c.name}`, `développeur ${e.name} ${c.name}`, `agence ${e.name} ${c.name}`],
    schemas: [serviceSchema({ url: `https://trinitystudio.fr${path}`, name: `${cap(e.role)} ${where}`, description: cm.collaboration, areaServed: c.name })],
  });
}

/* ───────────────────────────────  PROCESSUS  ─────────────────────────────── */

export async function buildProcess(p: { proc: string }): Promise<PageContent> {
  const pr = await getProcess(p.proc);
  if (!pr) throw new Error(`Processus absent: ${p.proc}`);
  const s = solFull(pr.solution);
  const insight = insightOf(pr.solution);
  const path = `/processus/${p.proc}`;
  const est = estimateFromParams(costParams({ insight }), REF_SIZE, 3);
  const blocks: Block[] = [
    { type: 'facts', title: `${pr.name} : repères`, rows: [['Solution qui le porte', s.shortName], ['Objets métier', join(pr.dataModel)], ['Outils remplacés', join(pr.legacyTools)], ['Budget d’un projet type (50–249 salariés)', eurRange(est.eur)]] },
    { type: 'steps', title: 'Comment le processus se déroule aujourd’hui', steps: pr.steps },
    { type: 'list', title: 'Ce qui coûte du temps avec des outils inadaptés', items: pr.painToday },
    { type: 'table', title: 'Indicateurs à viser', head: ['Indicateur', 'Objectif réaliste'], rows: pr.kpis.map((k) => [k.name, k.target]), note: 'Objectifs de cadrage, pas des résultats constatés chez un client.' },
    { type: 'prose', title: 'Ce qu’il faut construire dans un premier lot', paragraphs: [pr.buildNotes] },
    { type: 'faq', title: 'Questions fréquentes', items: asQuestions(pr.questions) },
    { type: 'links', title: `${pr.name} par secteur`, items: [...pr.industries.map((x) => ({ label: `${pr.name} ${ofIndustry(industryOf(x.industry)?.nameLong ?? x.industry)}`, href: `/processus/${p.proc}/${x.industry}` })), L.pillar(pr.solution), L.cost(pr.solution), ...pr.altSolutions.map((a) => L.pillar(a))] },
    methodBlock([`Le budget indicatif provient du modèle de chiffrage ${names(pr.solution).dun} sur-mesure (${eurRange(insight.costModel.baseEur)} pour un projet type).`]),
  ];
  return makePage({
    family: 'process',
    path,
    title: bestTitle(`${pr.name} : outil sur-mesure`, pr.name),
    description: `${pr.name} : déroulement, coûts cachés des outils inadaptés, indicateurs à viser et périmètre d’un outil sur-mesure. Budget ${eurRange(est.eur)}.`,
    h1: `${pr.name} : quand un outil sur-mesure devient utile`,
    eyebrow: `Processus · ${pr.name}`,
    answer: `${pr.definition} ${names(pr.solution).Un} sur-mesure qui porte ce processus coûte ${eurBetween(est.eur)} pour une entreprise de 50 à 249 salariés.`,
    breadcrumbs: crumbs(['Processus métier', '/processus'], [pr.name, path]),
    blocks,
    lead: leadCtx('process', { solution: pr.solution, size: REF_SIZE, estimate: eurRange(est.eur) }),
    keywords: [pr.name.toLowerCase(), `outil ${pr.name.toLowerCase()}`, `${pr.name.toLowerCase()} sur-mesure`],
  });
}

export async function buildProcessIndustry(p: { proc: string; industry: string }): Promise<PageContent> {
  const pr = await getProcess(p.proc);
  if (!pr) throw new Error(`Processus absent: ${p.proc}`);
  const ind = industryOf(p.industry)!;
  const ii = industryInsights[p.industry];
  const twist = pr.industries.find((x) => x.industry === p.industry);
  if (!twist) throw new Error(`Processus × secteur absent: ${p.proc}/${p.industry}`);
  const s = solFull(pr.solution);
  const insight = insightOf(pr.solution);
  const si = await getSolutionIndustry(pr.solution, p.industry);
  const path = `/processus/${p.proc}/${p.industry}`;
  const est = estimateFromParams(costParams({ insight, industryBudgetFactor: si?.budgetFactor, industryWeeksFactor: si?.weeksFactor }), REF_SIZE, si?.integrations.length ?? 3);
  const blocks: Block[] = [
    { type: 'facts', title: `${pr.name} ${ofIndustry(ind.nameLong)} : repères`, rows: [['Spécificité du secteur', firstSentence(twist.twist)], ['Objets métier', join(pr.dataModel)], ['Budget indicatif (50–249 salariés)', eurRange(est.eur)], ['Délai', weeksRange(est.weeks)]] },
    { type: 'prose', title: `${pr.name} ${ofIndustry(ind.nameLong)} : ce qui change`, paragraphs: [twist.twist, ii.buyingProcess] },
    { type: 'steps', title: 'Déroulement du processus', steps: pr.steps },
    { type: 'list', title: 'Ce qui coûte du temps aujourd’hui', items: pr.painToday },
    { type: 'list', title: `Contraintes ${ofIndustry(ind.nameLong)} à intégrer`, items: si?.compliance ?? ii.regulation.slice(0, 3) },
    { type: 'prose', title: 'Premier lot à construire', paragraphs: [pr.buildNotes] },
    ...(si ? ([estimatorBlock({ title: `Chiffrez ce projet ${ofIndustry(ind.nameLong)}`, sol: pr.solution, industry: p.industry, industryBudget: si.budgetFactor, industryWeeks: si.weeksFactor, integrations: si.integrations })] as Block[]) : []),
    { type: 'faq', title: 'Questions fréquentes', items: [...asQuestions(pr.questions.slice(0, 2)), ...asQuestions(pick(ii.questions, 2, path))] },
    { type: 'links', title: 'Pages liées', items: [{ label: `${pr.name} (tous secteurs)`, href: `/processus/${p.proc}` }, ...(si ? [{ label: `${names(pr.solution).Noun} ${ofIndustry(ind.nameLong)} : cas d’usage`, href: `/solutions/${pr.solution}/${p.industry}` }, L.costIndustry(pr.solution, p.industry)] : [L.pillar(pr.solution)]), L.industry(p.industry)] },
    methodBlock([`Budget : modèle de chiffrage ${names(pr.solution).dun} sur-mesure${si ? `, facteur sectoriel ${dec(si.budgetFactor)}` : ''}.`]),
  ];
  return makePage({
    family: 'process-industry',
    path,
    title: bestTitle(`${pr.name} (${ind.name}) : outil sur-mesure`, `${pr.name} : ${ind.name}`, `${pr.name} ${ofIndustry(ind.nameLong)}`, pr.name),
    description: `${pr.name} ${ofIndustry(ind.nameLong)} : spécificités, contraintes, périmètre d’un outil sur-mesure et budget ${eurRange(est.eur)}.`,
    h1: `${pr.name} ${ofIndustry(ind.nameLong)} : outil sur-mesure`,
    eyebrow: `Processus · ${pr.name} · ${ind.name}`,
    answer: `${twist.twist} Un outil sur-mesure pour ce processus coûte ${eurBetween(est.eur)} pour une entreprise de 50 à 249 salariés, pour un délai de ${weeksRange(est.weeks)}.`,
    breadcrumbs: crumbs(['Processus métier', '/processus'], [pr.name, `/processus/${p.proc}`], [ind.name, path]),
    blocks,
    lead: leadCtx('process-industry', { solution: pr.solution, industry: p.industry, size: REF_SIZE, estimate: eurRange(est.eur) }),
    keywords: [`${pr.name.toLowerCase()} ${ind.name.toLowerCase()}`, `outil ${pr.name.toLowerCase()} ${ind.name.toLowerCase()}`],
  });
}

/* ───────────────────────────  SECTEURS ET VILLES  ─────────────────────────── */

export async function buildIndustry(p: { industry: string }): Promise<PageContent> {
  const ind = industryOf(p.industry)!;
  const ii = industryInsights[p.industry];
  const path = `/secteurs/${p.industry}`;
  const sols = solutionsForIndustry(p.industry, 2);
  const heads = await Promise.all(sols.slice(0, 8).map(async (x) => ({ x, si: await getSolutionIndustry(x.slug, p.industry) })));
  const procs = index.processes.filter((x) => x.industries.includes(p.industry)).slice(0, 10);
  const cities = topCities(12, (c) => !!index.cityIndustry[c]?.[p.industry]);
  const blocks: Block[] = [
    { type: 'prose', title: `Le paysage applicatif ${ofIndustry(ind.nameLong)}`, paragraphs: [ii.landscape] },
    { type: 'prose', title: 'Qui décide, et comment on achète', paragraphs: [ii.buyingProcess, ii.budgetContext] },
    { type: 'list', title: 'Réglementation structurante', items: ii.regulation },
    { type: 'list', title: 'Ce qui déclenche les projets en 2026', items: ii.triggers2026 },
    { type: 'list', title: 'Erreurs d’achat classiques', items: ii.buyingMistakes },
    ...(heads.some((h) => h.si) ? ([{ type: 'cards', title: `Les outils sur-mesure les plus demandés ${ofIndustry(ind.nameLong)}`, items: heads.filter((h) => h.si).map((h) => ({ title: solutionName(h.x.slug), text: h.si!.headline })) }] as Block[]) : []),
    { type: 'faq', title: 'Questions fréquentes', items: asQuestions(ii.questions) },
    { type: 'links', title: 'Solutions, processus et territoires', items: [...sols.map((x) => L.solIndustry(x.slug, p.industry)), ...procs.map((x) => ({ label: `Processus : ${x.name}`, href: `/processus/${x.slug}/${p.industry}` })), ...cities.map((c) => ({ label: `${ind.name} ${locative(c.prep, c.name)}`, href: `/secteurs/${p.industry}/${c.slug}` }))] },
    methodBlock([`Synthèse rédigée par Trinity Studio à partir de la réglementation publique et de l’expérience de cadrage de projets d’application web. Les budgets sont des estimations indicatives.`]),
  ];
  return makePage({
    family: 'industry',
    path,
    title: bestTitle(`Outil sur-mesure ${ind.name} : guide d’achat 2026`, `Outil sur-mesure ${ind.name} : guide d’achat`, `Outil sur-mesure ${ind.name}`, `Outils ${ind.name}`),
    description: `Outils sur-mesure pour ${ind.nameLong} : paysage, décideurs, réglementation, déclencheurs 2026 et projets les plus demandés.`,
    h1: `Outils sur-mesure pour ${ind.nameLong}`,
    eyebrow: `Secteur · ${ind.name}`,
    answer: `${firstSentence(ii.landscape)} ${firstSentence(ii.buyingProcess)}`,
    breadcrumbs: crumbs(['Secteurs', '/secteurs'], [ind.name, path]),
    blocks,
    lead: leadCtx('industry', { industry: p.industry }),
    keywords: [`outil ${ind.name.toLowerCase()} sur-mesure`, `développement d’applications web ${ind.name.toLowerCase()}`],
  });
}

export async function buildIndustryCity(p: { industry: string; city: string }): Promise<PageContent> {
  const ind = industryOf(p.industry)!;
  const ii = industryInsights[p.industry];
  const c = cityOf(p.city)!;
  const cm = await getCity(p.city);
  const hook = cm?.industries.find((h) => h.industry === p.industry);
  if (!cm || !hook) throw new Error(`Ancrage absent: ${p.industry}/${p.city}`);
  const path = `/secteurs/${p.industry}/${p.city}`;
  const where = locative(c.prep, c.name);
  const of = ofIndustry(ind.nameLong);
  const sols = solutionsForIndustry(p.industry, 2).slice(0, 6);
  // Budgets locaux calculés : facteur sectoriel (bloc solution × secteur) × niveau de prix de la ville.
  const budgets = await Promise.all(sols.slice(0, 5).map(async (x) => {
    const si = await getSolutionIndustry(x.slug, p.industry);
    const est = estimateFromParams(costParams({ insight: insightOf(x.slug), industryBudgetFactor: si?.budgetFactor, industryWeeksFactor: si?.weeksFactor, cityFactor: cm.costFactor }), REF_SIZE, si?.integrations.length ?? 3);
    return { x, si, est };
  }));
  const span = budgets.length ? { min: Math.min(...budgets.map((b) => b.est.eur.min)), max: Math.max(...budgets.map((b) => b.est.eur.max)) } : null;
  const others = cm.industries.filter((h) => h.industry !== p.industry);
  const blocks: Block[] = [
    { type: 'facts', title: `${ind.name} ${where} : repères`, rows: [['Poids du secteur localement', hook.strength === 'forte' ? 'secteur emblématique du territoire' : 'présence significative'], ['Acteurs locaux', join(hook.entities)], ['Employeurs majeurs de la ville', join(cm.employers.slice(0, 3).map((x) => x.name))], ['Niveau de prix des prestations tech', `× ${dec(cm.costFactor)} vs moyenne nationale`]] },
    { type: 'prose', title: `${ind.name} ${where} : le contexte`, paragraphs: [hook.hook, cm.fabric] },
    ...(budgets.length ? ([{ type: 'table', title: `Budgets indicatifs ${where} (${ind.name}, 50 à 249 salariés)`, head: ['Outil sur-mesure', 'Budget local', 'Délai'], rows: budgets.map((b) => [names(b.x.slug).Noun, eurRange(b.est.eur), weeksRange(b.est.weeks)]), note: `Modèle de chiffrage Trinity Studio × facteur sectoriel × niveau de prix local (${dec(cm.costFactor)}).` }] as Block[]) : []),
    ...(budgets.some((b) => b.si) ? ([{ type: 'cards', title: `Projets typiques ${of}`, items: budgets.filter((b) => b.si).slice(0, 3).map((b) => ({ title: names(b.x.slug).Noun, text: b.si!.headline })) }] as Block[]) : []),
    ...(others.length ? ([{ type: 'cards', title: `Autres secteurs implantés ${where}`, items: others.slice(0, 3).map((h) => ({ title: industryOf(h.industry)?.name ?? h.industry, text: firstSentence(h.hook) })) }] as Block[]) : []),
    { type: 'prose', title: `Compétences disponibles ${where}`, paragraphs: [cm.talentPool] },
    { type: 'faq', title: 'Questions fréquentes', items: [
      ...(span ? [{ q: `Quel budget pour un outil sur-mesure ${of} ${where} ?`, a: `${cap(where)}, un outil sur-mesure ${of} coûte en général ${eurBetween(span)} pour une entreprise de 50 à 249 salariés, selon le projet : ${join(budgets.slice(0, 3).map((b) => `${names(b.x.slug).noun} ${eurRange(b.est.eur)}`))}.` }] : []),
      ...asQuestions(pick(ii.questions, 1, path)),
    ] },
    { type: 'links', title: 'Pages liées', items: [{ label: `${ind.name} : guide d’achat`, href: `/secteurs/${p.industry}` }, L.city(p.city), ...sols.map((x) => ({ label: `${names(x.slug).Noun} ${of} ${where}`, href: `/solutions/${x.slug}/${p.industry}-${p.city}` })), ...others.slice(0, 3).map((h) => ({ label: `${industryOf(h.industry)?.name} ${where}`, href: `/secteurs/${h.industry}/${p.city}` }))] },
    methodBlock([`Les acteurs cités sont des repères de contexte local, pas des références clients. Budgets : estimations indicatives Trinity Studio (septembre 2026).`]),
  ];
  return makePage({
    family: 'industry-city',
    path,
    title: bestTitle(`Outil sur-mesure ${ind.name} ${where}`, `Outil ${ind.name} ${where}`, `Outils ${of} ${where}`, `${ind.name} ${c.name} : outils`),
    description: bestDesc(`${ind.name} ${where} : acteurs locaux, budgets indicatifs des outils sur-mesure et projets typiques pour les PME et ETI du secteur.`, `${ind.name} ${where} : acteurs locaux, budgets indicatifs des outils sur-mesure et projets typiques pour les PME et ETI.`, `${ind.short} ${where} : acteurs locaux, budgets indicatifs des outils sur-mesure et projets typiques.`),
    h1: `Outils sur-mesure pour ${ind.nameLong} ${where}`,
    eyebrow: `Secteur · ${ind.name} · ${c.name}`,
    answer: `${hook.hook}${span ? ` Un outil sur-mesure ${of} y coûte en général ${eurBetween(span)} pour une entreprise de 50 à 249 salariés.` : ''}`,
    breadcrumbs: crumbs(['Secteurs', '/secteurs'], [ind.name, `/secteurs/${p.industry}`], [c.name, path]),
    blocks,
    lead: leadCtx('industry-city', { industry: p.industry, city: p.city }),
    keywords: [`outil ${ind.name.toLowerCase()} ${c.name}`, `développement d’applications web ${c.name}`],
  });
}

export async function buildCity(p: { city: string }): Promise<PageContent> {
  const c = cityOf(p.city)!;
  const cm = await getCity(p.city);
  if (!cm) throw new Error(`Fiche ville absente: ${p.city}`);
  const path = `/ville/${p.city}`;
  const where = locative(c.prep, c.name);
  const rm = regionMarkets[c.regionSlug];
  const hooks = cm.industries || [];
  const blocks: Block[] = [
    { type: 'facts', title: `${c.name} : repères`, rows: [['Région', c.region], ['Niveau de prix des prestations tech', `× ${dec(cm.costFactor)} vs moyenne nationale`], ['Employeurs et sites majeurs', join(cm.employers.slice(0, 4).map((x) => x.name))], ['Secteurs avec ancrage local', String(hooks.length)]] },
    { type: 'prose', title: `L’écosystème numérique ${where}`, paragraphs: [cm.digitalEcosystem] },
    { type: 'prose', title: 'Tissu économique et vivier de talents', paragraphs: [cm.fabric, cm.talentPool] },
    ...(hooks.length ? ([{ type: 'cards', title: `Secteurs implantés ${where}`, items: hooks.map((h) => ({ title: industryOf(h.industry)?.name ?? h.industry, text: h.hook })) }] as Block[]) : []),
    { type: 'prose', title: `Travailler avec Trinity Studio depuis ${c.name}`, paragraphs: [cm.collaboration] },
    { type: 'links', title: `Développement sur-mesure ${where}`, items: [...index.solutions.slice(0, 12).map((s) => ({ label: `${names(s.slug).Noun} sur-mesure ${where}`, href: `/solutions/${s.slug}-${p.city}` })), ...hooks.map((h) => ({ label: `${industryOf(h.industry)?.name} ${where}`, href: `/secteurs/${h.industry}/${p.city}` })), ...(expertiseCityAllowed(index, p.city) ? index.expertises.slice(0, 8).map((x) => ({ label: `${x.name} ${where}`, href: `/expertise/${x.slug}/${p.city}` })) : [])] },
    methodBlock([`Repères locaux limités à des éléments établis ; le niveau de prix est un facteur estimé (${dec(cm.costFactor)}) appliqué au modèle de chiffrage.${rm ? ` Contexte régional : ${rm.name}.` : ''}`]),
  ];
  return makePage({
    family: 'city',
    path,
    title: bestTitle(`Développement d’applications web sur-mesure ${where}`, `Outil sur-mesure ${where} : développement`, `Outil sur-mesure ${where}`, `Développement d’applications web ${c.name}`),
    description: `Développement d’applications web sur-mesure ${where} : écosystème local, secteurs, niveau de prix et modalités de collaboration pour PME et ETI.`,
    h1: `Développement d’applications web sur-mesure ${where}`,
    eyebrow: `Territoire · ${c.name}`,
    answer: `${firstSentence(cm.digitalEcosystem)} ${firstSentence(cm.fabric)} Le niveau de prix des prestations tech y est de ${dec(cm.costFactor)} fois la moyenne nationale.`,
    breadcrumbs: crumbs(['Territoires', '/ville'], [c.name, path]),
    blocks,
    lead: leadCtx('city', { city: p.city }),
    keywords: [`développement d’applications web ${c.name}`, `agence développement sur-mesure ${c.name}`, `outil sur-mesure ${c.name}`],
    schemas: [serviceSchema({ url: `https://trinitystudio.fr${path}`, name: `Développement d’applications web sur-mesure ${where}`, description: cm.collaboration, areaServed: c.name })],
  });
}

/* ─────────────────────────────  PAGES D'INDEX  ────────────────────────────── */

type Hub = { title: string; h1: string; eyebrow: string; answer: string; description: string; sections: { title: string; items: LinkItem[] }[] };

function hubDef(hub: string): Hub | null {
  const sols = index.solutions;
  switch (hub) {
    case 'cout':
      return { title: 'Prix d’un outil sur-mesure', h1: 'Combien coûte un outil sur-mesure ?', eyebrow: 'Prix', description: 'Prix des outils sur-mesure par solution, taille d’entreprise et secteur : budgets, délais, TCO sur 5 ans face au SaaS.', answer: 'Un outil sur-mesure coûte de 5 000 € à 20 000 € selon la solution, la taille de l’entreprise, les intégrations et le secteur. Chaque page détaille le budget, le délai, la répartition par module et le coût sur 5 ans comparé au SaaS.', sections: [{ title: 'Prix par solution', items: sols.map((s) => L.cost(s.slug)) }] };
    case 'alternative':
      return { title: 'Alternatives aux outils du marché', h1: 'Alternatives aux outils du marché : sur-mesure ou autre outil ?', eyebrow: 'Alternatives', description: 'Comparatifs chiffrés : quand quitter un outil du marché pour du sur-mesure, coût sur 5 ans et migration.', answer: 'Quitter un outil du marché pour du sur-mesure se justifie quand la licence par utilisateur, la rigidité des process ou la dépendance à l’éditeur coûtent plus que le projet. Chaque page compare le coût cumulé sur 5 ans et détaille la migration.', sections: [{ title: 'Tous les comparatifs', items: index.competitors.map((c) => ({ label: `Alternative à ${c.name}`, href: `/alternative/${c.slug}` })) }] };
    case 'integrations':
      return { title: 'Intégrations entre outils métier', h1: 'Intégrer vos outils métier : API, coût et pièges', eyebrow: 'Intégrations', description: 'Connecter ERP, CRM, comptabilité, e-commerce, paie : capacités d’API réelles, flux à synchroniser, effort et pièges.', answer: 'Connecter deux outils métier demande en général 10 à 60 jours-homme selon les API disponibles et la qualité des données. Chaque page détaille les flux, les limites réelles des interfaces et le coût.', sections: [{ title: 'Par outil', items: index.tools.map((t) => ({ label: t.name, href: `/integrations/${t.slug}` })) }] };
    case 'migration':
      return { title: 'Migrer vers du sur-mesure', h1: 'Migrer un outil vieillissant vers du sur-mesure', eyebrow: 'Migration', description: 'Quitter Excel, un outil vieillissant ou un SaaS limité : signes, méthode en 5 étapes, durée et budget de migration.', answer: 'Une migration vers un outil sur-mesure prend en général 4 à 24 semaines selon l’état des données existantes. Chaque page décrit les signes à repérer, la méthode sans rupture d’activité et le budget.', sections: [{ title: 'Situations de départ', items: index.legacy.map((l) => ({ label: `Migrer ${l.name}`, href: `/migration/${l.slug}` })) }] };
    case 'conformite':
      return { title: 'Conformité et outils métier', h1: 'Réglementation : ce que vos outils doivent respecter', eyebrow: 'Conformité', description: 'RGPD, NIS2, HDS, DORA, facturation électronique, AI Act : exigences concrètes pour un outil métier, par secteur.', answer: 'Un outil métier doit respecter les textes qui s’appliquent à son secteur : RGPD pour tous, HDS pour la santé, DORA pour la finance, NIS2 pour les entités essentielles. Chaque page traduit la réglementation en exigences techniques.', sections: [{ title: 'Réglementations', items: index.regulations.map((r) => ({ label: r.name, href: `/conformite/${r.slug}` })) }] };
    case 'glossaire': {
      const cats = [...new Set(index.glossary.map((g) => g.category))].sort();
      return { title: 'Glossaire de l’outil sur-mesure', h1: 'Glossaire : le vocabulaire de l’outil d’entreprise', eyebrow: 'Glossaire', description: 'Définitions claires des termes du développement d’applications web B2B : architecture, données, sécurité, intégration, achat.', answer: `Ce glossaire définit ${index.glossary.length} termes de l’outil d’entreprise (architecture, données, sécurité, cloud, intégration, gestion de projet, IA). Chaque définition tient en quelques lignes et s’accompagne d’un exemple et d’une erreur fréquente.`, sections: cats.map((c) => ({ title: cap(c), items: index.glossary.filter((g) => g.category === c).map((g) => ({ label: g.term, href: `/glossaire/${g.slug}` })) })) };
    }
    case 'tarifs-developpeur':
      return { title: 'Tarifs des développeurs', h1: 'Tarifs des développeurs en France : TJM 2026', eyebrow: 'Tarifs', description: 'TJM freelance et agence par technologie et par région : React, Node.js, Python, Odoo, IA, cloud et plus.', answer: 'Le TJM d’un développeur en France varie de 350 à 1 000 € par jour selon la technologie, la séniorité, le statut (freelance ou agence) et la région. Chaque page donne les fourchettes 2026 et la répartition régionale.', sections: [{ title: 'Par technologie', items: index.expertises.map((e) => ({ label: `Tarif ${e.name}`, href: `/tarifs-developpeur/${e.slug}` })) }] };
    case 'cahier-des-charges':
      return { title: 'Modèles de cahier des charges', h1: 'Modèles de cahier des charges pour vos projets d’application web', eyebrow: 'Modèles', description: 'Modèles de cahier des charges par solution et par secteur, avec générateur : modules, intégrations, conformité, budget.', answer: 'Un bon cahier des charges outil tient en 8 sections et cadre modules, intégrations, conformité, planning et budget. Choisissez votre solution pour obtenir un modèle prêt à adapter, avec un générateur.', sections: [{ title: 'Par solution', items: sols.map((s) => L.template(s.slug)) }] };
    case 'expertise':
      return { title: 'Expertises techniques', h1: 'Expertises techniques : quelle technologie pour quel projet ?', eyebrow: 'Expertises', description: 'React, Node.js, Python, Odoo, IA, cloud… : quand choisir chaque technologie pour un projet B2B, tarifs et alternatives.', answer: 'Le choix technologique dépend du projet plus que de la mode : mobile, back-office, ERP, data ou automatisation n’appellent pas les mêmes outils. Chaque page indique quand choisir une technologie, quand l’éviter et ce qu’elle coûte.', sections: [{ title: 'Technologies', items: index.expertises.map((e) => ({ label: e.name, href: `/expertise/${e.slug}` })) }] };
    case 'processus':
      return { title: 'Processus métier', h1: 'Processus métier : quand un outil sur-mesure devient utile', eyebrow: 'Processus', description: 'Devis, tournées, non-conformités, congés, SAV… : déroulement, coûts cachés et périmètre d’un outil sur-mesure.', answer: 'Un processus métier justifie un outil sur-mesure quand il mobilise plusieurs outils, des saisies en double ou des règles propres à l’entreprise. Chaque page décrit le processus, ses coûts cachés et les indicateurs à viser.', sections: [{ title: 'Tous les processus', items: index.processes.map((x) => ({ label: x.name, href: `/processus/${x.slug}` })) }] };
    case 'secteurs':
      return { title: 'Outils par secteur', h1: 'Outils sur-mesure par secteur d’activité', eyebrow: 'Secteurs', description: 'Industrie, logistique, santé, BTP, finance… : paysage applicatif, réglementation et projets les plus demandés par secteur.', answer: 'Chaque secteur a ses outils, ses obligations et ses déclencheurs de projet. Ces pages résument le paysage applicatif, la réglementation et les outils sur-mesure les plus demandés dans chaque secteur.', sections: [{ title: 'Secteurs', items: index.industries.map((i) => L.industry(i.slug)) }] };
    case 'ville':
      return { title: 'Territoires', h1: 'Développement d’applications web sur-mesure par territoire', eyebrow: 'Territoires', description: 'Écosystème numérique, secteurs et niveau de prix par ville : développement d’applications web sur-mesure en France.', answer: `Trinity Studio accompagne des entreprises dans ${index.cities.length} villes de France, à distance et sur site. Chaque page présente l’écosystème local, les secteurs implantés et le niveau de prix.`, sections: [{ title: 'Villes', items: index.cities.map((c) => ({ label: c.name, href: `/ville/${c.slug}` })) }] };
    default:
      return null;
  }
}

export async function buildHub(p: { hub: string }): Promise<PageContent> {
  const h = hubDef(p.hub);
  if (!h) throw new Error(`Index inconnu: ${p.hub}`);
  const path = `/${p.hub}`;
  const blocks: Block[] = [
    ...h.sections.map((s) => ({ type: 'links', title: s.title, items: s.items }) as Block),
    ...(p.hub === 'cout'
      ? ([
          { type: 'callout', title: 'Données ouvertes', tone: 'tip', text: `Ces fourchettes sont publiées en JSON et en CSV sous licence CC BY 4.0, avec leurs hypothèses. Vous pouvez les reprendre en citant « Trinity Studio, Prix d’un outil sur-mesure en France, ${UPDATED_LABEL} ».` },
          { type: 'links', title: 'Télécharger le jeu de données', items: [{ label: 'Prix par solution et taille (JSON)', href: DATASET_JSON }, { label: 'Prix par solution et taille (CSV)', href: DATASET_CSV }] },
        ] as Block[])
      : []),
    methodBlock([`Contenus rédigés par Trinity Studio, agence de développement d’applications web sur-mesure pour PME et ETI. Chiffres indicatifs, mis à jour en ${UPDATED_LABEL}.`]),
  ];
  return makePage({
    family: 'hub',
    path,
    title: bestTitle(h.title),
    description: h.description,
    h1: h.h1,
    eyebrow: h.eyebrow,
    answer: h.answer,
    breadcrumbs: crumbs([h.eyebrow, path]),
    blocks,
    lead: leadCtx('hub'),
    keywords: [h.title.toLowerCase()],
    schemas: p.hub === 'cout' ? [datasetSchema()] : undefined,
  });
}

void lcFirst;
