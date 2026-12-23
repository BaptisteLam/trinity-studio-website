import { Check, Minus } from 'lucide-react';

const INCLUDED = [
  'Cadrage du besoin et périmètre écrit du lot',
  'Maquettes des écrans validées avec vous',
  'Développement, tests et recette du lot',
  'Mise en ligne sur un hébergement en France',
  'Prise en main par vos utilisateurs',
  'Code source livré, qui vous appartient',
];

const EXCLUDED = [
  "Hébergement mensuel et noms de domaine",
  "Abonnements d'outils tiers (paiement, e-mails, API payantes)",
  'Évolutions hors du périmètre écrit du lot',
  'Maintenance et évolutions après la mise en service',
];

/**
 * Encart « ce que comprend le prix » placé sous la fourchette de prix d'un
 * article : il rend le prix comparable à celui d'une agence (même périmètre)
 * et évite l'effet « trop bon marché pour être sérieux ».
 */
export function PriceScope() {
  return (
    <aside className="not-prose my-8 grid gap-4 sm:grid-cols-2">
      <div className="p-5 rounded-2xl border border-border bg-muted/30">
        <p className="font-semibold text-foreground mb-3">Compris dans le prix d'un lot</p>
        <ul className="space-y-2 text-sm text-muted-foreground">
          {INCLUDED.map((item) => (
            <li key={item} className="flex gap-2">
              <Check className="h-4 w-4 mt-0.5 shrink-0 text-primary" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div className="p-5 rounded-2xl border border-border bg-muted/30">
        <p className="font-semibold text-foreground mb-3">À prévoir à part</p>
        <ul className="space-y-2 text-sm text-muted-foreground">
          {EXCLUDED.map((item) => (
            <li key={item} className="flex gap-2">
              <Minus className="h-4 w-4 mt-0.5 shrink-0" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
