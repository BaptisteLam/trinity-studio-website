import { Link } from 'react-router-dom';
import ArticleLayout from '@/components/blog/ArticleLayout';
import { ArticleCta } from '@/components/blog/ArticleCta';
import { PriceScope } from '@/components/blog/PriceScope';
import heroImage from '@/assets/blog/article57-hero.jpg';

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Combien coûte un intranet sur-mesure pour une clinique ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Chez Trinity Studio, un intranet sur-mesure pour clinique ou établissement de santé (protocoles et gestion documentaire, plannings et remplacements, événements indésirables, indicateurs qualité et annuaire) coûte entre 10 000 et 18 000 € pour un premier périmètre, livré en 8 à 16 semaines." }
    },
    {
      "@type": "Question",
      "name": "L'intranet aide-t-il à préparer la certification ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. Les protocoles versionnés, les accusés de lecture, les événements indésirables et leurs plans d'action forment des preuves prêtes à présenter, avec des indicateurs à jour." }
    },
    {
      "@type": "Question",
      "name": "Peut-on y stocker des données de patients ?",
      "acceptedAnswer": { "@type": "Answer", "text": "L'intranet est conçu pour l'organisation interne et ne contient pas de dossiers patients. Si un module doit en traiter, il est hébergé chez un hébergeur certifié pour les données de santé." }
    }
  ]
};

const Article241 = () => {
  return (
    <ArticleLayout
      title="Intranet sur-mesure pour clinique et établissement de santé : protocoles, plannings, qualité et communication"
      description="Cliniques, centres de soins, EHPAD et établissements médico-sociaux : protocoles et procédures, plannings et remplacements, déclarations d'événements indésirables, démarche qualité, annuaire, actualités et accès depuis chaque service. De 10 000 à 18 000 €."
      keywords="intranet clinique sur mesure, intranet établissement de santé, intranet EHPAD, gestion documentaire qualité santé, intranet hôpital privé, portail soignants"
      readTime="10 min"
      date="Octobre 2026"
      datePublished="2026-10-08"
      heroImage={heroImage}
      wordCount={1350}
      extraStructuredData={faqSchema}
    >
      <p>
        Dans une clinique, l'information doit être juste et trouvable tout de suite : la dernière version d'un protocole, le planning de la nuit, la procédure en cas d'incident. Quand tout cela vit dans des classeurs, des dossiers partagés et des affichages, les équipes perdent du temps et la certification devient un marathon. Un <strong>intranet sur-mesure</strong>, en application web accessible depuis chaque service, réunit protocoles, plannings et démarche qualité : chez Trinity Studio, un premier périmètre coûte <strong>entre 10 000 et 18 000 €</strong>.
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
            <tr><td className="border border-border p-3">Protocoles</td><td className="border border-border p-3">Versions, validation, accusés de lecture</td></tr>
            <tr><td className="border border-border p-3">Plannings</td><td className="border border-border p-3">Équipes, gardes, remplacements</td></tr>
            <tr><td className="border border-border p-3">Qualité</td><td className="border border-border p-3">Événements indésirables, plans d'action</td></tr>
            <tr><td className="border border-border p-3">Communication</td><td className="border border-border p-3">Actualités, notes de service, alertes</td></tr>
            <tr><td className="border border-border p-3">Annuaire</td><td className="border border-border p-3">Services, postes, astreintes</td></tr>
            <tr><td className="border border-border p-3">Accès</td><td className="border border-border p-3">Postes de soins, tablettes, téléphones</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Le socle est celui d'un <Link to="/offres/intranet-entreprise">intranet d'entreprise sur-mesure</Link> ;
        le <Link to="/cout/intranet-entreprise">simulateur de prix</Link> donne une première fourchette.
      </p>
      <PriceScope />

      <ArticleCta
        title="Les bons protocoles, au bon moment, dans chaque service"
        text="Décrivez votre activité, vos équipes et vos outils actuels : vous recevez un devis détaillé sous 24 h, prix ferme plafonné à 20 000 € par lot."
        offerHref="/offres/intranet-entreprise"
        offerLabel="Voir l'offre"
      />

      <h2>Protocoles et gestion documentaire</h2>
      <p>
        Chaque protocole a son rédacteur, son circuit de validation, sa date de révision et ses versions archivées. Les équipes concernées confirment leur lecture, et la recherche retrouve un document en quelques secondes. L'approche rejoint notre article sur l'<Link to="/blog/intranet-entreprise-sur-mesure-roi-sharepoint">intranet sur-mesure face à SharePoint</Link>.
      </p>

      <h2>Plannings, remplacements et astreintes</h2>
      <p>
        Les plannings par service se consultent en ligne, les demandes de remplacement circulent avec validation du cadre, et l'annuaire des astreintes reste à jour. Le principe est proche de notre article sur le <Link to="/blog/sirh-sur-mesure-vs-payfit-lucca">SIRH sur-mesure</Link>.
      </p>

      <h2>Démarche qualité et certification</h2>
      <p>
        Les événements indésirables se déclarent en quelques clics, sont analysés et suivis jusqu'au plan d'action. Les indicateurs qualité et les preuves documentaires sont prêts pour la certification. Les données restent hébergées en France ; voir aussi notre article sur le <Link to="/blog/portail-patient-sur-mesure-e-sante-hds-rgpd">portail patient</Link> et le <Link to="/blog/application-web-metier-sur-mesure-par-secteur-guide">guide par secteur</Link>.
      </p>

      <h2>Par quoi commencer ?</h2>
      <ol>
        <li>Lot 1 : protocoles, gestion documentaire et accusés de lecture.</li>
        <li>Lot 2 : plannings, remplacements, astreintes et annuaire.</li>
        <li>Lot 3 : événements indésirables, plans d'action et indicateurs qualité.</li>
      </ol>
      <p>
        Si votre intranet actuel est vieillissant, voir <Link to="/migration/intranet-obsolete">remplacer un intranet obsolète</Link>. Les plannings tenus dans des tableurs se reprennent ; voir <Link to="/migration/excel">migrer depuis Excel</Link>.
      </p>

      <ArticleCta
        title="Un intranet au service des soignants"
        text="Protocoles, plannings, qualité et communication : lot par lot, à prix ferme, code source livré, hébergé en France."
        offerHref="/cout/intranet-entreprise"
        offerLabel="Simuler le prix"
      />

      <h2>Questions fréquentes</h2>
      <h3>Combien coûte un intranet de clinique ?</h3>
      <p>Entre 10 000 et 18 000 € pour un premier périmètre chez Trinity Studio, livré en 8 à 16 semaines.</p>
      <h3>L'intranet aide-t-il pour la certification ?</h3>
      <p>Oui, preuves et indicateurs prêts à présenter.</p>
      <h3>Peut-on y stocker des données de patients ?</h3>
      <p>Non par défaut ; sinon hébergement certifié santé.</p>
      <h2>À lire aussi</h2>
      <ul>
          <li><a href="/blog/intranet-collectivite-mairie-agents-sur-mesure">Intranet pour collectivité</a></li>
      </ul>
    </ArticleLayout>
  );
};

export default Article241;
