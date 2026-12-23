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
      "name": "Combien coûte une application web sur-mesure pour un installateur photovoltaïque ou de pompes à chaleur ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Chez Trinity Studio, une application web sur-mesure pour installateur en énergies renouvelables (leads et visites techniques, étude et devis, dossiers d'aides et démarches administratives, planning des poses, mise en service, maintenance et SAV) coûte entre 6 000 et 12 000 € pour un premier périmètre, livrée en 8 à 14 semaines." }
    },
    {
      "@type": "Question",
      "name": "L'application web peut-elle suivre les démarches administratives de chaque chantier ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. Chaque projet a sa liste d'étapes administratives, comme la déclaration en mairie, la demande de raccordement, les dossiers d'aides ou les attestations, avec les pièces, les dates et les relances. Les dossiers bloqués apparaissent tout de suite au lieu d'être découverts au moment de facturer." }
    },
    {
      "@type": "Question",
      "name": "Peut-on connecter nos sources de leads ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. Les demandes venues du site, des formulaires publicitaires ou des apporteurs arrivent dans l'application web avec leur origine, sont attribuées à un conseiller et relancées automatiquement. Le coût par chantier signé devient mesurable par source." }
    }
  ]
};

const Article146 = () => {
  return (
    <ArticleLayout
      title="Application web sur-mesure pour installateur photovoltaïque et pompes à chaleur : leads, devis, démarches et SAV"
      description="Installateurs solaires, PAC et rénovation énergétique : leads, visites techniques, devis, dossiers d'aides, démarches administratives, planning des poses, maintenance et SAV. De 6 000 à 12 000 €."
      keywords="application web installateur photovoltaïque, application web installateur pompe à chaleur, CRM rénovation énergétique sur mesure, suivi démarches raccordement application web, application web artisan RGE, application web SAV installateur solaire"
      readTime="11 min"
      date="Octobre 2026"
      datePublished="2026-10-08"
      heroImage={heroImage}
      wordCount={1550}
      extraStructuredData={faqSchema}
    >
      <p>
        Un installateur photovoltaïque ou de pompes à chaleur gère un parcours long et morcelé : un lead à rappeler vite,
        une visite technique, une étude, un devis, des dossiers d'aides, des démarches en mairie et auprès du gestionnaire
        de réseau, la pose, la mise en service, puis des années de maintenance. Chaque étape perdue retarde l'encaissement.
        Les outils généralistes suivent mal ce parcours. Une <strong>application web sur-mesure</strong> le rend visible de bout en
        bout : chez Trinity Studio, un premier périmètre coûte <strong>entre 6 000 et 12 000 €</strong>.
      </p>

      <h2>Le parcours complet</h2>
      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-muted/50">
              <th className="border border-border p-3 text-left">Étape</th>
              <th className="border border-border p-3 text-left">Réponse sur-mesure</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-3">Leads</td><td className="border border-border p-3">Toutes les sources centralisées, attribution, rappel rapide, coût par source</td></tr>
            <tr><td className="border border-border p-3">Visite technique</td><td className="border border-border p-3">Relevé sur tablette : toiture, tableau électrique, photos, mesures</td></tr>
            <tr><td className="border border-border p-3">Étude et devis</td><td className="border border-border p-3">Dimensionnement, devis à partir de vos kits et tarifs, signature en ligne</td></tr>
            <tr><td className="border border-border p-3">Démarches</td><td className="border border-border p-3">Étapes administratives et dossiers d'aides suivis avec pièces et relances</td></tr>
            <tr><td className="border border-border p-3">Pose</td><td className="border border-border p-3">Planning des équipes, matériel réservé, procès-verbal de réception signé</td></tr>
            <tr><td className="border border-border p-3">Après la pose</td><td className="border border-border p-3">Mise en service, contrats de maintenance, SAV et garanties</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Le socle est celui d'une <Link to="/offres/application-gestion-metier">application web de gestion métier sur-mesure</Link> ;
        le <Link to="/cout/application-gestion-metier">simulateur de prix</Link> donne une première fourchette.
      </p>
      <PriceScope />

      <ArticleCta
        title="Chaque lead suivi jusqu'à la mise en service"
        text="Décrivez vos sources de leads, vos équipes et vos outils actuels : vous recevez un devis détaillé sous 24 h, prix ferme plafonné à 20 000 € par lot."
        offerHref="/offres/application-gestion-metier"
        offerLabel="Voir l'offre"
      />

      <h2>Les leads, là où se joue la rentabilité</h2>
      <p>
        Dans ce secteur, un lead coûte cher et refroidit vite. L'application web centralise les demandes, les attribue selon le
        secteur et la charge des conseillers, et relance automatiquement. Chaque chantier signé garde son origine, ce qui
        permet de couper les sources qui ne rapportent pas. La mécanique est celle d'un{' '}
        <Link to="/blog/crm-sur-mesure-vs-saas-cout-roi-2026">CRM sur-mesure</Link>, et un simulateur d'économies sur le
        site attire des demandes qualifiées ; voir{' '}
        <Link to="/blog/calculateur-simulateur-en-ligne-leads">simulateur en ligne qui génère des leads</Link>.
      </p>

      <h2>Devis et visite technique</h2>
      <p>
        Le technicien relève sur tablette ce dont l'étude a besoin, photos comprises. Le devis se construit à partir de vos
        kits, de vos options et de vos prix, avec des règles qui évitent les oublis, comme un configurateur ; voir{' '}
        <Link to="/blog/configurateur-cpq-sur-mesure-devis-complexes">configurateur CPQ</Link>. Le client signe en ligne,
        par exemple avec <Link to="/integrations/yousign">Yousign</Link>, et l'acompte peut être encaissé avec{' '}
        <Link to="/integrations/stripe">Stripe</Link> ou <Link to="/integrations/gocardless">GoCardless</Link>.
      </p>

      <h2>Démarches et dossiers d'aides</h2>
      <p>
        C'est souvent là que les chantiers s'enlisent. Chaque projet a sa liste d'étapes, avec les pièces attendues, les
        dates de dépôt et les réponses. L'application web relance le client pour les documents manquants et alerte quand un
        dossier stagne. Les règles exactes des dispositifs évoluent régulièrement et sont paramétrées avec vous, pour
        pouvoir être modifiées sans développement.
      </p>

      <h2>Pose, maintenance et SAV</h2>
      <p>
        Le planning des équipes tient compte du matériel disponible et de la météo. Après la pose, les contrats d'entretien
        génèrent les visites, et les demandes de SAV sont suivies jusqu'à leur résolution, garantie fabricant comprise. Les
        principes sont détaillés dans nos articles sur la{' '}
        <Link to="/blog/application-web-gestion-interventions-techniciens-sur-mesure">application web d'interventions</Link> et sur la{' '}
        <Link to="/blog/application-web-sav-ticketing-sur-mesure-garanties-retours">application web de SAV</Link>. Les entreprises qui
        mènent aussi des chantiers de rénovation plus larges trouveront des points communs avec la{' '}
        <Link to="/blog/application-web-chantier-btp-sur-mesure-prix-fonctionnalites">application web de chantier BTP</Link>.
      </p>

      <h2>Par quoi commencer ?</h2>
      <ol>
        <li>Lot 1 : leads, attribution, relances et devis signés en ligne.</li>
        <li>Lot 2 : visite technique sur tablette et suivi des démarches.</li>
        <li>Lot 3 : planning des poses, maintenance, SAV et tableaux de bord par source.</li>
      </ol>
      <p>
        Les suivis tenus dans des tableurs se reprennent ; voir <Link to="/migration/excel">migrer depuis Excel</Link>.
      </p>

      <ArticleCta
        title="Moins de dossiers bloqués, plus de chantiers encaissés"
        text="Leads, devis, démarches, pose et SAV : lot par lot, à prix ferme, code source livré, hébergé en France."
        offerHref="/cout/application-gestion-metier"
        offerLabel="Simuler le prix"
      />

      <h2>Questions fréquentes</h2>
      <h3>Combien coûte une application web pour installateur photovoltaïque ?</h3>
      <p>Entre 6 000 et 12 000 € pour un premier périmètre chez Trinity Studio, livré en 8 à 14 semaines.</p>
      <h3>Les démarches administratives sont-elles suivies ?</h3>
      <p>Oui, étape par étape, avec pièces, dates et relances.</p>
      <h3>Peut-on connecter nos sources de leads ?</h3>
      <p>Oui, avec attribution, relances et coût par chantier signé.</p>
      <h2>À lire aussi</h2>
      <ul>
          <li><a href="/blog/application-web-pisciniste-construction-entretien-piscines">Application web pour pisciniste</a></li>
          <li><a href="/blog/application-web-plombier-chauffagiste-depannage-entretien">Application web pour plombier-chauffagiste</a></li>
      </ul>
    </ArticleLayout>
  );
};

export default Article146;
