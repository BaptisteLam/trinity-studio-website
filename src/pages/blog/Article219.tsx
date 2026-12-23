import { Link } from 'react-router-dom';
import ArticleLayout from '@/components/blog/ArticleLayout';
import { ArticleCta } from '@/components/blog/ArticleCta';
import { PriceScope } from '@/components/blog/PriceScope';
import heroImage from '@/assets/blog/article25-hero.jpg';

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Combien coûte une application web sur-mesure pour un CFA ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Chez Trinity Studio, une application web sur-mesure pour CFA ou école en alternance (candidatures et admissions, mise en relation avec les entreprises, contrats, financements, assiduité et suivi des apprentis) coûte entre 6 000 et 12 000 € pour un premier périmètre, livrée en 8 à 14 semaines." }
    },
    {
      "@type": "Question",
      "name": "Les contrats d'apprentissage sont-ils préparés automatiquement ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. Le contrat se prépare à partir des informations de l'apprenti et de l'entreprise déjà saisies, se signe en ligne et est suivi jusqu'à son dépôt." }
    },
    {
      "@type": "Question",
      "name": "Les maîtres d'apprentissage ont-ils un accès ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. Chaque entreprise dispose d'un espace avec le planning, l'assiduité, le livret et les échanges avec le CFA pour ses apprentis." }
    }
  ]
};

const Article219 = () => {
  return (
    <ArticleLayout
      title="Application web sur-mesure pour CFA et centre de formation d'apprentis : candidatures, contrats, entreprises et suivi"
      description="CFA, écoles en alternance et centres de formation d'apprentis : candidatures et admissions, recherche d'entreprises, contrats d'apprentissage, financements par les opérateurs de compétences, assiduité, livrets et suivi des apprentis. De 6 000 à 12 000 €."
      keywords="application web CFA sur mesure, application web centre de formation apprentis, gestion contrats apprentissage, suivi apprentis entreprises, application web alternance école, financement OPCO suivi"
      readTime="10 min"
      date="Octobre 2026"
      datePublished="2026-10-08"
      heroImage={heroImage}
      wordCount={1350}
      extraStructuredData={faqSchema}
    >
      <p>
        Un CFA gère un cycle exigeant : attirer des candidats, les aider à trouver une entreprise, signer et déposer les contrats, obtenir les financements, suivre l'assiduité et la progression de chaque apprenti, et garder le lien avec les maîtres d'apprentissage. Les outils génériques de formation suivent mal ce cycle, et les équipes jonglent avec des tableurs et des e-mails. Une <strong>application web sur-mesure</strong> suit chaque apprenti de la candidature au diplôme : chez Trinity Studio, un premier périmètre coûte <strong>entre 6 000 et 12 000 €</strong>.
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
            <tr><td className="border border-border p-3">Candidatures</td><td className="border border-border p-3">Formulaire, pièces, entretiens, admission</td></tr>
            <tr><td className="border border-border p-3">Entreprises</td><td className="border border-border p-3">Offres, mise en relation, maîtres d'apprentissage</td></tr>
            <tr><td className="border border-border p-3">Contrats</td><td className="border border-border p-3">Préparation, signature, dépôt, échéances</td></tr>
            <tr><td className="border border-border p-3">Financements</td><td className="border border-border p-3">Prises en charge, factures, relances</td></tr>
            <tr><td className="border border-border p-3">Assiduité</td><td className="border border-border p-3">Émargement, absences, alertes</td></tr>
            <tr><td className="border border-border p-3">Suivi</td><td className="border border-border p-3">Livret, visites, évaluations, ruptures évitées</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Le socle est celui d'une <Link to="/offres/application-gestion-metier">application web de gestion métier sur-mesure</Link> ;
        le <Link to="/cout/application-gestion-metier">simulateur de prix</Link> donne une première fourchette.
      </p>
      <PriceScope />

      <ArticleCta
        title="Chaque apprenti suivi de la candidature au diplôme"
        text="Décrivez votre activité, vos équipes et vos outils actuels : vous recevez un devis détaillé sous 24 h, prix ferme plafonné à 20 000 € par lot."
        offerHref="/offres/application-gestion-metier"
        offerLabel="Voir l'offre"
      />

      <h2>Candidatures et mise en relation</h2>
      <p>
        Les candidats déposent leur dossier en ligne, l'équipe planifie les entretiens et suit les admissions. Les entreprises publient leurs offres et le CFA propose les candidats adaptés, avec un suivi des démarches. Les principes rejoignent notre article sur la <Link to="/blog/application-web-recrutement-ats-sur-mesure">application web de recrutement</Link> et celui sur la <Link to="/blog/application-web-gestion-ecole-privee-enseignement-superieur">gestion d'école privée</Link>.
      </p>

      <h2>Contrats et financements</h2>
      <p>
        Les contrats se préparent à partir des données déjà saisies, se signent en ligne par <Link to="/integrations/yousign">Yousign</Link> et sont suivis jusqu'au dépôt. Les prises en charge et la facturation aux opérateurs de compétences sont suivies avec leurs échéances et relances. Les principes rejoignent notre article sur l'<Link to="/blog/application-web-organisme-formation-qualiopi-sur-mesure">organisme de formation</Link>.
      </p>

      <h2>Assiduité et suivi en entreprise</h2>
      <p>
        L'émargement se fait sur téléphone, les absences déclenchent des alertes, et les visites en entreprise alimentent le livret de l'apprenti. Les signaux de rupture sont repérés tôt. Les maîtres d'apprentissage accèdent à leur <Link to="/blog/portail-client-extranet-b2b-sur-mesure">espace dédié</Link>, et le <Link to="/blog/application-web-metier-sur-mesure-par-secteur-guide">guide par secteur</Link> présente d'autres métiers de la formation.
      </p>

      <h2>Par quoi commencer ?</h2>
      <ol>
        <li>Lot 1 : candidatures, admissions et mise en relation avec les entreprises.</li>
        <li>Lot 2 : contrats, signature, financements et facturation.</li>
        <li>Lot 3 : assiduité, livret, visites et espace des entreprises.</li>
      </ol>
      <p>
        Les suivis tenus dans des tableurs se reprennent ; voir <Link to="/migration/excel">migrer depuis Excel</Link>. Si les candidatures passent par des formulaires en ligne, voir <Link to="/migration/formulaires-en-ligne">remplacer des formulaires en ligne</Link>.
      </p>

      <ArticleCta
        title="Votre CFA organisé autour de chaque apprenti"
        text="Candidatures, entreprises, contrats, financements et suivi : lot par lot, à prix ferme, code source livré, hébergé en France."
        offerHref="/cout/application-gestion-metier"
        offerLabel="Simuler le prix"
      />

      <h2>Questions fréquentes</h2>
      <h3>Combien coûte une application web pour CFA ?</h3>
      <p>Entre 6 000 et 12 000 € pour un premier périmètre chez Trinity Studio, livré en 8 à 14 semaines.</p>
      <h3>Les contrats sont-ils préparés automatiquement ?</h3>
      <p>Oui, à partir des données déjà saisies.</p>
      <h3>Les maîtres d'apprentissage ont-ils un accès ?</h3>
      <p>Oui, dans un espace dédié.</p>
    </ArticleLayout>
  );
};

export default Article219;
