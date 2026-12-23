import { useState } from 'react';
import { FreeToolShell, NumberField, eur } from '@/components/tools/FreeTool';

const faqs = [
  { q: 'Quelle différence entre taux de marge et taux de marque ?', a: 'Le taux de marge se calcule sur le coût d’achat : (prix de vente HT − coût) ÷ coût. Le taux de marque se calcule sur le prix de vente : (prix de vente HT − coût) ÷ prix de vente HT. Pour un même prix, le taux de marque est toujours inférieur au taux de marge.' },
  { q: 'Comment obtenir un prix de vente à partir d’un taux de marque visé ?', a: 'Prix de vente HT = coût ÷ (1 − taux de marque). Avec un coût de 100 € et un taux de marque de 40 %, le prix est de 166,67 € HT.' },
  { q: 'Qu’est-ce que le coefficient multiplicateur ?', a: 'C’est le rapport entre le prix de vente TTC et le coût d’achat HT. Il intègre la marge et la TVA. Le calculateur affiche aussi le coefficient hors taxes.' },
  { q: 'Peut-on calculer automatiquement les prix de tous les devis ?', a: 'Oui. Une application web sur-mesure applique vos règles de marge, vos remises et vos options à chaque devis, et alerte quand une marge passe sous un seuil. Les projets vont de 5 000 à 20 000 €.' },
];

const CalculateurMargeCoefficient = () => {
  const [cost, setCost] = useState(100);
  const [mode, setMode] = useState<'marque' | 'marge'>('marque');
  const [target, setTarget] = useState(40);
  const [vat, setVat] = useState(20);

  const price = mode === 'marque' ? (target < 100 ? cost / (1 - target / 100) : 0) : cost * (1 + target / 100);
  const gross = price - cost;
  const marginRate = cost > 0 ? (gross / cost) * 100 : 0;
  const markRate = price > 0 ? (gross / price) * 100 : 0;
  const coefHt = cost > 0 ? price / cost : 0;
  const coefTtc = cost > 0 ? (price * (1 + vat / 100)) / cost : 0;

  return (
    <FreeToolShell
      path="/calculateur-taux-de-marge-coefficient"
      seoTitle="Calculateur de taux de marge, taux de marque et coefficient | Trinity Studio"
      seoDescription="Calculez un prix de vente à partir de votre coût et d’une marge visée : taux de marge, taux de marque, coefficient multiplicateur HT et TTC. Gratuit, sans e-mail."
      keywords="calcul taux de marge, calcul taux de marque, coefficient multiplicateur, prix de vente avec marge, marge commerciale"
      crumb="Taux de marge et coefficient"
      h1="Calculateur de taux de marge, taux de marque et coefficient"
      intro="Partez de votre coût et de la marge que vous visez : le calculateur donne le prix de vente HT, le taux de marge, le taux de marque et le coefficient multiplicateur. Les valeurs de départ sont des exemples. Le calcul se fait dans votre navigateur, sans e-mail."
      formTitle="Fiabiliser vos prix et vos devis"
      formText="Gratuit, sans engagement, réponse sous 24 h ouvrées."
      prefill={{ solutionOption: 'metier', context: { fam: 'calculateur-marge', est: `${Math.round(price)} €` } }}
      faqs={faqs}
      related={[{ to: '/automatiser/generation-de-devis', label: 'Automatiser la génération de devis' }, { to: '/comparer/devis-automatises-ou-devis-sur-word', label: 'Devis automatisés ou sur traitement de texte' }]}
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <NumberField label="Coût de revient HT" value={cost} onChange={setCost} step={10} suffix="€" help="Achat, main-d’œuvre et frais directs du produit ou de la prestation." />
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="mode-marge">Marge visée exprimée en</label>
          <select id="mode-marge" className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm" value={mode} onChange={(e) => setMode(e.target.value as 'marque' | 'marge')}>
            <option value="marque">Taux de marque (sur le prix de vente)</option>
            <option value="marge">Taux de marge (sur le coût)</option>
          </select>
        </div>
        <NumberField label="Taux visé" value={target} onChange={setTarget} step={1} max={mode === 'marque' ? 99 : 1000} suffix="%" />
        <NumberField label="Taux de TVA" value={vat} onChange={setVat} step={0.5} max={30} suffix="%" help="Pour le coefficient TTC." />
      </div>
      <div className="mt-8 border border-border/60 rounded-2xl p-6 bg-card/60" aria-live="polite">
        <p className="text-sm text-muted-foreground mb-1">Prix de vente HT</p>
        <p className="text-3xl font-bold mb-4">{eur(price)}</p>
        <p className="text-sm text-muted-foreground">Marge brute : <strong>{eur(gross)}</strong></p>
        <p className="text-sm text-muted-foreground">Taux de marge : <strong>{marginRate.toFixed(1)} %</strong> · Taux de marque : <strong>{markRate.toFixed(1)} %</strong></p>
        <p className="text-sm text-muted-foreground">Coefficient HT : <strong>{coefHt.toFixed(2)}</strong> · Coefficient TTC : <strong>{coefTtc.toFixed(2)}</strong></p>
        <p className="text-xs text-muted-foreground mt-4">Calcul indicatif : il ne tient pas compte des remises, des frais généraux non affectés ni des règles propres à votre secteur.</p>
      </div>
    </FreeToolShell>
  );
};

export default CalculateurMargeCoefficient;
