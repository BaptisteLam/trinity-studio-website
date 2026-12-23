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
      "name": "Combien coûte une application web sur-mesure pour une distillerie ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Chez Trinity Studio, une application web sur-mesure pour distillerie ou producteur de spiritueux (distillations, vieillissement en fûts, stocks en chai, comptabilité matières, commandes professionnelles, boutique et facturation) coûte entre 6 000 et 12 000 € pour un premier périmètre, livrée en 8 à 14 semaines." }
    },
    {
      "@type": "Question",
      "name": "L'application web prépare-t-elle la comptabilité matières ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. Les mouvements saisis en production, en chai et en expédition calculent les volumes et l'alcool pur, ce qui prépare les déclarations à partir de données à jour." }
    },
    {
      "@type": "Question",
      "name": "Peut-on suivre le vieillissement de chaque fût ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. Chaque fût a sa fiche avec son contenu, sa date de remplissage, ses prélèvements et ses assemblages, et l'application web alerte quand une durée de vieillissement est atteinte." }
    }
  ]
};

const Article226 = () => {
  return (
    <ArticleLayout
      title="Application web sur-mesure pour distillerie et producteur de spiritueux : production, chais, droits et ventes"
      description="Distilleries artisanales, producteurs de spiritueux et liquoristes : recettes et distillations, vieillissement en fûts, stocks en chai, comptabilité matières, commandes des cavistes et des restaurants, boutique en ligne et facturation. De 6 000 à 12 000 €."
      keywords="application web distillerie sur mesure, application web producteur spiritueux, suivi vieillissement fûts, comptabilité matières spiritueux, gestion chai distillerie, application web rhumerie whisky"
      readTime="10 min"
      date="Octobre 2026"
      datePublished="2026-10-08"
      heroImage={heroImage}
      wordCount={1350}
      extraStructuredData={faqSchema}
    >
      <p>
        Une distillerie artisanale suit des produits qui mettent des années à arriver en bouteille. Chaque distillation, chaque fût et chaque assemblage doit être tracé, les volumes et les degrés suivis pour la comptabilité matières, et les ventes se répartissent entre cavistes, restaurants, export, boutique et site en ligne. Les tableurs tiennent un temps, puis les écarts apparaissent. Une <strong>application web sur-mesure</strong> relie la production, le chai et les ventes : chez Trinity Studio, un premier périmètre coûte <strong>entre 6 000 et 12 000 €</strong>.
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
            <tr><td className="border border-border p-3">Production</td><td className="border border-border p-3">Recettes, distillations, volumes, degrés</td></tr>
            <tr><td className="border border-border p-3">Chai</td><td className="border border-border p-3">Fûts, vieillissement, assemblages</td></tr>
            <tr><td className="border border-border p-3">Stocks</td><td className="border border-border p-3">Matières, vracs, bouteilles, étiquettes</td></tr>
            <tr><td className="border border-border p-3">Réglementaire</td><td className="border border-border p-3">Comptabilité matières, déclarations</td></tr>
            <tr><td className="border border-border p-3">Ventes</td><td className="border border-border p-3">Cavistes, restaurants, export, boutique</td></tr>
            <tr><td className="border border-border p-3">Facturation</td><td className="border border-border p-3">Tarifs, droits, relances</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Le socle est celui d'une <Link to="/offres/application-gestion-metier">application web de gestion métier sur-mesure</Link> ;
        le <Link to="/cout/application-gestion-metier">simulateur de prix</Link> donne une première fourchette.
      </p>
      <PriceScope />

      <ArticleCta
        title="Chaque fût suivi de la distillation à la bouteille"
        text="Décrivez votre activité, vos équipes et vos outils actuels : vous recevez un devis détaillé sous 24 h, prix ferme plafonné à 20 000 € par lot."
        offerHref="/offres/application-gestion-metier"
        offerLabel="Voir l'offre"
      />

      <h2>Production et vieillissement</h2>
      <p>
        Chaque distillation est enregistrée avec sa recette, ses volumes et ses degrés, puis mise en fût. L'application web suit chaque fût, sa durée de vieillissement et les assemblages, avec l'historique complet jusqu'à la mise en bouteille. La traçabilité rejoint notre article sur la <Link to="/blog/application-web-pme-agroalimentaire-tracabilite-lots-sur-mesure">traçabilité des lots</Link> et celui sur la <Link to="/blog/application-web-brasserie-artisanale-brassins-futs">brasserie artisanale</Link>.
      </p>

      <h2>Stocks et comptabilité matières</h2>
      <p>
        Les mouvements de vrac et de bouteilles alimentent la comptabilité matières en volume et en alcool pur, ce qui prépare les déclarations sans recalcul manuel. Les matières sèches et étiquettes sont suivies comme dans notre article sur la <Link to="/blog/application-web-gestion-stock-sur-mesure-pme">gestion de stock sur-mesure</Link>.
      </p>

      <h2>Ventes et boutique</h2>
      <p>
        Les commandes des cavistes et des restaurants se prennent en ligne ou par les commerciaux, et la boutique se synchronise avec <Link to="/integrations/shopify">Shopify</Link> ou <Link to="/integrations/woocommerce">WooCommerce</Link>. Les expéditions passent par <Link to="/integrations/sendcloud">Sendcloud</Link>. Notre article sur le <Link to="/blog/application-web-domaine-viticole-negoce-vins-sur-mesure">domaine viticole</Link> et le <Link to="/blog/application-web-metier-sur-mesure-par-secteur-guide">guide par secteur</Link> complètent.
      </p>

      <h2>Par quoi commencer ?</h2>
      <ol>
        <li>Lot 1 : recettes, distillations, fûts et assemblages.</li>
        <li>Lot 2 : stocks, comptabilité matières et déclarations.</li>
        <li>Lot 3 : commandes professionnelles, boutique et facturation.</li>
      </ol>
      <p>
        Les registres tenus dans des tableurs se reprennent ; voir <Link to="/migration/excel">migrer depuis Excel</Link>. Si le suivi vit dans Google Sheets, voir <Link to="/migration/google-sheets">migrer depuis Google Sheets</Link>.
      </p>

      <ArticleCta
        title="Votre distillerie pilotée du fût au client"
        text="Production, chai, stocks, comptabilité matières, ventes et facturation : lot par lot, à prix ferme, code source livré, hébergé en France."
        offerHref="/cout/application-gestion-metier"
        offerLabel="Simuler le prix"
      />

      <h2>Questions fréquentes</h2>
      <h3>Combien coûte une application web pour distillerie ?</h3>
      <p>Entre 6 000 et 12 000 € pour un premier périmètre chez Trinity Studio, livré en 8 à 14 semaines.</p>
      <h3>L'application web prépare-t-elle la comptabilité matières ?</h3>
      <p>Oui, à partir des mouvements saisis.</p>
      <h3>Peut-on suivre chaque fût ?</h3>
      <p>Oui, avec alertes de durée de vieillissement.</p>
    </ArticleLayout>
  );
};

export default Article226;
