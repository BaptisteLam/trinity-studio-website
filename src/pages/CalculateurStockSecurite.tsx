import { useState } from 'react';
import { FreeToolShell, NumberField } from '@/components/tools/FreeTool';

const faqs = [
  { q: 'Comment calcule-t-on un stock de sécurité ?', a: 'Une méthode simple : stock de sécurité = (consommation maximale par jour × délai maximal) − (consommation moyenne par jour × délai moyen). Elle protège des variations de demande et de délai observées sur votre historique.' },
  { q: 'Qu’est-ce que le point de commande ?', a: 'C’est le niveau de stock qui déclenche une commande : consommation moyenne par jour × délai moyen de livraison + stock de sécurité. Quand le stock descend à ce niveau, il faut commander.' },
  { q: 'Les résultats sont-ils fiables ?', a: 'Ils valent ce que valent vos données. Utilisez la consommation et les délais réellement observés, et réévaluez-les régulièrement. Pour une analyse statistique plus fine, des méthodes plus avancées existent.' },
  { q: 'Peut-on automatiser le réapprovisionnement ?', a: 'Oui. Une application web sur-mesure calcule le point de commande de chaque référence, prépare la commande fournisseur et alerte avant la rupture. Les projets vont de 5 000 à 20 000 €.' },
];

const CalculateurStockSecurite = () => {
  const [avg, setAvg] = useState(20);
  const [max, setMax] = useState(35);
  const [leadAvg, setLeadAvg] = useState(10);
  const [leadMax, setLeadMax] = useState(16);

  const safety = Math.max(0, max * leadMax - avg * leadAvg);
  const reorder = avg * leadAvg + safety;

  return (
    <FreeToolShell
      path="/calculateur-stock-de-securite"
      seoTitle="Calculateur de stock de sécurité et de point de commande | Trinity Studio"
      seoDescription="Calculez votre stock de sécurité et votre point de commande à partir de la consommation et des délais de livraison. Méthode simple, gratuit, sans e-mail."
      keywords="calcul stock de sécurité, point de commande, seuil de réapprovisionnement, éviter la rupture de stock, gestion de stock"
      crumb="Stock de sécurité"
      h1="Calculateur de stock de sécurité et de point de commande"
      intro="Pour chaque référence, deux nombres évitent les ruptures : le stock de sécurité et le point de commande. Saisissez votre consommation et vos délais observés. Les valeurs de départ sont des exemples. Le calcul se fait dans votre navigateur, sans e-mail."
      formTitle="Automatiser votre réapprovisionnement"
      formText="Gratuit, sans engagement, réponse sous 24 h ouvrées."
      prefill={{ solutionOption: 'metier', context: { fam: 'calculateur-stock', est: `${Math.round(reorder)} unités` } }}
      faqs={faqs}
      related={[{ to: '/automatiser/reapprovisionnement-stock', label: 'Automatiser le réapprovisionnement' }, { to: '/comparer/gestion-de-stock-sur-mesure-ou-tableur', label: 'Stock sur-mesure ou tableur' }]}
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <NumberField label="Consommation moyenne par jour" value={avg} onChange={setAvg} step={1} suffix="unités" />
        <NumberField label="Consommation maximale par jour" value={max} onChange={setMax} step={1} suffix="unités" help="Le pic observé sur votre historique." />
        <NumberField label="Délai moyen de livraison" value={leadAvg} onChange={setLeadAvg} step={1} suffix="jours" />
        <NumberField label="Délai maximal de livraison" value={leadMax} onChange={setLeadMax} step={1} suffix="jours" help="Le délai le plus long observé." />
      </div>
      <div className="mt-8 border border-border/60 rounded-2xl p-6 bg-card/60" aria-live="polite">
        <p className="text-sm text-muted-foreground mb-1">Stock de sécurité</p>
        <p className="text-2xl font-bold mb-3">{Math.round(safety).toLocaleString('fr-FR')} unités</p>
        <p className="text-sm text-muted-foreground mb-1">Point de commande</p>
        <p className="text-3xl font-bold">{Math.round(reorder).toLocaleString('fr-FR')} unités</p>
        <p className="text-xs text-muted-foreground mt-4">Méthode simplifiée à adapter : saisonnalité, lots minimaux et coûts de stockage ne sont pas pris en compte.</p>
      </div>
    </FreeToolShell>
  );
};

export default CalculateurStockSecurite;
