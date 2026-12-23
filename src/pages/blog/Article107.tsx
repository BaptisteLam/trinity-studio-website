import { Link } from 'react-router-dom';
import ArticleLayout from '@/components/blog/ArticleLayout';
import { ArticleCta } from '@/components/blog/ArticleCta';
import heroImage from '@/assets/blog/article46-hero.jpg';

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Combien coûte une application web de gestion de stock sur-mesure ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Chez Trinity Studio, une application web de gestion de stock intégrée à la gestion commerciale (articles, dépôts, mouvements, inventaires, réapprovisionnement) coûte entre 6 000 et 12 000 €, livrée en 8 à 16 semaines. Un outil logistique d'entrepôt complet, avec préparation de commandes sur terminaux et connecteurs transporteurs, coûte entre 8 000 et 16 000 €." }
    },
    {
      "@type": "Question",
      "name": "Quand Excel ne suffit-il plus pour gérer un stock ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Dès que plusieurs personnes modifient le stock en même temps, qu'il existe plusieurs dépôts, que la traçabilité par lot ou par numéro de série est exigée, ou que les ruptures et les écarts d'inventaire coûtent plus cher que l'outil. À ce stade, le fichier ne reflète plus la réalité." }
    },
    {
      "@type": "Question",
      "name": "Peut-on connecter le stock à notre boutique en ligne ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. L'application web de stock devient la source de vérité : il met à jour les quantités disponibles sur la boutique, par exemple Shopify, et reçoit les commandes pour les préparer, ce qui évite de vendre un produit épuisé." }
    }
  ]
};

const Article107 = () => {
  return (
    <ArticleLayout
      title="Application web de gestion de stock sur-mesure pour PME : fonctions, budget et quand quitter Excel"
      description="Multi-dépôts, lots et numéros de série, inventaires tournants, seuils de réapprovisionnement, connexion à la boutique et à la comptabilité. Budget de 6 000 à 16 000 € et méthode."
      keywords="application web gestion de stock sur mesure, application web stock PME, gestion stock multi dépôts, application web inventaire, traçabilité lots, remplacer Excel stock"
      readTime="12 min"
      date="Octobre 2026"
      datePublished="2026-10-07"
      heroImage={heroImage}
      wordCount={1950}
      extraStructuredData={faqSchema}
    >
      <p>
        Un stock mal tenu coûte deux fois : en ventes perdues quand l'article manque, en trésorerie immobilisée quand il
        dort sur une étagère. Beaucoup de PME le gèrent encore dans un tableur ou dans un module de stock trop rigide. Une{' '}
        <strong>application web de gestion de stock sur-mesure</strong> coûte chez Trinity Studio{' '}
        <strong>entre 6 000 et 12 000 €</strong> lorsqu'il est intégré à la gestion commerciale, et entre 8 000 et
        16 000 € pour un outil d'entrepôt complet. Voici ce qu'il doit faire, et comment le lancer sans arrêter l'activité.
      </p>

      <h2>Les signaux d'alerte</h2>
      <ul>
        <li>L'inventaire annuel révèle des écarts que personne ne sait expliquer.</li>
        <li>Les commerciaux appellent l'entrepôt pour savoir si un article est disponible.</li>
        <li>La boutique en ligne vend des produits épuisés.</li>
        <li>Un rappel de lot prendrait des jours, faute de savoir à qui chaque lot a été livré.</li>
        <li>Les commandes fournisseurs partent au jugé, sans seuil ni historique de consommation.</li>
      </ul>
      <p>
        Si le stock vit aujourd'hui dans un classeur, lisez{' '}
        <Link to="/migration/excel/application-gestion-commerciale">passer d'Excel à une application web de gestion
        commerciale</Link> : la méthode de reprise y est détaillée.
      </p>

      <h2>Les fonctions, de l'indispensable à l'avancé</h2>
      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-muted/50">
              <th className="border border-border p-3 text-left">Niveau</th>
              <th className="border border-border p-3 text-left">Fonctions</th>
              <th className="border border-border p-3 text-left">Pour qui</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-3">Essentiel</td><td className="border border-border p-3">Fiches articles, quantités par dépôt, entrées, sorties, transferts, historique des mouvements</td><td className="border border-border p-3">Toute PME qui vend des produits</td></tr>
            <tr><td className="border border-border p-3">Pilotage</td><td className="border border-border p-3">Seuils, propositions de réapprovisionnement, valorisation, rotation, stock dormant</td><td className="border border-border p-3">Négoce, distribution, fabrication</td></tr>
            <tr><td className="border border-border p-3">Traçabilité</td><td className="border border-border p-3">Lots, numéros de série, dates limites, premier périmé premier sorti</td><td className="border border-border p-3">Agroalimentaire, santé, pièces techniques</td></tr>
            <tr><td className="border border-border p-3">Entrepôt</td><td className="border border-border p-3">Emplacements, préparation sur terminal, inventaire tournant, expéditions</td><td className="border border-border p-3">Logistique, e-commerce à volume</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Les deux premiers niveaux relèvent d'une <Link to="/offres/application-gestion-commerciale">application web de gestion
        commerciale</Link>, qui relie stock, devis, commandes et factures. Le dernier relève d'une{' '}
        <Link to="/offres/application-logistique">application web logistique</Link> : notre article{' '}
        <Link to="/blog/application-web-logistique-wms-sur-mesure-cout-roi">WMS sur-mesure, coût et retour sur
        investissement</Link> le détaille.
      </p>

      <ArticleCta
        title="Un stock juste, enfin"
        text="Envoyez-nous votre fichier de stock actuel et vos contraintes : vous recevez sous 24 h un devis détaillé, prix ferme plafonné à 20 000 €."
        offerHref="/offres/application-gestion-commerciale"
        offerLabel="Voir l'offre"
      />

      <h2>Le stock n'est jamais seul</h2>
      <p>
        Une application web de stock utile est reliée aux outils qui créent ou consomment les mouvements :
      </p>
      <ul>
        <li><strong>La boutique en ligne</strong>, qui publie les disponibilités et envoie les commandes : voir l'<Link to="/integrations/shopify">intégration Shopify</Link>.</li>
        <li><strong>La comptabilité ou l'ERP</strong>, pour la valorisation et les factures : <Link to="/integrations/sage-100">Sage 100</Link>, <Link to="/integrations/odoo">Odoo</Link>, <Link to="/integrations/business-central">Business Central</Link>.</li>
        <li><strong>Les commerciaux sur le terrain</strong>, qui consultent la disponibilité et passent commande depuis une <Link to="/blog/application-mobile-metier-sur-mesure-terrain">application mobile</Link>.</li>
        <li><strong>Les clients professionnels</strong>, qui commandent eux-mêmes dans un <Link to="/blog/portail-client-extranet-b2b-sur-mesure">portail B2B</Link>.</li>
      </ul>
      <p>
        Chaque connexion se chiffre à part ; les repères sont sur la page{' '}
        <Link to="/blog/integration-erp-connecteurs-api-interoperabilite-si">intégration ERP et connecteurs</Link>.
      </p>

      <h2>Lancer l'outil sans arrêter l'entrepôt</h2>
      <ol>
        <li><strong>Nettoyer le référentiel articles</strong> : doublons, unités, codes-barres. C'est la moitié du travail.</li>
        <li><strong>Faire un inventaire de départ</strong> juste avant la bascule, par zone, pour démarrer sur des quantités exactes.</li>
        <li><strong>Basculer un dépôt ou une famille d'articles</strong> à la fois si le volume est important.</li>
        <li><strong>Mesurer les écarts</strong> lors des premiers inventaires tournants, et corriger les procédures plutôt que les chiffres.</li>
      </ol>

      <h2>Combien ça rapporte</h2>
      <p>
        Les gains viennent de trois postes : moins de ruptures, moins de stock dormant, moins de temps passé à chercher et
        compter. Une PME qui immobilise plusieurs centaines de milliers d'euros de stock récupère souvent davantage de
        trésorerie en réduisant le stock dormant que le coût de l'outil. Pour le calcul complet, comparez avec une application web
        du marché sur cinq ans, comme expliqué dans{' '}
        <Link to="/blog/application-metier-sur-mesure-vs-saas">application métier sur-mesure ou SaaS</Link>. Si votre
        besoin couvre aussi achats, production et finance, lisez{' '}
        <Link to="/blog/erp-sur-mesure-pme-prix-quand-odoo-ne-suffit-plus">ERP sur-mesure pour PME</Link>.
      </p>

      <ArticleCta
        title="Du fichier Excel au stock en temps réel"
        text="Multi-dépôts, lots, réapprovisionnement et connexion à votre boutique ou votre comptabilité. Code source livré, hébergement en France."
        offerHref="/cout/application-gestion-commerciale"
        offerLabel="Simuler le prix"
      />

      <h2>Questions fréquentes</h2>
      <h3>Combien coûte une application web de gestion de stock sur-mesure ?</h3>
      <p>Entre 6 000 et 12 000 € intégré à la gestion commerciale, entre 8 000 et 16 000 € pour un outil d'entrepôt complet.</p>
      <h3>Quand Excel ne suffit-il plus ?</h3>
      <p>Plusieurs utilisateurs simultanés, plusieurs dépôts, traçabilité exigée, ou des écarts d'inventaire coûteux.</p>
      <h3>Peut-on connecter le stock à la boutique en ligne ?</h3>
      <p>Oui : le stock devient la source de vérité et met à jour la boutique en temps réel.</p>
      <aside data-lire-aussi-lot5 className="not-prose my-8 p-5 rounded-2xl border border-border bg-muted/30">
        <p className="font-semibold mb-2">À lire aussi</p>
        <ul className="list-disc pl-5 space-y-1 text-sm">
          <li><Link to="/blog/application-web-qualite-tracabilite-non-conformites-sur-mesure">Application web qualité et traçabilité sur-mesure</Link></li>
          <li><Link to="/blog/application-web-suivi-production-atelier-sur-mesure">Application web de suivi de production sur-mesure</Link></li>
        </ul>
      </aside>
      <h2>À lire aussi</h2>
      <ul>
          <li><a href="/blog/application-web-garage-atelier-reparation-sur-mesure">Stock de pièces pour garage et atelier</a></li>
          <li><a href="/blog/application-web-grossiste-distributeur-b2b-sur-mesure">Application web pour grossiste et distributeur B2B</a></li>
          <li><a href="/migration/ciel-gestion-commerciale">Quitter Ciel Gestion Commerciale</a></li>
          <li><a href="/blog/application-web-negoce-materiaux-scierie-sur-mesure">Application web pour négoce de matériaux</a></li>
          <li><a href="/migration/wavesoft">Faire évoluer WaveSoft</a></li>
      </ul>
    </ArticleLayout>
  );
};

export default Article107;
