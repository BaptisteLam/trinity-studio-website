/**
 * Enveloppe applicative partagée par le client (BrowserRouter) et le rendu serveur
 * (StaticRouter). Un arbre STRICTEMENT identique des deux côtés (providers, frontières
 * Suspense, éléments frères) est ce qui permet une hydratation sans erreur des pages
 * prérendues. Ne pas y ajouter d'élément qui dépende du navigateur au premier rendu.
 */
import { lazy, Suspense, type ComponentType, type ReactNode } from 'react';
import { useMediaQuery } from './hooks/useMediaQuery';
import ScrollToTop from './components/ScrollToTop';
import AttributionTracker from './components/AttributionTracker';
import SiteBackground from './components/layout/SiteBackground';

// Non-critique : code-splitté pour ne pas bloquer le premier affichage.
const Toaster = lazy(() => import('@/components/ui/toaster').then((m) => ({ default: m.Toaster })));
const Sonner = lazy(() => import('@/components/ui/sonner').then((m) => ({ default: m.Toaster })));
const ContactWidget = lazy(() => import('./components/ContactWidget'));
const ExitIntentPopup = lazy(() => import('./components/ExitIntentPopup'));
const CursorFollower = lazy(() => import('./components/layout/CursorFollower'));

export const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
  </div>
);

export function AppChrome({
  Router,
  routerProps,
  children,
}: {
  // BrowserRouter côté client, StaticRouter côté serveur : props différentes.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  Router: ComponentType<any>;
  routerProps?: Record<string, unknown>;
  children?: ReactNode;
}) {
  // Curseur custom : desktop à pointeur fin uniquement (faux au premier rendu → hydratation sûre).
  const enableCursor = useMediaQuery('(hover: hover) and (pointer: fine)');
  return (
    <>
      <Suspense fallback={null}>
        <Toaster />
        <Sonner />
      </Suspense>
      <Router {...routerProps}>
        <ScrollToTop />
        <AttributionTracker />
        <SiteBackground />
        {enableCursor && (
          <Suspense fallback={null}>
            <CursorFollower />
          </Suspense>
        )}
        <Suspense fallback={<PageLoader />}>{children}</Suspense>
        <Suspense fallback={null}>
          <ContactWidget />
        </Suspense>
        <Suspense fallback={null}>
          <ExitIntentPopup />
        </Suspense>
      </Router>
    </>
  );
}
