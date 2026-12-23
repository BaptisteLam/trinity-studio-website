import { Link } from 'react-router-dom';
import ArticleLayout from '@/components/blog/ArticleLayout';
import { ArticleCta } from '@/components/blog/ArticleCta';
import heroImage from '@/assets/blog/article30-hero.jpg';

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Combien coûte une application web de recrutement (ATS) sur-mesure ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Chez Trinity Studio, une application web de recrutement sur-mesure (offres et diffusion, page carrière, candidatures, tri et évaluation, entretiens, échanges avec les managers, intégration du nouvel arrivant et statistiques) coûte entre 10 000 et 18 000 €, livrée en 10 à 16 semaines." }
    },
    {
      "@type": "Question",
      "name": "Quand un ATS sur-mesure est-il plus intéressant qu'un ATS du marché ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Quand le recrutement a des étapes propres (tests techniques, habilitations, visites médicales, cooptation), qu'il est fortement lié à l'activité (cabinets de recrutement, agences d'emploi, réseaux multi-sites), ou quand le coût par recruteur d'un outil du marché devient important." }
    },
    {
      "@type": "Question",
      "name": "Comment respecter le RGPD avec les candidatures ?",
      "acceptedAnswer": { "@type": "Answer", "text": "L'application web informe le candidat, limite les accès aux personnes concernées, applique une durée de conservation définie (souvent deux ans pour les candidats non retenus, avec leur accord) et supprime ou anonymise automatiquement à échéance." }
    }
  ]
};

const Article122 = () => {
  return (
    <ArticleLayout
      title="Application web de recrutement (ATS) sur-mesure : candidatures, entretiens et intégration des nouveaux arrivants"
      description="PME multi-sites, cabinets de recrutement, agences d'emploi : un outil de recrutement adapté à vos étapes, avec page carrière, tri des candidatures, entretiens, managers et intégration. Budget de 10 000 à 18 000 €."
      keywords="application web recrutement sur mesure, ATS sur mesure, application web gestion candidatures, application web cabinet de recrutement, page carrière, application web onboarding"
      readTime="11 min"
      date="Octobre 2026"
      datePublished="2026-10-07"
      heroImage={heroImage}
      wordCount={1700}
      extraStructuredData={faqSchema}
    >
      <p>
        Les candidatures arrivent par e-mail, par les sites d'emploi et par cooptation, puis sont triées dans un tableur
        partagé avec des managers qui répondent tard. Les bons profils partent ailleurs. Une{' '}
        <strong>application web de recrutement sur-mesure</strong> coûte chez Trinity Studio{' '}
        <strong>entre 10 000 et 18 000 €</strong>. Il se justifie quand vos étapes sont propres à votre métier, ou quand
        le recrutement est votre métier.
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
            <tr><td className="border border-border p-3">Offres et page carrière</td><td className="border border-border p-3">Rédaction, validation, publication sur votre site et diffusion</td></tr>
            <tr><td className="border border-border p-3">Candidatures</td><td className="border border-border p-3">Réception unifiée, dédoublonnage, questions de présélection</td></tr>
            <tr><td className="border border-border p-3">Processus</td><td className="border border-border p-3">Étapes propres à chaque poste, tests, évaluations, décisions</td></tr>
            <tr><td className="border border-border p-3">Entretiens et managers</td><td className="border border-border p-3">Prise de rendez-vous, grilles d'évaluation, avis des managers</td></tr>
            <tr><td className="border border-border p-3">Intégration</td><td className="border border-border p-3">Contrat, documents, matériel, parcours des premières semaines</td></tr>
            <tr><td className="border border-border p-3">Statistiques</td><td className="border border-border p-3">Délais par étape, sources efficaces, coût par recrutement</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        C'est une <Link to="/offres/plateforme-rh">plateforme RH sur-mesure</Link> ; voir le{' '}
        <Link to="/cout/plateforme-rh">simulateur de prix</Link>. La page carrière elle-même compte beaucoup : notre
        article <Link to="/blog/refonte-site-carriere-eti-talents">site carrière</Link> détaille ce qui attire les
        candidats.
      </p>

      <ArticleCta
        title="Recruter plus vite que vos concurrents"
        text="Décrivez vos étapes de recrutement et vos volumes : vous recevez un devis détaillé sous 24 h, prix ferme plafonné à 20 000 €."
        offerHref="/offres/plateforme-rh"
        offerLabel="Voir l'offre"
      />

      <h2>Le délai, premier indicateur</h2>
      <p>
        Sur les métiers en tension, le délai entre la candidature et la première réponse décide souvent du recrutement.
        L'outil rappelle aux managers les profils en attente, propose des créneaux d'entretien que le candidat choisit
        lui-même, et envoie des réponses personnalisées à chaque étape. Les agendas se synchronisent avec{' '}
        <Link to="/integrations/microsoft-365">Microsoft 365</Link> ou{' '}
        <Link to="/integrations/google-workspace">Google Workspace</Link>.
      </p>

      <h2>Du candidat retenu au salarié</h2>
      <p>
        Une fois le candidat retenu, la promesse d'embauche et le contrat se signent en ligne avec{' '}
        <Link to="/integrations/yousign">Yousign</Link> ou <Link to="/integrations/docusign">DocuSign</Link>, et le
        dossier part vers l'outil RH, par exemple avec l'<Link to="/integrations/lucca">intégration Lucca</Link>. Le
        choix entre outil RH du marché et sur-mesure est discuté dans{' '}
        <Link to="/blog/sirh-sur-mesure-vs-payfit-lucca">SIRH sur-mesure ou PayFit et Lucca</Link>.
      </p>

      <h2>Cabinets de recrutement et agences d'emploi</h2>
      <p>
        Pour eux, le recrutement est le cœur de l'activité : vivier de candidats, missions par client, présentation de
        profils, facturation au placement. L'application web ajoute un espace client pour suivre les candidats présentés,
        sur le modèle d'un <Link to="/blog/portail-client-extranet-b2b-sur-mesure">portail client</Link>, et les
        relances de vivier passent par l'<Link to="/integrations/brevo">intégration Brevo</Link>.
      </p>

      <h2>Par quoi commencer ?</h2>
      <ol>
        <li>Lot 1 : offres, page carrière, candidatures, étapes et managers.</li>
        <li>Lot 2 : entretiens, signature, intégration du nouvel arrivant.</li>
        <li>Lot 3 : vivier, statistiques, espace client pour les cabinets.</li>
      </ol>
      <p>
        Les fichiers de candidats existants se reprennent ; voir <Link to="/migration/excel">migrer Excel</Link> ou{' '}
        <Link to="/migration/notion">sortir de Notion</Link>.
      </p>

      <ArticleCta
        title="Un recrutement à votre image"
        text="Page carrière, candidatures, entretiens et intégration : à prix ferme, code source livré, hébergé en France."
        offerHref="/cout/plateforme-rh"
        offerLabel="Simuler le prix"
      />

      <h2>Questions fréquentes</h2>
      <h3>Combien coûte un ATS sur-mesure ?</h3>
      <p>Entre 10 000 et 18 000 € chez Trinity Studio, livré en 10 à 16 semaines.</p>
      <h3>Quand est-il plus intéressant qu'un ATS du marché ?</h3>
      <p>Quand vos étapes sont spécifiques, que le recrutement est votre métier, ou que le coût par recruteur pèse.</p>
      <h3>Et le RGPD ?</h3>
      <p>Information, accès limités, durée de conservation et suppression automatique à échéance.</p>
      <h2>À lire aussi</h2>
      <ul>
          <li><a href="/blog/application-web-agence-interim-travail-temporaire-sur-mesure">Application web pour agence d'intérim et de recrutement</a></li>
          <li><a href="/blog/application-web-cfa-centre-formation-apprentis-sur-mesure">Application web pour CFA</a></li>
          <li><a href="/blog/application-web-esat-entreprise-adaptee-sur-mesure">Application web pour ESAT</a></li>
      </ul>
    </ArticleLayout>
  );
};

export default Article122;
