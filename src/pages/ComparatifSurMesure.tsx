import { InfoPage } from '@/components/tools/InfoPage';

const rows: [string, string, string, string, string][] = [
  ['Coût de départ', 'Faible : abonnement', 'Faible à moyen', 'Moyen à élevé : paramétrage', 'Un budget projet, de 5 000 à 20 000 € chez Trinity Studio'],
  ['Coût dans la durée', 'Croît avec le nombre d’utilisateurs', 'Abonnement, plus des limites de volume', 'Licences et évolutions payantes', 'Pas d’abonnement par utilisateur, maintenance au choix'],
  ['Adaptation à votre process', 'Celle de l’éditeur', 'Bonne, dans les limites de la plateforme', 'Paramétrable, parfois rigide', 'Totale : l’outil suit votre métier'],
  ['Propriété du code', 'Non', 'Non, liée à la plateforme', 'Non', 'Oui, code source livré'],
  ['Délai de mise en route', 'Immédiat', 'Rapide', 'Long', 'Quelques semaines à quelques mois'],
  ['Dépendance à un fournisseur', 'Forte', 'Forte', 'Forte', 'Faible : un développeur du marché peut reprendre'],
];

const steps = [
  { name: 'Lister le process et les utilisateurs', text: 'Notez ce que l’outil doit faire, qui l’utilise et combien de personnes y accèdent.' },
  { name: 'Chiffrer l’outil du marché sur 3 à 5 ans', text: 'Multipliez le prix par utilisateur et par mois par le nombre d’utilisateurs et par la durée.' },
  { name: 'Vérifier l’adéquation au process', text: 'Listez ce que l’outil ne sait pas faire et les contournements qu’il impose.' },
  { name: 'Estimer le budget du sur-mesure', text: 'Utilisez un estimateur de budget, puis faites valider par un cadrage gratuit.' },
  { name: 'Décider, ou combiner', text: 'Gardez l’outil du marché pour la partie standard et développez le reste en sur-mesure si cela réduit le coût total.' },
];

const faqs = [
  { q: 'Quelle est la différence entre un SaaS et une application sur-mesure ?', a: 'Un SaaS est un outil standard loué par abonnement, identique pour tous ses clients. Une application sur-mesure est conçue pour votre process et vous appartient : le code source vous est livré.' },
  { q: 'Le no-code remplace-t-il le sur-mesure ?', a: 'Pour un besoin simple et un petit nombre d’utilisateurs, oui souvent. Les limites apparaissent avec les volumes, les droits d’accès fins et les intégrations, et la plateforme reste propriétaire de votre outil.' },
  { q: 'Peut-on combiner un outil du marché et du sur-mesure ?', a: 'Oui, c’est fréquent. L’outil du marché couvre la partie standard, et une application sur-mesure prend en charge ce qui fait votre spécificité, reliée par des connecteurs.' },
  { q: 'Combien coûte une application sur-mesure chez Trinity Studio ?', a: 'De 5 000 à 20 000 €, jamais au-delà, avec le code source livré et un hébergement en France.' },
];

const howTo = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'Choisir entre une application sur-mesure et un outil du marché',
  description: 'Cinq étapes pour comparer le coût total et l’adéquation d’un outil du marché et d’une application sur-mesure.',
  step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text })),
};

const ComparatifSurMesure = () => (
  <InfoPage
    path="/sur-mesure-saas-no-code-comparatif"
    seoTitle="Sur-mesure, SaaS, no-code : comparatif | Trinity Studio"
    seoDescription="Comparatif clair entre SaaS, no-code, ERP du marché et application sur-mesure : coût, adaptation, propriété du code, délai, dépendance. Et comment choisir en 5 étapes."
    keywords="comparatif sur mesure saas no-code erp, choisir application sur mesure ou saas, propriété du code application"
    crumb="Comparatif sur-mesure, SaaS, no-code"
    h1="Sur-mesure, SaaS, no-code ou ERP du marché : le comparatif"
    answer="Un SaaS ou un ERP du marché convient à un process standard. Le no-code convient à un besoin simple. L’application sur-mesure convient quand le process est votre avantage, que les utilisateurs sont nombreux ou que vous voulez posséder le code. Le bon critère est le coût total sur 3 à 5 ans."
    updated="2026-10-08"
    faqs={faqs}
    extraSchemas={[howTo]}
  >
    <div>
      <h2 className="text-2xl font-bold mb-4">Les quatre options côte à côte</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse min-w-[640px]">
          <thead>
            <tr className="text-left border-b border-border/60">
              <th className="py-2 pr-3">Critère</th><th className="py-2 pr-3">SaaS du marché</th><th className="py-2 pr-3">No-code</th><th className="py-2 pr-3">ERP du marché</th><th className="py-2">Sur-mesure</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r[0]} className="border-b border-border/40 align-top">
                <th scope="row" className="py-2 pr-3 font-medium">{r[0]}</th>
                {r.slice(1).map((c, i) => <td key={i} className="py-2 pr-3 text-muted-foreground">{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
    <div>
      <h2 className="text-2xl font-bold mb-4">Comment choisir en 5 étapes</h2>
      <ol className="list-decimal pl-6 space-y-3 text-muted-foreground leading-relaxed">
        {steps.map((s) => (<li key={s.name}><strong className="text-foreground">{s.name}.</strong> {s.text}</li>))}
      </ol>
      <p className="mt-4 text-sm text-muted-foreground">Outils gratuits : le <a className="text-primary underline" href="/sur-mesure-ou-saas">calculateur sur-mesure ou SaaS</a>, l’<a className="text-primary underline" href="/offres/estimateur">estimateur de budget</a> et les <a className="text-primary underline" href="/chiffres-cles-pme-eti-2026">chiffres clés 2026</a>.</p>
    </div>
  </InfoPage>
);

export default ComparatifSurMesure;
