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
      "name": "Combien coûte une application web sur-mesure pour un port de plaisance ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Chez Trinity Studio, une application web sur-mesure pour port de plaisance ou marina (plan des pontons, réservation des escales en ligne, contrats annuels, liste d'attente, services, facturation et tableaux de bord) coûte entre 6 000 et 12 000 € pour un premier périmètre, livrée en 8 à 14 semaines." }
    },
    {
      "@type": "Question",
      "name": "Les plaisanciers peuvent-ils réserver une escale en ligne ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. Ils indiquent les dimensions du bateau et leurs dates, voient les places compatibles disponibles et paient en ligne. La capitainerie garde la main pour valider ou réaffecter une place." }
    },
    {
      "@type": "Question",
      "name": "La liste d'attente est-elle gérée ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. Les inscriptions, les rangs et les propositions de place sont tracés, ce qui rend la gestion transparente et facile à justifier auprès des plaisanciers." }
    }
  ]
};

const Article162 = () => {
  return (
    <ArticleLayout
      title="Application web sur-mesure pour port de plaisance : anneaux, escales, contrats annuels, facturation et services"
      description="Ports de plaisance et marinas : réservation des escales en ligne, plan des pontons, contrats annuels, liste d'attente, facturation, services et accès. De 6 000 à 12 000 €."
      keywords="application web port de plaisance sur mesure, réservation escale marina en ligne, gestion des anneaux, liste d'attente port, application web capitainerie, facturation plaisanciers"
      readTime="10 min"
      date="Octobre 2026"
      datePublished="2026-10-08"
      heroImage={heroImage}
      wordCount={1350}
      extraStructuredData={faqSchema}
    >
      <p>
        Une capitainerie gère des centaines d'anneaux, des contrats annuels, une liste d'attente parfois longue de plusieurs années et des escales qui affluent l'été. Les plaisanciers veulent réserver en ligne, connaître la place disponible pour leur longueur de bateau et payer sans passer au bureau. Quand le plan des pontons tient sur un tableur, l'été devient un casse-tête. Une <strong>application web sur-mesure</strong> remet de l'ordre : chez Trinity Studio, un premier périmètre coûte <strong>entre 6 000 et 12 000 €</strong>.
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
            <tr><td className="border border-border p-3">Plan des pontons</td><td className="border border-border p-3">Anneaux par ponton, dimensions, occupation en temps réel</td></tr>
            <tr><td className="border border-border p-3">Escales</td><td className="border border-border p-3">Réservation en ligne selon longueur, largeur et tirant d'eau, paiement</td></tr>
            <tr><td className="border border-border p-3">Contrats annuels</td><td className="border border-border p-3">Titulaires, bateaux, assurances, renouvellements</td></tr>
            <tr><td className="border border-border p-3">Liste d'attente</td><td className="border border-border p-3">Inscriptions, rangs, propositions de place, historique</td></tr>
            <tr><td className="border border-border p-3">Facturation</td><td className="border border-border p-3">Tarifs par saison et par taille, factures et relances</td></tr>
            <tr><td className="border border-border p-3">Services</td><td className="border border-border p-3">Carburant, grutage, hivernage, accès aux sanitaires</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Le socle est celui d'une <Link to="/offres/plateforme-reservation">plateforme de réservation sur-mesure</Link> ;
        le <Link to="/cout/plateforme-reservation">simulateur de prix</Link> donne une première fourchette.
      </p>
      <PriceScope />

      <ArticleCta
        title="Un été plein, une capitainerie sereine"
        text="Décrivez votre port, vos tarifs et vos outils actuels : vous recevez un devis détaillé sous 24 h, prix ferme plafonné à 20 000 € par lot."
        offerHref="/offres/plateforme-reservation"
        offerLabel="Voir l'offre"
      />

      <h2>La réservation d'escale en ligne</h2>
      <p>
        Le plaisancier indique les dimensions de son bateau et ses dates, voit les disponibilités et paie en ligne avec <Link to="/integrations/stripe">Stripe</Link>. Les places libérées par les titulaires absents sont proposées aux escales pour remplir le port. Les principes sont détaillés dans notre article sur la <Link to="/blog/plateforme-reservation-sur-mesure-prise-rendez-vous">plateforme de réservation</Link>, et la gestion de capacité ressemble à celle du <Link to="/blog/application-web-reservation-camping-village-vacances-sur-mesure">camping et village vacances</Link>.
      </p>

      <h2>Contrats annuels et liste d'attente</h2>
      <p>
        Les titulaires gèrent leur contrat, leurs documents et leurs absences dans un espace en ligne, sur le principe d'un <Link to="/blog/portail-client-extranet-b2b-sur-mesure">portail client</Link>. La liste d'attente est tenue de façon transparente, avec les rangs et les propositions de place tracées. Les échéances de renouvellement et d'assurance suivent la logique de la <Link to="/blog/application-web-gestion-contrats-echeances-sur-mesure">gestion des contrats</Link>, et les prélèvements passent par <Link to="/integrations/gocardless">GoCardless</Link>.
      </p>

      <h2>Services et pilotage</h2>
      <p>
        Grutage, hivernage, carburant et prestations techniques se réservent et se facturent dans le même outil. Les agents de port ont une vue mobile des arrivées et des places, comme dans notre article sur l'<Link to="/blog/application-mobile-metier-sur-mesure-terrain">application de terrain</Link>. Le taux d'occupation et les recettes se lisent dans un <Link to="/blog/tableau-de-bord-decisionnel-bi-sur-mesure-pme">tableau de bord</Link>.
      </p>

      <h2>Par quoi commencer ?</h2>
      <ol>
        <li>Lot 1 : plan des pontons, réservation d'escales et paiement en ligne.</li>
        <li>Lot 2 : contrats annuels, liste d'attente et espace plaisancier.</li>
        <li>Lot 3 : services, facturation et tableaux de bord.</li>
      </ol>
      <p>
        Les fichiers de titulaires et de liste d'attente tenus dans des tableurs se reprennent ; voir <Link to="/migration/excel">migrer depuis Excel</Link>.
      </p>

      <ArticleCta
        title="Chaque anneau occupé, chaque escale payée"
        text="Escales, contrats, liste d'attente et services : lot par lot, à prix ferme, code source livré, hébergé en France."
        offerHref="/cout/plateforme-reservation"
        offerLabel="Simuler le prix"
      />

      <h2>Questions fréquentes</h2>
      <h3>Combien coûte une application web pour port de plaisance ?</h3>
      <p>Entre 6 000 et 12 000 € pour un premier périmètre chez Trinity Studio, livré en 8 à 14 semaines.</p>
      <h3>Les escales se réservent-elles en ligne ?</h3>
      <p>Oui, selon les dimensions du bateau, avec paiement en ligne.</p>
      <h3>La liste d'attente est-elle gérée ?</h3>
      <p>Oui, avec rangs et propositions de place tracés.</p>
      <h2>À lire aussi</h2>
      <ul>
          <li><a href="/blog/application-web-conciergerie-location-saisonniere-sur-mesure">Application web pour conciergerie et location saisonnière</a></li>
      </ul>
    </ArticleLayout>
  );
};

export default Article162;
