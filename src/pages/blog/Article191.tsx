import { Link } from 'react-router-dom';
import ArticleLayout from '@/components/blog/ArticleLayout';
import { ArticleCta } from '@/components/blog/ArticleCta';
import { PriceScope } from '@/components/blog/PriceScope';
import heroImage from '@/assets/blog/article52-hero.jpg';

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Combien coûte un CRM sur-mesure pour un conseiller en gestion de patrimoine ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Chez Trinity Studio, un CRM sur-mesure pour cabinet de conseil en gestion de patrimoine (fiches clients et familles, connaissance client, documents réglementaires, contrats et encours, revues annuelles, espace client) coûte entre 10 000 et 18 000 € pour un premier périmètre, livré en 10 à 16 semaines." }
    },
    {
      "@type": "Question",
      "name": "Peut-on importer les encours des partenaires ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui, lorsque les partenaires fournissent des fichiers ou des accès exploitables. Les encours et mouvements sont alors importés régulièrement et rattachés aux bons contrats." }
    },
    {
      "@type": "Question",
      "name": "Les documents réglementaires sont-ils générés automatiquement ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. Ils se génèrent à partir des données du client, se signent en ligne et s'archivent dans son dossier, avec une alerte quand une mise à jour est nécessaire." }
    }
  ]
};

const Article191 = () => {
  return (
    <ArticleLayout
      title="CRM sur-mesure pour conseiller en gestion de patrimoine : clients, connaissance client, rendez-vous et suivi des placements"
      description="Cabinets de conseil en gestion de patrimoine : fiche client et famille, recueil de connaissance client, documents réglementaires, rendez-vous, suivi des contrats et des placements, espace client. De 10 000 à 18 000 €."
      keywords="crm conseiller gestion de patrimoine sur mesure, application web cgp, connaissance client cgp, documents réglementaires cgp, espace client patrimoine, suivi contrats assurance vie application web"
      readTime="10 min"
      date="Octobre 2026"
      datePublished="2026-10-08"
      heroImage={heroImage}
      wordCount={1350}
      extraStructuredData={faqSchema}
    >
      <p>
        Un cabinet de gestion de patrimoine suit des familles sur des années : situation civile et professionnelle, objectifs, profil de risque, contrats souscrits auprès de multiples partenaires et documents réglementaires à tenir à jour. Les rendez-vous annuels, les arbitrages et les opportunités se pilotent mal quand l'information est éclatée entre un outil généraliste, les extranets des partenaires et des dossiers papier. Un <strong>CRM sur-mesure</strong> rassemble tout : chez Trinity Studio, un premier périmètre coûte <strong>entre 10 000 et 18 000 €</strong>.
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
            <tr><td className="border border-border p-3">Clients</td><td className="border border-border p-3">Fiche famille, situation, objectifs, liens entre personnes</td></tr>
            <tr><td className="border border-border p-3">Connaissance client</td><td className="border border-border p-3">Questionnaires, profil de risque, mises à jour périodiques</td></tr>
            <tr><td className="border border-border p-3">Documents</td><td className="border border-border p-3">Pièces réglementaires générées, signées, archivées</td></tr>
            <tr><td className="border border-border p-3">Contrats</td><td className="border border-border p-3">Contrats et placements par partenaire, encours, échéances</td></tr>
            <tr><td className="border border-border p-3">Rendez-vous</td><td className="border border-border p-3">Revues annuelles, relances, opportunités</td></tr>
            <tr><td className="border border-border p-3">Espace client</td><td className="border border-border p-3">Documents, synthèse patrimoniale, prise de rendez-vous</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Le socle est celui d'un <Link to="/offres/crm-b2b-sur-mesure">CRM sur-mesure</Link> ;
        le <Link to="/cout/crm-b2b-sur-mesure">simulateur de prix</Link> donne une première fourchette.
      </p>
      <PriceScope />

      <ArticleCta
        title="Chaque famille suivie, chaque obligation tenue"
        text="Décrivez votre activité, vos équipes et vos outils actuels : vous recevez un devis détaillé sous 24 h, prix ferme plafonné à 20 000 € par lot."
        offerHref="/offres/crm-b2b-sur-mesure"
        offerLabel="Voir l'offre"
      />

      <h2>La connaissance client à jour</h2>
      <p>
        Les questionnaires de connaissance client et de profil de risque se remplissent en ligne ou en rendez-vous, et le CRM signale ceux qui doivent être actualisés. Les documents réglementaires se génèrent à partir des données, se signent avec <Link to="/integrations/yousign">Yousign</Link> et s'archivent dans le dossier. Les règles précises sont validées avec vous au cadrage. Les principes rejoignent notre article sur la <Link to="/blog/application-web-courtage-assurance-sur-mesure">application web de courtage</Link>.
      </p>

      <h2>Contrats, encours et opportunités</h2>
      <p>
        Les contrats sont rattachés à chaque client avec leur partenaire, leur encours et leurs échéances, importés depuis les fichiers des partenaires lorsque c'est possible. Les revues annuelles se planifient automatiquement et les opportunités ressortent selon la situation de chaque famille. Notre article sur le <Link to="/blog/crm-sur-mesure-vs-saas-cout-roi-2026">CRM sur-mesure</Link> détaille les choix, et le <Link to="/blog/prix-crm-sur-mesure-pme-2026">prix d'un CRM sur-mesure</Link> les budgets.
      </p>

      <h2>Un espace client qui rassure</h2>
      <p>
        Les clients retrouvent leurs documents, une synthèse de leur patrimoine et peuvent réserver leur prochain rendez-vous. Les données sont hébergées en France, avec des accès strictement limités. Le principe est celui d'un <Link to="/blog/portail-client-extranet-b2b-sur-mesure">portail client</Link>, les agendas se synchronisent avec <Link to="/integrations/microsoft-365">Microsoft 365</Link> ou <Link to="/integrations/google-workspace">Google Workspace</Link>, et les dossiers sont classés comme dans une <Link to="/blog/ged-sur-mesure-gestion-documentaire-pme-eti">GED</Link>.
      </p>

      <h2>Par quoi commencer ?</h2>
      <ol>
        <li>Lot 1 : fiches clients, familles, connaissance client et documents.</li>
        <li>Lot 2 : contrats, encours, revues annuelles et opportunités.</li>
        <li>Lot 3 : espace client, synthèse patrimoniale et tableaux de bord.</li>
      </ol>
      <p>
        Les fichiers clients tenus dans des tableurs se reprennent ; voir <Link to="/migration/excel">migrer depuis Excel</Link>. Si votre outil actuel vous limite, voir <Link to="/migration/saas-limite">quitter un SaaS trop limité</Link>.
      </p>

      <ArticleCta
        title="Votre cabinet de gestion de patrimoine tenu dans un seul outil"
        text="Clients, connaissance client, documents, contrats et espace client : lot par lot, à prix ferme, code source livré, hébergé en France."
        offerHref="/cout/crm-b2b-sur-mesure"
        offerLabel="Simuler le prix"
      />

      <h2>Questions fréquentes</h2>
      <h3>Combien coûte un CRM pour CGP ?</h3>
      <p>Entre 10 000 et 18 000 € pour un premier périmètre chez Trinity Studio, livré en 10 à 16 semaines.</p>
      <h3>Les encours sont-ils importés ?</h3>
      <p>Oui, quand les partenaires fournissent des fichiers exploitables.</p>
      <h3>Les documents sont-ils générés ?</h3>
      <p>Oui, signés en ligne et archivés.</p>
      <h2>À lire aussi</h2>
      <ul>
          <li><a href="/blog/application-web-sur-mesure-cabinet-comptable-expert-comptable">Application web pour cabinet d'expertise comptable</a></li>
          <li><a href="/migration/outlook-crm">Passer d'Outlook à un vrai CRM</a></li>
          <li><a href="/migration/zoho-crm-limite">Dépasser les limites de Zoho CRM</a></li>
      </ul>
    </ArticleLayout>
  );
};

export default Article191;
