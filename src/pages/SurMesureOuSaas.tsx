import { useState } from 'react';
import { FreeToolShell, NumberField, eur } from '@/components/tools/FreeTool';

const faqs = [
  { q: 'Sur-mesure ou SaaS : comment choisir ?', a: 'Le SaaS est rentable quand votre process est standard et que le nombre d’utilisateurs reste faible. Le sur-mesure devient pertinent quand les utilisateurs sont nombreux, quand vous tordez l’outil pour qu’il rentre dans votre métier ou quand votre process est un avantage concurrentiel. Le bon critère est le coût total sur 3 à 5 ans.' },
  { q: 'Quel prix par utilisateur pour un SaaS métier ?', a: 'Les guides d’agences citent 40 à 150 € par utilisateur et par mois pour un SaaS vertical. C’est un repère : saisissez le tarif réel de l’outil que vous comparez.' },
  { q: 'Le calculateur compte-t-il la maintenance du sur-mesure ?', a: 'Oui, si vous renseignez un montant annuel. Par défaut il est à zéro car il dépend du projet : il est chiffré au cadrage gratuit. Vous pouvez aussi reprendre l’application en interne, le code source vous est livré.' },
  { q: 'Peut-on combiner SaaS et sur-mesure ?', a: 'Oui, c’est fréquent : on garde un outil du marché pour la partie standard et on développe en sur-mesure ce qui fait votre spécificité, relié par des connecteurs. Si un outil existant suffit, Trinity Studio le dit au cadrage.' },
  { q: 'Combien coûte une application sur-mesure ?', a: 'Les projets de Trinity Studio vont de 5 000 à 20 000 €, jamais au-delà, avec le code source livré et un hébergement en France.' },
];

const SurMesureOuSaas = () => {
  const [users, setUsers] = useState(40);
  const [price, setPrice] = useState(60);
  const [years, setYears] = useState(3);
  const [budget, setBudget] = useState(12000);
  const [maint, setMaint] = useState(0);

  const saas = users * price * 12 * years;
  const custom = budget + maint * years;
  const diff = saas - custom;
  const monthlyGap = users * price - maint / 12;
  const breakEven = monthlyGap > 0 ? Math.max(1, Math.ceil(budget / monthlyGap)) : null;

  const verdict = diff > 0
    ? { title: `Sur ${years} ans, le sur-mesure coûte ${eur(diff)} de moins`, text: breakEven ? `Avec ces hypothèses, le budget du projet est amorti en environ ${breakEven} mois. Vérifiez aussi que le SaaS comparé couvre bien votre process.` : '' }
    : { title: `Sur ${years} ans, le SaaS coûte ${eur(-diff)} de moins`, text: 'Avec ces hypothèses, un outil du marché est plus économique. Le sur-mesure reste utile si le SaaS ne couvre pas votre process.' };

  return (
    <FreeToolShell
      path="/sur-mesure-ou-saas"
      seoTitle="Sur-mesure ou SaaS : le calculateur du coût total | Trinity Studio"
      seoDescription="Comparez le coût total sur 3 à 5 ans d’un SaaS par abonnement et d’une application web sur-mesure, selon votre nombre d’utilisateurs et votre budget."
      keywords="sur mesure ou saas, coût total saas 5 ans, application sur mesure vs abonnement, comparatif coût application métier"
      crumb="Sur-mesure ou SaaS"
      h1="Sur-mesure ou SaaS : que coûte chaque option sur la durée ?"
      intro="Entrez le tarif de l’outil du marché et votre budget : les valeurs de départ sont des exemples à remplacer. Le calcul se fait dans votre navigateur, sans e-mail."
      formTitle="Faire valider ce calcul sur votre cas"
      formText="Gratuit, sans engagement, réponse sous 24 h ouvrées. Nous vous disons honnêtement si un outil du marché suffit."
      prefill={{ solutionOption: 'metier', budget: Math.min(20000, Math.max(5000, budget)), context: { fam: 'sur-mesure-ou-saas', est: `${users} utilisateurs, ${years} ans` } }}
      faqs={faqs}
      related={[{ to: '/offres/estimateur', label: 'Estimer le budget' }, { to: '/remplacer', label: 'Remplacer un outil par une application web' }]}
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <NumberField label="Nombre d’utilisateurs" value={users} onChange={setUsers} />
        <NumberField label="Prix du SaaS par utilisateur" value={price} onChange={setPrice} suffix="€ / mois" help="Repère observé pour un SaaS métier : 40 à 150 €. Mettez le tarif réel." />
        <NumberField label="Horizon de comparaison" value={years} onChange={setYears} min={1} max={5} suffix="ans" />
        <NumberField label="Budget du projet sur-mesure" value={budget} onChange={setBudget} min={5000} max={20000} step={500} suffix="€" help="Nos projets vont de 5 000 à 20 000 €." />
        <NumberField label="Maintenance annuelle du sur-mesure" value={maint} onChange={setMaint} step={100} suffix="€ / an" help="Chiffrée au cadrage. Zéro si vous reprenez l’application en interne." />
      </div>
      <div className="mt-8 border border-border/60 rounded-2xl p-6 bg-card/60" aria-live="polite">
        <div className="grid grid-cols-2 gap-4 mb-5 text-center">
          <div className="rounded-xl border border-border/60 p-4">
            <p className="text-sm text-muted-foreground">SaaS sur {years} an{years > 1 ? 's' : ''}</p>
            <p className="text-2xl font-bold">{eur(saas)}</p>
          </div>
          <div className="rounded-xl border border-border/60 p-4">
            <p className="text-sm text-muted-foreground">Sur-mesure sur {years} an{years > 1 ? 's' : ''}</p>
            <p className="text-2xl font-bold">{eur(custom)}</p>
          </div>
        </div>
        <h2 className="text-xl font-bold mb-2">{verdict.title}</h2>
        {verdict.text && <p className="text-muted-foreground leading-relaxed">{verdict.text}</p>}
      </div>
    </FreeToolShell>
  );
};

export default SurMesureOuSaas;
