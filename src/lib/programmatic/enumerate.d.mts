export interface EnumPage { family: string; path: string; priority: number }
export interface Descriptor { family: string; params: Record<string, string>; path: string }
export function ctxOf(index: unknown): any;
export function resolvePath(path: string, index: unknown): Descriptor | null;
export function normalize(path: string): string;
export function enumerate(index: unknown): EnumPage[];
export function select(pages: EnumPage[], target: number): EnumPage[];
export function countByFamily(pages: EnumPage[]): Record<string, number>;
export function legacyRedirect(path: string, index: unknown): { status: 301; to: string } | { status: 410 } | null;
export function validToolPair(ctx: unknown, a: string, b: string): boolean;
export function expertiseCityAllowed(index: unknown, citySlug: string): boolean;

/** Pages d'index de familles → clé de l'index qui les alimente. */
export const HUB_DATA: Record<string, string>;

export const INDEXED_CITY_COUNT: number;
export function indexedCities(index: unknown): Set<string>;
export function isCityIndexable(city: string | undefined, index: unknown): boolean;
export function isPathIndexable(path: string, index: unknown): boolean;
