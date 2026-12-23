/**
 * Dispatch : chemin → descripteur (enumerate.mjs) → builder de famille → PageContent.
 * Les familles « pillar » et « geo-country » restent rendues par l'ancien moteur
 * (piliers riches et hubs pays) : buildPath() renvoie null pour elles.
 */
import { legacyRedirect, resolvePath, isCityIndexable } from './enumerate.mjs';
import { index } from './dataStore';
import type { PageContent, PageDescriptor } from './pageTypes';
import * as S from './families/solution';
import * as K from './families/knowledge';
import * as Lc from './families/local';
import * as O from './families/offers';
import * as M from './families/metiers';
import * as R from './families/remplacer';
import * as A from './families/automatiser';
import * as P from './families/pour';
import * as Q from './families/questions';
import * as MO from './families/modeles';
import * as CP from './families/comparer';
import * as AP from './families/automatiserPour';
import * as MT from './families/metierTache';
import * as CK from './families/checklists';

export function describe(path: string): PageDescriptor | null {
  return resolvePath(path, index) as PageDescriptor | null;
}

export async function buildDescriptor(d: PageDescriptor): Promise<PageContent | null> {
  const page = await buildFamily(d);
  // Villes hors du top indexé : page conservée mais en noindex (cf. enumerate.mjs).
  if (page && !isCityIndexable(d.params.city, index)) return { ...page, noIndex: true };
  return page;
}

async function buildFamily(d: PageDescriptor): Promise<PageContent | null> {
  const p = d.params;
  switch (d.family) {
    case 'sol-industry': return S.buildSolIndustry(p as never);
    case 'sol-city': return S.buildSolCity(p as never);
    case 'sol-industry-city': return S.buildSolIndustryCity(p as never);
    case 'cost-sol': return S.buildCostSol(p as never);
    case 'cost-size': return S.buildCostSize(p as never);
    case 'cost-industry': return S.buildCostIndustry(p as never);
    case 'cost-industry-size': return S.buildCostIndustrySize(p as never);
    case 'cost-city': return S.buildCostCity(p as never);
    case 'template': return S.buildTemplate({ sol: p.sol });
    case 'template-industry': return S.buildTemplate({ sol: p.sol, industry: p.industry });
    case 'alt-comp': return K.buildAltComp(p as never);
    case 'alt-industry': return K.buildAltIndustry(p as never);
    case 'integration-pair': return K.buildIntegrationPair(p as never);
    case 'integration-tool': return K.buildIntegrationTool(p as never);
    case 'integration-solution': return K.buildIntegrationSolution(p as never);
    case 'migration': return K.buildMigration(p as never);
    case 'migration-solution': return K.buildMigrationSolution(p as never);
    case 'compliance': return K.buildCompliance(p as never);
    case 'compliance-industry': return K.buildComplianceIndustry(p as never);
    case 'glossary': return K.buildGlossary(p as never);
    case 'benchmark': return K.buildBenchmark(p as never);
    case 'benchmark-region': return K.buildBenchmarkRegion(p as never);
    case 'expertise': return Lc.buildExpertise(p as never);
    case 'expertise-industry': return Lc.buildExpertiseIndustry(p as never);
    case 'expertise-city': return Lc.buildExpertiseCity(p as never);
    case 'process': return Lc.buildProcess(p as never);
    case 'process-industry': return Lc.buildProcessIndustry(p as never);
    case 'industry': return Lc.buildIndustry(p as never);
    case 'industry-city': return Lc.buildIndustryCity(p as never);
    case 'city': return Lc.buildCity(p as never);
    case 'hub': return Lc.buildHub(p as never);
    case 'offer': return O.buildOffer(p as never);
    case 'offer-tier': return O.buildOfferTier(p as never);
    case 'offer-hub': return O.buildOfferHub();
    case 'offer-finder': return O.buildOfferFinder();
    case 'offer-quiz': return O.buildOfferQuiz();
    case 'offer-roi': return O.buildOfferRoi();
    case 'offer-compare': return O.buildOfferCompare();
    case 'offer-spec': return O.buildOfferSpec();
    case 'offer-checklist': return O.buildOfferChecklist();
    case 'offer-who': return O.buildOfferWho();
    case 'metier': return M.buildMetier(p as never);
    case 'metier-hub': return M.buildMetierHub();
    case 'remplacer': return R.buildRemplacer(p as never);
    case 'remplacer-hub': return R.buildRemplacerHub();
    case 'automatiser': return A.buildAutomatiser(p as never);
    case 'automatiser-hub': return A.buildAutomatiserHub();
    case 'pour': return P.buildPour(p as never);
    case 'pour-hub': return P.buildPourHub();
    case 'question': return Q.buildQuestion(p as never);
    case 'question-hub': return Q.buildQuestionsHub();
    case 'automatiser-pour': return AP.buildAutomatiserPour(p as never);
    case 'metier-tache': return MT.buildMetierTache(p as never);
    case 'checklist': return CK.buildChecklist(p as never);
    case 'checklist-hub': return CK.buildChecklistsHub();
    case 'comparer': return CP.buildComparer(p as never);
    case 'comparer-hub': return CP.buildComparerHub();
    case 'modele': return MO.buildModele(p as never);
    case 'modele-hub': return MO.buildModelesHub();
    default: return null; // pillar, geo-country : ancien moteur
  }
}

/** Construit la page d'un chemin, ou null si le chemin n'appartient pas au système. */
export async function buildPath(path: string): Promise<PageContent | null> {
  const d = describe(path);
  return d ? buildDescriptor(d) : null;
}

/** Redirection 301 vers l'équivalent le plus proche d'une ancienne URL, sinon null. */
export function redirectFor(path: string): string | null {
  const r = legacyRedirect(path, index);
  return r && r.status === 301 ? r.to : null;
}
