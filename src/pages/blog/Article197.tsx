import { Link } from 'react-router-dom';
import ArticleLayout from '@/components/blog/ArticleLayout';
import { ArticleCta } from '@/components/blog/ArticleCta';
import { PriceScope } from '@/components/blog/PriceScope';
import heroImage from '@/assets/blog/article28-hero.jpg';

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Combien coûte une application web sur-mesure pour une carrosserie ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Chez Trinity Studio, une application web sur-mesure pour carrosserie ou réparateur agréé (déclaration des sinistres, suivi des expertises et des accords, atelier et pièces, véhicules de prêt, information client et facturation assureur) coûte entre 6 000 et 12 000 € pour un premier périmètre, livrée en 8 à 14 semaines." }
    },
    {
      "@type": "Question",
      "name": "L'application web remplace-t-elle l'outil de chiffrage ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Non. L'outil de chiffrage utilisé avec les experts reste en place. L'application web gère le dossier autour, et reprend les montants quand l'outil permet un export." }
    },
    {
      "@type": "Question",
      "name": "Les véhicules de prêt sont-ils gérés ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. L'application web suit les véhicules disponibles, les réservations, les états des lieux avec photos, les contrats signés et les restitutions." }
    }
  ]
};

const Article197 = () => {
  return (
    <ArticleLayout
      title="Application web sur-mesure pour carrosserie : sinistres, expertises, assureurs, atelier et véhicules de prêt"
      description="Carrosseries et réparateurs agréés : prise en charge des sinistres, échanges avec experts et assureurs, devis, suivi atelier, véhicules de prêt, photos, information client et facturation. De 6 000 à 12 000 €."
      keywords="application web carrosserie sur mesure, gestion sinistres carrosserie, application web réparateur agréé assurance, suivi atelier carrosserie, véhicule de prêt gestion, information client réparation carrosserie"
      readTime="10 min"
      date="Octobre 2026"
      datePublished="2026-10-08"
      heroImage={heroImage}
      wordCount={1350}
      extraStructuredData={faqSchema}
    >
      <p>
        Une carrosserie vit au rythme des sinistres : déclaration du client, rendez-vous d'expertise, accord de l'assureur, commande des pièces, réparation, peinture, contrôle et restitution, souvent avec un véhicule de prêt à gérer. Chaque dossier passe par plusieurs interlocuteurs et chaque jour d'immobilisation coûte. Quand le suivi se fait sur un tableau et au téléphone, les dossiers s'enlisent et les clients s'impatientent. Une <strong>application web sur-mesure</strong> fluidifie chaque dossier : chez Trinity Studio, un premier périmètre coûte <strong>entre 6 000 et 12 000 €</strong>.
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
            <tr><td className="border border-border p-3">Sinistres</td><td className="border border-border p-3">Déclaration en ligne, photos, assureur, franchise</td></tr>
            <tr><td className="border border-border p-3">Expertise</td><td className="border border-border p-3">Rendez-vous, rapport, accord, écarts de chiffrage</td></tr>
            <tr><td className="border border-border p-3">Atelier</td><td className="border border-border p-3">Étapes tôlerie, peinture, montage, contrôle</td></tr>
            <tr><td className="border border-border p-3">Pièces</td><td className="border border-border p-3">Commandes, réceptions, retards</td></tr>
            <tr><td className="border border-border p-3">Prêt</td><td className="border border-border p-3">Véhicules disponibles, états des lieux, contrats</td></tr>
            <tr><td className="border border-border p-3">Clients</td><td className="border border-border p-3">Messages à chaque étape, restitution, facturation</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Le socle est celui d'une <Link to="/offres/application-gestion-metier">application web de gestion métier sur-mesure</Link> ;
        le <Link to="/cout/application-gestion-metier">simulateur de prix</Link> donne une première fourchette.
      </p>
      <PriceScope />

      <ArticleCta
        title="Moins de jours d'immobilisation, plus de clients satisfaits"
        text="Décrivez votre activité, vos équipes et vos outils actuels : vous recevez un devis détaillé sous 24 h, prix ferme plafonné à 20 000 € par lot."
        offerHref="/offres/application-gestion-metier"
        offerLabel="Voir l'offre"
      />

      <h2>Le dossier sinistre de bout en bout</h2>
      <p>
        Le client déclare son sinistre en ligne avec ses photos, choisit un créneau et reçoit la liste des documents. Le dossier suit l'expertise, l'accord de l'assureur et les éventuels écarts de chiffrage. Les principes rejoignent notre article sur la <Link to="/blog/application-web-cabinet-expertise-sinistres-assurance">application web d'expertise sinistres</Link>, et la prise de rendez-vous celui sur la <Link to="/blog/plateforme-reservation-sur-mesure-prise-rendez-vous">plateforme de réservation</Link>.
      </p>

      <h2>Atelier, pièces et véhicules de prêt</h2>
      <p>
        Chaque véhicule avance par étapes, de la tôlerie au contrôle final, avec le temps passé et les pièces commandées. Les retards de pièces sont visibles tout de suite. Les véhicules de prêt sont réservés avec état des lieux photo et contrat signé. Le suivi atelier rejoint notre article sur la <Link to="/blog/application-web-garage-atelier-reparation-sur-mesure">application web de garage</Link>, et les prêts celui du <Link to="/blog/application-web-loueur-vehicules-location-sur-mesure">loueur de véhicules</Link>.
      </p>

      <h2>Information client et facturation</h2>
      <p>
        Le client reçoit un message à chaque étape et sait quand récupérer son véhicule. La facture distingue la part de l'assureur et la franchise, et les écritures partent vers la comptabilité, par exemple <Link to="/integrations/pennylane">Pennylane</Link>. Les flottes d'entreprise ont un espace dédié, comme dans un <Link to="/blog/portail-client-extranet-b2b-sur-mesure">portail client B2B</Link>, et la gestion des véhicules suit la <Link to="/blog/application-web-gestion-flotte-vehicules-sur-mesure">application web de flotte</Link>.
      </p>

      <h2>Par quoi commencer ?</h2>
      <ol>
        <li>Lot 1 : déclaration de sinistre, rendez-vous et dossier expertise.</li>
        <li>Lot 2 : suivi atelier, pièces et véhicules de prêt.</li>
        <li>Lot 3 : information client, facturation assureur et tableaux de bord.</li>
      </ol>
      <p>
        Les suivis de dossiers tenus dans des tableurs se reprennent ; voir <Link to="/migration/excel">migrer depuis Excel</Link>. Si votre atelier se pilote sur un tableau, voir <Link to="/migration/planning-mural">remplacer un planning mural</Link>.
      </p>

      <ArticleCta
        title="Votre carrosserie pilotée dossier par dossier"
        text="Sinistres, expertises, atelier, prêts et facturation : lot par lot, à prix ferme, code source livré, hébergé en France."
        offerHref="/cout/application-gestion-metier"
        offerLabel="Simuler le prix"
      />

      <h2>Questions fréquentes</h2>
      <h3>Combien coûte une application web pour carrosserie ?</h3>
      <p>Entre 6 000 et 12 000 € pour un premier périmètre chez Trinity Studio, livré en 8 à 14 semaines.</p>
      <h3>Remplace-t-il l'outil de chiffrage ?</h3>
      <p>Non, il le complète.</p>
      <h3>Les véhicules de prêt sont-ils gérés ?</h3>
      <p>Oui, avec états des lieux et contrats.</p>
      <h2>À lire aussi</h2>
      <ul>
          <li><a href="/blog/application-web-metier-sur-mesure-par-secteur-guide">Guide des applications métier par secteur</a></li>
      </ul>
    </ArticleLayout>
  );
};

export default Article197;
