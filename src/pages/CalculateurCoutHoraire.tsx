import { useState } from 'react';
import { FreeToolShell, NumberField, eur } from '@/components/tools/FreeTool';

const faqs = [
  { q: 'Comment calcule-t-on le coût horaire chargé d’un salarié ?', a: 'Coût annuel chargé = salaire brut annuel × (1 + taux de charges patronales) + autres coûts (mutuelle, équipement, locaux, formation). Coût horaire = coût annuel ÷ heures réellement productives sur l’année.' },
  { q: 'Pourquoi ne pas diviser par toutes les heures payées ?', a: 'Les congés, jours fériés, absences, réunions et tâches non facturables ne produisent pas de valeur directe. Diviser par les heures productives donne un coût horaire plus réaliste, utile pour chiffrer le coût d’une tâche manuelle.' },
  { q: 'Quel taux de charges patronales utiliser ?', a: 'Il dépend de votre situation (rémunération, effectif, secteur, allègements). La valeur proposée est un exemple à remplacer par celle de votre paie ou de votre expert-comptable.' },
  { q: 'À quoi sert ce coût horaire ?', a: 'À chiffrer le coût réel des ressaisies, des relances ou des consolidations manuelles, et donc le retour sur investissement d’une application web sur-mesure.' },
];

const CalculateurCoutHoraire = () => {
  const [gross, setGross] = useState(36000);
  const [charges, setCharges] = useState(42);
  const [other, setOther] = useState(3000);
  const [hours, setHours] = useState(1500);

  const annual = gross * (1 + charges / 100) + other;
  const hourly = hours > 0 ? annual / hours : 0;

  return (
    <FreeToolShell
      path="/calculateur-cout-horaire-salarie"
      seoTitle="Calculateur du coût horaire chargé d’un salarié | Trinity Studio"
      seoDescription="Calculez le coût horaire réel d’un salarié : salaire brut, charges patronales, autres coûts et heures productives. Utile pour chiffrer le coût des tâches manuelles. Gratuit."
      keywords="calcul coût horaire salarié, coût horaire chargé, coût employeur, coût d'une heure de travail, taux horaire interne"
      crumb="Coût horaire chargé"
      h1="Calculateur du coût horaire chargé d’un salarié"
      intro="Pour savoir ce que coûte une tâche répétitive, il faut connaître le coût réel d’une heure de travail. Les valeurs de départ sont des exemples à remplacer par les vôtres. Le calcul se fait dans votre navigateur, sans e-mail."
      formTitle="Chiffrer le coût de vos tâches manuelles"
      formText="Gratuit, sans engagement, réponse sous 24 h ouvrées."
      prefill={{ solutionOption: 'metier', context: { fam: 'calculateur-cout-horaire', est: `${Math.round(hourly)} €/h` } }}
      faqs={faqs}
      related={[{ to: '/calculateur-temps-perdu-taches-manuelles', label: 'Chiffrer le coût des tâches manuelles' }, { to: '/calculateur-cout-ressaisie', label: 'Chiffrer le coût de la ressaisie' }]}
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <NumberField label="Salaire brut annuel" value={gross} onChange={setGross} step={500} suffix="€" />
        <NumberField label="Taux de charges patronales" value={charges} onChange={setCharges} step={0.5} max={100} suffix="%" help="Exemple : à remplacer par la valeur de votre paie." />
        <NumberField label="Autres coûts annuels par salarié" value={other} onChange={setOther} step={100} suffix="€" help="Mutuelle, équipement, locaux, formation, tickets repas…" />
        <NumberField label="Heures productives par an" value={hours} onChange={setHours} step={10} max={3000} help="Après congés, jours fériés, absences et temps non productif." />
      </div>
      <div className="mt-8 border border-border/60 rounded-2xl p-6 bg-card/60" aria-live="polite">
        <p className="text-sm text-muted-foreground mb-1">Coût annuel chargé</p>
        <p className="text-xl font-semibold mb-3">{eur(annual)}</p>
        <p className="text-sm text-muted-foreground mb-1">Coût horaire chargé</p>
        <p className="text-3xl font-bold">{eur(hourly)} / heure</p>
        <p className="text-xs text-muted-foreground mt-4">Calcul indicatif à vérifier avec votre expert-comptable : charges, avantages et temps productif varient selon l’entreprise.</p>
      </div>
    </FreeToolShell>
  );
};

export default CalculateurCoutHoraire;
