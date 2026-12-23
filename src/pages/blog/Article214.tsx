import { Link } from 'react-router-dom';
import ArticleLayout from '@/components/blog/ArticleLayout';
import { ArticleCta } from '@/components/blog/ArticleCta';
import { PriceScope } from '@/components/blog/PriceScope';
import heroImage from '@/assets/blog/article79-hero.jpg';

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Combien coûte une application web sur-mesure pour une compagnie de taxis ou de VTC ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Chez Trinity Studio, une application web sur-mesure pour compagnie de taxis ou société de VTC (réservation en ligne et au standard, dispatch, application chauffeur, comptes entreprises et facturation mensuelle) coûte entre 6 000 et 12 000 € pour un premier périmètre, livrée en 8 à 14 semaines." }
    },
    {
      "@type": "Question",
      "name": "Les entreprises clientes peuvent-elles être facturées au mois ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. Chaque entreprise a un compte avec ses voyageurs autorisés et ses centres de coût, et reçoit un relevé mensuel détaillé de ses courses." }
    },
    {
      "@type": "Question",
      "name": "Les chauffeurs indépendants peuvent-ils utiliser l'application ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. Chaque chauffeur, salarié ou partenaire, dispose de l'application avec ses courses, ses statuts et son historique, selon les droits que vous définissez." }
    }
  ]
};

const Article214 = () => {
  return (
    <ArticleLayout
      title="Application web sur-mesure pour compagnie de taxis et VTC : réservations, dispatch, chauffeurs et comptes entreprises"
      description="Compagnies de taxis, sociétés de VTC et transport de personnes avec chauffeur : réservation en ligne, dispatch des courses, application chauffeur, comptes entreprises, facturation mensuelle et suivi de l'activité. De 6 000 à 12 000 €."
      keywords="application web taxi sur mesure, application web VTC réservation, dispatch courses chauffeurs application web, application chauffeur VTC, compte entreprise transport chauffeur, facturation mensuelle taxi entreprise"
      readTime="10 min"
      date="Octobre 2026"
      datePublished="2026-10-08"
      heroImage={heroImage}
      wordCount={1350}
      extraStructuredData={faqSchema}
    >
      <p>
        Une compagnie de taxis ou une société de VTC reçoit des réservations par téléphone, par e-mail, par le site et de la part d'entreprises clientes qui veulent une facture mensuelle. Il faut attribuer chaque course au bon chauffeur, prévenir le client, suivre l'activité et facturer sans oubli. Les plateformes grand public prennent une commission et gardent la relation client. Une <strong>application web sur-mesure</strong> garde vos clients chez vous : chez Trinity Studio, un premier périmètre coûte <strong>entre 6 000 et 12 000 €</strong>.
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
            <tr><td className="border border-border p-3">Réservation</td><td className="border border-border p-3">Site, application, téléphone, prix estimé</td></tr>
            <tr><td className="border border-border p-3">Dispatch</td><td className="border border-border p-3">Attribution des courses, disponibilités, zones</td></tr>
            <tr><td className="border border-border p-3">Chauffeur</td><td className="border border-border p-3">Application, navigation, statut, encaissement</td></tr>
            <tr><td className="border border-border p-3">Entreprises</td><td className="border border-border p-3">Comptes, voyageurs autorisés, centres de coût</td></tr>
            <tr><td className="border border-border p-3">Facturation</td><td className="border border-border p-3">Courses à l'unité, relevés mensuels, relances</td></tr>
            <tr><td className="border border-border p-3">Pilotage</td><td className="border border-border p-3">Courses, revenu par chauffeur, retards</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Le socle est celui d'une <Link to="/offres/plateforme-reservation">plateforme de réservation sur-mesure</Link> ;
        le <Link to="/cout/plateforme-reservation">simulateur de prix</Link> donne une première fourchette.
      </p>
      <PriceScope />

      <ArticleCta
        title="Vos clients réservent chez vous, sans commission"
        text="Décrivez votre activité, vos équipes et vos outils actuels : vous recevez un devis détaillé sous 24 h, prix ferme plafonné à 20 000 € par lot."
        offerHref="/offres/plateforme-reservation"
        offerLabel="Voir l'offre"
      />

      <h2>Réservation et prix estimé</h2>
      <p>
        Le client réserve sur votre site ou votre application, voit un prix estimé selon le trajet et l'horaire, et reçoit la confirmation puis les informations du chauffeur. Le standard saisit les réservations téléphoniques dans le même outil. Les principes sont détaillés dans notre article sur la <Link to="/blog/plateforme-reservation-sur-mesure-prise-rendez-vous">plateforme de réservation</Link> et celui sur le <Link to="/blog/calculateur-simulateur-en-ligne-leads">simulateur en ligne</Link>.
      </p>

      <h2>Dispatch et application chauffeur</h2>
      <p>
        Les courses sont attribuées selon la disponibilité, la position et le type de véhicule, manuellement ou automatiquement. Le chauffeur accepte la course, suit l'itinéraire et met à jour son statut, ce qui informe le client. Le principe rejoint notre article sur le <Link to="/blog/application-web-tms-gestion-transport-tournees-sur-mesure">transport et tournées</Link> et celui sur l'<Link to="/blog/application-web-ambulance-transport-sanitaire-regulation">ambulance et la régulation</Link>.
      </p>

      <h2>Comptes entreprises et facturation</h2>
      <p>
        Les entreprises clientes ont un compte avec leurs voyageurs autorisés et leurs centres de coût, et reçoivent un relevé mensuel. Les paiements à la course passent par <Link to="/integrations/stripe">Stripe</Link>, les factures vers <Link to="/integrations/pennylane">Pennylane</Link>. Le principe est celui d'un <Link to="/blog/portail-client-extranet-b2b-sur-mesure">portail client</Link>, et le <Link to="/blog/application-web-metier-sur-mesure-par-secteur-guide">guide par secteur</Link> recense d'autres métiers du transport.
      </p>

      <h2>Par quoi commencer ?</h2>
      <ol>
        <li>Lot 1 : réservation en ligne et au standard, prix estimé.</li>
        <li>Lot 2 : dispatch des courses et application chauffeur.</li>
        <li>Lot 3 : comptes entreprises, facturation mensuelle et tableaux de bord.</li>
      </ol>
      <p>
        Les réservations tenues dans un agenda se reprennent ; voir <Link to="/migration/agenda-partage">remplacer un agenda partagé</Link>. Si vos chauffeurs s'organisent par messagerie, voir <Link to="/migration/groupes-whatsapp">remplacer des groupes WhatsApp</Link>.
      </p>

      <ArticleCta
        title="Votre compagnie de transport indépendante"
        text="Réservation, dispatch, application chauffeur, comptes entreprises et facturation : lot par lot, à prix ferme, code source livré, hébergé en France."
        offerHref="/cout/plateforme-reservation"
        offerLabel="Simuler le prix"
      />

      <h2>Questions fréquentes</h2>
      <h3>Combien coûte une application web pour taxis ou VTC ?</h3>
      <p>Entre 6 000 et 12 000 € pour un premier périmètre chez Trinity Studio, livré en 8 à 14 semaines.</p>
      <h3>Peut-on facturer les entreprises au mois ?</h3>
      <p>Oui, avec relevé détaillé.</p>
      <h3>Les chauffeurs partenaires ont-ils l'application ?</h3>
      <p>Oui, selon vos règles.</p>
      <h2>À lire aussi</h2>
      <ul>
          <li><a href="/blog/application-web-autocariste-transport-voyageurs-sur-mesure">Application web pour autocariste</a></li>
      </ul>
    </ArticleLayout>
  );
};

export default Article214;
