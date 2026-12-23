export const OVERFLOW_SHARDS: number;
export function overflowShardOf(path: string): number;
export const REDIRECTS: Record<string, string>;
export function edgeDecision(path: string, index: unknown): { status: 301; to: string } | { status: 410 } | { spa: true } | null;
