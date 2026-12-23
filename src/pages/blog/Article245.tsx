import { Link } from 'react-router-dom';
import ArticleLayout from '@/components/blog/ArticleLayout';
import { ArticleCta } from '@/components/blog/ArticleCta';
import { PriceScope } from '@/components/blog/PriceScope';
import heroImage from '@/assets/blog/article22-hero.jpg';

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Combien coûte une application web sur-mesure pour une PME en 2026 ?",
      "acceptedAnswer": { "@type": "Answer", "text": "D'après le barème publié par Trinity Studio en 2026, une application web sur-mesure pour une entreprise de 50 à 249 salariés coûte entre 5 000 et 20 000 € par lot selon le type d'outil, avec un milieu de fourchette médian de 11 500 € sur 27 types d'applications. Les délais vont de 4 à 36 semaines selon l'application." }
    },
    {
      "@type": "Question",
      "name": "Ces prix sont-ils des statistiques de marché ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Non. Ce sont les fourchettes de prix publiées par Trinity Studio pour ses propres lots, à périmètre défini. Les repères d'agences relevés sur le web vont plutôt de 40 000 à 120 000 € pour une application complète, souvent livrée en un seul projet." }
    },
    {
      "@type": "Question",
      "name": "Peut-on réutiliser ces données ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. Le jeu de données complet est publié en JSON et en CSV, avec la méthode et les hypothèses, et peut être cité en mentionnant Trinity Studio comme source." }
    }
  ]
};

const datasetSchema = {
  "@context": "https://schema.org",
  "@type": "Dataset",
  "name": "Prix des applications web sur-mesure 2026 (Trinity Studio)",
  "description": "Fourchettes de prix, délais et maintenance annuelle de 27 types d'applications web sur-mesure, par taille d'entreprise.",
  "creator": { "@type": "Organization", "name": "Trinity Studio", "url": "https://trinitystudio.fr" },
  "license": "https://creativecommons.org/licenses/by/4.0/",
  "distribution": [
    { "@type": "DataDownload", "encodingFormat": "application/json", "contentUrl": "https://trinitystudio.fr/data/cout-application-web-sur-mesure-2026.json" },
    { "@type": "DataDownload", "encodingFormat": "text/csv", "contentUrl": "https://trinitystudio.fr/data/cout-application-web-sur-mesure-2026.csv" }
  ]
};

const Article245 = () => {
  return (
    <ArticleLayout
      title="Baromètre 2026 des prix des applications web sur-mesure en PME et ETI"
      description="Prix de 27 types d'applications web sur-mesure (CRM, intranet, ERP, SaaS, portail) selon la taille de l'entreprise, délais et repères des outils du marché. Données ouvertes."
      keywords="prix application web sur mesure 2026, baromètre prix application métier, coût CRM sur mesure, coût intranet sur mesure, coût ERP sur mesure PME, prix développement application web"
      readTime="8 min"
      date="Octobre 2026"
      datePublished="2026-10-08"
      heroImage={heroImage}
      wordCount={1100}
      extraStructuredData={[faqSchema, datasetSchema]}
    >
      <p>
        Combien coûte vraiment une application web sur-mesure ? Les réponses publiées en ligne vont du simple au décuple, et
        peu d'entre elles donnent leurs hypothèses. Ce baromètre rassemble les fourchettes de prix de <strong>27 types
        d'applications</strong> (CRM, intranet, ERP, portail client, SaaS, outils métier), pour trois tailles d'entreprise,
        avec les délais et un repère de prix des outils du marché. Ce sont les prix que Trinity Studio applique à ses lots,
        publiés avec leur méthode : vous pouvez les vérifier et les réutiliser.
      </p>

      <h2>Les trois enseignements de 2026</h2>
      <ul>
        <li>Pour une entreprise de 50 à 249 salariés, le milieu de fourchette médian est de <strong>11 500 €</strong> par lot.</li>
        <li><strong>17 types d'applications sur 27</strong> restent sous 12 000 € en milieu de fourchette, de l'application métier simple jusqu'aux outils de facturation, de réservation ou de gestion de projet.</li>
        <li>Les plus chers sont ceux qui touchent à des données sensibles ou à plusieurs acteurs, comme le portail patient en santé ou la place de marché : environ 16 000 € en milieu de fourchette, toujours sous le plafond de 20 000 € par lot.</li>
      </ul>

      <h2>Prix par type d'application et par taille d'entreprise</h2>
      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-muted/50">
              <th className="border border-border p-2 text-left">Application</th>
              <th className="border border-border p-2 text-left">10 à 49 salariés</th>
              <th className="border border-border p-2 text-left">50 à 249 salariés</th>
              <th className="border border-border p-2 text-left">250 salariés et plus</th>
              <th className="border border-border p-2 text-left">Délai (50 à 249)</th>
              <th className="border border-border p-2 text-left">Repère outil du marché</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-2"><Link to="/cout/application-metier">Application métier sur-mesure</Link></td><td className="border border-border p-2">5 000 – 7 000 €</td><td className="border border-border p-2">5 000 – 10 000 €</td><td className="border border-border p-2">7 500 – 14 500 €</td><td className="border border-border p-2">8 à 16 sem.</td><td className="border border-border p-2">Microsoft Power Apps : 5 à 20 €/util./mois</td></tr>
            <tr><td className="border border-border p-2"><Link to="/cout/application-facturation">Outil de facturation & devis sur-mesure</Link></td><td className="border border-border p-2">5 000 – 7 000 €</td><td className="border border-border p-2">5 000 – 10 000 €</td><td className="border border-border p-2">7 500 – 15 000 €</td><td className="border border-border p-2">6 à 12 sem.</td><td className="border border-border p-2">Pennylane : 14 à 150 €/util./mois</td></tr>
            <tr><td className="border border-border p-2"><Link to="/cout/micro-crm-sur-mesure">Micro-CRM sur-mesure pour TPE et PME</Link></td><td className="border border-border p-2">5 000 – 7 000 €</td><td className="border border-border p-2">6 000 – 9 500 €</td><td className="border border-border p-2">7 500 – 12 000 €</td><td className="border border-border p-2">4 à 9 sem.</td><td className="border border-border p-2">HubSpot Sales Hub : 15 à 100 €/util./mois</td></tr>
            <tr><td className="border border-border p-2"><Link to="/cout/outil-automatisation-metier">Outil d'automatisation des process métier</Link></td><td className="border border-border p-2">5 000 – 7 000 €</td><td className="border border-border p-2">5 000 – 12 000 €</td><td className="border border-border p-2">7 500 – 18 000 €</td><td className="border border-border p-2">5 à 12 sem.</td><td className="border border-border p-2">Zapier : 25 à 400 €/util./mois</td></tr>
            <tr><td className="border border-border p-2"><Link to="/cout/dashboard-bi">Dashboard & Business Intelligence</Link></td><td className="border border-border p-2">5 000 – 7 000 €</td><td className="border border-border p-2">5 000 – 12 000 €</td><td className="border border-border p-2">7 500 – 18 000 €</td><td className="border border-border p-2">6 à 12 sem.</td><td className="border border-border p-2">Microsoft Power BI : 13 à 24 €/util./mois</td></tr>
            <tr><td className="border border-border p-2"><Link to="/cout/chatbot-ia-entreprise">Chatbot & agent IA pour entreprise</Link></td><td className="border border-border p-2">5 000 – 8 000 €</td><td className="border border-border p-2">5 000 – 12 000 €</td><td className="border border-border p-2">7 500 – 18 000 €</td><td className="border border-border p-2">4 à 12 sem.</td><td className="border border-border p-2">Intercom Fin : 1 à 3 €/util./mois</td></tr>
            <tr><td className="border border-border p-2"><Link to="/cout/application-gestion-metier">Outil de gestion métier (ERP léger)</Link></td><td className="border border-border p-2">5 000 – 8 500 €</td><td className="border border-border p-2">6 000 – 12 000 €</td><td className="border border-border p-2">8 500 – 17 000 €</td><td className="border border-border p-2">8 à 18 sem.</td><td className="border border-border p-2">Odoo : 15 à 40 €/util./mois</td></tr>
            <tr><td className="border border-border p-2"><Link to="/cout/plateforme-reservation">Plateforme de réservation sur-mesure</Link></td><td className="border border-border p-2">5 000 – 8 000 €</td><td className="border border-border p-2">6 000 – 12 000 €</td><td className="border border-border p-2">9 000 – 18 000 €</td><td className="border border-border p-2">6 à 14 sem.</td><td className="border border-border p-2">Calendly : 10 à 20 €/util./mois</td></tr>
            <tr><td className="border border-border p-2"><Link to="/cout/application-sav-ticketing">Outil SAV & ticketing sur-mesure</Link></td><td className="border border-border p-2">5 000 – 8 000 €</td><td className="border border-border p-2">6 000 – 12 000 €</td><td className="border border-border p-2">9 000 – 18 000 €</td><td className="border border-border p-2">6 à 12 sem.</td><td className="border border-border p-2">Zendesk Suite : 55 à 120 €/util./mois</td></tr>
            <tr><td className="border border-border p-2"><Link to="/cout/application-gestion-projet">Outil de gestion de projet sur-mesure</Link></td><td className="border border-border p-2">5 000 – 8 000 €</td><td className="border border-border p-2">6 000 – 12 000 €</td><td className="border border-border p-2">8 500 – 17 500 €</td><td className="border border-border p-2">8 à 14 sem.</td><td className="border border-border p-2">monday.com : 9 à 24 €/util./mois</td></tr>
            <tr><td className="border border-border p-2"><Link to="/cout/application-gestion-commerciale">Outil de gestion commerciale & ventes sur-mesure</Link></td><td className="border border-border p-2">5 000 – 8 000 €</td><td className="border border-border p-2">6 000 – 12 000 €</td><td className="border border-border p-2">9 000 – 18 000 €</td><td className="border border-border p-2">8 à 16 sem.</td><td className="border border-border p-2">Sage 50 / Sage 100 : 40 à 150 €/util./mois</td></tr>
            <tr><td className="border border-border p-2"><Link to="/cout/saas-startup">Création de SaaS pour startup</Link></td><td className="border border-border p-2">5 000 – 10 500 €</td><td className="border border-border p-2">5 000 – 15 000 €</td><td className="border border-border p-2">7 000 – 20 000 €</td><td className="border border-border p-2">6 à 12 sem.</td><td className="border border-border p-2">Bubble : 30 à 150 €/util./mois</td></tr>
            <tr><td className="border border-border p-2"><Link to="/cout/plateforme-saas-abonnement">Plateforme SaaS & abonnement</Link></td><td className="border border-border p-2">5 500 – 10 500 €</td><td className="border border-border p-2">8 000 – 15 000 €</td><td className="border border-border p-2">12 000 – 20 000 €</td><td className="border border-border p-2">8 à 16 sem.</td><td className="border border-border p-2">Stripe Billing : 1 à 3 €/util./mois</td></tr>
            <tr><td className="border border-border p-2"><Link to="/cout/gestion-documentaire-ged">GED & gestion documentaire sur-mesure</Link></td><td className="border border-border p-2">5 500 – 10 500 €</td><td className="border border-border p-2">8 000 – 15 000 €</td><td className="border border-border p-2">11 000 – 20 000 €</td><td className="border border-border p-2">8 à 14 sem.</td><td className="border border-border p-2">M-Files : 30 à 70 €/util./mois</td></tr>
            <tr><td className="border border-border p-2"><Link to="/cout/application-logistique">Outil logistique & supply chain</Link></td><td className="border border-border p-2">5 500 – 11 000 €</td><td className="border border-border p-2">8 000 – 16 000 €</td><td className="border border-border p-2">12 000 – 20 000 €</td><td className="border border-border p-2">10 à 20 sem.</td><td className="border border-border p-2">Odoo Inventaire : 15 à 40 €/util./mois</td></tr>
            <tr><td className="border border-border p-2"><Link to="/cout/application-mobile-metier">Application mobile métier sur-mesure</Link></td><td className="border border-border p-2">6 000 – 12 000 €</td><td className="border border-border p-2">8 000 – 16 000 €</td><td className="border border-border p-2">11 500 – 20 000 €</td><td className="border border-border p-2">8 à 16 sem.</td><td className="border border-border p-2">Microsoft Power Apps : 10 à 20 €/util./mois</td></tr>
            <tr><td className="border border-border p-2"><Link to="/cout/application-chantier-btp">Outil de gestion de chantier & BTP sur-mesure</Link></td><td className="border border-border p-2">5 000 – 10 500 €</td><td className="border border-border p-2">8 000 – 16 000 €</td><td className="border border-border p-2">12 000 – 20 000 €</td><td className="border border-border p-2">8 à 14 sem.</td><td className="border border-border p-2">Batigest (EBP) : 35 à 110 €/util./mois</td></tr>
            <tr><td className="border border-border p-2"><Link to="/cout/extranet-partenaires">Extranet partenaires & revendeurs</Link></td><td className="border border-border p-2">6 500 – 10 500 €</td><td className="border border-border p-2">10 000 – 16 000 €</td><td className="border border-border p-2">14 500 – 20 000 €</td><td className="border border-border p-2">7 à 14 sem.</td><td className="border border-border p-2">Salesforce Partner Relationship Management : 20 à 40 €/util./mois</td></tr>
            <tr><td className="border border-border p-2"><Link to="/cout/intranet-entreprise">Intranet d'entreprise sur-mesure</Link></td><td className="border border-border p-2">7 000 – 12 500 €</td><td className="border border-border p-2">10 000 – 18 000 €</td><td className="border border-border p-2">14 000 – 20 000 €</td><td className="border border-border p-2">8 à 16 sem.</td><td className="border border-border p-2">SharePoint (Microsoft 365) : 5 à 15 €/util./mois</td></tr>
            <tr><td className="border border-border p-2"><Link to="/cout/portail-client-b2b">Portail client B2B</Link></td><td className="border border-border p-2">7 000 – 12 500 €</td><td className="border border-border p-2">10 000 – 18 000 €</td><td className="border border-border p-2">14 500 – 20 000 €</td><td className="border border-border p-2">8 à 18 sem.</td><td className="border border-border p-2">Salesforce Experience Cloud : 4 à 30 €/util./mois</td></tr>
            <tr><td className="border border-border p-2"><Link to="/cout/crm-b2b-sur-mesure">CRM B2B sur-mesure</Link></td><td className="border border-border p-2">6 500 – 11 500 €</td><td className="border border-border p-2">10 000 – 18 000 €</td><td className="border border-border p-2">14 000 – 20 000 €</td><td className="border border-border p-2">6 à 14 sem.</td><td className="border border-border p-2">Salesforce Sales Cloud : 100 à 175 €/util./mois</td></tr>
            <tr><td className="border border-border p-2"><Link to="/cout/plateforme-rh">Plateforme RH & talent management</Link></td><td className="border border-border p-2">6 500 – 11 500 €</td><td className="border border-border p-2">10 000 – 18 000 €</td><td className="border border-border p-2">14 000 – 20 000 €</td><td className="border border-border p-2">8 à 16 sem.</td><td className="border border-border p-2">Lucca : 3 à 15 €/util./mois</td></tr>
            <tr><td className="border border-border p-2"><Link to="/cout/plateforme-elearning">Plateforme e-learning (LMS) sur-mesure</Link></td><td className="border border-border p-2">7 000 – 12 500 €</td><td className="border border-border p-2">10 000 – 18 000 €</td><td className="border border-border p-2">14 000 – 20 000 €</td><td className="border border-border p-2">8 à 16 sem.</td><td className="border border-border p-2">360Learning : 4 à 10 €/util./mois</td></tr>
            <tr><td className="border border-border p-2"><Link to="/cout/configurateur-cpq">Configurateur produit & devis (CPQ) sur-mesure</Link></td><td className="border border-border p-2">7 000 – 12 500 €</td><td className="border border-border p-2">10 000 – 18 000 €</td><td className="border border-border p-2">15 500 – 20 000 €</td><td className="border border-border p-2">8 à 16 sem.</td><td className="border border-border p-2">Salesforce CPQ (Revenue Cloud) : 75 à 160 €/util./mois</td></tr>
            <tr><td className="border border-border p-2"><Link to="/cout/erp-sur-mesure">ERP sur-mesure</Link></td><td className="border border-border p-2">5 000 – 12 000 €</td><td className="border border-border p-2">8 000 – 20 000 €</td><td className="border border-border p-2">13 000 – 20 000 €</td><td className="border border-border p-2">16 à 36 sem.</td><td className="border border-border p-2">Odoo : 25 à 60 €/util./mois</td></tr>
            <tr><td className="border border-border p-2"><Link to="/cout/marketplace-sur-mesure">Place de marché (marketplace) sur-mesure</Link></td><td className="border border-border p-2">9 500 – 16 000 €</td><td className="border border-border p-2">12 000 – 20 000 €</td><td className="border border-border p-2">16 000 – 20 000 €</td><td className="border border-border p-2">10 à 20 sem.</td><td className="border border-border p-2">Sharetribe : 2 à 8 €/util./mois</td></tr>
            <tr><td className="border border-border p-2"><Link to="/cout/portail-patient-sante">Portail patient & plateforme e-santé sur-mesure</Link></td><td className="border border-border p-2">9 000 – 15 000 €</td><td className="border border-border p-2">12 000 – 20 000 €</td><td className="border border-border p-2">17 000 – 20 000 €</td><td className="border border-border p-2">12 à 20 sem.</td><td className="border border-border p-2">Doctolib : 130 à 200 €/util./mois</td></tr>
          </tbody>
        </table>
      </div>
      <PriceScope />

      <ArticleCta
        title="Votre projet dans ces fourchettes ?"
        text="Décrivez votre besoin : vous recevez une estimation détaillée, lot par lot, avec le périmètre écrit de chaque lot."
        offerHref="/cout"
        offerLabel="Simuler le prix"
      />

      <h2>Comment lire ces prix</h2>
      <p>
        Chaque fourchette correspond à un premier lot au périmètre écrit, livré avec son code source. La taille de
        l'entreprise joue sur le nombre d'utilisateurs, de rôles et de connecteurs ; chaque connecteur au-delà de deux
        ajoute un montant publié par type d'application. La maintenance annuelle représente selon l'application 12 à 30 % du coût
        initial, comme l'explique notre article sur le <Link to="/blog/tma-cout-total-possession-application-sur-mesure">coût total de possession</Link>.
      </p>
      <p>
        Le repère « outil du marché » donne le prix public par utilisateur et par mois d'une solution connue de la même
        catégorie. Multiplié par votre nombre d'utilisateurs et par 60 mois, il permet de comparer le coût sur 5 ans, comme
        dans notre guide <Link to="/blog/application-metier-sur-mesure-vs-saas">sur-mesure ou SaaS</Link>.
      </p>

      <h2>Méthode et données ouvertes</h2>
      <p>
        Les montants viennent du modèle de chiffrage de Trinity Studio : un budget de base par type d'application, ajusté
        par la taille de l'entreprise et par le nombre de connecteurs, borné entre 5 000 et 20 000 € par lot. Ce ne sont pas
        des statistiques de marché ni des devis. Le jeu de données complet est téléchargeable en 
        <a href="/data/cout-application-web-sur-mesure-2026.json">JSON</a> et en 
        <a href="/data/cout-application-web-sur-mesure-2026.csv">CSV</a>, sous licence CC BY 4.0 : vous pouvez le citer en
        mentionnant Trinity Studio. Le <Link to="/cout">simulateur de prix</Link> applique le même modèle à votre cas.
      </p>

      <h2>Questions fréquentes</h2>
      <h3>Combien coûte une application web sur-mesure pour une PME en 2026 ?</h3>
      <p>D'après le barème publié par Trinity Studio en 2026, une application web sur-mesure pour une entreprise de 50 à 249 salariés coûte entre 5 000 et 20 000 € par lot selon le type d'outil, avec un milieu de fourchette médian de 11 500 € sur 27 types d'applications. Les délais vont de 4 à 36 semaines selon l'application.</p>
      <h3>Ces prix sont-ils des statistiques de marché ?</h3>
      <p>Non. Ce sont les fourchettes de prix publiées par Trinity Studio pour ses propres lots, à périmètre défini. Les repères d'agences relevés sur le web vont plutôt de 40 000 à 120 000 € pour une application complète, souvent livrée en un seul projet.</p>
      <h3>Peut-on réutiliser ces données ?</h3>
      <p>Oui. Le jeu de données complet est publié en JSON et en CSV, avec la méthode et les hypothèses, et peut être cité en mentionnant Trinity Studio comme source.</p>
      <h2>À lire aussi</h2>
      <ul>
          <li><a href="/blog/cout-application-web-sur-mesure-2026">Coût d'une application web sur-mesure</a></li>
      </ul>
    </ArticleLayout>
  );
};

export default Article245;
