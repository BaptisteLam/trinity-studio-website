/**
 * Trinity Studio — Route d'entrée pour les ~2 000 pages PAA × Ville.
 *
 * URL : /faq/[question-slug]-[city-slug]
 * Résout les entités depuis les slugs reçus en props et instancie le template.
 */
import PAALandingPage from '@/components/paa/PAALandingPage';
import { PAA_QUESTIONS_BY_SLUG } from '@/data/paaQuestions';
import { SEO_CITIES } from '@/data/seoCities';
import NotFound from '@/pages/NotFound';

const CITIES_BY_SLUG = Object.fromEntries(SEO_CITIES.map((c) => [c.slug, c]));

export interface PAASeoPageProps {
  questionSlug: string;
  citySlug: string;
}

const PAASeoPage = ({ questionSlug, citySlug }: PAASeoPageProps) => {
  const question = PAA_QUESTIONS_BY_SLUG[questionSlug];
  const city = CITIES_BY_SLUG[citySlug];
  if (!question || !city) return <NotFound />;
  return <PAALandingPage question={question} city={city} />;
};

export default PAASeoPage;
