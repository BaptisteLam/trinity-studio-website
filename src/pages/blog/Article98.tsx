import { Link } from 'react-router-dom';
import ArticleLayout from '@/components/blog/ArticleLayout';
import { ArticleCta } from '@/components/blog/ArticleCta';
import heroImage from '@/assets/blog/article52-hero.jpg';

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Quand une PME doit-elle passer à la facture électronique ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Selon le calendrier en vigueur, toutes les entreprises assujetties à la TVA en France doivent pouvoir recevoir des factures électroniques depuis le 1er septembre 2026. L'obligation d'émettre s'applique aux grandes entreprises et ETI depuis cette même date, et aux PME et micro-entreprises à partir du 1er septembre 2027. Vérifiez le calendrier à jour sur impots.gouv.fr." }
    },
    {
      "@type": "Question",
      "name": "Une application web de facturation sur-mesure peut-elle être conforme à la réforme ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. L'application web produit des factures dans un format structuré accepté (Factur-X, UBL ou CII) avec les nouvelles mentions obligatoires, et les transmet via une plateforme agréée par l'administration à laquelle il est connecté par API. L'application web lui-même n'a pas besoin d'être une plateforme agréée." }
    },
    {
      "@type": "Question",
      "name": "Combien coûte une application web de facturation sur-mesure ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Chez Trinity Studio, entre 5 000 et 10 000 €, livré en 6 à 12 semaines, avec devis, commandes, facturation à numérotation légale, relances, exports comptables et connexion à une plateforme de facturation électronique agréée." }
    },
    {
      "@type": "Question",
      "name": "Qu'est-ce qu'une plateforme agréée de facturation électronique ?",
      "acceptedAnswer": { "@type": "Answer", "text": "C'est un opérateur immatriculé par l'administration fiscale qui transmet les factures électroniques entre entreprises et communique les données de facturation et de transaction à l'administration. Chaque entreprise doit choisir au moins une plateforme agréée pour recevoir ses factures." }
    }
  ]
};

const Article98 = () => {
  return (
    <ArticleLayout
      title="Facture électronique obligatoire : faut-il une application web de facturation sur-mesure ?"
      description="Réforme de la facturation électronique : calendrier pour les PME, formats Factur-X, UBL et CII, plateformes agréées, nouvelles mentions. Quand une application web de facturation sur-mesure (5 000 à 10 000 €) est la meilleure réponse."
      keywords="facture électronique obligatoire PME, facturation électronique 2026 2027, application web facturation sur mesure, Factur-X, plateforme agréée facture électronique, réforme facturation électronique"
      readTime="13 min"
      date="Octobre 2026"
      datePublished="2026-10-07"
      heroImage={heroImage}
      wordCount={2250}
      extraStructuredData={faqSchema}
    >
      <p>
        La réforme de la facturation électronique entre dans sa phase concrète. Depuis le 1<sup>er</sup> septembre 2026,
        toutes les entreprises doivent pouvoir recevoir des factures électroniques, et les PME devront les émettre à
        partir du 1<sup>er</sup> septembre 2027, selon le calendrier en vigueur au moment de la rédaction. Pour beaucoup,
        un outil du marché suffira. Pour d'autres, dont la facturation est spécifique, c'est l'occasion de construire
        une <strong>application web de facturation sur-mesure, entre 5 000 et 10 000 €</strong>. Voici comment trancher.
      </p>

      <h2>La réforme en cinq points</h2>
      <ol>
        <li>
          <strong>Le calendrier.</strong> Réception obligatoire pour toutes les entreprises depuis le 1<sup>er</sup>{' '}
          septembre 2026. Émission obligatoire pour les grandes entreprises et ETI depuis cette date, pour les PME et
          micro-entreprises au 1<sup>er</sup> septembre 2027. Consultez impots.gouv.fr pour toute mise à jour.
        </li>
        <li>
          <strong>Les formats.</strong> Une facture électronique n'est pas un PDF envoyé par e-mail. Elle contient des
          données structurées lisibles par machine. Les formats de base sont Factur-X (un PDF qui embarque des données
          structurées), UBL et CII.
        </li>
        <li>
          <strong>Les plateformes agréées.</strong> Les factures transitent par des opérateurs immatriculés par
          l'administration. Chaque entreprise choisit au moins une plateforme pour recevoir ses factures.
        </li>
        <li>
          <strong>Les nouvelles mentions.</strong> Notamment le numéro SIREN du client, l'adresse de livraison si elle
          diffère, la nature de l'opération (biens, services ou les deux) et, le cas échéant, l'option pour le paiement de
          la TVA d'après les débits.
        </li>
        <li>
          <strong>L'e-reporting.</strong> Les opérations qui ne relèvent pas de la facturation électronique entre
          entreprises françaises (ventes aux particuliers, opérations internationales) font l'objet d'une transmission de
          données à l'administration, selon le même calendrier.
        </li>
      </ol>

      <h2>Outil du marché ou sur-mesure ?</h2>
      <p>
        Pour une facturation simple (quelques dizaines de factures par mois, prix catalogue, pas d'intégration
        particulière), un outil de facturation du marché relié à une plateforme agréée est la bonne réponse : rapide et
        peu coûteux. Le sur-mesure prend l'avantage dans ces situations :
      </p>
      <ul>
        <li><strong>Règles de prix complexes</strong> : paliers, remises croisées, contrats cadres, facturation au temps passé ou à l'usage.</li>
        <li><strong>Facturation issue d'un outil métier</strong> : chantiers, interventions, abonnements, locations ; refacturer à la main ce qui est déjà dans l'outil est une source d'erreurs.</li>
        <li><strong>Plusieurs entités</strong> juridiques ou devises dans le même outil.</li>
        <li><strong>Portail client</strong> avec historique, téléchargement des factures et paiement en ligne.</li>
        <li><strong>Volume élevé</strong> qui rend les tarifs à la facture ou à l'utilisateur coûteux.</li>
      </ul>
      <p>
        La page <Link to="/solutions/application-facturation">application web de facturation sur-mesure</Link> détaille ces critères.
      </p>

      <ArticleCta
        title="Votre facturation sera-t-elle prête pour 2027 ?"
        text="Envoyez-nous un exemple de facture et votre outil actuel : nous vous disons ce qu'il faut adapter, et à quel prix."
        offerHref="/offres/application-facturation"
        offerLabel="Voir l'offre facturation"
      />

      <h2>Ce que contient une application web de facturation sur-mesure</h2>
      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-muted/50">
              <th className="border border-border p-3 text-left">Module</th>
              <th className="border border-border p-3 text-left">Effort type</th>
              <th className="border border-border p-3 text-left">Contenu</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-3">Modèle de prix et règles</td><td className="border border-border p-3">4 à 7 jours</td><td className="border border-border p-3">Grilles, remises, contrats, temps passé</td></tr>
            <tr><td className="border border-border p-3">Devis, commandes et signature</td><td className="border border-border p-3">6 à 10 jours</td><td className="border border-border p-3">Du devis signé à la facture, sans ressaisie</td></tr>
            <tr><td className="border border-border p-3">Facturation et numérotation légale</td><td className="border border-border p-3">7 à 11 jours</td><td className="border border-border p-3">Numérotation continue, avoirs, mentions obligatoires</td></tr>
            <tr><td className="border border-border p-3">Relances et suivi des encours</td><td className="border border-border p-3">4 à 7 jours</td><td className="border border-border p-3">Relances automatiques, balance âgée</td></tr>
            <tr><td className="border border-border p-3">Facturation électronique et exports</td><td className="border border-border p-3">5 à 9 jours</td><td className="border border-border p-3">Formats structurés, connexion à la plateforme agréée, export comptable</td></tr>
            <tr><td className="border border-border p-3">Portail client, reprise et recette</td><td className="border border-border p-3">5 à 8 jours</td><td className="border border-border p-3">Espace client, historique, tests</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Le budget type, le planning et les tarifs par taille sont sur l'
        <Link to="/offres/application-facturation">offre application web de facturation</Link> et la page{' '}
        <Link to="/cout/application-facturation">prix d'une application web de facturation</Link>.
      </p>

      <h2>Le point technique clé : la connexion à une plateforme agréée</h2>
      <p>
        Une application web sur-mesure n'a pas à devenir lui-même plateforme agréée, ce qui est un processus lourd réservé à des
        opérateurs spécialisés. Elle produit des factures conformes et les transmet à la plateforme choisie par
        l'entreprise, par <Link to="/glossaire/api-rest">API</Link>. Il récupère aussi les statuts de cycle de vie
        (déposée, reçue, refusée, encaissée) et les factures fournisseurs reçues. Cette architecture découple votre outil
        métier de l'opérateur : si vous changez de plateforme, seul le connecteur change. Notre article sur les{' '}
        <Link to="/blog/integration-erp-connecteurs-api-interoperabilite-si">connecteurs et l'interopérabilité</Link>{' '}
        explique cette logique.
      </p>

      <h2>Adapter un outil existant plutôt que tout refaire</h2>
      <p>
        Si votre facturation sort déjà d'une <Link to="/solutions/application-metier">application métier</Link>, d'un{' '}
        <Link to="/blog/prix-crm-sur-mesure-pme-2026">CRM</Link> ou d'une{' '}
        <Link to="/blog/application-web-chantier-btp-sur-mesure-prix-fonctionnalites">application web de chantier</Link>, il est souvent
        plus simple d'ajouter un module de facturation électronique à cet outil que de changer d'application web. Le travail
        consiste à compléter les données (SIREN des clients, nature des opérations), générer le format structuré et
        brancher la plateforme agréée. C'est typiquement un lot court.
      </p>

      <h2>Le plan d'action d'une PME</h2>
      <ol>
        <li><strong>Choisir une plateforme agréée</strong> pour la réception, si ce n'est pas déjà fait.</li>
        <li><strong>Vérifier les données clients</strong> : SIREN, adresses de facturation et de livraison.</li>
        <li><strong>Lister vos flux de facturation</strong> : d'où partent les factures, combien, avec quelles règles.</li>
        <li><strong>Décider</strong> : outil du marché, adaptation de l'outil existant ou application web sur-mesure.</li>
        <li><strong>Tester</strong> l'émission plusieurs mois avant l'échéance de 2027.</li>
      </ol>
      <p>
        Le <Link to="/cahier-des-charges/application-facturation">modèle de cahier des charges facturation</Link> vous aide à
        décrire votre besoin. Si la facturation s'inscrit dans un ensemble plus large (devis, commandes, stocks), lisez{' '}
        <Link to="/blog/application-web-gestion-commerciale-sur-mesure-devis-commandes-stocks">gestion commerciale
        sur-mesure</Link> et <Link to="/blog/erp-sur-mesure-pme-prix-quand-odoo-ne-suffit-plus">ERP sur-mesure pour
        PME</Link>. Les cabinets comptables trouveront un cas proche dans{' '}
        <Link to="/blog/application-web-sur-mesure-cabinet-comptable-expert-comptable">application web sur-mesure pour cabinet
        comptable</Link>.
      </p>

      <ArticleCta
        title="Une facturation conforme et sans ressaisie"
        text="Formats structurés, plateforme agréée, relances automatiques : un prix ferme, livré avant votre échéance."
        offerHref="/cout/application-facturation"
        offerLabel="Simuler le prix"
      />

      <h2>Questions fréquentes</h2>
      <h3>Quand une PME doit-elle passer à la facture électronique ?</h3>
      <p>Réception depuis le 1<sup>er</sup> septembre 2026, émission au 1<sup>er</sup> septembre 2027, selon le calendrier en vigueur.</p>
      <h3>Une application web sur-mesure peut-elle être conforme ?</h3>
      <p>Oui : il produit des formats structurés et transmet via une plateforme agréée, sans être lui-même plateforme.</p>
      <h3>Combien coûte une application web de facturation sur-mesure ?</h3>
      <p>Entre 5 000 et 10 000 €, livré en 6 à 12 semaines.</p>
      <h3>Qu'est-ce qu'une plateforme agréée ?</h3>
      <p>Un opérateur immatriculé par l'administration qui transmet les factures et les données fiscales.</p>
      <aside data-lire-aussi-lot5 className="not-prose my-8 p-5 rounded-2xl border border-border bg-muted/30">
        <p className="font-semibold mb-2">À lire aussi</p>
        <ul className="list-disc pl-5 space-y-1 text-sm">
          <li><Link to="/blog/portail-fournisseurs-sur-mesure-achats">Recevoir et rapprocher les factures fournisseurs dans un portail</Link></li>
          <li><Link to="/blog/automatiser-traitement-factures-fournisseurs">Automatiser le traitement des factures fournisseurs</Link></li>
        </ul>
      </aside>
      <h2>À lire aussi</h2>
      <ul>
          <li><a href="/migration/quickbooks-limite">Dépasser les limites de QuickBooks</a></li>
      </ul>
    </ArticleLayout>
  );
};

export default Article98;
