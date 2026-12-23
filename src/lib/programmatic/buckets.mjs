/**
 * Regroupement des entités rédigées en quelques fichiers « seaux ».
 *
 * Un fichier par entité produirait ~1 600 chunks JavaScript dans le build (chaque
 * JSON importé dynamiquement devient un chunk), or Cloudflare Pages plafonne le
 * nombre de fichiers d'un déploiement. On répartit donc chaque famille dans N
 * seaux par hachage stable du slug : merge-data écrit les seaux, dataStore les lit
 * avec la même fonction. Les blocs solution × secteur restent groupés par solution.
 *
 * JavaScript pur (ESM) : importé par TypeScript, Node et la Pages Function.
 */

/** Nombre de seaux par famille (absent = un fichier par clé). */
export const BUCKETS = { city: 8, expertise: 4, tool: 2, toolflow: 1, competitor: 4, legacy: 2, process: 6, regulation: 1, glossary: 10 };

/** Hachage FNV-1a 32 bits (stable entre Node et navigateur). */
export function hashStr(s) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** Nom du fichier (sans extension) qui contient l'entité `key` de la famille `kind`. */
export function bucketFile(kind, key) {
  const n = BUCKETS[kind];
  return n ? `b${hashStr(key) % n}` : key;
}
