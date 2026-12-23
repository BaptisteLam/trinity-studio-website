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
      "name": "Combien coûte une application web sur-mesure pour une école de musique ou de danse ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Chez Trinity Studio, une application web sur-mesure pour école de musique, de danse ou de théâtre (inscriptions en ligne, plannings des cours, professeurs et salles, tarifs familiaux, échéanciers, présences et espace famille) coûte entre 6 000 et 12 000 € pour un premier périmètre, livrée en 8 à 14 semaines." }
    },
    {
      "@type": "Question",
      "name": "Les tarifs familiaux sont-ils calculés automatiquement ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. Les réductions pour plusieurs enfants ou plusieurs cours, les tarifs selon le quotient familial et les échéanciers sont appliqués automatiquement selon vos règles, sans calcul à la main à la rentrée." }
    },
    {
      "@type": "Question",
      "name": "Les familles ont-elles un espace en ligne ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. Elles y retrouvent le planning de leurs enfants, signalent les absences, consultent les messages de l'école et téléchargent leurs factures et attestations." }
    }
  ]
};

const Article172 = () => {
  return (
    <ArticleLayout
      title="Application web sur-mesure pour école de musique et de danse : inscriptions, plannings des cours, salles et facturation"
      description="Écoles de musique, de danse et de théâtre : inscriptions en ligne, plannings des cours et des professeurs, salles, tarifs familiaux, échéanciers, présences et espace famille. De 6 000 à 12 000 €."
      keywords="application web école de musique sur mesure, application web école de danse, inscription cours en ligne, planning professeurs salles, facturation échéancier famille, espace famille école de musique"
      readTime="10 min"
      date="Octobre 2026"
      datePublished="2026-10-08"
      heroImage={heroImage}
      wordCount={1350}
      extraStructuredData={faqSchema}
    >
      <p>
        Une école de musique, de danse ou de théâtre organise chaque année des centaines de cours individuels et collectifs, avec des professeurs à temps partiel, des salles à partager, des tarifs familiaux et des échéanciers de paiement. La rentrée concentre les inscriptions, les réinscriptions et les changements d'horaires, souvent sur papier et tableur. Une <strong>application web sur-mesure</strong> simplifie la vie de l'école et des familles : chez Trinity Studio, un premier périmètre coûte <strong>entre 6 000 et 12 000 €</strong>.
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
            <tr><td className="border border-border p-3">Inscriptions</td><td className="border border-border p-3">Formulaire en ligne, réinscriptions, liste d'attente par cours</td></tr>
            <tr><td className="border border-border p-3">Cours</td><td className="border border-border p-3">Cours individuels et collectifs, niveaux, cursus</td></tr>
            <tr><td className="border border-border p-3">Plannings</td><td className="border border-border p-3">Professeurs, salles et instruments affectés sans conflit</td></tr>
            <tr><td className="border border-border p-3">Tarifs</td><td className="border border-border p-3">Tarifs familiaux, quotient, réductions, échéanciers</td></tr>
            <tr><td className="border border-border p-3">Présences</td><td className="border border-border p-3">Appel par le professeur, absences signalées par les familles</td></tr>
            <tr><td className="border border-border p-3">Espace famille</td><td className="border border-border p-3">Planning, factures, documents, messages de l'école</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Le socle est celui d'une <Link to="/offres/plateforme-reservation">plateforme de réservation sur-mesure</Link> ;
        le <Link to="/cout/plateforme-reservation">simulateur de prix</Link> donne une première fourchette.
      </p>
      <PriceScope />

      <ArticleCta
        title="Une rentrée sans file d'attente"
        text="Décrivez votre école, vos cours et vos outils actuels : vous recevez un devis détaillé sous 24 h, prix ferme plafonné à 20 000 € par lot."
        offerHref="/offres/plateforme-reservation"
        offerLabel="Voir l'offre"
      />

      <h2>Inscriptions et réinscriptions en ligne</h2>
      <p>
        Les familles inscrivent ou réinscrivent leurs enfants en ligne, choisissent les cours selon les places et les niveaux, et paient en une fois ou en plusieurs échéances avec <Link to="/integrations/stripe">Stripe</Link> ou <Link to="/integrations/gocardless">GoCardless</Link>. Les listes d'attente se gèrent automatiquement. Les principes rejoignent ceux de notre article sur la <Link to="/blog/application-web-gestion-ecole-privee-enseignement-superieur">gestion d'école privée</Link> et de la <Link to="/blog/application-web-gestion-adherents-federation-sur-mesure">gestion des adhérents</Link>.
      </p>

      <h2>Plannings des cours, des professeurs et des salles</h2>
      <p>
        Le planning affecte chaque cours à un professeur et à une salle adaptée, en tenant compte des disponibilités et des instruments. Les changements sont communiqués automatiquement aux familles concernées. La logique est celle de la <Link to="/blog/application-web-planning-equipes-sur-mesure">application web de planning</Link> et de la <Link to="/blog/plateforme-reservation-sur-mesure-prise-rendez-vous">plateforme de réservation</Link>. Les professeurs font l'appel sur téléphone et les heures réalisées alimentent la paie, par exemple avec <Link to="/integrations/silae">Silae</Link>.
      </p>

      <h2>Tarifs, factures et espace famille</h2>
      <p>
        Les tarifs familiaux, réductions et échéanciers sont calculés automatiquement, et les factures et attestations sont disponibles dans l'espace famille, sur le principe d'un <Link to="/blog/portail-client-extranet-b2b-sur-mesure">portail client</Link>. Les spectacles et auditions peuvent aussi être gérés avec billetterie, comme dans notre article sur la <Link to="/blog/application-web-gestion-evenements-billetterie-sur-mesure">gestion d'événements</Link>.
      </p>

      <h2>Par quoi commencer ?</h2>
      <ol>
        <li>Lot 1 : inscriptions, réinscriptions et paiement en ligne.</li>
        <li>Lot 2 : plannings des cours, des professeurs et des salles, présences.</li>
        <li>Lot 3 : tarifs familiaux, facturation, espace famille et tableaux de bord.</li>
      </ol>
      <p>
        Les fichiers d'élèves et tableaux de planning tenus dans des tableurs se reprennent ; voir <Link to="/migration/excel">migrer depuis Excel</Link>.
      </p>

      <ArticleCta
        title="Une école organisée, des familles sereines"
        text="Inscriptions, plannings, tarifs et espace famille : lot par lot, à prix ferme, code source livré, hébergé en France."
        offerHref="/cout/plateforme-reservation"
        offerLabel="Simuler le prix"
      />

      <h2>Questions fréquentes</h2>
      <h3>Combien coûte une application web pour école de musique ?</h3>
      <p>Entre 6 000 et 12 000 € pour un premier périmètre chez Trinity Studio, livré en 8 à 14 semaines.</p>
      <h3>Les tarifs familiaux sont-ils automatiques ?</h3>
      <p>Oui, selon vos règles de réduction et d'échéancier.</p>
      <h3>Les familles ont-elles un espace en ligne ?</h3>
      <p>Oui, avec planning, absences, messages et factures.</p>
      <h2>À lire aussi</h2>
      <ul>
          <li><a href="/blog/application-web-centre-equestre-poney-club-reservation">Application web pour centre équestre et poney-club</a></li>
          <li><a href="/blog/application-web-salle-de-sport-club-abonnements-reservations">Application web pour salle de sport et club</a></li>
      </ul>
    </ArticleLayout>
  );
};

export default Article172;
