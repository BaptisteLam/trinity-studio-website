import { Link } from 'react-router-dom';
import ArticleLayout from '@/components/blog/ArticleLayout';
import { ArticleCta } from '@/components/blog/ArticleCta';
import { PriceScope } from '@/components/blog/PriceScope';
import heroImage from '@/assets/blog/article59-hero.jpg';

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Combien coûte une application web sur-mesure pour une pépinière ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Chez Trinity Studio, une application web sur-mesure pour pépiniériste ou horticulteur (cultures et lots, stocks par emplacement, disponibilités en ligne, commandes professionnelles, préparation, livraisons et facturation) coûte entre 6 000 et 12 000 € pour un premier périmètre, livrée en 8 à 14 semaines." }
    },
    {
      "@type": "Question",
      "name": "Les clients voient-ils les disponibilités en temps réel ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. Le catalogue en ligne reflète le stock réel par force et conteneur, avec les prix propres à chaque client, et les réservations bloquent immédiatement les quantités commandées." }
    },
    {
      "@type": "Question",
      "name": "L'inventaire se fait-il sur le terrain ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. L'application mobile permet de compter parcelle par parcelle, de corriger les forces et d'enregistrer les pertes, même sans réseau, avec synchronisation au retour." }
    }
  ]
};

const Article227 = () => {
  return (
    <ArticleLayout
      title="Application web sur-mesure pour pépinière et horticulteur : cultures, stocks vivants, commandes et livraisons"
      description="Pépiniéristes, horticulteurs et producteurs de plants : suivi des cultures et des lots, stocks vivants par emplacement, disponibilités, commandes des paysagistes et des collectivités, préparation, livraisons et facturation. De 6 000 à 12 000 €."
      keywords="application web pépinière sur mesure, application web horticulteur, gestion stock végétaux, disponibilités pépinière en ligne, commandes paysagistes pépinière, application web production plants"
      readTime="10 min"
      date="Octobre 2026"
      datePublished="2026-10-08"
      heroImage={heroImage}
      wordCount={1350}
      extraStructuredData={faqSchema}
    >
      <p>
        Une pépinière gère un stock qui pousse, se vend par saison et change de taille d'une semaine à l'autre. Il faut savoir quels végétaux sont disponibles, en quelle force et à quel emplacement, répondre aux paysagistes et aux collectivités, préparer les commandes en pleine saison et livrer à temps. Les listes de disponibilités envoyées par e-mail sont vite périmées. Une <strong>application web sur-mesure</strong> relie cultures, stocks et commandes : chez Trinity Studio, un premier périmètre coûte <strong>entre 6 000 et 12 000 €</strong>.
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
            <tr><td className="border border-border p-3">Cultures</td><td className="border border-border p-3">Semis, rempotages, lots, emplacements</td></tr>
            <tr><td className="border border-border p-3">Stocks</td><td className="border border-border p-3">Végétaux par force, conteneur, parcelle</td></tr>
            <tr><td className="border border-border p-3">Disponibilités</td><td className="border border-border p-3">Catalogue à jour, prix par client</td></tr>
            <tr><td className="border border-border p-3">Commandes</td><td className="border border-border p-3">Paysagistes, collectivités, jardineries</td></tr>
            <tr><td className="border border-border p-3">Préparation</td><td className="border border-border p-3">Listes, étiquettes, chargements</td></tr>
            <tr><td className="border border-border p-3">Livraisons</td><td className="border border-border p-3">Tournées, bons, facturation</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Le socle est celui d'une <Link to="/offres/application-gestion-metier">application web de gestion métier sur-mesure</Link> ;
        le <Link to="/cout/application-gestion-metier">simulateur de prix</Link> donne une première fourchette.
      </p>
      <PriceScope />

      <ArticleCta
        title="Vos disponibilités à jour, en ligne"
        text="Décrivez votre activité, vos équipes et vos outils actuels : vous recevez un devis détaillé sous 24 h, prix ferme plafonné à 20 000 € par lot."
        offerHref="/offres/application-gestion-metier"
        offerLabel="Voir l'offre"
      />

      <h2>Cultures et stocks vivants</h2>
      <p>
        Chaque lot est suivi de la mise en culture au rempotage, avec son emplacement, sa force et son conteneur. Les inventaires se font sur mobile, parcelle par parcelle, et les pertes sont enregistrées au fil de la saison. Le suivi rejoint notre article sur la <Link to="/blog/application-web-gestion-stock-sur-mesure-pme">gestion de stock</Link> et celui sur l'<Link to="/blog/application-mobile-metier-sur-mesure-terrain">application mobile de terrain</Link>.
      </p>

      <h2>Disponibilités et commandes</h2>
      <p>
        Les clients professionnels consultent un catalogue toujours à jour, avec leurs prix, et passent commande en ligne ou par les commerciaux. Les réservations bloquent le stock pour éviter de vendre deux fois les mêmes sujets. Le portail rejoint notre article sur l'<Link to="/blog/ecommerce-b2b-sur-mesure-vs-shopify-prestashop">e-commerce B2B sur-mesure</Link> et celui sur le <Link to="/blog/application-web-paysagiste-espaces-verts-sur-mesure">paysagiste</Link>.
      </p>

      <h2>Préparation, livraisons et facturation</h2>
      <p>
        Les listes de préparation sont triées par parcelle, les étiquettes s'impriment et les chargements se planifient par tournée. Les bons de livraison signés alimentent la facturation, envoyée vers <Link to="/integrations/pennylane">Pennylane</Link>. Notre article sur la <Link to="/blog/application-web-cooperative-agricole-negoce-sur-mesure">coopérative agricole</Link> et le <Link to="/blog/application-web-metier-sur-mesure-par-secteur-guide">guide par secteur</Link> complètent.
      </p>

      <h2>Par quoi commencer ?</h2>
      <ol>
        <li>Lot 1 : cultures, lots, emplacements et inventaires.</li>
        <li>Lot 2 : catalogue des disponibilités, prix et commandes.</li>
        <li>Lot 3 : préparation, tournées de livraison et facturation.</li>
      </ol>
      <p>
        Les stocks tenus dans des tableurs se reprennent ; voir <Link to="/migration/excel">migrer depuis Excel</Link>. Si les commandes arrivent par e-mail, voir <Link to="/migration/papier-email">sortir du papier et des e-mails</Link>.
      </p>

      <ArticleCta
        title="Votre pépinière vendue au bon moment"
        text="Cultures, stocks vivants, disponibilités, commandes et livraisons : lot par lot, à prix ferme, code source livré, hébergé en France."
        offerHref="/cout/application-gestion-metier"
        offerLabel="Simuler le prix"
      />

      <h2>Questions fréquentes</h2>
      <h3>Combien coûte une application web pour pépinière ?</h3>
      <p>Entre 6 000 et 12 000 € pour un premier périmètre chez Trinity Studio, livré en 8 à 14 semaines.</p>
      <h3>Les disponibilités sont-elles en temps réel ?</h3>
      <p>Oui, avec réservation immédiate du stock.</p>
      <h3>L'inventaire se fait-il sur le terrain ?</h3>
      <p>Oui, sur mobile, même hors réseau.</p>
    </ArticleLayout>
  );
};

export default Article227;
