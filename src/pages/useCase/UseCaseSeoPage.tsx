/**
 * Trinity Studio — Route wrapper pour les ~20 pages Use Cases.
 *
 * Reçoit le slug depuis les props (injectées par App.tsx ou le routeur),
 * résout l'entité UseCase et instancie le template UseCasePage.
 *
 * URL : /use-case/site-web-[slug]
 */
import UseCasePage from '@/components/useCase/UseCasePage';
import { USE_CASES_BY_SLUG } from '@/data/useCases';
import NotFound from '@/pages/NotFound';

export interface UseCaseSeoPageProps {
  slug: string;
}

const UseCaseSeoPage = ({ slug }: UseCaseSeoPageProps) => {
  const useCase = USE_CASES_BY_SLUG[slug];
  if (!useCase) return <NotFound />;
  return <UseCasePage useCase={useCase} />;
};

export default UseCaseSeoPage;
