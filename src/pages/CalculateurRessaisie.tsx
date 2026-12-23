import { useState } from 'react';
import { FreeToolShell, NumberField, eur } from '@/components/tools/FreeTool';

const faqs = [
  { q: 'Comment est calculé le coût de la ressaisie ?', a: 'Nombre de personnes × heures par semaine × coût horaire × semaines travaillées dans l’année. Les valeurs affichées au départ sont des exemples : remplacez-les par les vôtres.' },
  { q: 'Une application web supprime-t-elle toute la ressaisie ?', a: 'Rarement la totalité. C’est pourquoi le calculateur vous demande la part du temps que vous pensez gagner. Le cadrage gratuit sert à mesurer ce gain réaliste sur votre process.' },
  { q: 'Que représente le délai de retour sur investissement ?', a: 'C’est le nombre de mois pour que le temps gagné compense le budget du projet, en prenant les budgets de nos projets : 5 000, 10 000 et 20 000 €. C’est une estimation à partir de vos chiffres, pas un engagement.' },
  { q: 'Combien coûte une application qui supprime la ressaisie ?', a: 'Les projets de Trinity Studio vont de 5 000 à 20 000 €, jamais au-delà. Le montant exact dépend du périmètre et des outils à relier, il est chiffré au cadrage gratuit.' },
];

const CalculateurRessaisie = () => {
  const [people, setPeople] = useState(3);
  const [hours, setHours] = useState(4);
  const [rate, setRate] = useState(35);
  const [weeks, setWeeks] = useState(46);
  const [gain, setGain] = useState(70);

  const annual = people * hours * rate * weeks;
  const saved = annual * (gain / 100);
  const monthly = saved / 12;
  const payback = (budget: number) => (monthly > 0 ? `${Math.max(1, Math.ceil(budget / monthly))} mois` : '—');

  return (
    <FreeToolShell
      path="/calculateur-cout-ressaisie"
      seoTitle="Calculateur : coût de la ressaisie et des tableurs | Trinity Studio"
      seoDescription="Chiffrez ce que coûte chaque année la ressaisie de données entre fichiers et outils, et en combien de mois une application web sur-mesure se rembourse."
      keywords="coût ressaisie données, calculateur temps perdu tableur, retour sur investissement application sur mesure"
      crumb="Coût de la ressaisie"
      h1="Combien vous coûte la ressaisie de données ?"
      intro="Entrez vos chiffres : les valeurs de départ sont des exemples à remplacer par les vôtres. Le calcul se fait dans votre navigateur, sans e-mail."
      formTitle="Faire chiffrer votre cas réel"
      formText="Gratuit, sans engagement, réponse sous 24 h ouvrées."
      prefill={{ solutionOption: 'metier', context: { fam: 'calculateur-ressaisie', est: `${Math.round(annual)} €/an` } }}
      faqs={faqs}
      related={[{ to: '/audit-excel-gratuit', label: 'Audit de vos tableurs' }, { to: '/offres/calculateur-roi', label: 'Calculateur de ROI' }]}
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <NumberField label="Personnes concernées" value={people} onChange={setPeople} />
        <NumberField label="Heures par semaine et par personne" value={hours} onChange={setHours} step={0.5} />
        <NumberField label="Coût horaire chargé" value={rate} onChange={setRate} suffix="€ / h" help="Salaire chargé divisé par les heures travaillées." />
        <NumberField label="Semaines travaillées par an" value={weeks} onChange={setWeeks} max={52} />
        <NumberField label="Part du temps que l’application supprimerait" value={gain} onChange={setGain} max={100} suffix="%" help="Hypothèse à affiner au cadrage." />
      </div>
      <div className="mt-8 border border-border/60 rounded-2xl p-6 bg-card/60" aria-live="polite">
        <p className="text-sm text-muted-foreground mb-1">Coût annuel de la ressaisie</p>
        <p className="text-3xl font-bold mb-4">{eur(annual)}</p>
        <p className="text-sm text-muted-foreground mb-1">Temps récupérable par an, à {gain} %</p>
        <p className="text-xl font-semibold mb-5">{eur(saved)}</p>
        <p className="text-sm text-muted-foreground mb-2">Retour sur investissement estimé selon le budget du projet</p>
        <div className="grid grid-cols-3 gap-3 text-center">
          {[5000, 10000, 20000].map((b) => (
            <div key={b} className="rounded-xl border border-border/60 p-3">
              <p className="text-sm text-muted-foreground">{eur(b)}</p>
              <p className="font-semibold">{payback(b)}</p>
            </div>
          ))}
        </div>
      </div>
    </FreeToolShell>
  );
};

export default CalculateurRessaisie;
