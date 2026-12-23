import { Link } from 'react-router-dom';
import ArticleLayout from '@/components/blog/ArticleLayout';
import { ArticleCta } from '@/components/blog/ArticleCta';
import heroImage from '@/assets/blog/article28-hero.jpg';

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Combien coûte une application web de courtage en assurance sur-mesure ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Chez Trinity Studio, une application web de courtage sur-mesure (clients et prospects, contrats et échéances, devis multi-compagnies, commissions, sinistres, conformité du devoir de conseil et espace client) coûte entre 10 000 et 18 000 €, livrée en 10 à 16 semaines." }
    },
    {
      "@type": "Question",
      "name": "L'application web aide-t-elle à respecter le devoir de conseil ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui, il structure le recueil des besoins, archive les documents remis (fiche d'information, document d'information normalisé, recommandation personnalisée) et garde la preuve de leur remise. Le contenu des documents reste sous votre responsabilité et celle de votre conformité." }
    },
    {
      "@type": "Question",
      "name": "Peut-on suivre les commissions par compagnie ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. Les bordereaux des compagnies sont importés et rapprochés des contrats, les écarts sont signalés, et le tableau de bord montre les commissions acquises et à venir par compagnie, par produit et par collaborateur." }
    }
  ]
};

const Article124 = () => {
  return (
    <ArticleLayout
      title="Application web de courtage en assurance sur-mesure : contrats, commissions, sinistres et devoir de conseil"
      description="Cabinets de courtage et agences : clients et contrats, échéances, devis multi-compagnies, rapprochement des commissions, sinistres, preuves du devoir de conseil et espace client. Budget de 10 000 à 18 000 €."
      keywords="application web courtage assurance, application web courtier sur mesure, CRM courtier assurance, gestion commissions courtage, application web cabinet de courtage, devoir de conseil application web"
      readTime="11 min"
      date="Octobre 2026"
      datePublished="2026-10-07"
      heroImage={heroImage}
      wordCount={1700}
      extraStructuredData={faqSchema}
    >
      <p>
        Un cabinet de courtage jongle avec les extranets de chaque compagnie, un CRM généraliste, des tableurs de
        commissions et des dossiers de sinistres dans les e-mails. Les échéances se ratent, les commissions non versées
        passent inaperçues, et les preuves du devoir de conseil sont dispersées. Une{' '}
        <strong>application web de courtage sur-mesure</strong> coûte chez Trinity Studio{' '}
        <strong>entre 10 000 et 18 000 €</strong>, livré en 10 à 16 semaines.
      </p>

      <h2>Les modules</h2>
      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-muted/50">
              <th className="border border-border p-3 text-left">Module</th>
              <th className="border border-border p-3 text-left">Rôle</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-3">Clients et prospects</td><td className="border border-border p-3">Particuliers, professionnels, entreprises, équipement par client</td></tr>
            <tr><td className="border border-border p-3">Contrats et échéances</td><td className="border border-border p-3">Garanties, primes, renouvellements, alertes</td></tr>
            <tr><td className="border border-border p-3">Devis et placement</td><td className="border border-border p-3">Recueil des besoins, comparaison des propositions, recommandation</td></tr>
            <tr><td className="border border-border p-3">Commissions</td><td className="border border-border p-3">Import des bordereaux, rapprochement, écarts, rémunération des collaborateurs</td></tr>
            <tr><td className="border border-border p-3">Sinistres</td><td className="border border-border p-3">Déclaration, pièces, suivi avec la compagnie, information du client</td></tr>
            <tr><td className="border border-border p-3">Conformité et espace client</td><td className="border border-border p-3">Documents remis et preuves, attestations et contrats en ligne</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        C'est un <Link to="/offres/crm-b2b-sur-mesure">CRM sur-mesure</Link> enrichi des objets du courtage ; voir le{' '}
        <Link to="/cout/crm-b2b-sur-mesure">simulateur de prix</Link> et notre article{' '}
        <Link to="/blog/prix-crm-sur-mesure-pme-2026">prix d'un CRM sur-mesure</Link>.
      </p>

      <ArticleCta
        title="Ne ratez plus une échéance ni une commission"
        text="Décrivez vos compagnies, vos produits et vos volumes : vous recevez un devis détaillé sous 24 h, prix ferme plafonné à 20 000 €."
        offerHref="/offres/crm-b2b-sur-mesure"
        offerLabel="Voir l'offre"
      />

      <h2>Pourquoi un CRM généraliste ne suffit pas</h2>
      <ul>
        <li><strong>L'objet central est le contrat</strong>, pas l'opportunité : garanties, échéances, avenants, résiliations.</li>
        <li><strong>Les commissions</strong> suivent des règles par compagnie et par produit que les CRM ne savent pas rapprocher.</li>
        <li><strong>La conformité</strong> exige de garder la preuve des documents remis à chaque étape.</li>
        <li><strong>Le sinistre</strong> est un moment de vérité pour la fidélité du client, qui doit être suivi comme un dossier.</li>
      </ul>
      <p>
        Si vous utilisez déjà un CRM du marché, il peut rester l'outil de prospection, relié à l'application web de gestion :
        voir <Link to="/integrations/salesforce">intégration Salesforce</Link> ou{' '}
        <Link to="/integrations/hubspot">intégration HubSpot</Link>.
      </p>

      <h2>Signature, prélèvement, communication</h2>
      <p>
        Les mandats et recommandations se signent en ligne avec <Link to="/integrations/yousign">Yousign</Link>, les
        honoraires de courtage se prélèvent avec <Link to="/integrations/gocardless">GoCardless</Link>, et les campagnes
        de renouvellement ou d'équipement complémentaire partent vers les bons segments avec{' '}
        <Link to="/integrations/brevo">Brevo</Link>. Les documents des clients sont classés dans une{' '}
        <Link to="/blog/ged-sur-mesure-gestion-documentaire-pme-eti">GED</Link> et partagés depuis un{' '}
        <Link to="/blog/portail-client-extranet-b2b-sur-mesure">espace client</Link>.
      </p>

      <h2>Par quoi commencer ?</h2>
      <ol>
        <li>Lot 1 : clients, contrats, échéances et documents de conformité.</li>
        <li>Lot 2 : commissions et rapprochement des bordereaux.</li>
        <li>Lot 3 : sinistres, espace client et campagnes.</li>
      </ol>
      <p>
        La reprise depuis vos fichiers ou une application web devenu limité est décrite dans{' '}
        <Link to="/migration/excel">migrer Excel</Link> et{' '}
        <Link to="/migration/saas-limite">quitter un SaaS trop limité</Link>. Les données sont hébergées en
        France ; voir <Link to="/blog/hebergement-application-metier-france-cout">héberger une application métier en
        France</Link>.
      </p>

      <ArticleCta
        title="Un outil pensé pour le courtage"
        text="Contrats, commissions, sinistres et devoir de conseil : à prix ferme, code source livré, hébergé en France."
        offerHref="/cout/crm-b2b-sur-mesure"
        offerLabel="Simuler le prix"
      />

      <h2>Questions fréquentes</h2>
      <h3>Combien coûte une application web de courtage sur-mesure ?</h3>
      <p>Entre 10 000 et 18 000 € chez Trinity Studio, livré en 10 à 16 semaines.</p>
      <h3>Aide-t-il pour le devoir de conseil ?</h3>
      <p>Oui, il structure le recueil des besoins et garde la preuve des documents remis.</p>
      <h3>Peut-on suivre les commissions par compagnie ?</h3>
      <p>Oui, avec import et rapprochement des bordereaux.</p>
      <h2>À lire aussi</h2>
      <ul>
          <li><a href="/blog/application-web-cabinet-expertise-sinistres-assurance">Application web pour cabinet d'expertise sinistres</a></li>
          <li><a href="/blog/crm-conseiller-gestion-patrimoine-cgp-sur-mesure">CRM pour conseiller en gestion de patrimoine</a></li>
      </ul>
    </ArticleLayout>
  );
};

export default Article124;
