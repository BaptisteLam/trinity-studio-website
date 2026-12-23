/**
 * Route générique des familles du SEO programmatique v2 (/cout/*, /alternative/*,
 * /integrations/*, /expertise/*, /solutions/* hors piliers…).
 *
 * Source du contenu, par ordre de priorité :
 *  1. rendu serveur : contenu injecté par le prérendu (globalThis.__PAGE__) ;
 *  2. navigateur, page prérendue : JSON embarqué dans le HTML (#__PAGE__) — aucun
 *     chargement de données, hydratation identique au HTML ;
 *  3. navigateur, page non prérendue (navigation interne, longue traîne) : construction à
 *     la demande (chunk builders + shards de données chargés paresseusement).
 */
import { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import PageView from '@/components/programmatic/PageView';
import NotFound from '@/pages/NotFound';
import type { PageContent } from '@/lib/programmatic/pageTypes';

const norm = (p: string) => (p.length > 1 ? p.replace(/\/+$/, '') : p).toLowerCase();

function embedded(pathname: string): PageContent | null {
  const g = globalThis as { __PAGE__?: PageContent };
  if (typeof document === 'undefined') return g.__PAGE__ && g.__PAGE__.path === norm(pathname) ? g.__PAGE__ : null;
  const el = document.getElementById('__PAGE__');
  if (!el?.textContent) return null;
  try {
    const c = JSON.parse(el.textContent) as PageContent;
    return c.path === norm(pathname) ? c : null;
  } catch {
    return null;
  }
}

const ProgrammaticRoute = () => {
  const { pathname } = useLocation();
  const [content, setContent] = useState<PageContent | null>(() => embedded(pathname));
  const [missing, setMissing] = useState(false);
  const [redirect, setRedirect] = useState<string | null>(null);

  useEffect(() => {
    if (content && content.path === norm(pathname)) return;
    let alive = true;
    setMissing(false);
    import('@/lib/programmatic/builders')
      .then(async (m) => ({ c: await m.buildPath(pathname), to: m.redirectFor(pathname) }))
      .then(({ c, to }) => { if (!alive) return; if (c) setContent(c); else if (to) setRedirect(to); else setMissing(true); })
      .catch(() => alive && setMissing(true));
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  if (redirect) return <Navigate to={redirect} replace />;
  if (missing) return <NotFound />;
  if (!content || content.path !== norm(pathname)) {
    return <div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" /></div>;
  }
  return <PageView content={content} />;
};

export default ProgrammaticRoute;
