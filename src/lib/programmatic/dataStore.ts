/**
 * Accès aux données rédigées, par « shards » chargés à la demande.
 *
 *  - Navigateur / build SSR (Vite) : import.meta.glob → un chunk par seau (quelques
 *    dizaines au total, cf. buckets.mjs), chargé uniquement quand une page en a besoin.
 *  - Scripts Node / tests (bun) : pas de import.meta.glob → un chargeur de secours
 *    (lecture de fichier) est injecté via setShardLoader().
 */
import type {
  BusinessProcess, CityMarket, Competitor, Expertise, GlossaryTerm, IndustryInsight, LegacySituation,
  Regulation, RegulationIndustry, RegionMarket, SolutionIndustryBlock, SolutionInsight, Tool, ToolCategoryFlow,
} from './dataTypes';
import indexJson from '@/data/programmatic/index.json';
import solutionInsightJson from '@/data/programmatic/solutionInsight.json';
import industryInsightJson from '@/data/programmatic/industryInsight.json';
import regionsJson from '@/data/programmatic/regions.json';
import { BUCKETS, bucketFile } from './buckets.mjs';

export interface ProgIndex {
  asOf: string;
  geoCountries: string[];
  solutions: { slug: string; name: string; shortName: string; category: string; art: 'un' | 'une'; noun: string; tiny: string }[];
  allSolutions?: string[];
  allIndustries?: string[];
  industries: { slug: string; name: string; nameLong: string; short: string }[];
  cities: { slug: string; name: string; prep: string; regionSlug: string; region: string; population: number }[];
  cityIndustry: Record<string, Record<string, 'forte' | 'moyenne'>>;
  siRelevance: Record<string, Record<string, number>>;
  sizes: { slug: string; label: string; short: string }[];
  expertises: { slug: string; name: string; category: string; industries: string[]; solutions: string[] }[];
  tools: { slug: string; name: string; category: string; solutions: string[]; noPairs?: boolean }[];
  toolCategoryPairs: [string, string][];
  competitors: { slug: string; name: string; solutions: string[] }[];
  legacy: { slug: string; name: string; solutions: string[] }[];
  processes: { slug: string; name: string; solution: string; industries: string[] }[];
  regulations: { slug: string; name: string }[];
  regulationIndustry: Record<string, Record<string, number>>;
  glossary: { slug: string; term: string; category: string }[];
  regions: { slug: string; name: string }[];
  costCities: string[];
}

export const index = indexJson as unknown as ProgIndex;
export const solutionInsights = solutionInsightJson as unknown as Record<string, SolutionInsight>;
export const industryInsights = industryInsightJson as unknown as Record<string, IndustryInsight>;
export const regionMarkets = regionsJson as unknown as Record<string, RegionMarket>;

/** Charge le fichier `shards/<kind>/<file>.json` (objet { clé: entité }, ou blocs d'une solution). */
type Loader = (kind: string, file: string) => Promise<unknown | undefined>;
let fallback: Loader | null = null;
/** Injecte un chargeur de secours (scripts Node) quand import.meta.glob n'existe pas. */
export function setShardLoader(fn: Loader): void {
  fallback = fn;
}

// Appel DIRECT de import.meta.glob : Vite ne transforme que cette forme syntaxique (un accès
// indirect n'est pas réécrit et renvoie undefined). Hors Vite (tests bun, scripts Node),
// import.meta.glob n'existe pas : l'appel lève une exception et le chargeur de secours prend le relais.
let loaders: Record<string, () => Promise<unknown>> | null = null;
try {
  loaders = import.meta.glob('../../data/programmatic/shards/**/*.json', { import: 'default' }) as Record<string, () => Promise<unknown>>;
} catch {
  loaders = null;
}
const memo = new Map<string, Promise<unknown | undefined>>();

async function shard<T>(kind: string, key: string): Promise<T | undefined> {
  const file = bucketFile(kind, key);
  const id = `${kind}/${file}`;
  let p = memo.get(id);
  if (!p) {
    if (loaders) {
      const l = loaders[`../../data/programmatic/shards/${id}.json`];
      p = l ? l() : Promise.resolve(undefined);
    } else if (fallback) p = fallback(kind, file);
    else p = Promise.resolve(undefined);
    memo.set(id, p);
  }
  const data = (await p) as Record<string, unknown> | undefined;
  return (BUCKETS[kind] ? data?.[key] : data) as T | undefined;
}

export const getSolutionIndustries = (solution: string) => shard<Record<string, SolutionIndustryBlock>>('si', solution);
export const getSolutionIndustry = async (solution: string, industry: string) => (await getSolutionIndustries(solution))?.[industry];
export const getCity = (slug: string) => shard<CityMarket>('city', slug);
export const getExpertise = (slug: string) => shard<Expertise>('expertise', slug);
export const getTool = (slug: string) => shard<Tool>('tool', slug);
export const getToolFlow = (a: string, b: string) => shard<ToolCategoryFlow>('toolflow', `${a}__${b}`);
export const getCompetitor = (slug: string) => shard<Competitor>('competitor', slug);
export const getLegacy = (slug: string) => shard<LegacySituation>('legacy', slug);
export const getProcess = (slug: string) => shard<BusinessProcess>('process', slug);
export const getGlossaryTerm = (slug: string) => shard<GlossaryTerm>('glossary', slug);
export const getRegulation = (slug: string) => shard<Regulation & { industries: Record<string, RegulationIndustry> }>('regulation', slug);

export const solutionName = (slug: string) => index.solutions.find((s) => s.slug === slug)?.shortName ?? slug;
export const industryOf = (slug: string) => index.industries.find((i) => i.slug === slug);
export const cityOf = (slug: string) => index.cities.find((c) => c.slug === slug);
