import { useState } from 'react';
import { FreeToolShell, NumberField, eur } from '@/components/tools/FreeTool';

const faqs = [
  { q: 'Comment calcule-t-on le délai moyen de paiement des clients (DSO) ?', a: 'Créances clients TTC ÷ chiffre d’affaires TTC de la période × nombre de jours de la période. Avec 90 000 € de créances et 360 000 € de chiffre d’affaires TTC sur 365 jours, le délai moyen est d’environ 91 jours.' },
  { q: 'Pourquoi comparer au délai accordé ?', a: 'L’écart entre le délai réel et le délai prévu dans vos conditions de règlement mesure le retard moyen de paiement. C’est lui qui immobilise votre trésorerie et qui justifie les relances.' },
  { q: 'Que représente la trésorerie immobilisée ?', a: 'La part des créances qui dépasse ce que le délai accordé justifierait : si les clients payaient dans le délai prévu, cette somme serait déjà encaissée.' },
  { q: 'Peut-on suivre ce délai automatiquement ?', a: 'Oui. Une application web sur-mesure calcule le délai de paiement par client en continu, déclenche les relances graduées et alerte sur les comptes qui dérivent. Les projets vont de 5 000 à 20 000 €.' },
];

const CalculateurDelaiPaiementClients = () => {
  const [receivables, setReceivables] = useState(90000);
  const [revenue, setRevenue] = useState(360000);
  const [days, setDays] = useState(365);
  const [terms, setTerms] = useState(30);

  const dso = revenue > 0 ? (receivables / revenue) * days : 0;
  const delay = Math.max(0, dso - terms);
  const daily = days > 0 ? revenue / days : 0;
  const locked = delay * daily;

  return (
    <FreeToolShell
      path="/calculateur-delai-moyen-de-paiement-clients"
      seoTitle="Calculateur du délai moyen de paiement des clients (DSO) | Trinity Studio"
      seoDescription="Calculez votre délai moyen de paiement clients (DSO), le retard par rapport à vos conditions et la trésorerie immobilisée. Gratuit, sans e-mail."
      keywords="calcul DSO, délai moyen de paiement clients, créances clients, trésorerie immobilisée, retard de paiement"
      crumb="Délai de paiement clients"
      h1="Calculateur du délai moyen de paiement des clients"
      intro="Combien de jours vos clients mettent-ils réellement à payer, et combien de trésorerie cela immobilise-t-il ? Les valeurs de départ sont des exemples à remplacer par les vôtres. Le calcul se fait dans votre navigateur, sans e-mail."
      formTitle="Raccourcir vos délais d’encaissement"
      formText="Gratuit, sans engagement, réponse sous 24 h ouvrées."
      prefill={{ solutionOption: 'metier', context: { fam: 'calculateur-dso', est: `${Math.round(dso)} jours` } }}
      faqs={faqs}
      related={[{ to: '/automatiser/relance-factures-impayees', label: 'Automatiser la relance des factures' }, { to: '/calculateur-penalites-retard-paiement', label: 'Calculer les pénalités de retard' }]}
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <NumberField label="Créances clients TTC en cours" value={receivables} onChange={setReceivables} step={1000} suffix="€" />
        <NumberField label="Chiffre d’affaires TTC de la période" value={revenue} onChange={setRevenue} step={1000} suffix="€" />
        <NumberField label="Jours de la période" value={days} onChange={setDays} step={30} max={730} />
        <NumberField label="Délai de paiement accordé" value={terms} onChange={setTerms} step={5} max={180} suffix="jours" help="Celui de vos conditions de règlement." />
      </div>
      <div className="mt-8 border border-border/60 rounded-2xl p-6 bg-card/60" aria-live="polite">
        <p className="text-sm text-muted-foreground mb-1">Délai moyen de paiement constaté</p>
        <p className="text-3xl font-bold mb-3">{Math.round(dso)} jours</p>
        <p className="text-sm text-muted-foreground mb-1">Retard moyen par rapport au délai accordé</p>
        <p className="text-xl font-semibold mb-3">{Math.round(delay)} jours</p>
        <p className="text-sm text-muted-foreground mb-1">Trésorerie immobilisée par ce retard</p>
        <p className="text-2xl font-bold">{eur(locked)}</p>
        <p className="text-xs text-muted-foreground mt-4">Calcul indicatif : la saisonnalité et les gros comptes peuvent fausser une moyenne annuelle.</p>
      </div>
    </FreeToolShell>
  );
};

export default CalculateurDelaiPaiementClients;
