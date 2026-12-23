import { Link } from 'react-router-dom';
import ArticleLayout from '@/components/blog/ArticleLayout';
import { ArticleCta } from '@/components/blog/ArticleCta';
import { PriceScope } from '@/components/blog/PriceScope';
import heroImage from '@/assets/blog/article68-hero.jpg';

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Combien coûte un ERP sur-mesure pour un sous-traitant industriel ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Chez Trinity Studio, un ERP sur-mesure pour sous-traitant industriel (devis techniques, commandes, ordres de fabrication, planning des machines, achats matière, traçabilité et facturation) coûte entre 8 000 et 20 000 € pour un premier périmètre, livré par lots en 10 à 20 semaines." }
    },
    {
      "@type": "Question",
      "name": "Faut-il tout remplacer d'un coup ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Non. L'ERP se construit lot par lot, en commençant par le module qui fait perdre le plus de temps, souvent le devis ou le planning. Les outils en place restent reliés jusqu'à leur remplacement." }
    },
    {
      "@type": "Question",
      "name": "Les opérateurs peuvent-ils pointer depuis l'atelier ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. Une tablette au poste permet de démarrer et terminer une opération, de déclarer les rebuts et de consulter le plan, ce qui alimente le planning et le coût réel de chaque commande." }
    }
  ]
};

const Article235 = () => {
  return (
    <ArticleLayout
      title="ERP sur-mesure pour sous-traitant industriel : devis, ordres de fabrication, planning machines et traçabilité"
      description="Sous-traitants en usinage, chaudronnerie, mécanique et plasturgie : devis techniques, commandes clients, ordres de fabrication, planning des machines, achats matière, traçabilité des lots, contrôle qualité et facturation. De 8 000 à 20 000 €."
      keywords="ERP sur mesure sous-traitance industrielle, ERP usinage, ERP PME mécanique, planning machines atelier, ordres de fabrication application web, ERP chaudronnerie"
      readTime="10 min"
      date="Octobre 2026"
      datePublished="2026-10-08"
      heroImage={heroImage}
      wordCount={1350}
      extraStructuredData={faqSchema}
    >
      <p>
        Un sous-traitant industriel travaille à la commande : chaque pièce a son plan, son devis, sa matière, sa gamme et ses contrôles. Les ERP standards demandent des mois de paramétrage pour coller à cette réalité, et beaucoup d'ateliers finissent avec un ERP sous-utilisé et un planning sur tableau blanc. Un <strong>ERP sur-mesure</strong>, en application web, suit votre façon de produire : chez Trinity Studio, un premier périmètre coûte <strong>entre 8 000 et 20 000 €</strong>, livré par lots.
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
            <tr><td className="border border-border p-3">Devis</td><td className="border border-border p-3">Plans, matière, gammes, temps machine</td></tr>
            <tr><td className="border border-border p-3">Commandes</td><td className="border border-border p-3">Accusés de réception, délais, indices</td></tr>
            <tr><td className="border border-border p-3">Fabrication</td><td className="border border-border p-3">Ordres, gammes, pointage, rebuts</td></tr>
            <tr><td className="border border-border p-3">Planning</td><td className="border border-border p-3">Machines, charges, priorités, retards</td></tr>
            <tr><td className="border border-border p-3">Achats</td><td className="border border-border p-3">Matière, sous-traitance, réceptions</td></tr>
            <tr><td className="border border-border p-3">Qualité</td><td className="border border-border p-3">Lots, certificats, contrôles, facturation</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Le socle est celui d'un <Link to="/offres/erp-sur-mesure">ERP sur-mesure</Link> ;
        le <Link to="/cout/erp-sur-mesure">simulateur de prix</Link> donne une première fourchette.
      </p>
      <PriceScope />

      <ArticleCta
        title="Un ERP qui tourne comme votre atelier"
        text="Décrivez votre activité, vos équipes et vos outils actuels : vous recevez un devis détaillé sous 24 h, prix ferme plafonné à 20 000 € par lot."
        offerHref="/offres/erp-sur-mesure"
        offerLabel="Voir l'offre"
      />

      <h2>Devis techniques et commandes</h2>
      <p>
        Le devis se construit à partir du plan, de la matière et de la gamme, avec les temps machine et la sous-traitance éventuelle. La commande reprend le devis, son indice de plan et son délai. La logique rejoint notre article sur l'<Link to="/blog/erp-sur-mesure-pme-prix-quand-odoo-ne-suffit-plus">ERP sur-mesure face à Odoo</Link> et celui sur le <Link to="/blog/devis-en-ligne-atelier-usinage-impression-3d-sur-mesure">devis en ligne pour l'usinage</Link>.
      </p>

      <h2>Fabrication et planning machines</h2>
      <p>
        Chaque commande génère ses ordres de fabrication et charge les machines. Le planning montre les retards et les priorités, et les opérateurs pointent leurs temps et leurs rebuts depuis une tablette. Le suivi rejoint notre article sur le <Link to="/blog/application-web-suivi-production-atelier-sur-mesure">suivi de production</Link>.
      </p>

      <h2>Achats, traçabilité et facturation</h2>
      <p>
        Les achats de matière et la sous-traitance sont rattachés aux ordres, et chaque lot garde ses certificats et ses contrôles. Les livraisons alimentent la facturation, envoyée vers <Link to="/integrations/sage-comptabilite">Sage</Link> ou <Link to="/integrations/pennylane">Pennylane</Link>. Notre article sur la <Link to="/blog/application-web-qualite-tracabilite-non-conformites-sur-mesure">qualité et la traçabilité</Link> complète.
      </p>

      <h2>Par quoi commencer ?</h2>
      <ol>
        <li>Lot 1 : devis techniques, commandes et ordres de fabrication.</li>
        <li>Lot 2 : planning des machines, pointage et rebuts.</li>
        <li>Lot 3 : achats, traçabilité, contrôles et facturation.</li>
      </ol>
      <p>
        Le planning tenu dans des tableurs se reprend ; voir <Link to="/migration/excel">migrer depuis Excel</Link>. Si votre ERP actuel est trop rigide, voir <Link to="/migration/erp-trop-rigide">sortir d'un ERP trop rigide</Link>.
      </p>

      <ArticleCta
        title="Votre atelier piloté par un ERP à sa mesure"
        text="Devis, commandes, fabrication, planning, achats, traçabilité et facturation : lot par lot, à prix ferme, code source livré, hébergé en France."
        offerHref="/cout/erp-sur-mesure"
        offerLabel="Simuler le prix"
      />

      <h2>Questions fréquentes</h2>
      <h3>Combien coûte un ERP pour sous-traitant industriel ?</h3>
      <p>Entre 8 000 et 20 000 € pour un premier périmètre chez Trinity Studio, livré par lots en 10 à 20 semaines.</p>
      <h3>Faut-il tout remplacer d'un coup ?</h3>
      <p>Non, lot par lot, en commençant par le plus urgent.</p>
      <h3>Les opérateurs pointent-ils depuis l'atelier ?</h3>
      <p>Oui, sur tablette au poste de travail.</p>
      <h2>À lire aussi</h2>
      <ul>
          <li><a href="/migration/sage-x3-rigide">Faire évoluer un Sage X3 trop rigide</a></li>
          <li><a href="/blog/erp-sur-mesure-maintenance-multitechnique-contrats">ERP pour entreprise de maintenance</a></li>
      </ul>
    </ArticleLayout>
  );
};

export default Article235;
