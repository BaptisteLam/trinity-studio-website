import { Link } from 'react-router-dom';
import ArticleLayout from '@/components/blog/ArticleLayout';
import { ArticleCta } from '@/components/blog/ArticleCta';
import { PriceScope } from '@/components/blog/PriceScope';
import heroImage from '@/assets/blog/article6-hero.jpg';

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Combien coûte une application web sur-mesure pour une société d'infogérance ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Chez Trinity Studio, une application web sur-mesure pour prestataire d'infogérance ou de maintenance informatique (tickets et niveaux de service, contrats et forfaits d'heures, temps passé, parc des clients, renouvellements et portail client) coûte entre 6 000 et 12 000 € pour un premier périmètre, livrée en 8 à 14 semaines." }
    },
    {
      "@type": "Question",
      "name": "Les forfaits d'heures sont-ils décomptés automatiquement ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. Le temps saisi sur chaque ticket est déduit du forfait du client, une alerte prévient avant épuisement, et les heures hors forfait sont facturées en fin de mois." }
    },
    {
      "@type": "Question",
      "name": "Peut-on garder nos outils de supervision ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. Les outils de supervision et de prise en main à distance restent en place, et leurs alertes peuvent créer automatiquement des tickets dans l'application web." }
    }
  ]
};

const Article211 = () => {
  return (
    <ArticleLayout
      title="Application web sur-mesure pour infogérance et maintenance informatique : tickets, contrats, parc clients et temps passé"
      description="Prestataires d'infogérance, sociétés de maintenance informatique et intégrateurs : tickets et demandes, contrats et forfaits d'heures, inventaire du parc des clients, interventions, temps passé, renouvellements et portail client. De 6 000 à 12 000 €."
      keywords="application web infogérance sur mesure, application web maintenance informatique, ticketing prestataire informatique, gestion forfait heures support, inventaire parc informatique clients, portail client support informatique"
      readTime="10 min"
      date="Octobre 2026"
      datePublished="2026-10-08"
      heroImage={heroImage}
      wordCount={1350}
      extraStructuredData={faqSchema}
    >
      <p>
        Un prestataire d'infogérance ou de maintenance informatique répond chaque jour à des demandes de clients aux contrats différents : forfaits d'heures, abonnements par poste, interventions facturées au temps. Il gère aussi le parc de chaque client, les licences et les garanties à renouveler. Quand les tickets, les contrats et le temps passé vivent dans trois outils différents, des heures ne sont jamais facturées et des renouvellements passent à la trappe. Une <strong>application web sur-mesure</strong> réunit le support et la facturation : chez Trinity Studio, un premier périmètre coûte <strong>entre 6 000 et 12 000 €</strong>.
      </p>

      <h2>Que couvre l'application web ?</h2>
      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-muted/50">
              <th className="border border-border p-3 text-left">Besoin</th>
              <th className="border border-border p-3 text-left">Réponse sur-mesure</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-3">Tickets</td><td className="border border-border p-3">E-mail, portail, téléphone, priorités, délais</td></tr>
            <tr><td className="border border-border p-3">Contrats</td><td className="border border-border p-3">Forfaits d'heures, abonnements, niveaux de service</td></tr>
            <tr><td className="border border-border p-3">Parc</td><td className="border border-border p-3">Postes, serveurs, licences, garanties par client</td></tr>
            <tr><td className="border border-border p-3">Temps</td><td className="border border-border p-3">Saisie par ticket, décompte des forfaits</td></tr>
            <tr><td className="border border-border p-3">Renouvellements</td><td className="border border-border p-3">Licences, garanties, contrats, relances</td></tr>
            <tr><td className="border border-border p-3">Client</td><td className="border border-border p-3">Portail, suivi des tickets, rapports mensuels</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Le socle est celui d'une <Link to="/offres/application-gestion-metier">application web de gestion métier sur-mesure</Link> ;
        le <Link to="/cout/application-gestion-metier">simulateur de prix</Link> donne une première fourchette.
      </p>
      <PriceScope />

      <ArticleCta
        title="Chaque heure de support facturée"
        text="Décrivez votre activité, vos équipes et vos outils actuels : vous recevez un devis détaillé sous 24 h, prix ferme plafonné à 20 000 € par lot."
        offerHref="/offres/application-gestion-metier"
        offerLabel="Voir l'offre"
      />

      <h2>Tickets et niveaux de service</h2>
      <p>
        Les demandes arrivent par e-mail, par le portail ou par téléphone et deviennent des tickets avec priorité, technicien et délai à respecter selon le contrat. Les principes sont détaillés dans notre article sur le <Link to="/blog/application-web-sav-ticketing-sur-mesure-garanties-retours">ticketing et SAV</Link>, et les interventions sur site suivent la logique de la <Link to="/blog/application-web-gestion-interventions-techniciens-sur-mesure">gestion des interventions</Link>.
      </p>

      <h2>Contrats, temps et facturation</h2>
      <p>
        Le temps passé se saisit sur chaque ticket et se décompte du forfait du client, avec alerte avant épuisement. Les heures hors contrat sont facturées automatiquement en fin de mois. Le suivi rejoint notre article sur les <Link to="/blog/application-web-gestion-contrats-echeances-sur-mesure">contrats et échéances</Link> et celui sur la <Link to="/blog/facture-electronique-2026-application-web-facturation-sur-mesure">application web de facturation</Link>.
      </p>

      <h2>Parc, renouvellements et portail</h2>
      <p>
        Le parc de chaque client recense postes, serveurs, licences et garanties, avec relance avant chaque échéance pour proposer le renouvellement. Le client suit ses tickets et reçoit un rapport mensuel dans son <Link to="/blog/portail-client-extranet-b2b-sur-mesure">portail client</Link>. Les factures partent vers <Link to="/integrations/pennylane">Pennylane</Link>, et le <Link to="/blog/application-web-metier-sur-mesure-par-secteur-guide">guide par secteur</Link> présente d'autres métiers de services aux entreprises.
      </p>

      <h2>Par quoi commencer ?</h2>
      <ol>
        <li>Lot 1 : tickets, priorités et niveaux de service.</li>
        <li>Lot 2 : contrats, temps passé, forfaits et facturation.</li>
        <li>Lot 3 : parc clients, renouvellements et portail client.</li>
      </ol>
      <p>
        Si vos demandes arrivent dans une boîte commune, voir <Link to="/migration/boite-mail-partagee">remplacer une boîte mail partagée</Link>. Si votre outil de support vous limite, voir <Link to="/migration/saas-limite">quitter un SaaS trop limité</Link>.
      </p>

      <ArticleCta
        title="Votre support informatique rentable et suivi"
        text="Tickets, contrats, temps passé, parc et portail client : lot par lot, à prix ferme, code source livré, hébergé en France."
        offerHref="/cout/application-gestion-metier"
        offerLabel="Simuler le prix"
      />

      <h2>Questions fréquentes</h2>
      <h3>Combien coûte une application web pour société d'infogérance ?</h3>
      <p>Entre 6 000 et 12 000 € pour un premier périmètre chez Trinity Studio, livré en 8 à 14 semaines.</p>
      <h3>Les forfaits sont-ils décomptés automatiquement ?</h3>
      <p>Oui, avec alerte et facturation du dépassement.</p>
      <h3>Garde-t-on nos outils de supervision ?</h3>
      <p>Oui, reliés à l'application web.</p>
      <h2>À lire aussi</h2>
      <ul>
          <li><a href="/blog/application-web-installateur-alarme-videosurveillance-sur-mesure">Application web pour installateur d'alarmes</a></li>
      </ul>
    </ArticleLayout>
  );
};

export default Article211;
