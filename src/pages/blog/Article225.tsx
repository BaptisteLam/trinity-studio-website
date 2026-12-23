import { Link } from 'react-router-dom';
import ArticleLayout from '@/components/blog/ArticleLayout';
import { ArticleCta } from '@/components/blog/ArticleCta';
import { PriceScope } from '@/components/blog/PriceScope';
import heroImage from '@/assets/blog/article34-hero.jpg';

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Combien coûte une application web sur-mesure pour un vitrier ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Chez Trinity Studio, une application web sur-mesure pour vitrier ou miroitier (prises de cotes, devis de vitrages et de miroiterie, commandes fournisseurs, atelier, planning de pose, dépannages et facturation) coûte entre 6 000 et 12 000 € pour un premier périmètre, livrée en 8 à 14 semaines." }
    },
    {
      "@type": "Question",
      "name": "Le devis se calcule-t-il à partir des cotes ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. Les cotes saisies sur place alimentent le calcul : surface, épaisseur, type de vitrage, façonnages et pose, selon vos tarifs et coefficients, sans ressaisie au bureau." }
    },
    {
      "@type": "Question",
      "name": "Les dépannages pour les assurances sont-ils documentés ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. La mise en sécurité est enregistrée avec photos, date et heure, et un rapport se génère pour le client et son assureur dès la fin de l'intervention." }
    }
  ]
};

const Article225 = () => {
  return (
    <ArticleLayout
      title="Application web sur-mesure pour vitrier et miroitier : métrés, devis, découpe, pose et dépannage"
      description="Vitriers, miroitiers et menuisiers aluminium : métrés et prises de cotes, devis de vitrages et de miroiterie, commandes fournisseurs, découpe en atelier, planning de pose, dépannages urgents et facturation. De 6 000 à 12 000 €."
      keywords="application web vitrier sur mesure, application web miroitier, devis vitrage application web, planning pose vitrerie, dépannage vitrerie application web, application web menuiserie aluminium"
      readTime="10 min"
      date="Octobre 2026"
      datePublished="2026-10-08"
      heroImage={heroImage}
      wordCount={1350}
      extraStructuredData={faqSchema}
    >
      <p>
        Un vitrier ou un miroitier enchaîne des métiers très différents dans la même journée : remplacer une vitrine brisée en urgence, chiffrer une paroi de douche sur mesure, commander des vitrages isolants, découper des miroirs en atelier et poser une verrière chez un particulier. Chaque devis dépend de cotes précises, d'épaisseurs, de façonnages et de délais fournisseurs. Une <strong>application web sur-mesure</strong> relie les cotes, les devis, l'atelier et les poses : chez Trinity Studio, un premier périmètre coûte <strong>entre 6 000 et 12 000 €</strong>.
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
            <tr><td className="border border-border p-3">Métrés</td><td className="border border-border p-3">Prises de cotes, croquis, photos sur mobile</td></tr>
            <tr><td className="border border-border p-3">Devis</td><td className="border border-border p-3">Vitrages, façonnages, quincaillerie, pose</td></tr>
            <tr><td className="border border-border p-3">Achats</td><td className="border border-border p-3">Commandes fournisseurs, délais, réceptions</td></tr>
            <tr><td className="border border-border p-3">Atelier</td><td className="border border-border p-3">Découpe, façonnage, préparation des poses</td></tr>
            <tr><td className="border border-border p-3">Poses</td><td className="border border-border p-3">Planning des équipes, véhicules, chantiers</td></tr>
            <tr><td className="border border-border p-3">Dépannage</td><td className="border border-border p-3">Urgences, mise en sécurité, assurances</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Le socle est celui d'une <Link to="/offres/application-gestion-metier">application web de gestion métier sur-mesure</Link> ;
        le <Link to="/cout/application-gestion-metier">simulateur de prix</Link> donne une première fourchette.
      </p>
      <PriceScope />

      <ArticleCta
        title="Des devis justes dès la prise de cotes"
        text="Décrivez votre activité, vos équipes et vos outils actuels : vous recevez un devis détaillé sous 24 h, prix ferme plafonné à 20 000 € par lot."
        offerHref="/offres/application-gestion-metier"
        offerLabel="Voir l'offre"
      />

      <h2>Métrés et devis de vitrage</h2>
      <p>
        Sur place, le technicien saisit les cotes, ajoute un croquis et des photos. Le devis se calcule à partir de la surface, de l'épaisseur, des façonnages et de la pose, avec vos coefficients. La logique rejoint notre article sur le <Link to="/blog/configurateur-cpq-sur-mesure-devis-complexes">configurateur de devis complexes</Link> et celui sur la <Link to="/blog/application-web-menuiserie-fabricant-sur-mesure-configurateur">menuiserie sur-mesure</Link>.
      </p>

      <h2>Commandes, atelier et poses</h2>
      <p>
        Une fois signé, le devis déclenche la commande des vitrages au fournisseur et la préparation en atelier. La pose se planifie à réception, avec l'équipe et le véhicule adaptés. Le planning rejoint notre article sur le <Link to="/blog/application-web-planning-equipes-sur-mesure">planning des équipes</Link> et celui sur la <Link to="/blog/application-web-gestion-interventions-techniciens-sur-mesure">gestion des interventions</Link>.
      </p>

      <h2>Dépannages et facturation</h2>
      <p>
        Les urgences arrivent avec leur adresse et leur niveau de priorité, et la mise en sécurité est documentée avec photos pour l'assurance du client. La facture part vers <Link to="/integrations/pennylane">Pennylane</Link> ou <Link to="/integrations/sage-comptabilite">Sage</Link>. Notre article sur le <Link to="/blog/application-web-entreprise-electricite-devis-chantiers-sur-mesure">devis de chantiers</Link> et le <Link to="/blog/application-web-metier-sur-mesure-par-secteur-guide">guide par secteur</Link> complètent.
      </p>

      <h2>Par quoi commencer ?</h2>
      <ol>
        <li>Lot 1 : prises de cotes, devis de vitrages et signature.</li>
        <li>Lot 2 : commandes fournisseurs, atelier et planning de pose.</li>
        <li>Lot 3 : dépannages, rapports pour assurances et facturation.</li>
      </ol>
      <p>
        Les tarifs et devis tenus dans des tableurs se reprennent ; voir <Link to="/migration/excel">migrer depuis Excel</Link>. Si les devis partent d'un ancien outil, voir <Link to="/migration/ciel-gestion-commerciale">quitter Ciel Gestion Commerciale</Link>.
      </p>

      <ArticleCta
        title="Votre vitrerie organisée de la cote à la pose"
        text="Métrés, devis, commandes, atelier, poses et dépannages : lot par lot, à prix ferme, code source livré, hébergé en France."
        offerHref="/cout/application-gestion-metier"
        offerLabel="Simuler le prix"
      />

      <h2>Questions fréquentes</h2>
      <h3>Combien coûte une application web pour vitrier ?</h3>
      <p>Entre 6 000 et 12 000 € pour un premier périmètre chez Trinity Studio, livré en 8 à 14 semaines.</p>
      <h3>Le devis se calcule-t-il à partir des cotes ?</h3>
      <p>Oui, avec vos tarifs et coefficients.</p>
      <h3>Les dépannages sont-ils documentés ?</h3>
      <p>Oui, photos et rapport pour l'assureur.</p>
    </ArticleLayout>
  );
};

export default Article225;
