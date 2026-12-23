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
      "name": "Combien coûte une application web sur-mesure pour un domaine viticole ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Chez Trinity Studio, une application web sur-mesure pour domaine viticole, cave ou négociant (catalogue par cuvée et millésime, vente au caveau et en ligne, espace cavistes et restaurateurs, stocks, expéditions, club de clients, facturation) coûte entre 6 000 et 12 000 € pour un premier périmètre, livrée en 8 à 14 semaines." }
    },
    {
      "@type": "Question",
      "name": "Peut-on garder sa boutique en ligne actuelle ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. La boutique Shopify, WooCommerce ou PrestaShop reste en place et se synchronise avec l'application web pour les stocks, les commandes et les clients, sans double saisie entre les canaux." }
    },
    {
      "@type": "Question",
      "name": "Le stock est-il suivi par millésime ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. Chaque cuvée est suivie par millésime, format et lieu de stockage, avec les réservations et les allocations par client ou par marché, pour éviter de vendre deux fois la même bouteille." }
    }
  ]
};

const Article157 = () => {
  return (
    <ArticleLayout
      title="Application web sur-mesure pour domaine viticole et négoce de vins : vente directe, cavistes, stocks et expéditions"
      description="Domaines, caves et négociants : vente au caveau et en ligne, commandes des cavistes et restaurateurs, stocks par millésime, expéditions, clubs de clients et facturation. De 6 000 à 12 000 €."
      keywords="application web domaine viticole sur mesure, application web cave vente directe, gestion stock vin par millésime, application web négoce vin, commandes cavistes restaurateurs, club de vins abonnement"
      readTime="10 min"
      date="Octobre 2026"
      datePublished="2026-10-08"
      heroImage={heroImage}
      wordCount={1350}
      extraStructuredData={faqSchema}
    >
      <p>
        Un domaine viticole vend par plusieurs canaux à la fois : le caveau, la boutique en ligne, les salons, les cavistes, les restaurateurs, l'export et parfois un club de clients. Chaque canal a ses tarifs, ses conditionnements et ses délais, et le stock se compte par cuvée et par millésime. Quand tout passe par des tableurs et plusieurs outils, les ruptures et les doubles ventes arrivent au pire moment. Une <strong>application web sur-mesure</strong> réunit les ventes et le stock : chez Trinity Studio, un premier périmètre coûte <strong>entre 6 000 et 12 000 €</strong>.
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
            <tr><td className="border border-border p-3">Catalogue</td><td className="border border-border p-3">Cuvées, millésimes, formats, tarifs par canal et par client</td></tr>
            <tr><td className="border border-border p-3">Vente directe</td><td className="border border-border p-3">Caisse au caveau, boutique en ligne, ventes en salon</td></tr>
            <tr><td className="border border-border p-3">Professionnels</td><td className="border border-border p-3">Commandes des cavistes et restaurateurs, espace pro, conditions négociées</td></tr>
            <tr><td className="border border-border p-3">Stocks</td><td className="border border-border p-3">Stock par cuvée, millésime et lieu, réservations et allocations</td></tr>
            <tr><td className="border border-border p-3">Expéditions</td><td className="border border-border p-3">Préparation, transporteurs, suivi des colis et des palettes</td></tr>
            <tr><td className="border border-border p-3">Clubs et fidélité</td><td className="border border-border p-3">Abonnements, envois périodiques, offres réservées</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Le socle est celui d'une <Link to="/offres/application-gestion-commerciale">application web de gestion commerciale sur-mesure</Link> ;
        le <Link to="/cout/application-gestion-commerciale">simulateur de prix</Link> donne une première fourchette.
      </p>
      <PriceScope />

      <ArticleCta
        title="Chaque bouteille vendue une seule fois"
        text="Décrivez vos canaux de vente, vos volumes et vos outils actuels : vous recevez un devis détaillé sous 24 h, prix ferme plafonné à 20 000 € par lot."
        offerHref="/offres/application-gestion-commerciale"
        offerLabel="Voir l'offre"
      />

      <h2>Un stock unique pour tous les canaux</h2>
      <p>
        Le stock est tenu par cuvée, millésime et lieu de stockage, et chaque vente le met à jour, qu'elle vienne du caveau, du site ou d'un commercial. Les allocations réservées aux cavistes ou à l'export restent bloquées. Les principes sont détaillés dans notre article sur la <Link to="/blog/application-web-gestion-stock-sur-mesure-pme">gestion de stock sur-mesure</Link>, et la boutique en ligne peut rester sur <Link to="/integrations/shopify">Shopify</Link> ou <Link to="/integrations/woocommerce">WooCommerce</Link>, synchronisée avec l'application web.
      </p>

      <h2>L'espace professionnel</h2>
      <p>
        Les cavistes et restaurateurs commandent en ligne à leurs conditions, retrouvent leurs factures et les fiches techniques des cuvées. Les commerciaux saisissent les commandes en rendez-vous, comme dans notre article sur la <Link to="/blog/application-prise-de-commande-commerciaux-terrain">prise de commande terrain</Link>. Le principe de l'espace pro est celui d'un <Link to="/blog/portail-client-extranet-b2b-sur-mesure">portail client B2B</Link>, et la relation avec les distributeurs rejoint notre article sur la <Link to="/blog/application-web-grossiste-distributeur-b2b-sur-mesure">application web pour grossiste</Link>.
      </p>

      <h2>Clubs, expéditions et comptabilité</h2>
      <p>
        Le club de clients fonctionne comme un abonnement : envois périodiques, prélèvements avec <Link to="/integrations/gocardless">GoCardless</Link> ou paiement par <Link to="/integrations/stripe">Stripe</Link>, voir <Link to="/blog/plateforme-abonnement-saas-facturation-recurrente">facturation récurrente</Link>. Les colis partent avec <Link to="/integrations/sendcloud">Sendcloud</Link>, et les factures vers la comptabilité, par exemple <Link to="/integrations/pennylane">Pennylane</Link>. Les obligations propres à la filière sont listées avec vous au cadrage.
      </p>

      <h2>Par quoi commencer ?</h2>
      <ol>
        <li>Lot 1 : catalogue, stock par millésime et vente directe.</li>
        <li>Lot 2 : espace professionnel, commandes des commerciaux et expéditions.</li>
        <li>Lot 3 : club de clients, synchronisation de la boutique en ligne et tableaux de bord.</li>
      </ol>
      <p>
        Les tarifs, fichiers clients et inventaires tenus dans des tableurs se reprennent ; voir <Link to="/migration/excel">migrer depuis Excel</Link>.
      </p>

      <ArticleCta
        title="Vos ventes et vos stocks enfin réunis"
        text="Caveau, boutique en ligne, professionnels, expéditions et club : lot par lot, à prix ferme, code source livré, hébergé en France."
        offerHref="/cout/application-gestion-commerciale"
        offerLabel="Simuler le prix"
      />

      <h2>Questions fréquentes</h2>
      <h3>Combien coûte une application web pour domaine viticole ?</h3>
      <p>Entre 6 000 et 12 000 € pour un premier périmètre chez Trinity Studio, livré en 8 à 14 semaines.</p>
      <h3>Peut-on garder sa boutique en ligne ?</h3>
      <p>Oui, synchronisée pour les stocks, les commandes et les clients.</p>
      <h3>Le stock est-il suivi par millésime ?</h3>
      <p>Oui, par cuvée, millésime, format et lieu, avec les allocations.</p>
      <h2>À lire aussi</h2>
      <ul>
          <li><a href="/blog/application-web-brasserie-artisanale-brassins-futs">Application web pour brasserie artisanale</a></li>
          <li><a href="/blog/application-web-metier-sur-mesure-par-secteur-guide">Guide des applications métier par secteur</a></li>
      </ul>
    </ArticleLayout>
  );
};

export default Article157;
