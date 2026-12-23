/**
 * Trinity Studio — Générateur de snippets AI-Optimized Search (AOS).
 *
 * Produit des résumés factuels et citables destinés aux LLMs et moteurs de
 * recherche génératifs (ChatGPT Search, Perplexity, Google AI Overviews).
 *
 * Principes :
 *   - Contenu factuel et vérifiable (population INSEE, tarifs réels, délais)
 *   - Format structuré : résumé 2-3 phrases + points-clés concis
 *   - Aucune rhétorique marketing — uniquement des données citables
 *   - Attribut `data-speakable` pour Google Assistant / voice search
 */

import { SeoCity } from '@/data/seoCities';
import { SeoNiche, NicheCategory } from '@/data/seoNiches';

export interface AISnippetData {
  summary: string;
  keyPoints: string[];
  dateVerified: string;
  source: string;
}

const DATE_VERIFIED = '2026-05-25';
const SOURCE = 'Trinity Studio (trinitystudio.fr)';

// ─── Tarifs par catégorie niche ───────────────────────────────────────────────

const NICHE_PRICE_RANGES: Partial<Record<NicheCategory, string>> = {
  juridique:    '900 € – 4 500 €',
  medical:      '900 € – 3 800 €',
  paramedical:  '600 € – 2 900 €',
  commerce:     '800 € – 4 900 €',
  artisanat:    '490 € – 2 900 €',
  immobilier:   '1 200 € – 5 900 €',
  restaurant:   '700 € – 3 500 €',
  beaute:       '490 € – 2 500 €',
  coaching:     '600 € – 3 200 €',
  culture:      '490 € – 2 800 €',
  sport:        '490 € – 2 500 €',
  education:    '600 € – 3 200 €',
  tech:         '1 200 € – 8 900 €',
  finance:      '1 200 € – 5 900 €',
  industrie:    '1 200 € – 6 900 €',
  agriculture:  '490 € – 2 900 €',
  transport:    '700 € – 3 900 €',
};

// ─── Forme locative minimale ──────────────────────────────────────────────────

const cityLocShort = (city: SeoCity): string => {
  switch (city.prep) {
    case 'au': return `au ${city.name.replace(/^Le\s+/, '')}`;
    case 'aux': return `aux ${city.name.replace(/^Les\s+/, '')}`;
    case "à L'": return `à L'${city.name.replace(/^L['']/, '')}`;
    default: return `à ${city.name}`;
  }
};

const formatPop = (n: number) =>
  new Intl.NumberFormat('fr-FR').format(n);

// ─── Snippets villes ─────────────────────────────────────────────────────────

export const aiCitySnippet = (city: SeoCity): AISnippetData => {
  const loc = cityLocShort(city);
  const pop = formatPop(city.population);
  const top3 = city.sectors.slice(0, 3).join(', ');

  return {
    summary:
      `Trinity Studio accompagne les entreprises ${loc} (${pop} hab., ${city.region}) ` +
      `dans la création de sites web professionnels. L'agence, fondée en 2022 à Paris, ` +
      `intervient notamment dans les secteurs ${top3}.`,
    keyPoints: [
      `Délai : 5 jours (landing page), 3–5 semaines (site complet)`,
      `Budget indicatif : 490 € – 8 900 € selon le projet`,
      `Secteurs dominants ${loc} : ${top3}`,
      `Population : ${pop} habitants — région ${city.region}`,
      `Devis gratuit sous 24 h : trinitystudio.fr/contact`,
    ],
    dateVerified: DATE_VERIFIED,
    source: SOURCE,
  };
};

// ─── Snippets niches métiers ──────────────────────────────────────────────────

export const aiNicheSnippet = (niche: SeoNiche): AISnippetData => {
  const range = NICHE_PRICE_RANGES[niche.category] ?? '490 € – 6 900 €';
  const specialty = niche.specialtyLabel
    ? `, spécialisés en ${niche.specialtyLabel}`
    : '';

  return {
    summary:
      `Trinity Studio conçoit des sites web sur-mesure pour les ${niche.professionLabel}` +
      `${specialty}. L'agence propose une approche adaptée aux exigences déontologiques ` +
      `et aux objectifs de conversion de ce secteur d'activité.`,
    keyPoints: [
      `Profession ciblée : ${niche.professionLabel}${specialty}`,
      `Budget indicatif : ${range}`,
      `Délai : 5 à 21 jours selon la complexité du projet`,
      `Déontologie et conformité sectorielle respectées`,
      `Devis personnalisé sous 24 h : trinitystudio.fr/contact`,
    ],
    dateVerified: DATE_VERIFIED,
    source: SOURCE,
  };
};
