/**
 * HOC / hook for EN pages.
 * Calls setLanguage('en') synchronously (Zustand is sync, SSR-safe),
 * and resets to 'fr' on unmount.
 */
import { useEffect } from 'react';
import { useTranslation } from '@/hooks/useTranslation';

export function useEnglish() {
  // Synchronous Zustand mutation — safe in renderToString
  useTranslation.getState().setLanguage('en');

  useEffect(() => {
    // Ensure EN is set on CSR mount too
    useTranslation.getState().setLanguage('en');
    return () => {
      useTranslation.getState().setLanguage('fr');
    };
  }, []);
}
