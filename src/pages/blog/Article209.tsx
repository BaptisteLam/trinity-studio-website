import { Link } from 'react-router-dom';
import ArticleLayout from '@/components/blog/ArticleLayout';
import { ArticleCta } from '@/components/blog/ArticleCta';
import { PriceScope } from '@/components/blog/PriceScope';
import heroImage from '@/assets/blog/article2-hero.jpg';

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Combien coûte une application web sur-mesure pour une entreprise de terrassement ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Chez Trinity Studio, une application web sur-mesure pour entreprise de terrassement ou de travaux publics (devis, planning des chantiers et des engins, pointage sur téléphone, bons de livraison et d'évacuation, coûts par chantier) coûte entre 6 000 et 12 000 € pour un premier périmètre, livrée en 8 à 14 semaines." }
    },
    {
      "@type": "Question",
      "name": "Les chauffeurs peuvent-ils saisir leurs bons sans réseau ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. Les bons, photos et signatures sont enregistrés sur le téléphone, puis envoyés automatiquement dès que la connexion revient." }
    },
    {
      "@type": "Question",
      "name": "Peut-on connaître le coût d'un chantier en cours ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. Les heures, les engins, les matériaux et la sous-traitance sont rattachés au chantier dès leur saisie, ce qui donne une marge à jour à tout moment." }
    }
  ]
};

const Article209 = () => {
  return (
    <ArticleLayout
      title="Application web sur-mesure pour entreprise de terrassement et travaux publics : chantiers, engins, pointage et bons"
      description="Entreprises de terrassement, VRD, travaux publics et démolition : devis et métrés, planning des chantiers, affectation des engins et chauffeurs, pointage sur téléphone, bons de livraison et d'évacuation, coûts par chantier. De 6 000 à 12 000 €."
      keywords="application web terrassement sur mesure, application web travaux publics PME, planning engins chantier, pointage chantier téléphone, bons évacuation terres application web, coût de revient chantier TP"
      readTime="10 min"
      date="Octobre 2026"
      datePublished="2026-10-08"
      heroImage={heroImage}
      wordCount={1350}
      extraStructuredData={faqSchema}
    >
      <p>
        Une entreprise de terrassement ou de travaux publics jongle chaque jour avec des chantiers, des engins, des chauffeurs, des camions, des matériaux qui arrivent et des terres qui partent. Le planning tient sur un tableau blanc, les heures remontent sur papier en fin de semaine et les bons de livraison s'égarent dans les cabines. Résultat : personne ne connaît le coût réel d'un chantier avant la fin. Une <strong>application web sur-mesure</strong> relie le terrain au bureau : chez Trinity Studio, un premier périmètre coûte <strong>entre 6 000 et 12 000 €</strong>.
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
            <tr><td className="border border-border p-3">Devis</td><td className="border border-border p-3">Métrés, bibliothèque de prix, variantes, signature</td></tr>
            <tr><td className="border border-border p-3">Planning</td><td className="border border-border p-3">Chantiers, équipes, engins, camions, sous-traitants</td></tr>
            <tr><td className="border border-border p-3">Pointage</td><td className="border border-border p-3">Heures et engins sur téléphone, par chantier</td></tr>
            <tr><td className="border border-border p-3">Bons</td><td className="border border-border p-3">Livraisons, évacuations, photos, signature</td></tr>
            <tr><td className="border border-border p-3">Engins</td><td className="border border-border p-3">Disponibilités, entretiens, pannes, location</td></tr>
            <tr><td className="border border-border p-3">Coûts</td><td className="border border-border p-3">Main-d'œuvre, engins, matériaux par chantier</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Le socle est celui d'une <Link to="/offres/application-gestion-metier">application web de gestion métier sur-mesure</Link> ;
        le <Link to="/cout/application-gestion-metier">simulateur de prix</Link> donne une première fourchette.
      </p>
      <PriceScope />

      <ArticleCta
        title="Le coût de chaque chantier, en temps réel"
        text="Décrivez votre activité, vos équipes et vos outils actuels : vous recevez un devis détaillé sous 24 h, prix ferme plafonné à 20 000 € par lot."
        offerHref="/offres/application-gestion-metier"
        offerLabel="Voir l'offre"
      />

      <h2>Planifier hommes et engins</h2>
      <p>
        Le planning affecte chaque jour les équipes, les engins, les camions et les sous-traitants aux chantiers, en tenant compte des disponibilités et des entretiens. Un changement se voit aussitôt sur le téléphone des chauffeurs. Le principe est celui du <Link to="/blog/application-web-planning-equipes-sur-mesure">planning des équipes</Link>, et les engins se suivent comme dans notre article sur la <Link to="/blog/application-web-gestion-flotte-vehicules-sur-mesure">gestion de flotte</Link>.
      </p>

      <h2>Pointage et bons sur téléphone</h2>
      <p>
        Chaque chef d'équipe pointe les heures et les engins par chantier, et chaque chauffeur saisit ses bons de livraison ou d'évacuation avec photo et signature. Les données arrivent au bureau le jour même, même après une journée sans réseau. Les principes rejoignent notre article sur l'<Link to="/blog/application-mobile-metier-sur-mesure-terrain">application mobile terrain</Link> et celui sur la <Link to="/blog/application-web-chantier-btp-sur-mesure-prix-fonctionnalites">application web de chantier BTP</Link>.
      </p>

      <h2>Coûts, facturation et entretien</h2>
      <p>
        Le coût de revient se calcule au fil de l'eau : main-d'œuvre, engins, matériaux et sous-traitance. Les situations de travaux s'appuient sur ces données, et les entretiens des engins sont planifiés comme dans une <Link to="/blog/gmao-sur-mesure-application-web-maintenance-pme">GMAO</Link>. Les écritures partent vers <Link to="/integrations/pennylane">Pennylane</Link>, et le <Link to="/blog/application-web-metier-sur-mesure-par-secteur-guide">guide par secteur</Link> recense les autres métiers du bâtiment.
      </p>

      <h2>Par quoi commencer ?</h2>
      <ol>
        <li>Lot 1 : devis, planning des chantiers, équipes et engins.</li>
        <li>Lot 2 : pointage, bons de livraison et d'évacuation sur téléphone.</li>
        <li>Lot 3 : coûts par chantier, situations et entretien des engins.</li>
      </ol>
      <p>
        Si vos équipes s'organisent par messagerie, voir <Link to="/migration/groupes-whatsapp">remplacer des groupes WhatsApp</Link>. Si votre application web de devis ne suit pas le terrain, voir <Link to="/migration/batigest">compléter ou remplacer Batigest</Link>.
      </p>

      <ArticleCta
        title="Vos chantiers TP pilotés au jour le jour"
        text="Devis, planning, pointage, bons et coûts : lot par lot, à prix ferme, code source livré, hébergé en France."
        offerHref="/cout/application-gestion-metier"
        offerLabel="Simuler le prix"
      />

      <h2>Questions fréquentes</h2>
      <h3>Combien coûte une application web pour entreprise de terrassement ?</h3>
      <p>Entre 6 000 et 12 000 € pour un premier périmètre chez Trinity Studio, livré en 8 à 14 semaines.</p>
      <h3>Les bons se saisissent-ils sans réseau ?</h3>
      <p>Oui, avec envoi automatique ensuite.</p>
      <h3>Voit-on le coût d'un chantier en cours ?</h3>
      <p>Oui, mis à jour à chaque saisie.</p>
      <h2>À lire aussi</h2>
      <ul>
          <li><a href="/blog/application-web-couvreur-charpentier-devis-chantiers-sur-mesure">Application web pour couvreur et charpentier</a></li>
          <li><a href="/blog/application-web-location-materiel-sur-mesure">Application web de location de matériel</a></li>
      </ul>
    </ArticleLayout>
  );
};

export default Article209;
