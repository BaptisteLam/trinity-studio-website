/** Helpers de formatage français partagés par les builders (typographie, élisions, montants). */

const NBSP = ' ';
const NNBSP = ' ';

/** 12 500 → « 12 500 » (espace fine insécable). */
export const num = (n: number): string =>
  Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, NNBSP);

/** Arrondit à un pas lisible selon l'ordre de grandeur (500 sous 20 k, 1 000 au-delà). */
export const roundEur = (n: number): number => {
  const step = n < 20000 ? 500 : n < 100000 ? 1000 : 5000;
  return Math.round(n / step) * step;
};

/** « 12 000 – 35 000 € » */
export const eurRange = (r: { min: number; max: number }): string => `${num(r.min)}${NBSP}–${NBSP}${num(r.max)}${NBSP}€`;
export const eur = (n: number): string => `${num(n)}${NBSP}€`;
/** « entre 12 000 et 35 000 € » (forme rédigée, à préférer dans les phrases). */
export const eurBetween = (r: { min: number; max: number }): string => `entre ${num(r.min)} et ${num(r.max)}${NBSP}€`;
/** « 8 à 14 semaines » */
export const weeksRange = (r: { min: number; max: number }): string => `${Math.round(r.min)} à ${Math.round(r.max)} semaines`;
export const pct = (r: { min: number; max: number }): string => `${Math.round(r.min)} à ${Math.round(r.max)}${NBSP}%`;

export const cap = (s: string): string => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
export const lcFirst = (s: string): string => (s ? s.charAt(0).toLowerCase() + s.slice(1) : s);

/** Acronymes et sigles à conserver en majuscules quand on met un nom de solution en minuscule. */
const KEEP_UPPER = /\b(CRM|GED|BI|RH|SIRH|SaaS|IA|B2B|WMS|TMS|ERP|CPQ|SAV|API|MVP|LMS|RGPD|HDS|SSO)\b/;
/** « Portail client B2B » → « portail client B2B » (préserve les sigles). */
export const lcName = (s: string): string =>
  s
    .split(/(\s+)/)
    .map((w, i) => (i === 0 && !KEEP_UPPER.test(w) ? lcFirst(w) : KEEP_UPPER.test(w) ? w : w.toLowerCase()))
    .join('');

/** Élision devant voyelle / h muet : « de » + nom → « d'intranet », « de portail ». */
export const de = (name: string): string => (/^[aeiouyhâàéèêëîïôöûü]/i.test(name) ? `d'${name}` : `de ${name}`);
/** Nom propre de produit ou d'entreprise : « d'Odoo », « d'Asana », mais « de HubSpot » (pas d'élision devant h). */
export const deName = (name: string): string => {
  if (name.startsWith('des ')) return name; // « de » + « des » → « des »
  return /^[aeiouyâàéèêëîïôöûüÉÈÊÎÔ]/i.test(name) ? `d'${name}` : `de ${name}`;
};
/** « de Lyon », « d'Angers », « du Havre », « des Abymes », « de La Rochelle ». */
export const deCity = (name: string): string => {
  if (name.startsWith('Le ')) return `du ${name.slice(3)}`;
  if (name.startsWith('Les ')) return `des ${name.slice(4)}`;
  return /^[aeiouyhâàéèêëîïôöûüÉÈÊÎÔ]/i.test(name) ? `d'${name}` : `de ${name}`;
};
/** « à Lyon », « au Havre », « aux Sables-d'Olonne » (locatif fourni par les données ville). */
export const locative = (prep: string, name: string): string => (prep.endsWith("'") ? `${prep}${name}` : `${prep} ${name}`);
/** Article défini → « de » contracté, pour un segment : « le X » → « du X », « l'X » → « de l'X »… */
const ofOne = (x: string, first: boolean): string => {
  if (x.startsWith('le ')) return `du ${x.slice(3)}`;
  if (x.startsWith('les ')) return `des ${x.slice(4)}`;
  if (x.startsWith('la ')) return `de la ${x.slice(3)}`;
  if (x.startsWith("l'")) return `de l'${x.slice(2)}`;
  return first ? `de ${x}` : x;
};
/**
 * « du BTP et de la construction », « de la finance et de l'assurance », « des associations et
 * fédérations » à partir de nameLong (« le BTP et la construction »…) : chaque membre coordonné
 * reçoit sa propre contraction.
 */
export const ofIndustry = (nameLong: string): string =>
  nameLong
    .split(' et ')
    .map((part, i) => ofOne(part, i === 0))
    .join(' et ');

/** Hash déterministe (FNV-1a) : sert à choisir, page par page, parmi des éléments RÉDIGÉS. */
export const hash = (s: string): number => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
};

/**
 * Sélection déterministe de n éléments distincts parmi des éléments rédigés.
 * Deux pages sœurs affichent donc des sous-ensembles différents (jamais de texte
 * généré : uniquement du contenu écrit à la main dans les données).
 */
export function pick<T>(arr: T[], n: number, seed: string): T[] {
  if (arr.length <= n) return [...arr];
  const start = hash(seed) % arr.length;
  return Array.from({ length: n }, (_, k) => arr[(start + k) % arr.length]);
}

/** Jointure « a, b et c ». */
export const join = (items: string[]): string =>
  items.length <= 1 ? items.join('') : `${items.slice(0, -1).join(', ')} et ${items[items.length - 1]}`;

export const SITE = 'https://trinitystudio.fr';
/** Jeu de données ouvert des prix (écrit au build par geoFiles.ts). */
export const DATASET_JSON = '/data/cout-application-web-sur-mesure-2026.json';
export const DATASET_CSV = '/data/cout-application-web-sur-mesure-2026.csv';
export const UPDATED = '2026-10-07';
export const UPDATED_LABEL = 'octobre 2026';

/** Termine une phrase par un point si elle n'a pas de ponctuation finale (accroches issues des données). */
export const sentence = (s: string): string => {
  const t = s.trim();
  return /[.!?…»)]$/.test(t) ? t : `${t}.`;
};
