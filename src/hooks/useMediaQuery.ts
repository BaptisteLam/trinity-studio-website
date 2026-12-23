import { startTransition, useEffect, useState } from 'react';

/**
 * Renvoie `true` si la media query matche. SSR-safe : `false` au rendu initial
 * (serveur + 1re passe client) puis valeur réelle après montage — évite les
 * mismatches d'hydratation. Sert à NE PAS monter les éléments coûteux/décoratifs
 * (animation hero, curseur custom) sur mobile → moins de JS exécuté sur mobile.
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mql = window.matchMedia(query);
    // startTransition : la mise à jour post-montage ne force pas les frontières Suspense encore en cours
    // d'hydratation à se re-rendre côté client (erreur React #421, perte du HTML prérendu).
    const onChange = () => startTransition(() => setMatches(mql.matches));
    onChange();
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}
