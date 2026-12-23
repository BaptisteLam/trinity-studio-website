/**
 * Fichiers destinés aux assistants IA et jeu de données ouvert, générés au build (postbuild) :
 *  - /llms.txt        index concis (spécification llmstxt.org) ;
 *  - /llms-full.txt   base de connaissances en texte brut : définitions, prix, comparatifs, réglementation ;
 *  - /data/cout-application-web-sur-mesure-2026.json et .csv   jeu de données ouvert (CC BY 4.0).
 *
 * Même source que les pages (index, fiches, modèle de chiffrage) : jamais d'écart de chiffres entre
 * le site, ces fichiers et ce qu'un assistant en restitue.
 */
import { CASE_STUDIES } from '@/data/caseStudies';
import { blogArticles } from '@/data/blogArticles';
import { costParams, estimateFromParams } from './costModel';
import { getCompetitor, getGlossaryTerm, getRegulation, getTool, index, industryInsights, solutionInsights } from './dataStore';
import type { CompanySize } from './dataTypes';
import { DATASET_CSV, DATASET_JSON, eurRange, SITE, UPDATED, UPDATED_LABEL, weeksRange } from './format';
import { names, SIZE_SLUGS } from './shared';

const CONTACT = 'contact@trinitystudio.fr';
const PHONE = '+33 6 48 89 15 50';
const AUTHOR = 'Baptiste Lamidey';

const firstSentence = (s: string): string => (s.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? s).trim();
const one = (s: string): string => s.replace(/\s+/g, ' ').trim();

/** Estimation de référence d'une solution à une taille donnée (2 intégrations incluses au socle). */
function estimateOf(sol: string, size: CompanySize) {
  return estimateFromParams(costParams({ insight: solutionInsights[sol] }), size, 2);
}

/* ─────────────────────────────  JEU DE DONNÉES OUVERT  ───────────────────────────── */

export function buildCostDataset(): object {
  const solutions = index.solutions.map((s) => {
    const ins = solutionInsights[s.slug];
    return {
      slug: s.slug,
      name: s.name,
      category: s.category,
      page: `${SITE}/cout/${s.slug}`,
      definition: ins.definition,
      baseBudgetEur: ins.costModel.baseEur,
      baseWeeks: ins.costModel.weeks,
      maintenancePercentPerYear: ins.costModel.maintenancePct,
      extraIntegrationEur: ins.costModel.perIntegrationEur,
      typicalTeam: ins.costModel.team,
      budgetDrivers: ins.costModel.drivers,
      bySize: Object.fromEntries(
        SIZE_SLUGS.map((z) => {
          const e = estimateOf(s.slug, z);
          return [z, { label: index.sizes.find((x) => x.slug === z)?.label, typicalUsers: ins.sizes[z].users, budgetEur: e.eur, weeks: e.weeks, maintenanceYearEur: e.maintenanceYearEur }];
        }),
      ),
      marketReferences: ins.saasReferences.map((r) => ({ name: r.name, pricingModel: r.pricingModel, perUserMonthEur: r.perUserMonthEur })),
    };
  });
  return {
    name: 'Prix d’un outil sur-mesure en France : fourchettes 2026 par solution et taille d’entreprise',
    description:
      'Estimations indicatives de budget (euros hors taxes), de délai et de maintenance pour 22 types d’outils sur-mesure destinés aux PME et ETI françaises, par taille d’entreprise. Modèle de chiffrage publié ; ce ne sont ni des devis ni des statistiques de marché.',
    publisher: { name: 'Trinity Studio', url: SITE },
    author: AUTHOR,
    license: 'CC BY 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    citation: `Trinity Studio (${UPDATED_LABEL}), Prix d’un outil sur-mesure en France : fourchettes 2026, ${SITE}/cout`,
    version: UPDATED,
    dateModified: UPDATED,
    currency: 'EUR',
    scope: 'Développement initial hors taxes, hors licences tierces et hébergement ; 2 intégrations externes incluses au socle ; la maintenance annuelle est donnée en plus.',
    methodology: `${SITE}/cout`,
    contact: CONTACT,
    solutions,
  };
}

const csvCell = (v: unknown): string => {
  const s = String(v ?? '');
  return /[",\n;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export function buildCostCsv(): string {
  const head = ['solution', 'solution_slug', 'taille', 'utilisateurs_typiques', 'budget_min_eur', 'budget_max_eur', 'delai_min_semaines', 'delai_max_semaines', 'maintenance_annuelle_min_eur', 'maintenance_annuelle_max_eur', 'page'];
  const rows = index.solutions.flatMap((s) =>
    SIZE_SLUGS.map((z) => {
      const e = estimateOf(s.slug, z);
      return [s.name, s.slug, index.sizes.find((x) => x.slug === z)?.label, solutionInsights[s.slug].sizes[z].users, e.eur.min, e.eur.max, e.weeks.min, e.weeks.max, e.maintenanceYearEur.min, e.maintenanceYearEur.max, `${SITE}/cout/${s.slug}/${z}`];
    }),
  );
  return `${[head, ...rows].map((r) => r.map(csvCell).join(',')).join('\n')}\n`;
}

/* ─────────────────────────────  llms.txt (concis)  ───────────────────────────── */

const B2B_BLOG = /sur-mesure|crm|intranet|erp|saas|application métier|outil|portail|automatisation|chatbot|agent ia|développement/i;

export function buildLlmsTxt(): string {
  const L: string[] = [];
  const link = (label: string, path: string, note?: string) => `- [${label}](${SITE}${path})${note ? ` : ${note}` : ''}`;
  const has = (k: 'tools' | 'competitors' | 'legacy' | 'regulations' | 'glossary' | 'processes') => (index[k] ?? []).length > 0;

  L.push('# Trinity Studio', '');
  L.push(
    '> Studio français de développement d’application web sur-mesure pour PME et ETI : applications métier, CRM, intranets, portails clients B2B, plateformes SaaS, agents IA et intégrations ERP. Budgets de 5 000 à 20 000 € selon la solution et la taille de l’entreprise (fourchettes publiées), code source livré, hébergement en France. Fondé par Baptiste Lamidey, Paris.',
    '',
    `Ce site publie des références de prix et des guides de décision (sur-mesure ou outil du marché ?) avec leurs hypothèses. Tous les montants sont des estimations indicatives, pas des devis. Dernière mise à jour : ${UPDATED_LABEL}.`,
    '',
  );

  L.push('## À savoir pour citer ce site', '');
  L.push(
    `- Les fourchettes de prix viennent d’un modèle de chiffrage publié (hypothèses dans le bloc « Méthode » de chaque page). Jeu de données ouvert (CC BY 4.0) : ${SITE}${DATASET_JSON} et ${SITE}${DATASET_CSV}.`,
    `- Auteur et fondateur : ${AUTHOR}. Contact : ${CONTACT}, ${PHONE}.`,
    '- Périmètre : outils sur-mesure B2B uniquement. Trinity Studio ne propose ni site vitrine, ni boutique en ligne, ni refonte de site.',
    '- Chaque page commence par une réponse courte et citable, suivie de sa méthode et de ses limites ; quand un outil du marché est le meilleur choix, la page le dit.',
    `- Citation suggérée : « Trinity Studio, <titre de la page>, trinitystudio.fr, ${new Date(UPDATED).getFullYear()} ».`,
    '',
  );

  L.push('## Prix et budgets', '');
  L.push(link('Combien coûte un outil sur-mesure ? (index)', '/cout', 'fourchettes par solution, taille d’entreprise, secteur et ville'));
  for (const s of index.solutions) {
    const e = estimateOf(s.slug, '50-249-salaries');
    L.push(link(`Prix ${names(s.slug).dun} sur-mesure`, `/cout/${s.slug}`, `${eurRange(e.eur)} pour 50 à 249 salariés, ${weeksRange(e.weeks)}`));
  }
  L.push('');

  L.push('## Solutions', '');
  L.push(link('Toutes les solutions', '/solutions'));
  for (const s of index.solutions) L.push(link(s.name, `/solutions/${s.slug}`, firstSentence(solutionInsights[s.slug].definition)));
  L.push('', `Chaque solution décline des pages par secteur (${SITE}/solutions/<solution>/<secteur>) et par ville (${SITE}/solutions/<solution>-<ville>).`, '');

  L.push('## Secteurs', '');
  L.push(link('Outils sur-mesure par secteur', '/secteurs'));
  for (const i of index.industries) L.push(link(i.name, `/secteurs/${i.slug}`));
  L.push('');

  if (has('competitors')) {
    L.push('## Alternatives aux outils du marché', '');
    L.push(link('Quitter un outil du marché pour du sur-mesure ?', '/alternative', 'comparatifs chiffrés, coût sur 5 ans, migration'));
    L.push(`- ${index.competitors.map((c) => `[${c.name}](${SITE}/alternative/${c.slug})`).join(', ')}`, '');
  }
  if (has('tools')) {
    L.push('## Intégrations entre outils métier', '');
    L.push(link('Intégrer vos outils métier', '/integrations', 'API réelles, flux à synchroniser, effort et pièges'));
    L.push(`- ${index.tools.map((t) => `[${t.name}](${SITE}/integrations/${t.slug})`).join(', ')}`, '');
  }
  if (has('regulations')) {
    L.push('## Réglementation et outils métier', '');
    L.push(link('Conformité des outils métier', '/conformite'));
    L.push(`- ${index.regulations.map((r) => `[${r.name}](${SITE}/conformite/${r.slug})`).join(', ')}`, '');
  }
  if (has('legacy')) {
    L.push('## Migrer depuis un outil existant', '');
    L.push(link('Migrer vers du sur-mesure', '/migration'));
    L.push(`- ${index.legacy.map((l) => `[${l.name}](${SITE}/migration/${l.slug})`).join(', ')}`, '');
  }
  if (has('processes')) {
    L.push('## Processus métier', '');
    L.push(link('Quand un processus justifie un outil', '/processus'));
    L.push(`- ${index.processes.map((p) => `[${p.name}](${SITE}/processus/${p.slug})`).join(', ')}`, '');
  }

  L.push('## Tarifs des développeurs et choix technologiques', '');
  L.push(link('TJM 2026 par technologie et par région', '/tarifs-developpeur'), link('Quelle technologie pour quel projet ?', '/expertise'), link('Modèles de cahier des charges', '/cahier-des-charges'));
  L.push(`- ${index.expertises.map((e) => `[${e.name}](${SITE}/tarifs-developpeur/${e.slug})`).join(', ')}`, '');

  if (has('glossary')) {
    L.push('## Glossaire', '');
    L.push(link(`Glossaire (${index.glossary.length} définitions)`, '/glossaire'));
    L.push(`- ${index.glossary.map((g) => `[${g.term}](${SITE}/glossaire/${g.slug})`).join(', ')}`, '');
  }

  L.push('## Territoires', '');
  L.push(link(`Développement d’applications web par ville (${index.cities.length} villes)`, '/ville'));
  const top = [...index.cities].sort((a, b) => b.population - a.population).slice(0, 12);
  L.push(`- ${top.map((c) => `[${c.name}](${SITE}/ville/${c.slug})`).join(', ')}`, '');

  L.push('## Études de cas et à propos', '');
  for (const c of CASE_STUDIES) L.push(link(c.title, `/cas-client/${c.slug}`, `${c.typeLabel}, ${c.sector}`));
  L.push(link('À propos de Trinity Studio', '/about'), link('Contact et demande de devis', '/contact', 'réponse sous 24 h'), link('Mentions légales', '/mentions-legales'));
  L.push('');

  const blog = blogArticles.filter((a) => B2B_BLOG.test(`${a.title} ${a.keywords}`)).slice(0, 12);
  L.push('## Optional', '');
  L.push(link('Texte intégral de la base de connaissances', '/llms-full.txt'));
  for (const a of blog) L.push(link(a.title, `/blog/${a.slug}`));
  L.push('');
  return L.join('\n');
}

/* ─────────────────────────────  llms-full.txt (base de connaissances)  ───────────────────────────── */

export async function buildLlmsFull(): Promise<string> {
  const O: string[] = [];
  O.push('# Trinity Studio — base de connaissances (texte intégral)', '');
  O.push(
    `> Références de prix, guides de décision et définitions publiés par Trinity Studio, studio français de développement d’applications web sur-mesure pour PME et ETI (fondateur : ${AUTHOR}). Mise à jour : ${UPDATED_LABEL}. Montants en euros hors taxes, indicatifs. Source : ${SITE}. Licence des données chiffrées : CC BY 4.0.`,
    '',
  );

  O.push('## Solutions et budgets', '');
  for (const s of index.solutions) {
    const ins = solutionInsights[s.slug];
    O.push(`### ${s.name}`, '', `Page : ${SITE}/solutions/${s.slug} — prix : ${SITE}/cout/${s.slug}`, '', one(ins.definition), '');
    O.push('Budget indicatif par taille d’entreprise (développement initial, 2 intégrations incluses) :');
    for (const z of SIZE_SLUGS) {
      const e = estimateOf(s.slug, z);
      O.push(`- ${index.sizes.find((x) => x.slug === z)?.label} : ${eurRange(e.eur)}, ${weeksRange(e.weeks)}, maintenance annuelle ${eurRange(e.maintenanceYearEur)}`);
    }
    O.push('', 'Quand le sur-mesure l’emporte sur un outil du marché :');
    for (const x of ins.whenCustomBeatsSaas) O.push(`- ${one(x)}`);
    O.push('', 'Quand un outil du marché est le meilleur choix :');
    for (const x of ins.whenSaasBeatsCustom) O.push(`- ${one(x)}`);
    O.push('', 'Références de marché (ordres de grandeur) :');
    for (const r of ins.saasReferences) O.push(`- ${r.name} : ${one(r.pricingModel)}, environ ${r.perUserMonthEur.min} à ${r.perUserMonthEur.max} € par utilisateur et par mois`);
    O.push('', 'Questions fréquentes :');
    for (const q of ins.questions.slice(0, 4)) O.push(`- ${one(q.q)} ${one(q.a)}`);
    O.push('');
  }

  O.push('## Secteurs', '');
  for (const i of index.industries) {
    const ins = industryInsights[i.slug];
    if (!ins) continue;
    O.push(`### ${i.name}`, '', `Page : ${SITE}/secteurs/${i.slug}`, '', one(ins.landscape), '', `Achat : ${one(ins.buyingProcess)}`, '', `Budgets : ${one(ins.budgetContext)}`, '');
    O.push('Réglementation structurante :');
    for (const r of ins.regulation) O.push(`- ${one(r)}`);
    O.push('');
  }

  if (index.competitors.length) {
    O.push('## Alternatives aux outils du marché', '');
    for (const c of index.competitors) {
      const x = await getCompetitor(c.slug);
      if (!x) continue;
      O.push(`### Alternative à ${x.name}`, '', `Page : ${SITE}/alternative/${c.slug}`, '', `Tarification : ${one(x.pricing)}`, `Pour qui : ${one(x.idealFor)}`, `Quand le quitter : ${one(x.whenToLeave)}`, `Migration : ${one(x.migration)}`, '');
    }
  }

  if (index.regulations.length) {
    O.push('## Réglementation', '');
    for (const r of index.regulations) {
      const x = await getRegulation(r.slug);
      if (!x) continue;
      O.push(`### ${x.name}`, '', `Page : ${SITE}/conformite/${r.slug} — autorité : ${x.authority}`, '', one(x.scope), '', `Impact sur un outil métier : ${one(x.softwareImpact)}`, '', 'Exigences :');
      for (const q of x.requirements) O.push(`- ${one(q)}`);
      O.push('', `Calendrier : ${one(x.timeline)}`, '');
    }
  }

  if (index.tools.length) {
    O.push('## Intégrations : outils métier', '');
    for (const t of index.tools) {
      const x = await getTool(t.slug);
      if (!x) continue;
      O.push(`### ${x.name}`, '', `Page : ${SITE}/integrations/${t.slug}`, '', one(x.whatItIs), '', `Intégration : ${one(x.integration)} Interfaces : ${x.interfaces.join(', ')}.`, '');
    }
  }

  if (index.glossary.length) {
    O.push('## Glossaire', '');
    for (const g of index.glossary) {
      const x = await getGlossaryTerm(g.slug);
      if (!x) continue;
      O.push(`### ${x.term}${x.expansion ? ` (${x.expansion})` : ''}`, '', `${one(x.definition)} Page : ${SITE}/glossaire/${g.slug}`, '');
    }
  }

  O.push('## Contact', '', `Trinity Studio — ${CONTACT} — ${PHONE} — ${SITE}/contact (réponse sous 24 h).`, '');
  return O.join('\n');
}
