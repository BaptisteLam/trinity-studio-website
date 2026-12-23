import { useState } from 'react';
import { FreeToolShell, NumberField, eur } from '@/components/tools/FreeTool';

const faqs = [
  { q: 'Comment calcule-t-on la rentabilité d’un projet ?', a: 'Marge = prix facturé − (heures passées × coût horaire chargé) − achats et sous-traitance. Taux de marge = marge ÷ prix facturé. Comparez-le à votre objectif.' },
  { q: 'Que signifie le taux horaire réel ?', a: 'C’est le prix facturé ramené aux heures effectivement passées. S’il est inférieur à votre coût horaire chargé, le projet perd de l’argent.' },
  { q: 'Pourquoi les heures prévues et réelles divergent-elles ?', a: 'Les modifications de périmètre, les échanges non facturés et les retards de décision absorbent du temps. Un suivi des heures par projet permet de les repérer tôt.' },
  { q: 'Peut-on suivre la rentabilité en continu ?', a: 'Oui. Une application web sur-mesure rattache heures, achats et facturation à chaque projet et alerte quand la marge passe sous un seuil. Les projets vont de 5 000 à 20 000 €.' },
];

const CalculateurRentabiliteProjet = () => {
  const [price, setPrice] = useState(12000);
  const [hours, setHours] = useState(110);
  const [plannedHours, setPlannedHours] = useState(80);
  const [rate, setRate] = useState(45);
  const [purchases, setPurchases] = useState(1500);

  const cost = hours * rate + purchases;
  const margin = price - cost;
  const marginRate = price > 0 ? (margin / price) * 100 : 0;
  const realRate = hours > 0 ? (price - purchases) / hours : 0;
  const overrun = plannedHours > 0 ? ((hours - plannedHours) / plannedHours) * 100 : 0;

  return (
    <FreeToolShell
      path="/calculateur-rentabilite-projet"
      seoTitle="Calculateur de rentabilité d’un projet ou d’un chantier | Trinity Studio"
      seoDescription="Calculez la marge, le taux de marge et le taux horaire réel d’un projet à partir du prix facturé, des heures passées et des achats. Gratuit, sans e-mail."
      keywords="calcul rentabilité projet, marge par projet, taux horaire réel, rentabilité chantier, suivi des heures"
      crumb="Rentabilité d'un projet"
      h1="Calculateur de rentabilité d’un projet ou d’un chantier"
      intro="Un projet facturé n’est pas forcément un projet rentable. Saisissez prix, heures et achats pour connaître la marge réelle. Les valeurs de départ sont des exemples à remplacer par les vôtres. Le calcul se fait dans votre navigateur, sans e-mail."
      formTitle="Suivre la rentabilité de chaque projet"
      formText="Gratuit, sans engagement, réponse sous 24 h ouvrées."
      prefill={{ solutionOption: 'metier', context: { fam: 'calculateur-rentabilite-projet', est: `${marginRate.toFixed(0)} % de marge` } }}
      faqs={faqs}
      related={[{ to: '/automatiser/suivi-de-rentabilite-projets', label: 'Automatiser le suivi de rentabilité' }, { to: '/calculateur-cout-horaire-salarie', label: 'Calculer le coût horaire chargé' }]}
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <NumberField label="Prix facturé HT" value={price} onChange={setPrice} step={500} suffix="€" />
        <NumberField label="Heures réellement passées" value={hours} onChange={setHours} step={5} max={100000} />
        <NumberField label="Heures prévues au devis" value={plannedHours} onChange={setPlannedHours} step={5} max={100000} />
        <NumberField label="Coût horaire chargé" value={rate} onChange={setRate} step={1} suffix="€/h" />
        <NumberField label="Achats et sous-traitance" value={purchases} onChange={setPurchases} step={100} suffix="€" />
      </div>
      <div className="mt-8 border border-border/60 rounded-2xl p-6 bg-card/60" aria-live="polite">
        <p className="text-sm text-muted-foreground mb-1">Marge du projet</p>
        <p className="text-3xl font-bold mb-3">{eur(margin)} ({marginRate.toFixed(1)} %)</p>
        <p className="text-sm text-muted-foreground mb-1">Taux horaire réel (hors achats)</p>
        <p className="text-xl font-semibold mb-3">{eur(realRate)} / heure</p>
        <p className="text-sm text-muted-foreground mb-1">Dépassement des heures prévues</p>
        <p className="text-xl font-semibold">{overrun.toFixed(0)} %</p>
        <p className="text-xs text-muted-foreground mt-4">Calcul indicatif : il ne répartit pas les frais généraux et suppose un coût horaire unique.</p>
      </div>
    </FreeToolShell>
  );
};

export default CalculateurRentabiliteProjet;
