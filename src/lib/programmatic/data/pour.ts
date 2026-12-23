/**
 * Contenu rédigé de la famille /pour (« application web sur-mesure pour le directeur financier »).
 *
 * Chaque fiche part d'un poste réel : ce qu'il vit, ce qui coince, ce qu'un premier lot change,
 * par où commencer. Aucune donnée chiffrée écrite ici : budgets et délais viennent du modèle de
 * chiffrage via la solution principale. Aucun gain inventé, aucun produit tiers nommé.
 *
 * Les slugs doivent rester alignés sur pour.mjs (source des URLs valides).
 */
import type { CompanySize } from '../dataTypes';
import { PART_GESTION } from './pour/gestion';
import { PART_OPERATIONS } from './pour/operations';
import { PART_EXTRA } from './pour/extra';
import { PART_EXTRA2 } from './pour/extra2';

export interface PourData {
  /** Forme avec article, pour les phrases (« le directeur financier »). */
  label: string;
  /** Nom sans article (« directeur financier »). */
  noun: string;
  /** Sujet de phrase (« un directeur administratif et financier de PME »). */
  who: string;
  /** Une phrase de synthèse citable. */
  summary: string;
  size: CompanySize;
  /** Solutions du catalogue, la première servant au chiffrage. */
  solutions: string[];
  integrations: string[];
  /** Le quotidien du poste, un paragraphe. */
  context: string;
  /** Quatre frictions concrètes. */
  frictions: { title: string; text: string }[];
  /** Quatre modules d'un premier lot. */
  modules: { name: string; desc: string }[];
  /** Par où commencer (un paragraphe). */
  start: string;
  /** Cinq indicateurs à rendre visibles. */
  kpis: string[];
  /** Trois erreurs fréquentes. */
  mistakes: string[];
  /** Liens vers des fiches /automatiser existantes. */
  tasks: { slug: string; label: string }[];
  /** Deux questions propres au poste. */
  faq: { q: string; a: string }[];
}

export const POUR: Record<string, PourData> = {
  ...PART_GESTION,
  ...PART_OPERATIONS,
  ...PART_EXTRA,
  ...PART_EXTRA2,
};
