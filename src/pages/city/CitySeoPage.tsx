/**
 * Trinity Studio — Page d'entrée pour les 100 pages SEO villes.
 *
 * Reçoit le slug en prop (passé par la route statique générée dans App.tsx),
 * récupère la donnée `SeoCity` correspondante et instancie le template unique
 * `CitySeoLandingPage`.
 *
 * Si le slug est inconnu (cas qui ne devrait pas arriver puisque les routes
 * sont générées depuis la même source), redirige vers /404 via NotFound.
 */
import CitySeoLandingPage from '@/components/city/CitySeoLandingPage';
import { SEO_CITIES_BY_SLUG } from '@/data/seoCities';
import NotFound from '@/pages/NotFound';

export interface CitySeoPageProps {
  citySlug: string;
}

const CitySeoPage = ({ citySlug }: CitySeoPageProps) => {
  const city = SEO_CITIES_BY_SLUG[citySlug];
  if (!city) return <NotFound />;
  return <CitySeoLandingPage city={city} />;
};

export default CitySeoPage;
