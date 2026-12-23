import { useState } from 'react';
import { FreeToolShell, NumberField, eur } from '@/components/tools/FreeTool';

const faqs = [
  { q: 'Comment calcule-t-on les pénalités de retard d’une facture ?', a: 'Montant TTC de la facture × taux de pénalité annuel × nombre de jours de retard ÷ 365. Le taux figure dans vos conditions de règlement ; il ne peut pas être inférieur à trois fois le taux d’intérêt légal en vigueur.' },
  { q: 'L’indemnité forfaitaire de 40 € est-elle automatique ?', a: 'Elle est due de plein droit, pour chaque facture payée en retard, entre professionnels. Elle s’ajoute aux pénalités. Une indemnisation supérieure peut être demandée sur justificatifs.' },
  { q: 'Quels sont les délais de paiement maximaux ?', a: 'Sauf accord entre les parties, 30 jours après la réception de la marchandise ou l’exécution de la prestation. Par accord, le délai ne peut dépasser 60 jours à compter de la date de la facture, ou 45 jours fin de mois.' },
  { q: 'Peut-on relancer automatiquement les factures en retard ?', a: 'Oui. Une application web sur-mesure repère les factures échues, envoie les relances au bon moment, calcule pénalités et indemnité et prévient une personne seulement si le client ne répond plus. Les projets vont de 5 000 à 20 000 €.' },
];

const CalculateurPenalitesRetard = () => {
  const [amount, setAmount] = useState(3600);
  const [days, setDays] = useState(30);
  const [rate, setRate] = useState(12);
  const [count, setCount] = useState(1);

  const penalty = (amount * (rate / 100) * days) / 365;
  const perInvoice = penalty + 40;
  const total = perInvoice * count;

  return (
    <FreeToolShell
      path="/calculateur-penalites-retard-paiement"
      seoTitle="Calculateur de pénalités de retard de paiement | Trinity Studio"
      seoDescription="Calculez les pénalités de retard et l’indemnité forfaitaire de 40 € d’une facture impayée entre professionnels, et rappelez les délais de paiement légaux."
      keywords="calcul pénalités de retard facture, indemnité forfaitaire recouvrement 40 euros, délai de paiement légal, relance facture impayée"
      crumb="Pénalités de retard"
      h1="Calculateur de pénalités de retard de paiement"
      intro="Entre professionnels, une facture payée en retard donne droit à des pénalités et à une indemnité forfaitaire de 40 €. Les valeurs de départ sont des exemples : remplacez-les par les vôtres. Le calcul se fait dans votre navigateur, sans e-mail."
      formTitle="Automatiser les relances de vos factures"
      formText="Gratuit, sans engagement, réponse sous 24 h ouvrées."
      prefill={{ solutionOption: 'metier', context: { fam: 'calculateur-penalites', est: `${Math.round(total)} €` } }}
      faqs={faqs}
      related={[{ to: '/automatiser/relance-factures-impayees', label: 'Automatiser la relance des factures impayées' }, { to: '/calculateur-cout-ressaisie', label: 'Chiffrer le coût de la ressaisie' }]}
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <NumberField label="Montant TTC de la facture" value={amount} onChange={setAmount} step={100} suffix="€" help="Le calcul s’applique en principe au montant toutes taxes comprises." />
        <NumberField label="Jours de retard" value={days} onChange={setDays} max={3650} />
        <NumberField label="Taux de pénalité annuel" value={rate} onChange={setRate} step={0.5} max={100} suffix="%" help="Taux prévu dans vos conditions de règlement : au moins trois fois le taux d’intérêt légal en vigueur." />
        <NumberField label="Nombre de factures concernées" value={count} onChange={setCount} min={1} max={10000} />
      </div>
      <div className="mt-8 border border-border/60 rounded-2xl p-6 bg-card/60" aria-live="polite">
        <p className="text-sm text-muted-foreground mb-1">Pénalités de retard par facture</p>
        <p className="text-2xl font-bold mb-3">{eur(penalty)}</p>
        <p className="text-sm text-muted-foreground mb-1">Avec l’indemnité forfaitaire de recouvrement de 40 €</p>
        <p className="text-xl font-semibold mb-3">{eur(perInvoice)} par facture</p>
        <p className="text-sm text-muted-foreground mb-1">Total pour {count} {count > 1 ? 'factures' : 'facture'}</p>
        <p className="text-3xl font-bold">{eur(total)}</p>
        <p className="text-xs text-muted-foreground mt-4">Calcul indicatif à vérifier avec votre expert-comptable ou votre conseil : les conditions de règlement, le taux et l’éventuel accord entre les parties peuvent modifier le montant dû.</p>
      </div>
    </FreeToolShell>
  );
};

export default CalculateurPenalitesRetard;
