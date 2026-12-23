import { useState } from 'react';
import { FreeToolShell, NumberField, eur } from '@/components/tools/FreeTool';

const faqs = [
  { q: 'Comment estime-t-on le coût des erreurs de saisie ?', a: 'Nombre de saisies par mois × taux d’erreur × (temps de détection et de correction × coût horaire + coût direct moyen d’une erreur) × 12. Le taux d’erreur est le plus difficile à connaître : mesurez-le sur un échantillon.' },
  { q: 'Quel taux d’erreur retenir ?', a: 'Aucune valeur universelle : cela dépend de la saisie, de l’outil et des contrôles. La valeur proposée est un exemple. Relevez les erreurs détectées pendant un mois pour obtenir un chiffre réaliste.' },
  { q: 'Comment réduire les erreurs de saisie ?', a: 'Listes de choix plutôt que texte libre, contrôles de format, détection des doublons, import depuis la source plutôt que ressaisie. Une application web sur-mesure applique ces règles dès la saisie.' },
  { q: 'Le coût direct d’une erreur, c’est quoi ?', a: 'Un avoir, un renvoi, un retard de paiement, un geste commercial. Estimez une moyenne prudente sur vos derniers cas.' },
];

const CalculateurCoutErreursSaisie = () => {
  const [volume, setVolume] = useState(800);
  const [rate, setRate] = useState(2);
  const [minutes, setMinutes] = useState(15);
  const [hourly, setHourly] = useState(30);
  const [direct, setDirect] = useState(20);

  const errors = volume * (rate / 100);
  const monthly = errors * ((minutes / 60) * hourly + direct);
  const yearly = monthly * 12;

  return (
    <FreeToolShell
      path="/calculateur-cout-erreurs-de-saisie"
      seoTitle="Calculateur du coût des erreurs de saisie | Trinity Studio"
      seoDescription="Estimez ce que coûtent chaque année les erreurs de saisie dans vos fichiers et outils : volume, taux d’erreur, temps de correction et coût direct. Gratuit, sans e-mail."
      keywords="coût des erreurs de saisie, taux d'erreur de saisie, réduire les erreurs de saisie, qualité des données, erreurs excel"
      crumb="Erreurs de saisie"
      h1="Calculateur du coût des erreurs de saisie"
      intro="Une erreur de saisie coûte du temps à détecter, à corriger, et parfois de l’argent. Saisissez vos volumes : les valeurs de départ sont des exemples à remplacer par les vôtres. Le calcul se fait dans votre navigateur, sans e-mail."
      formTitle="Supprimer les erreurs à la source"
      formText="Gratuit, sans engagement, réponse sous 24 h ouvrées."
      prefill={{ solutionOption: 'metier', context: { fam: 'calculateur-erreurs-saisie', est: `${Math.round(yearly)} €` } }}
      faqs={faqs}
      related={[{ to: '/questions/comment-reduire-les-erreurs-de-saisie', label: 'Comment réduire les erreurs de saisie' }, { to: '/calculateur-cout-ressaisie', label: 'Chiffrer le coût de la ressaisie' }]}
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <NumberField label="Saisies par mois" value={volume} onChange={setVolume} step={50} max={1000000} />
        <NumberField label="Taux d’erreur" value={rate} onChange={setRate} step={0.5} max={100} suffix="%" help="Exemple à remplacer : mesurez-le sur un échantillon." />
        <NumberField label="Minutes pour détecter et corriger une erreur" value={minutes} onChange={setMinutes} step={5} max={600} suffix="min" />
        <NumberField label="Coût horaire chargé" value={hourly} onChange={setHourly} step={1} suffix="€/h" />
        <NumberField label="Coût direct moyen d’une erreur" value={direct} onChange={setDirect} step={5} suffix="€" help="Avoir, renvoi, geste commercial…" />
      </div>
      <div className="mt-8 border border-border/60 rounded-2xl p-6 bg-card/60" aria-live="polite">
        <p className="text-sm text-muted-foreground mb-1">Erreurs par mois</p>
        <p className="text-xl font-semibold mb-3">{errors.toLocaleString('fr-FR', { maximumFractionDigits: 1 })}</p>
        <p className="text-sm text-muted-foreground mb-1">Coût par mois</p>
        <p className="text-xl font-semibold mb-3">{eur(monthly)}</p>
        <p className="text-sm text-muted-foreground mb-1">Coût par an</p>
        <p className="text-3xl font-bold">{eur(yearly)}</p>
        <p className="text-xs text-muted-foreground mt-4">Estimation indicative fondée uniquement sur vos valeurs. Elle ne tient pas compte des erreurs non détectées ni de l’image auprès de vos clients.</p>
      </div>
    </FreeToolShell>
  );
};

export default CalculateurCoutErreursSaisie;
