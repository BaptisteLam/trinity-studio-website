/**
 * Trinity Studio — Route wrapper pour les ~10 pages Budget.
 *
 * Reçoit le slug depuis les props (injectées par App.tsx ou le routeur),
 * résout l'entité BudgetBracket et instancie le template BudgetPage.
 *
 * URL : /budget/site-web-[slug]
 */
import BudgetPage from '@/components/budget/BudgetPage';
import { BUDGET_BY_SLUG } from '@/data/budgetBrackets';
import NotFound from '@/pages/NotFound';

export interface BudgetSeoPageProps {
  slug: string;
}

const BudgetSeoPage = ({ slug }: BudgetSeoPageProps) => {
  const bracket = BUDGET_BY_SLUG[slug];
  if (!bracket) return <NotFound />;
  return <BudgetPage bracket={bracket} />;
};

export default BudgetSeoPage;
