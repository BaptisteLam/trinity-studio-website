import { Link } from 'react-router-dom';
import ArticleLayout from '@/components/blog/ArticleLayout';
import { ArticleCta } from '@/components/blog/ArticleCta';
import { PriceScope } from '@/components/blog/PriceScope';
import heroImage from '@/assets/blog/article18-hero.jpg';

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Combien coûte une application web sur-mesure pour un ESAT ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Chez Trinity Studio, une application web sur-mesure pour ESAT ou entreprise adaptée (devis et commandes de sous-traitance, planning des ateliers, compétences et parcours des travailleurs, accompagnement, facturation et reporting) coûte entre 6 000 et 12 000 € pour un premier périmètre, livrée en 8 à 14 semaines." }
    },
    {
      "@type": "Question",
      "name": "Les données d'accompagnement sont-elles protégées ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. Les informations sur les travailleurs ne sont visibles que par les personnes autorisées selon leur rôle, et l'hébergement en France respecte le RGPD." }
    },
    {
      "@type": "Question",
      "name": "Le reporting pour les financeurs est-il automatisé ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. Les indicateurs d'activité et d'accompagnement se calculent à partir des données saisies au quotidien, et les rapports se génèrent sans ressaisie dans un tableur." }
    }
  ]
};

const Article217 = () => {
  return (
    <ArticleLayout
      title="Application web sur-mesure pour ESAT et entreprise adaptée : sous-traitance, ateliers, travailleurs et accompagnement"
      description="ESAT, entreprises adaptées et structures d'insertion : devis et commandes de sous-traitance, planning des ateliers et des équipes, suivi des compétences et des parcours, accompagnement, facturation et reporting. De 6 000 à 12 000 €."
      keywords="application web ESAT sur mesure, application web entreprise adaptée, gestion sous-traitance ESAT, suivi parcours travailleurs ESAT, planning ateliers ESAT, application web structure insertion"
      readTime="10 min"
      date="Octobre 2026"
      datePublished="2026-10-08"
      heroImage={heroImage}
      wordCount={1350}
      extraStructuredData={faqSchema}
    >
      <p>
        Un ESAT ou une entreprise adaptée mène deux missions de front : produire et livrer des prestations à des clients exigeants, et accompagner chaque travailleur dans son parcours. Il faut chiffrer les travaux de sous-traitance, organiser les ateliers et les équipes extérieures, suivre les compétences acquises, préparer les bilans et rendre compte aux financeurs. Les outils du marché couvrent rarement les deux faces. Une <strong>application web sur-mesure</strong> relie la production et l'accompagnement : chez Trinity Studio, un premier périmètre coûte <strong>entre 6 000 et 12 000 €</strong>.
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
            <tr><td className="border border-border p-3">Clients</td><td className="border border-border p-3">Devis, commandes, conditions, historique</td></tr>
            <tr><td className="border border-border p-3">Ateliers</td><td className="border border-border p-3">Planning, postes, équipes, prestations extérieures</td></tr>
            <tr><td className="border border-border p-3">Travailleurs</td><td className="border border-border p-3">Compétences, parcours, objectifs, bilans</td></tr>
            <tr><td className="border border-border p-3">Accompagnement</td><td className="border border-border p-3">Entretiens, projets personnalisés, suivi</td></tr>
            <tr><td className="border border-border p-3">Facturation</td><td className="border border-border p-3">Prestations, relevés, relances</td></tr>
            <tr><td className="border border-border p-3">Reporting</td><td className="border border-border p-3">Activité, indicateurs pour les financeurs</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Le socle est celui d'une <Link to="/offres/application-gestion-metier">application web de gestion métier sur-mesure</Link> ;
        le <Link to="/cout/application-gestion-metier">simulateur de prix</Link> donne une première fourchette.
      </p>
      <PriceScope />

      <ArticleCta
        title="Production et accompagnement dans un même outil"
        text="Décrivez votre activité, vos équipes et vos outils actuels : vous recevez un devis détaillé sous 24 h, prix ferme plafonné à 20 000 € par lot."
        offerHref="/offres/application-gestion-metier"
        offerLabel="Voir l'offre"
      />

      <h2>Sous-traitance et ateliers</h2>
      <p>
        Les demandes des clients deviennent des devis puis des commandes, planifiées dans les ateliers ou confiées aux équipes extérieures selon les postes adaptés et les compétences disponibles. Le suivi rejoint notre article sur le <Link to="/blog/application-web-suivi-production-atelier-sur-mesure">suivi de production</Link> et celui sur le <Link to="/blog/application-web-planning-equipes-sur-mesure">planning des équipes</Link>.
      </p>

      <h2>Compétences et parcours</h2>
      <p>
        Chaque travailleur a son parcours, ses compétences validées, ses objectifs et ses entretiens, consultables par les moniteurs et les chargés d'accompagnement selon leurs droits. Les bilans se préparent à partir des données saisies au fil de l'eau. La gestion des personnes rejoint notre article sur le <Link to="/blog/sirh-sur-mesure-vs-payfit-lucca">SIRH sur-mesure</Link>, avec un accès strictement limité aux personnes autorisées.
      </p>

      <h2>Facturation et reporting</h2>
      <p>
        Les prestations réalisées alimentent la facturation, envoyée vers <Link to="/integrations/pennylane">Pennylane</Link>, et les indicateurs d'activité et d'accompagnement se compilent pour les financeurs sans tableur. Les documents se rangent comme dans notre article sur la <Link to="/blog/ged-sur-mesure-gestion-documentaire-pme-eti">gestion documentaire</Link>, et le <Link to="/blog/application-web-metier-sur-mesure-par-secteur-guide">guide par secteur</Link> présente d'autres métiers de l'accompagnement.
      </p>

      <h2>Par quoi commencer ?</h2>
      <ol>
        <li>Lot 1 : clients, devis, commandes et planning des ateliers.</li>
        <li>Lot 2 : compétences, parcours et accompagnement des travailleurs.</li>
        <li>Lot 3 : facturation, indicateurs et rapports pour les financeurs.</li>
      </ol>
      <p>
        Les suivis tenus dans des tableurs se reprennent ; voir <Link to="/migration/excel">migrer depuis Excel</Link>. Si les dossiers vivent dans des dossiers partagés, voir <Link to="/migration/dossiers-partages">remplacer des dossiers partagés</Link>.
      </p>

      <ArticleCta
        title="Votre structure pilotée sur ses deux missions"
        text="Sous-traitance, ateliers, parcours, accompagnement et reporting : lot par lot, à prix ferme, code source livré, hébergé en France."
        offerHref="/cout/application-gestion-metier"
        offerLabel="Simuler le prix"
      />

      <h2>Questions fréquentes</h2>
      <h3>Combien coûte une application web pour ESAT ?</h3>
      <p>Entre 6 000 et 12 000 € pour un premier périmètre chez Trinity Studio, livré en 8 à 14 semaines.</p>
      <h3>Les données d'accompagnement sont-elles protégées ?</h3>
      <p>Oui, accès par rôle et hébergement en France.</p>
      <h3>Le reporting est-il automatisé ?</h3>
      <p>Oui, à partir des données du quotidien.</p>
      <h2>À lire aussi</h2>
      <ul>
          <li><a href="/blog/application-web-organisme-formation-qualiopi-sur-mesure">Application web pour organisme de formation</a></li>
      </ul>
    </ArticleLayout>
  );
};

export default Article217;
