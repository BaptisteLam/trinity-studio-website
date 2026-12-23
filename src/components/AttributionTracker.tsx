import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { trackPageView } from '@/lib/attribution';

/** Enregistre chaque navigation pour attribuer les leads à leur page d'origine. */
const AttributionTracker = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    trackPageView(pathname);
  }, [pathname]);
  return null;
};

export default AttributionTracker;
