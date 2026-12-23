import { useEffect } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { useTranslation, detectBrowserLanguage } from './hooks/useTranslation'

// Le HTML prérendu est en français : la langue du navigateur n'est appliquée qu'après
// l'hydratation (useEffect), sinon `t()` rend de l'anglais pendant l'hydratation (#418/#425).
const BrowserLanguage = () => {
  useEffect(() => {
    // Laisse finir l'hydratation des parties lazy avant de basculer de langue.
    const id = window.setTimeout(() => useTranslation.setState({ language: detectBrowserLanguage() }), 1500);
    return () => window.clearTimeout(id);
  }, []);
  return null;
};

const rootEl = document.getElementById('root')!;
// data-ssr="true" is set by prerender-routes.mjs on pages with full SSR HTML.
// Those pages must use hydrateRoot to avoid hydration mismatches.
// Skeleton-only pages (data-ssr absent) use createRoot and discard the skeleton.
if (rootEl.getAttribute('data-ssr') === 'true') {
  hydrateRoot(rootEl, <><App /><BrowserLanguage /></>);
} else {
  createRoot(rootEl).render(<><App /><BrowserLanguage /></>);
}

