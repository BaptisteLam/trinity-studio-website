/**
 * Contenu rédigé de la famille /automatiser (« automatiser la relance des factures impayées »).
 *
 * Chaque fiche décrit une tâche de gestion répétitive : pourquoi elle reste manuelle, le circuit
 * automatisé (déclencheur → actions), ce que l'application décide seule, ce qui reste humain.
 * Aucune donnée chiffrée écrite ici (hors repères légaux sourcés) : budgets et délais viennent du
 * modèle de chiffrage via la solution principale. Aucun gain de temps inventé, aucun produit tiers nommé.
 *
 * Les slugs doivent rester alignés sur automatiser.mjs (source des URLs valides).
 */
import type { CompanySize } from '../dataTypes';
import { PART_ARGENT } from './automatiser/argent';
import { PART_VENTES } from './automatiser/ventes';
import { PART_EQUIPES } from './automatiser/equipes';
import { PART_STOCKS } from './automatiser/stocks';
import { PART_DOCS } from './automatiser/docs';
import { PART_PILOTAGE } from './automatiser/pilotage';
import { PART_EXTRA } from './automatiser/extra';

export interface AutomatiserData {
  /** Libellé nominal, repris dans les repères. */
  name: string;
  /** Forme avec article, pour les phrases (« la relance des factures impayées »). */
  label: string;
  /** Pourquoi la tâche reste manuelle : honnête, c'est rarement de la négligence. */
  pain: string;
  /** Une phrase de synthèse citable : ce que l'application fait. */
  summary: string;
  size: CompanySize;
  /** Solutions du catalogue, la première servant au chiffrage. */
  solutions: string[];
  integrations: string[];
  /** Le circuit automatisé : cinq étapes (déclencheur, actions, retour). */
  flow: { title: string; text: string }[];
  /** Quatre règles que l'application applique seule. */
  rules: { title: string; text: string }[];
  /** Ce qui reste volontairement à une personne. */
  human: string;
  /** Signes qu'il est temps d'automatiser (quatre). */
  signs: string[];
  /** Questions spécifiques (deux). */
  faq: { q: string; a: string }[];
}

export const AUTOMATISER: Record<string, AutomatiserData> = {
  ...PART_ARGENT,
  ...PART_VENTES,
  ...PART_EQUIPES,
  ...PART_STOCKS,
  ...PART_DOCS,
  ...PART_PILOTAGE,
  ...PART_EXTRA,
};
