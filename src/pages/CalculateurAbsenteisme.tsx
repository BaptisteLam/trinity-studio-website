import { useState } from 'react';
import { FreeToolShell, NumberField, eur } from '@/components/tools/FreeTool';

const faqs = [
  { q: 'Comment calcule-t-on le taux d’absentéisme ?', a: 'Jours d’absence ÷ (effectif × jours théoriquement travaillés) × 100. Les types d’absence à inclure (maladie, accident, congés spéciaux) dépendent de votre définition interne.' },
  { q: 'Comment estimer le coût d’une absence ?', a: 'Coût d’une journée = coût annuel chargé ÷ jours travaillés. Le coût total d’absence inclut aussi le remplacement, les heures supplémentaires et l’impact sur le service, que ce calculateur estime par un coefficient que vous choisissez.' },
  { q: 'Pourquoi un coefficient de remplacement ?', a: 'Une absence désorganise : remplacement, heures supplémentaires, coordination. Le coefficient exprime ce surcoût en pourcentage du coût de la journée ; sa valeur dépend de votre organisation.' },
  { q: 'Comment mieux gérer les absences et les remplacements ?', a: 'Un planning qui propose des remplaçants qualifiés, prévient les équipes et recalcule les heures réduit le temps perdu. Une application web sur-mesure le fait. Les projets vont de 5 000 à 20 000 €.' },
];

const CalculateurAbsenteisme = () => {
  const [staff, setStaff] = useState(40);
  const [workdays, setWorkdays] = useState(218);
  const [absence, setAbsence] = useState(480);
  const [annualCost, setAnnualCost] = useState(48000);
  const [factor, setFactor] = useState(20);

  const rate = staff > 0 && workdays > 0 ? (absence / (staff * workdays)) * 100 : 0;
  const perDay = workdays > 0 ? annualCost / workdays : 0;
  const total = absence * perDay * (1 + factor / 100);

  return (
    <FreeToolShell
      path="/calculateur-cout-absenteisme"
      seoTitle="Calculateur du taux et du coût de l’absentéisme | Trinity Studio"
      seoDescription="Calculez votre taux d’absentéisme et le coût annuel des absences, remplacement compris. Gratuit, sans e-mail, calcul dans votre navigateur."
      keywords="calcul taux d'absentéisme, coût de l'absentéisme, coût d'une journée d'absence, remplacement salarié, planning équipes"
      crumb="Coût de l'absentéisme"
      h1="Calculateur du taux et du coût de l’absentéisme"
      intro="Les absences ont un coût direct et un coût d’organisation. Saisissez votre effectif et vos jours d’absence pour une estimation. Les valeurs de départ sont des exemples à remplacer par les vôtres. Le calcul se fait dans votre navigateur, sans e-mail."
      formTitle="Mieux organiser les remplacements"
      formText="Gratuit, sans engagement, réponse sous 24 h ouvrées."
      prefill={{ solutionOption: 'metier', context: { fam: 'calculateur-absenteisme', est: `${Math.round(total)} €` } }}
      faqs={faqs}
      related={[{ to: '/automatiser/absences-et-remplacements', label: 'Automatiser les remplacements' }, { to: '/automatiser/planning-des-equipes', label: 'Automatiser le planning des équipes' }]}
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <NumberField label="Effectif" value={staff} onChange={setStaff} step={1} max={100000} />
        <NumberField label="Jours travaillés par salarié et par an" value={workdays} onChange={setWorkdays} step={1} max={366} />
        <NumberField label="Jours d’absence sur l’année" value={absence} onChange={setAbsence} step={10} max={1000000} help="Selon la définition retenue par votre entreprise." />
        <NumberField label="Coût annuel chargé moyen par salarié" value={annualCost} onChange={setAnnualCost} step={1000} suffix="€" />
        <NumberField label="Surcoût d’organisation (remplacement, heures supplémentaires)" value={factor} onChange={setFactor} step={5} max={300} suffix="%" help="Exemple à remplacer par votre estimation." />
      </div>
      <div className="mt-8 border border-border/60 rounded-2xl p-6 bg-card/60" aria-live="polite">
        <p className="text-sm text-muted-foreground mb-1">Taux d’absentéisme</p>
        <p className="text-3xl font-bold mb-3">{rate.toFixed(1)} %</p>
        <p className="text-sm text-muted-foreground mb-1">Coût d’une journée de travail</p>
        <p className="text-xl font-semibold mb-3">{eur(perDay)}</p>
        <p className="text-sm text-muted-foreground mb-1">Coût annuel estimé des absences</p>
        <p className="text-2xl font-bold">{eur(total)}</p>
        <p className="text-xs text-muted-foreground mt-4">Estimation indicative : elle ne tient pas compte des indemnisations ni des remboursements éventuels.</p>
      </div>
    </FreeToolShell>
  );
};

export default CalculateurAbsenteisme;
