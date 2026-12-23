/**
 * Trinity Studio — Page d'entrée pour les pages Glossaire individuelles.
 *
 * Reçoit termSlug en props (depuis les routes générées dans App.tsx),
 * résout le terme et instancie GlossaryPage.
 *
 * URL : /glossaire/[terme-slug]
 */
import GlossaryPage from '@/components/glossary/GlossaryPage';
import { GLOSSARY_BY_SLUG } from '@/data/glossary';
import NotFound from '@/pages/NotFound';

export interface GlossarySeoPageProps {
  termSlug: string;
}

const GlossarySeoPage = ({ termSlug }: GlossarySeoPageProps) => {
  const term = GLOSSARY_BY_SLUG[termSlug];
  if (!term) return <NotFound />;
  return <GlossaryPage term={term} />;
};

export default GlossarySeoPage;
