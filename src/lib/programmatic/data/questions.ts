/**
 * Contenu rédigé de la famille /questions (réponses directes aux questions des acheteurs).
 *
 * Chaque page : une réponse courte et citable, des explications honnêtes (y compris quand le sur-mesure
 * n'est pas la bonne réponse), un encadré à retenir, deux questions liées. Repères de prix repris du
 * modèle publié (projets de 5 000 à 20 000 €, maintenance 14 à 20 % par an, 1 200 à 2 500 € par
 * intégration). Aucune statistique de marché inventée, aucun produit tiers nommé.
 *
 * Les slugs doivent rester alignés sur questions.mjs (source des URLs valides).
 */
import type { LinkItem } from '../pageTypes';
import { Q_BUDGET } from './questions/budget';
import { Q_METHODE } from './questions/methode';
import { Q_CHOISIR } from './questions/choisir';
import { Q_TECH } from './questions/tech';
import { Q_OUTILS } from './questions/outils';
import { Q_DEFINITIONS } from './questions/definitions';
import { Q_USAGES } from './questions/usages';
import { Q_PILOTAGE } from './questions/pilotage';
import { Q_ACHAT } from './questions/achat';
import { Q_PRATIQUE } from './questions/pratique';
import { Q_SUITE } from './questions/suite';
import { Q_SUITE_2 } from './questions/suite2';
import { Q_SUITE_3 } from './questions/suite3';

export interface QuestionData {
  /** Titre SERP éventuel (sinon le nom de la page). */
  title?: string;
  description: string;
  /** Réponse courte et citable (40 à 70 mots). */
  answer: string;
  sections: { title: string; paragraphs: string[] }[];
  table?: { title: string; head: string[]; rows: string[][]; note?: string };
  list?: { title: string; intro?: string; items: string[]; ordered?: boolean };
  callout: { tone: 'info' | 'warn' | 'tip'; title: string; text: string };
  faq: { q: string; a: string }[];
  links: LinkItem[];
  keywords: string[];
  method?: string;
}

export const QUESTIONS: Record<string, QuestionData> = {
  ...Q_BUDGET,
  ...Q_METHODE,
  ...Q_CHOISIR,
  ...Q_TECH,
  ...Q_OUTILS,
  ...Q_DEFINITIONS,
  ...Q_USAGES,
  ...Q_PILOTAGE,
  ...Q_ACHAT,
  ...Q_PRATIQUE,
  ...Q_SUITE,
  ...Q_SUITE_2,
  ...Q_SUITE_3,
};
