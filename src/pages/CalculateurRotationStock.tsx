import { useState } from 'react';
import { FreeToolShell, NumberField, eur } from '@/components/tools/FreeTool';

const faqs = [
  { q: 'Comment calcule-t-on la rotation du stock ?', a: 'Coût des marchandises vendues sur la période ÷ valeur moyenne du stock. Une rotation de 6 signifie que le stock se renouvelle six fois par an.' },
  { q: 'Qu’est-ce que la couverture de stock ?', a: 'C’est le nombre de jours de vente que le stock permet d’assurer : 365 ÷ rotation, ou valeur du stock ÷ coût des ventes journalier.' },
  { q: 'Une rotation élevée est-elle toujours bonne ?', a: 'Non : elle libère de la trésorerie mais, trop élevée, elle expose aux ruptures. L’objectif est un équilibre propre à votre activité et à vos délais d’approvisionnement.' },
  { q: 'Comment améliorer la rotation ?', a: 'Repérer les références dormantes, ajuster les quantités commandées, négocier des livraisons plus fréquentes. Une application web sur-mesure suit la rotation par référence et alerte sur le stock dormant. Les projets vont de 5 000 à 20 000 €.' },
];

const CalculateurRotationStock = () => {
  const [cogs, setCogs] = useState(600000);
  const [stock, setStock] = useState(120000);
  const [dormant, setDormant] = useState(15);

  const rotation = stock > 0 ? cogs / stock : 0;
  const coverage = rotation > 0 ? 365 / rotation : 0;
  const dormantValue = stock * (dormant / 100);

  return (
    <FreeToolShell
      path="/calculateur-rotation-du-stock"
      seoTitle="Calculateur de rotation et de couverture du stock | Trinity Studio"
      seoDescription="Calculez la rotation de votre stock, sa couverture en jours et la valeur du stock dormant. Gratuit, sans e-mail, calcul dans votre navigateur."
      keywords="calcul rotation du stock, couverture de stock en jours, stock dormant, taux de rotation, gestion de stock"
      crumb="Rotation du stock"
      h1="Calculateur de rotation et de couverture du stock"
      intro="Votre stock se renouvelle-t-il assez vite, et combien d’argent dort sur vos étagères ? Les valeurs de départ sont des exemples à remplacer par les vôtres. Le calcul se fait dans votre navigateur, sans e-mail."
      formTitle="Mieux piloter votre stock"
      formText="Gratuit, sans engagement, réponse sous 24 h ouvrées."
      prefill={{ solutionOption: 'metier', context: { fam: 'calculateur-rotation-stock', est: `${rotation.toFixed(1)} rotations` } }}
      faqs={faqs}
      related={[{ to: '/calculateur-stock-de-securite', label: 'Calculer le stock de sécurité' }, { to: '/automatiser/reapprovisionnement-stock', label: 'Automatiser le réapprovisionnement' }]}
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <NumberField label="Coût des marchandises vendues sur un an" value={cogs} onChange={setCogs} step={10000} suffix="€" />
        <NumberField label="Valeur moyenne du stock" value={stock} onChange={setStock} step={5000} suffix="€" />
        <NumberField label="Part estimée du stock dormant" value={dormant} onChange={setDormant} step={1} max={100} suffix="%" help="Références qui n’ont pas bougé depuis longtemps. Exemple à remplacer." />
      </div>
      <div className="mt-8 border border-border/60 rounded-2xl p-6 bg-card/60" aria-live="polite">
        <p className="text-sm text-muted-foreground mb-1">Rotation annuelle</p>
        <p className="text-3xl font-bold mb-3">{rotation.toFixed(1)} fois par an</p>
        <p className="text-sm text-muted-foreground mb-1">Couverture du stock</p>
        <p className="text-xl font-semibold mb-3">{Math.round(coverage)} jours de ventes</p>
        <p className="text-sm text-muted-foreground mb-1">Valeur estimée du stock dormant</p>
        <p className="text-2xl font-bold">{eur(dormantValue)}</p>
        <p className="text-xs text-muted-foreground mt-4">Calcul indicatif : la saisonnalité et les écarts de valeur entre références ne sont pas pris en compte.</p>
      </div>
    </FreeToolShell>
  );
};

export default CalculateurRotationStock;
