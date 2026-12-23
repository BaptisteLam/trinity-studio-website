import { Link } from 'react-router-dom';
import ArticleLayout from '@/components/blog/ArticleLayout';
import { ArticleCta } from '@/components/blog/ArticleCta';
import { PriceScope } from '@/components/blog/PriceScope';
import heroImage from '@/assets/blog/article30-hero.jpg';

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Combien coûte un intranet sur-mesure pour une collectivité ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Chez Trinity Studio, un intranet sur-mesure pour collectivité (actualités par service, annuaire, procédures, demandes internes avec validation, congés et accès mobile) coûte entre 10 000 et 18 000 € pour un premier périmètre, livré en 8 à 16 semaines." }
    },
    {
      "@type": "Question",
      "name": "Les données sont-elles hébergées en France ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. L'application est hébergée en France, avec des droits par service et par rôle, une journalisation des accès et des sauvegardes régulières, ce qui facilite le respect du RGPD." }
    },
    {
      "@type": "Question",
      "name": "Les agents sans ordinateur peuvent-ils l'utiliser ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. L'intranet est une application web utilisable sur téléphone, avec une connexion simple, pour que les agents techniques, les personnels des écoles et des équipements y accèdent aussi." }
    }
  ]
};

const Article237 = () => {
  return (
    <ArticleLayout
      title="Intranet sur-mesure pour collectivité : agents, services, procédures, demandes internes et annuaire"
      description="Mairies, intercommunalités et syndicats mixtes : actualités des services, annuaire des agents, procédures et notes internes, demandes de matériel et d'intervention, congés, documents et accès depuis les sites distants. De 10 000 à 18 000 €."
      keywords="intranet collectivité sur mesure, intranet mairie, intranet intercommunalité, intranet agents territoriaux, portail agents collectivité, intranet service public"
      readTime="10 min"
      date="Octobre 2026"
      datePublished="2026-10-08"
      heroImage={heroImage}
      wordCount={1350}
      extraStructuredData={faqSchema}
    >
      <p>
        Une collectivité réunit des métiers très différents : administratifs en mairie, agents techniques sur le terrain, animateurs, personnels des écoles et des équipements sportifs. L'information circule par notes papier, e-mails et panneaux d'affichage, et les agents des sites distants restent souvent à l'écart. Un <strong>intranet sur-mesure</strong>, en application web accessible sur ordinateur comme sur téléphone, donne à chaque agent le même accès aux procédures, aux demandes et aux actualités : chez Trinity Studio, un premier périmètre coûte <strong>entre 10 000 et 18 000 €</strong>.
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
            <tr><td className="border border-border p-3">Actualités</td><td className="border border-border p-3">Par service, par site, accusés de lecture</td></tr>
            <tr><td className="border border-border p-3">Annuaire</td><td className="border border-border p-3">Agents, services, élus, organigramme</td></tr>
            <tr><td className="border border-border p-3">Procédures</td><td className="border border-border p-3">Notes, délibérations utiles, modèles</td></tr>
            <tr><td className="border border-border p-3">Demandes</td><td className="border border-border p-3">Matériel, intervention, informatique</td></tr>
            <tr><td className="border border-border p-3">RH</td><td className="border border-border p-3">Congés, formations, entretiens</td></tr>
            <tr><td className="border border-border p-3">Accès</td><td className="border border-border p-3">Ordinateur, téléphone, sites distants</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Le socle est celui d'un <Link to="/offres/intranet-entreprise">intranet d'entreprise sur-mesure</Link> ;
        le <Link to="/cout/intranet-entreprise">simulateur de prix</Link> donne une première fourchette.
      </p>
      <PriceScope />

      <ArticleCta
        title="Tous vos agents informés, même sur le terrain"
        text="Décrivez votre activité, vos équipes et vos outils actuels : vous recevez un devis détaillé sous 24 h, prix ferme plafonné à 20 000 € par lot."
        offerHref="/offres/intranet-entreprise"
        offerLabel="Voir l'offre"
      />

      <h2>Actualités, annuaire et procédures</h2>
      <p>
        Chaque service publie ses actualités et ses notes, avec accusé de lecture pour les consignes importantes. L'annuaire et l'organigramme sont tenus à jour, et les procédures se retrouvent en deux clics. L'approche rejoint notre article sur l'<Link to="/blog/intranet-entreprise-sur-mesure-roi-sharepoint">intranet sur-mesure face à SharePoint</Link> et celui sur l'<Link to="/blog/intranet-reseau-magasins-multi-sites-sur-mesure">intranet multi-sites</Link>.
      </p>

      <h2>Demandes internes et circuits de validation</h2>
      <p>
        Demandes de matériel, d'intervention technique ou d'accès informatique suivent un circuit défini : saisie, validation par le responsable, traitement, clôture. Chaque agent voit où en est sa demande, sans relancer par téléphone. Le principe est proche de notre article sur la <Link to="/blog/application-web-gestion-interventions-techniciens-sur-mesure">gestion des interventions</Link>.
      </p>

      <h2>Ressources humaines et agents de terrain</h2>
      <p>
        Congés, formations et entretiens se demandent en ligne, avec les règles de la collectivité. Les agents techniques et les personnels des écoles accèdent à l'intranet sur téléphone, sans poste dédié. Notre article sur le <Link to="/blog/sirh-sur-mesure-vs-payfit-lucca">SIRH sur-mesure</Link> et le <Link to="/blog/application-web-metier-sur-mesure-par-secteur-guide">guide par secteur</Link> complètent.
      </p>

      <h2>Par quoi commencer ?</h2>
      <ol>
        <li>Lot 1 : actualités, annuaire, organigramme et procédures.</li>
        <li>Lot 2 : demandes internes et circuits de validation.</li>
        <li>Lot 3 : congés, formations et accès mobile des agents.</li>
      </ol>
      <p>
        Si votre intranet actuel est vieillissant, voir <Link to="/migration/intranet-obsolete">remplacer un intranet obsolète</Link>. Les listes tenues dans des tableurs se reprennent ; voir <Link to="/migration/excel">migrer depuis Excel</Link>.
      </p>

      <ArticleCta
        title="Un intranet pensé pour le service public"
        text="Actualités, annuaire, procédures, demandes internes et RH : lot par lot, à prix ferme, code source livré, hébergé en France."
        offerHref="/cout/intranet-entreprise"
        offerLabel="Simuler le prix"
      />

      <h2>Questions fréquentes</h2>
      <h3>Combien coûte un intranet de collectivité ?</h3>
      <p>Entre 10 000 et 18 000 € pour un premier périmètre chez Trinity Studio, livré en 8 à 16 semaines.</p>
      <h3>Les données sont-elles hébergées en France ?</h3>
      <p>Oui, avec droits par rôle et sauvegardes.</p>
      <h3>Les agents sans ordinateur peuvent-ils l'utiliser ?</h3>
      <p>Oui, sur téléphone avec une connexion simple.</p>
      <h2>À lire aussi</h2>
      <ul>
          <li><a href="/blog/intranet-clinique-etablissement-sante-sur-mesure">Intranet pour clinique</a></li>
      </ul>
    </ArticleLayout>
  );
};

export default Article237;
