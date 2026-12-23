import { Link } from 'react-router-dom';
import ArticleLayout from '@/components/blog/ArticleLayout';
import { ArticleCta } from '@/components/blog/ArticleCta';
import { PriceScope } from '@/components/blog/PriceScope';
import heroImage from '@/assets/blog/article53-hero.jpg';

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Combien coûte une application web sur-mesure pour un cabinet de géomètre-expert ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Chez Trinity Studio, une application web sur-mesure pour géomètre-expert ou cabinet de topographie (demandes et devis, dossiers par type de mission, planning des équipes terrain, relevés sur tablette, suivi des plans, espace client, facturation et rentabilité) coûte entre 8 000 et 16 000 € pour un premier périmètre, livrée en 10 à 16 semaines." }
    },
    {
      "@type": "Question",
      "name": "L'application web remplace-t-elle nos outils de DAO et de calcul ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Non. Les applications web de dessin et de calcul topographique restent en place. L'application web sur-mesure gère tout ce qui les entoure : demandes, devis, dossiers, planning, terrain, échanges avec les clients et facturation, et rattache les fichiers produits au bon dossier." }
    },
    {
      "@type": "Question",
      "name": "Les équipes terrain travaillent-elles hors connexion ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. La fiche mission, les documents et la saisie des observations restent disponibles sans réseau, et tout se synchronise au retour d'une connexion, ce qui est indispensable en zone rurale." }
    }
  ]
};

const Article165 = () => {
  return (
    <ArticleLayout
      title="Application web sur-mesure pour géomètre-expert et cabinet de topographie : dossiers, relevés terrain, plans et facturation"
      description="Géomètres-experts et cabinets de topographie : demandes et devis, dossiers, planning des équipes terrain, relevés sur tablette, suivi des plans, espace client et facturation. De 8 000 à 16 000 €."
      keywords="application web géomètre expert sur mesure, application web cabinet topographie, application relevé terrain géomètre, suivi dossier bornage division, planning équipes terrain géomètre, espace client géomètre"
      readTime="10 min"
      date="Octobre 2026"
      datePublished="2026-10-08"
      heroImage={heroImage}
      wordCount={1350}
      extraStructuredData={faqSchema}
    >
      <p>
        Un cabinet de géomètre-expert traite en parallèle des bornages, des divisions, des plans topographiques, des copropriétés et des missions pour les collectivités ou les promoteurs. Chaque dossier passe par un devis, une ou plusieurs interventions sur le terrain, la production des plans et documents, puis des échanges avec le client et les administrations. Quand tout se suit dans un tableur et des dossiers réseau, les délais s'allongent et la rentabilité par dossier reste inconnue. Une <strong>application web sur-mesure</strong> fluidifie le cabinet : chez Trinity Studio, un premier périmètre coûte <strong>entre 8 000 et 16 000 €</strong>.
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
            <tr><td className="border border-border p-3">Demandes</td><td className="border border-border p-3">Formulaire en ligne par type de mission, pièces jointes, localisation</td></tr>
            <tr><td className="border border-border p-3">Devis</td><td className="border border-border p-3">Chiffrage par type de mission, surface et complexité</td></tr>
            <tr><td className="border border-border p-3">Dossiers</td><td className="border border-border p-3">Étapes, échéances, documents, intervenants, historique</td></tr>
            <tr><td className="border border-border p-3">Terrain</td><td className="border border-border p-3">Planning des équipes et du matériel, fiche mission sur tablette, photos</td></tr>
            <tr><td className="border border-border p-3">Production</td><td className="border border-border p-3">Suivi des plans et documents, contrôle avant envoi</td></tr>
            <tr><td className="border border-border p-3">Facturation</td><td className="border border-border p-3">Acomptes, situations, solde, rentabilité par dossier</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Le socle est celui d'une <Link to="/offres/application-mobile-metier">application mobile métier</Link> ;
        le <Link to="/cout/application-mobile-metier">simulateur de prix</Link> donne une première fourchette.
      </p>
      <PriceScope />

      <ArticleCta
        title="Des dossiers qui avancent sans relance"
        text="Décrivez vos missions, vos équipes et vos outils actuels : vous recevez un devis détaillé sous 24 h, prix ferme plafonné à 20 000 € par lot."
        offerHref="/offres/application-mobile-metier"
        offerLabel="Voir l'offre"
      />

      <h2>Le terrain connecté au bureau</h2>
      <p>
        Chaque mission terrain a sa fiche sur tablette : adresse, accès, points à relever, documents utiles, contacts des riverains. Les photos et observations remontent au dossier sans ressaisie, et les fichiers des instruments sont rattachés automatiquement. Le principe est détaillé dans notre article sur l'<Link to="/blog/application-mobile-metier-sur-mesure-terrain">application mobile de terrain</Link>, et le planning des équipes suit celui de la <Link to="/blog/application-web-gestion-interventions-techniciens-sur-mesure">application web d'interventions</Link>.
      </p>

      <h2>Suivre chaque dossier jusqu'au bout</h2>
      <p>
        Les étapes propres à chaque type de mission sont prédéfinies, avec leurs échéances et les documents attendus. Le cabinet voit d'un coup d'œil les dossiers en retard ou en attente du client. Les principes rejoignent ceux de la <Link to="/blog/application-web-gestion-bureau-etudes-architecte-sur-mesure">application web pour bureau d'études</Link> et de la <Link to="/blog/application-web-gestion-projet-sur-mesure-esn-agences">gestion de projet</Link>. Le client suit l'avancement et télécharge ses documents dans un <Link to="/blog/portail-client-extranet-b2b-sur-mesure">espace client</Link>.
      </p>

      <h2>Devis, facturation et rentabilité</h2>
      <p>
        Le devis se construit à partir de grilles par type de mission, la signature passe par <Link to="/integrations/yousign">Yousign</Link>, et les factures partent vers la comptabilité, par exemple <Link to="/integrations/pennylane">Pennylane</Link>. Le temps passé au bureau et sur le terrain donne la rentabilité réelle de chaque dossier dans un <Link to="/blog/tableau-de-bord-decisionnel-bi-sur-mesure-pme">tableau de bord</Link>. Les cabinets qui travaillent avec des diagnostiqueurs trouveront des points communs avec notre article sur la <Link to="/blog/application-web-diagnostiqueur-immobilier-expertise-sur-mesure">application web pour diagnostiqueur</Link>.
      </p>

      <h2>Par quoi commencer ?</h2>
      <ol>
        <li>Lot 1 : demandes, devis et dossiers par type de mission.</li>
        <li>Lot 2 : planning des équipes et application terrain sur tablette.</li>
        <li>Lot 3 : production, espace client, facturation et rentabilité.</li>
      </ol>
      <p>
        Les dossiers et tableaux de suivi tenus dans des tableurs se reprennent ; voir <Link to="/migration/excel">migrer depuis Excel</Link>. Si votre outil actuel est ancien, voir <Link to="/migration/application-maison-obsolete">remplacer un outil maison obsolète</Link>.
      </p>

      <ArticleCta
        title="Un cabinet plus rapide, des clients mieux informés"
        text="Demandes, devis, terrain, production et facturation : lot par lot, à prix ferme, code source livré, hébergé en France."
        offerHref="/cout/application-mobile-metier"
        offerLabel="Simuler le prix"
      />

      <h2>Questions fréquentes</h2>
      <h3>Combien coûte une application web pour géomètre-expert ?</h3>
      <p>Entre 8 000 et 16 000 € pour un premier périmètre chez Trinity Studio, livré en 10 à 16 semaines.</p>
      <h3>Remplace-t-il les outils de DAO ?</h3>
      <p>Non, il gère tout ce qui les entoure et rattache les fichiers au dossier.</p>
      <h3>Le terrain fonctionne-t-il hors connexion ?</h3>
      <p>Oui, avec synchronisation au retour du réseau.</p>
    </ArticleLayout>
  );
};

export default Article165;
