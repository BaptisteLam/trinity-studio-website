/**
 * Attribution des leads : d'où vient la personne qui remplit le formulaire ?
 *
 * Avant : le champ `source` valait toujours « /contact » (LeadForm lit le chemin
 * de la page où il est monté), donc impossible de savoir quelle page SEO
 * générait un lead. Ici on retient, côté navigateur uniquement :
 *  - le premier contact de la session (URL d'atterrissage, referrer, UTM, gclid…),
 *  - la dernière page de contenu vue AVANT /contact (la vraie page d'origine),
 *  - le nombre de pages vues.
 *
 * Stockage : sessionStorage (données fonctionnelles, effacées à la fermeture de
 * l'onglet). Toutes les fonctions sont sans effet côté serveur (SSR/prerender).
 */

const KEY = 'ts_attr_v1';

/** Pages qui ne comptent pas comme « page d'origine » d'un lead. */
const NON_ORIGIN = /^\/(contact|merci|thank-you|booking|admin|unsubscribe)(\/|$)/;

const TRACKED_PARAMS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'gclid',
  'fbclid',
  'msclkid',
] as const;

export interface AttributionState {
  landing_url: string;
  landing_at: string;
  referrer: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  gclid?: string;
  fbclid?: string;
  msclkid?: string;
  /** Dernière page de contenu (hors contact/merci…) : l'origine probable du lead. */
  origin_path?: string;
  pages_viewed: number;
}

function hasWindow(): boolean {
  return typeof window !== 'undefined' && typeof document !== 'undefined';
}

function read(): AttributionState | null {
  if (!hasWindow()) return null;
  try {
    const raw = window.sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as AttributionState) : null;
  } catch {
    return null;
  }
}

function write(state: AttributionState): void {
  if (!hasWindow()) return;
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* stockage indisponible (mode privé…) : l'attribution est simplement perdue */
  }
}

function firstTouch(): AttributionState {
  const params = new URLSearchParams(window.location.search);
  const state: AttributionState = {
    landing_url: window.location.pathname + window.location.search,
    landing_at: new Date().toISOString(),
    referrer: document.referrer || '',
    pages_viewed: 0,
  };
  for (const p of TRACKED_PARAMS) {
    const v = params.get(p);
    if (v) state[p] = v.slice(0, 200);
  }
  return state;
}

/** À appeler à chaque changement de route (composant AttributionTracker). */
export function trackPageView(pathname: string): void {
  if (!hasWindow()) return;
  const state = read() ?? firstTouch();
  state.pages_viewed += 1;
  if (!NON_ORIGIN.test(pathname)) state.origin_path = pathname;
  write(state);
}

/**
 * Champs d'attribution à joindre à une soumission (tous en chaînes, valeurs
 * vides omises). `page_url` est la page d'origine du lead, jamais /contact.
 */
export function getAttribution(): Record<string, string> {
  const state = read();
  if (!state) return {};
  const out: Record<string, string> = {};
  const put = (k: string, v: unknown) => {
    if (typeof v === 'string' && v) out[k] = v;
    else if (typeof v === 'number') out[k] = String(v);
  };
  put('page_url', state.origin_path ? `https://trinitystudio.fr${state.origin_path}` : '');
  put('landing_url', state.landing_url ? `https://trinitystudio.fr${state.landing_url}` : '');
  put('referrer', state.referrer);
  for (const p of TRACKED_PARAMS) put(p, state[p]);
  put('pages_viewed', state.pages_viewed);
  return out;
}

/** Chemin de la page d'origine (ou chaîne vide). */
export function getOriginPath(): string {
  return read()?.origin_path ?? '';
}
