import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FreeToolShell, NumberField, eur } from '@/components/tools/FreeTool';

const faqs = [
  { q: 'Comment est calculé le coût des tâches manuelles ?', a: 'Pour chaque tâche : fréquence par semaine × durée × nombre de personnes × coût horaire × semaines travaillées. Les durées de départ sont des exemples à remplacer par vos mesures.' },
  { q: 'Toutes ces tâches peuvent-elles être automatisées ?', a: 'Rarement en totalité. Le calculateur vous demande la part du temps que vous pensez gagner. Le cadrage gratuit mesure ce qui est réellement automatisable.' },
  { q: 'Par quelle tâche commencer ?', a: 'Par celle qui coûte le plus d’heures et dont les règles sont déjà claires. Un premier lot cible un seul flux, et les suivants s’ajoutent si le premier tient ses promesses.' },
  { q: 'Combien coûte l’automatisation d’une tâche de gestion ?', a: 'Les projets de Trinity Studio vont de 5 000 à 20 000 €, jamais au-delà, selon le nombre de systèmes à brancher. Chaque tâche a sa fiche avec une estimation.' },
];

type Row = { name: string; perWeek: number; minutes: number; people: number };

const initial: Row[] = [
  { name: 'Relance des factures impayées', perWeek: 10, minutes: 10, people: 1 },
  { name: 'Devis rédigés à la main', perWeek: 8, minutes: 30, people: 2 },
  { name: 'Reporting préparé à la main', perWeek: 1, minutes: 120, people: 1 },
  { name: '', perWeek: 0, minutes: 0, people: 1 },
];

const CalculateurTempsPerdu = () => {
  const [rows, setRows] = useState<Row[]>(initial);
  const [rate, setRate] = useState(35);
  const [weeks, setWeeks] = useState(46);
  const [gain, setGain] = useState(70);

  const set = (i: number, patch: Partial<Row>) => setRows((r) => r.map((x, k) => (k === i ? { ...x, ...patch } : x)));
  const hoursYear = rows.reduce((s, r) => s + (r.perWeek * r.minutes * r.people * weeks) / 60, 0);
  const annual = hoursYear * rate;
  const saved = annual * (gain / 100);

  return (
    <FreeToolShell
      path="/calculateur-temps-perdu-taches-manuelles"
      seoTitle="Calculateur : coût des tâches manuelles répétitives | Trinity Studio"
      seoDescription="Listez vos tâches manuelles (relances, devis, reporting, planning) et chiffrez ce qu’elles coûtent chaque année. Résultat immédiat, sans e-mail."
      keywords="coût tâches manuelles, temps perdu tâches répétitives, automatiser tâches administratives, calcul gain automatisation"
      crumb="Tâches manuelles"
      h1="Combien coûtent vos tâches manuelles répétitives ?"
      intro="Listez jusqu’à quatre tâches, avec leur fréquence et leur durée. Les valeurs de départ sont des exemples à remplacer par les vôtres. Le calcul se fait dans votre navigateur, sans e-mail."
      formTitle="Faire chiffrer l’automatisation de vos tâches"
      formText="Gratuit, sans engagement, réponse sous 24 h ouvrées."
      prefill={{ solutionOption: 'metier', context: { fam: 'calculateur-taches-manuelles', est: `${Math.round(annual)} €/an` } }}
      faqs={faqs}
      related={[{ to: '/automatiser', label: 'Toutes les tâches à automatiser' }, { to: '/offres/calculateur-roi', label: 'Calculateur de ROI' }]}
    >
      <div className="space-y-4">
        {rows.map((r, i) => (
          <div key={i} className="grid gap-3 sm:grid-cols-4 border border-border/60 rounded-xl p-4 bg-card/40">
            <label className="sm:col-span-4 block">
              <span className="block text-sm font-medium mb-1">Tâche {i + 1}</span>
              <input value={r.name} onChange={(e) => set(i, { name: e.target.value })} placeholder="Ex. relance des devis" className="w-full rounded-lg border border-border/60 bg-card/60 px-3 py-2 text-base" />
            </label>
            <NumberField label="Fois par semaine" value={r.perWeek} onChange={(v) => set(i, { perWeek: v })} step={0.5} />
            <NumberField label="Minutes par fois" value={r.minutes} onChange={(v) => set(i, { minutes: v })} step={5} />
            <NumberField label="Personnes" value={r.people} onChange={(v) => set(i, { people: v })} min={1} />
          </div>
        ))}
        <div className="grid sm:grid-cols-3 gap-4">
          <NumberField label="Coût horaire chargé" value={rate} onChange={setRate} suffix="€ / h" />
          <NumberField label="Semaines travaillées par an" value={weeks} onChange={setWeeks} max={52} />
          <NumberField label="Part du temps gagnée" value={gain} onChange={setGain} max={100} suffix="%" help="Hypothèse à affiner au cadrage." />
        </div>
      </div>
      <div className="mt-8 border border-border/60 rounded-2xl p-6 bg-card/60" aria-live="polite">
        <p className="text-sm text-muted-foreground mb-1">Temps consacré à ces tâches par an</p>
        <p className="text-2xl font-bold mb-3">{Math.round(hoursYear)} heures</p>
        <p className="text-sm text-muted-foreground mb-1">Coût annuel</p>
        <p className="text-3xl font-bold mb-3">{eur(annual)}</p>
        <p className="text-sm text-muted-foreground mb-1">Récupérable par an, à {gain} %</p>
        <p className="text-xl font-semibold">{eur(saved)}</p>
        <p className="text-sm mt-4">Voir les circuits : <Link to="/automatiser" className="underline">toutes les tâches à automatiser</Link></p>
      </div>
    </FreeToolShell>
  );
};

export default CalculateurTempsPerdu;
