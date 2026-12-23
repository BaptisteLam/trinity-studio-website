import { Link } from 'react-router-dom';
import ArticleLayout from '@/components/blog/ArticleLayout';
import { ArticleCta } from '@/components/blog/ArticleCta';
import { PriceScope } from '@/components/blog/PriceScope';
import heroImage from '@/assets/blog/article78-hero.jpg';

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Combien coûte une application web sur-mesure pour un transitaire ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Chez Trinity Studio, une application web sur-mesure pour transitaire, commissionnaire de transport ou en douane (cotations, dossiers d'expédition, documents, suivi des expéditions, portail clients, rapprochement des achats et facturation) coûte entre 8 000 et 16 000 € pour un premier périmètre, livrée en 10 à 16 semaines." }
    },
    {
      "@type": "Question",
      "name": "Faut-il remplacer notre application web de dédouanement ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Non. L'application web de dédouanement reste en place pour les déclarations. L'application gère tout ce qui l'entoure, et les données sont échangées entre les deux quand l'application web le permet." }
    },
    {
      "@type": "Question",
      "name": "Connaît-on la marge réelle de chaque dossier ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. Les factures d'achat des compagnies et partenaires sont rapprochées du dossier, et la marge réelle se compare à celle prévue dans la cotation." }
    }
  ]
};

const Article189 = () => {
  return (
    <ArticleLayout
      title="Application web sur-mesure pour transitaire et commissionnaire en douane : dossiers, cotations, documents et suivi des expéditions"
      description="Transitaires, commissionnaires de transport et en douane : cotations, dossiers d'expédition, documents, suivi des conteneurs, portail clients, achats aux transporteurs et facturation. De 8 000 à 16 000 €."
      keywords="application web transitaire sur mesure, application web commissionnaire en douane, gestion dossiers transport international, cotation fret application web, suivi conteneurs portail client, application web freight forwarder"
      readTime="10 min"
      date="Octobre 2026"
      datePublished="2026-10-08"
      heroImage={heroImage}
      wordCount={1350}
      extraStructuredData={faqSchema}
    >
      <p>
        Un transitaire jongle avec des dizaines de dossiers ouverts en même temps : cotations à envoyer vite, réservations auprès des compagnies, documents à réunir, formalités douanières, suivi des conteneurs et refacturation des frais. Chaque dossier passe par plusieurs personnes et plusieurs partenaires, et les clients appellent pour savoir où en est leur marchandise. Avec des e-mails, des tableurs et une application web douane isolé, les marges et les délais se perdent. Une <strong>application web sur-mesure</strong> tient chaque dossier de bout en bout : chez Trinity Studio, un premier périmètre coûte <strong>entre 8 000 et 16 000 €</strong>.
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
            <tr><td className="border border-border p-3">Cotations</td><td className="border border-border p-3">Grilles d'achat, marges, devis envoyés et relancés</td></tr>
            <tr><td className="border border-border p-3">Dossiers</td><td className="border border-border p-3">Expédition, partenaires, étapes, échéances, responsables</td></tr>
            <tr><td className="border border-border p-3">Documents</td><td className="border border-border p-3">Pièces requises, génération, contrôle avant départ</td></tr>
            <tr><td className="border border-border p-3">Suivi</td><td className="border border-border p-3">Statut des expéditions et des conteneurs, alertes de retard</td></tr>
            <tr><td className="border border-border p-3">Clients</td><td className="border border-border p-3">Portail de suivi, documents, factures, demandes de cotation</td></tr>
            <tr><td className="border border-border p-3">Facturation</td><td className="border border-border p-3">Achats rapprochés, refacturation, marge par dossier</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Le socle est celui d'une <Link to="/offres/application-logistique">application web logistique sur-mesure</Link> ;
        le <Link to="/cout/application-logistique">simulateur de prix</Link> donne une première fourchette.
      </p>
      <PriceScope />

      <ArticleCta
        title="Chaque dossier suivi, chaque marge connue"
        text="Décrivez votre activité, vos équipes et vos outils actuels : vous recevez un devis détaillé sous 24 h, prix ferme plafonné à 20 000 € par lot."
        offerHref="/offres/application-logistique"
        offerLabel="Voir l'offre"
      />

      <h2>Des cotations rapides et justes</h2>
      <p>
        Les tarifs des compagnies, transporteurs et agents sont centralisés, et la cotation se construit en quelques minutes avec la marge souhaitée. Le devis part au client, est relancé automatiquement et, une fois accepté, ouvre le dossier sans ressaisie. Le principe rejoint celui du <Link to="/blog/configurateur-cpq-sur-mesure-devis-complexes">configurateur de devis</Link>, et les tarifs partenaires celui du <Link to="/blog/portail-fournisseurs-sur-mesure-achats">portail fournisseurs</Link>.
      </p>

      <h2>Dossiers, documents et douane</h2>
      <p>
        Chaque dossier suit ses étapes avec ses échéances et ses responsables, et la liste des documents requis se contrôle avant le départ. L'outil de dédouanement existant reste en place et échange ses données avec l'application quand c'est possible. Les principes sont détaillés dans notre article sur le <Link to="/blog/application-web-tms-gestion-transport-tournees-sur-mesure">TMS sur-mesure</Link>, et les documents sont rangés comme dans une <Link to="/blog/ged-sur-mesure-gestion-documentaire-pme-eti">GED sur-mesure</Link>.
      </p>

      <h2>Portail clients et marge par dossier</h2>
      <p>
        Les clients suivent leurs expéditions, téléchargent leurs documents et demandent une cotation dans un espace dédié, ce qui réduit fortement les appels. Les factures d'achat sont rapprochées du dossier pour connaître la marge réelle, et les écritures partent vers la comptabilité, par exemple <Link to="/integrations/pennylane">Pennylane</Link>. Le principe est celui d'un <Link to="/blog/portail-client-extranet-b2b-sur-mesure">portail client B2B</Link>.
      </p>

      <h2>Par quoi commencer ?</h2>
      <ol>
        <li>Lot 1 : cotations, tarifs partenaires et ouverture des dossiers.</li>
        <li>Lot 2 : étapes, documents, suivi et alertes de retard.</li>
        <li>Lot 3 : portail clients, rapprochement des achats et marge par dossier.</li>
      </ol>
      <p>
        Les suivis de dossiers tenus dans des tableurs se reprennent ; voir <Link to="/migration/excel">migrer depuis Excel</Link>. Si vos échanges reposent sur une boîte commune, voir <Link to="/migration/boite-mail-partagee">remplacer une boîte mail partagée</Link>.
      </p>

      <ArticleCta
        title="Votre activité de transit pilotée dossier par dossier"
        text="Cotations, dossiers, documents, suivi et marge : lot par lot, à prix ferme, code source livré, hébergé en France."
        offerHref="/cout/application-logistique"
        offerLabel="Simuler le prix"
      />

      <h2>Questions fréquentes</h2>
      <h3>Combien coûte une application web pour transitaire ?</h3>
      <p>Entre 8 000 et 16 000 € pour un premier périmètre chez Trinity Studio, livré en 10 à 16 semaines.</p>
      <h3>Faut-il remplacer l'application web de douane ?</h3>
      <p>Non, il reste en place.</p>
      <h3>Connaît-on la marge par dossier ?</h3>
      <p>Oui, achats rapprochés et comparés à la cotation.</p>
      <h2>À lire aussi</h2>
      <ul>
          <li><a href="/blog/application-web-grossiste-distributeur-b2b-sur-mesure">Application web pour grossiste et distributeur</a></li>
          <li><a href="/blog/application-web-prestataire-logistique-e-commerce-sur-mesure">Application web pour prestataire logistique e-commerce</a></li>
      </ul>
    </ArticleLayout>
  );
};

export default Article189;
