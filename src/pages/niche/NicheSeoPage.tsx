/**
 * Trinity Studio — Page d'entrée pour les ~2 060 pages hyper-niche
 * profession × sous-spécialité. Reçoit le slug en prop (depuis les routes
 * générées dans App.tsx) et instancie le template unique.
 *
 * Pourquoi le slug en prop plutôt que useParams : React Router v6 ne
 * supporte pas les paramètres au milieu d'un segment d'URL
 * (`/agence-web-pour-:slug` ne match pas). On génère donc une route
 * explicite par niche, en réutilisant le même composant lazy-loaded.
 */
import NicheSeoLandingPage from '@/components/niche/NicheSeoLandingPage';
import { SEO_NICHES_BY_SLUG } from '@/data/seoNiches';
import NotFound from '@/pages/NotFound';

export interface NicheSeoPageProps {
  nicheSlug: string;
}

const NicheSeoPage = ({ nicheSlug }: NicheSeoPageProps) => {
  const niche = SEO_NICHES_BY_SLUG[nicheSlug];
  if (!niche) return <NotFound />;
  return <NicheSeoLandingPage niche={niche} />;
};

export default NicheSeoPage;
