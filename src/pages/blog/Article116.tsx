import { Link } from 'react-router-dom';
import ArticleLayout from '@/components/blog/ArticleLayout';
import { ArticleCta } from '@/components/blog/ArticleCta';
import heroImage from '@/assets/blog/article41-hero.jpg';

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Combien coûte une application web de gestion de flotte sur-mesure ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Chez Trinity Studio, une application web de gestion de flotte sur-mesure (véhicules et engins, affectations, entretiens et contrôles, sinistres et amendes, carburant, application conducteur et indicateurs de coût) coûte entre 5 000 et 10 000 €, livrée en 8 à 16 semaines." }
    },
    {
      "@type": "Question",
      "name": "Que doit suivre une application web de gestion de flotte ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Le parc et ses documents, l'affectation des véhicules aux conducteurs, les échéances d'entretien et de contrôle technique, les sinistres, les amendes et leur désignation, la consommation de carburant, et le coût total par véhicule." }
    },
    {
      "@type": "Question",
      "name": "Peut-on connecter les cartes carburant et la télématique ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Souvent oui, par les exports ou les API proposés par les fournisseurs de cartes carburant et de boîtiers télématiques. Les possibilités varient selon les contrats ; elles sont vérifiées lors du cadrage." }
    }
  ]
};

const Article116 = () => {
  return (
    <ArticleLayout
      title="Application web de gestion de flotte sur-mesure : véhicules, entretiens, sinistres et coût total"
      description="Suivre véhicules et engins, échéances d'entretien et de contrôle, sinistres, amendes et carburant, avec une application conducteur. Coût réel par véhicule. Budget de 5 000 à 10 000 €."
      keywords="application web gestion de flotte, application web gestion parc automobile, gestion flotte véhicules entreprise, suivi entretien véhicules, application web flotte engins, application conducteur"
      readTime="11 min"
      date="Octobre 2026"
      datePublished="2026-10-07"
      heroImage={heroImage}
      wordCount={1700}
      extraStructuredData={faqSchema}
    >
      <p>
        Une flotte de vingt utilitaires ou de cinquante engins représente un budget annuel important, souvent suivi
        dans un tableur et dans les e-mails du loueur. Les entretiens se font en retard, les contrôles techniques sont
        découverts à l'échéance, et personne ne connaît le coût réel par véhicule. Une{' '}
        <strong>application web de gestion de flotte sur-mesure</strong> coûte chez Trinity Studio{' '}
        <strong>entre 5 000 et 10 000 €</strong>. Voici ce qu'il apporte.
      </p>

      <h2>Les fonctions essentielles</h2>
      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-muted/50">
              <th className="border border-border p-3 text-left">Fonction</th>
              <th className="border border-border p-3 text-left">Bénéfice</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-3">Parc et documents</td><td className="border border-border p-3">Carte grise, contrat de location ou de crédit, assurance, au même endroit</td></tr>
            <tr><td className="border border-border p-3">Affectations</td><td className="border border-border p-3">Qui conduit quoi, à quelle date : indispensable pour les amendes et les sinistres</td></tr>
            <tr><td className="border border-border p-3">Entretiens et contrôles</td><td className="border border-border p-3">Échéances par date ou kilométrage, alertes, historique</td></tr>
            <tr><td className="border border-border p-3">Sinistres et amendes</td><td className="border border-border p-3">Déclaration avec photos, suivi, désignation du conducteur dans les délais</td></tr>
            <tr><td className="border border-border p-3">Carburant et kilométrage</td><td className="border border-border p-3">Consommation par véhicule, anomalies</td></tr>
            <tr><td className="border border-border p-3">Coût total</td><td className="border border-border p-3">Loyer, entretien, carburant, sinistres : le vrai coût par véhicule et par kilomètre</td></tr>
          </tbody>
        </table>
      </div>

      <h2>L'application conducteur</h2>
      <p>
        Le conducteur déclare son kilométrage, signale un dommage avec photo, réalise un état des lieux de prise et de
        restitution, et reçoit les rappels d'entretien. C'est le même principe que l'état des lieux de la{' '}
        <Link to="/blog/application-web-location-materiel-sur-mesure">application web de location de matériel</Link>, et le même
        socle technique qu'une <Link to="/blog/application-mobile-metier-sur-mesure-terrain">application mobile
        terrain</Link> qui fonctionne sans réseau.
      </p>

      <ArticleCta
        title="Le vrai coût de votre flotte, enfin visible"
        text="Envoyez-nous votre fichier de parc actuel : vous recevez un devis détaillé sous 24 h, prix ferme plafonné à 20 000 €."
        offerHref="/offres/application-metier"
        offerLabel="Voir l'offre"
      />

      <h2>Pourquoi le sur-mesure</h2>
      <ul>
        <li><strong>Une flotte mixte</strong> : véhicules légers, poids lourds, engins de chantier, matériel roulant, avec des entretiens différents.</li>
        <li><strong>Un lien avec l'activité</strong> : affecter un véhicule à un chantier ou une tournée, refacturer son usage.</li>
        <li><strong>Des règles internes</strong> : validation des réparations au-delà d'un montant, politique carburant.</li>
        <li><strong>Pas de coût par véhicule</strong> chaque mois, contrairement à de nombreux outils spécialisés.</li>
      </ul>
      <p>
        Dans le BTP, la flotte se pilote avec les chantiers : voir la{' '}
        <Link to="/blog/application-web-chantier-btp-sur-mesure-prix-fonctionnalites">application web de chantier</Link>. Pour la
        maintenance lourde des engins, une <Link to="/blog/gmao-sur-mesure-application-web-maintenance-pme">GMAO</Link> prend le
        relais.
      </p>

      <h2>Démarrer en trois étapes</h2>
      <ol>
        <li>Reprendre le parc et les échéances depuis le tableur existant ; voir <Link to="/migration/excel">migrer Excel</Link>.</li>
        <li>Lancer les alertes d'échéance et l'application conducteur.</li>
        <li>Ajouter les imports carburant, la télématique et le tableau de coût total ; voir le <Link to="/blog/tableau-de-bord-decisionnel-bi-sur-mesure-pme">tableau de bord décisionnel</Link>.</li>
      </ol>
      <p>
        Prix et options : <Link to="/cout/application-metier">simulateur de prix d'une application métier</Link> et{' '}
        <Link to="/cahier-des-charges/application-metier">modèle de cahier des charges</Link>.
      </p>

      <ArticleCta
        title="Moins d'échéances oubliées, moins de coûts cachés"
        text="Parc, entretiens, sinistres, carburant et application conducteur : un outil à votre mesure, code source livré, hébergé en France."
        offerHref="/cout/application-metier"
        offerLabel="Simuler le prix"
      />

      <h2>Questions fréquentes</h2>
      <h3>Combien coûte une application web de gestion de flotte sur-mesure ?</h3>
      <p>Entre 5 000 et 10 000 € chez Trinity Studio, livré en 8 à 16 semaines.</p>
      <h3>Que doit suivre une application web de flotte ?</h3>
      <p>Parc, affectations, entretiens et contrôles, sinistres, amendes, carburant et coût total par véhicule.</p>
      <h3>Peut-on connecter cartes carburant et télématique ?</h3>
      <p>Souvent, par les exports ou API des fournisseurs ; à vérifier lors du cadrage.</p>
      <aside data-lire-aussi-lot5 className="not-prose my-8 p-5 rounded-2xl border border-border bg-muted/30">
        <p className="font-semibold mb-2">À lire aussi</p>
        <ul className="list-disc pl-5 space-y-1 text-sm">
          <li><Link to="/blog/application-web-tms-gestion-transport-tournees-sur-mesure">Application web de gestion du transport (TMS) sur-mesure</Link></li>
        </ul>
      </aside>
      <h2>À lire aussi</h2>
      <ul>
          <li><a href="/blog/application-web-garage-atelier-reparation-sur-mesure">Application web sur-mesure pour garage et atelier de réparation</a></li>
          <li><a href="/blog/application-web-collecte-gestion-dechets-bennes-sur-mesure">Application web pour la collecte des déchets et la location de bennes</a></li>
          <li><a href="/blog/application-web-assainissement-vidange-curage-tournees">Application web pour entreprise d'assainissement</a></li>
          <li><a href="/blog/application-web-terrassement-travaux-publics-sur-mesure">Application web pour terrassement et travaux publics</a></li>
      </ul>
    </ArticleLayout>
  );
};

export default Article116;
