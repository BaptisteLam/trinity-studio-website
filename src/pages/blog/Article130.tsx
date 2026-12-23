import { Link } from 'react-router-dom';
import ArticleLayout from '@/components/blog/ArticleLayout';
import { ArticleCta } from '@/components/blog/ArticleCta';
import heroImage from '@/assets/blog/article63-hero.jpg';

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Combien coûte une application web pour entreprise de propreté ou de services multi-sites ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Chez Trinity Studio, une application web sur-mesure pour entreprise de propreté ou de services sur sites (contrats et cahiers des charges, sites et prestations, planning des agents, pointage mobile, contrôles qualité, remplacements et facturation) coûte entre 8 000 et 16 000 €, livrée en 10 à 16 semaines." }
    },
    {
      "@type": "Question",
      "name": "Comment prouver au client que la prestation a été réalisée ?",
      "acceptedAnswer": { "@type": "Answer", "text": "L'agent pointe son arrivée et son départ sur le site par code QR ou géolocalisation, coche les tâches réalisées et peut ajouter une photo. Le client consulte ces preuves et les contrôles qualité dans son espace, ce qui réduit les litiges." }
    },
    {
      "@type": "Question",
      "name": "L'application web gère-t-elle les remplacements d'agents absents ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. Une absence déclarée fait apparaître les prestations non couvertes ; le responsable voit les agents disponibles, qualifiés et proches du site, et le remplaçant reçoit sa mission sur son téléphone." }
    }
  ]
};

const Article130 = () => {
  return (
    <ArticleLayout
      title="Application web pour entreprise de propreté et de services sur sites : planning, pointage mobile et contrôles qualité"
      description="Propreté, sécurité, maintenance multi-sites, services aux bâtiments : contrats, planning des agents, pointage mobile, remplacements, contrôles qualité, espace client et facturation. Budget de 8 000 à 16 000 €."
      keywords="application web entreprise de propreté, application web nettoyage sur mesure, pointage agents mobile, contrôle qualité propreté application, planning agents multi-sites, application web services aux bâtiments"
      readTime="11 min"
      date="Octobre 2026"
      datePublished="2026-10-07"
      heroImage={heroImage}
      wordCount={1700}
      extraStructuredData={faqSchema}
    >
      <p>
        Une entreprise de propreté ou de services sur sites gère des dizaines de contrats, des centaines de passages par
        semaine et des agents dispersés. Les absences de dernière minute, les preuves de passage demandées par les
        clients et les heures à transmettre à la paie occupent les responsables d'exploitation. Une{' '}
        <strong>application web sur-mesure</strong> pour ce métier coûte chez Trinity Studio{' '}
        <strong>entre 8 000 et 16 000 €</strong>, livré en 10 à 16 semaines.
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
            <tr><td className="border border-border p-3">Contrats et sites</td><td className="border border-border p-3">Prestations, fréquences, cahier des charges, consignes d'accès</td></tr>
            <tr><td className="border border-border p-3">Planning des agents</td><td className="border border-border p-3">Affectations récurrentes, qualifications, temps de trajet</td></tr>
            <tr><td className="border border-border p-3">Application agent</td><td className="border border-border p-3">Missions du jour, pointage par code QR, tâches, photos, signalements</td></tr>
            <tr><td className="border border-border p-3">Remplacements</td><td className="border border-border p-3">Prestations non couvertes, agents disponibles, envoi de la mission</td></tr>
            <tr><td className="border border-border p-3">Contrôles qualité</td><td className="border border-border p-3">Grilles d'audit sur tablette, notes, plans d'action</td></tr>
            <tr><td className="border border-border p-3">Espace client et facturation</td><td className="border border-border p-3">Preuves de passage, audits, demandes ponctuelles, factures</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        C'est une <Link to="/offres/application-mobile-metier">application mobile métier sur-mesure</Link> avec son
        back-office ; voir le <Link to="/cout/application-mobile-metier">simulateur de prix</Link>.
      </p>

      <ArticleCta
        title="Chaque passage prouvé, chaque absence couverte"
        text="Indiquez votre nombre de sites et d'agents : vous recevez un devis détaillé sous 24 h, prix ferme plafonné à 20 000 €."
        offerHref="/offres/application-mobile-metier"
        offerLabel="Voir l'offre"
      />

      <h2>Des heures justes pour la paie</h2>
      <p>
        Les pointages comparés au planning donnent les heures réellement effectuées, les heures complémentaires et les
        majorations. Après validation par le responsable, les variables partent vers la paie ou l'outil RH, par exemple
        avec l'<Link to="/integrations/lucca">intégration Lucca</Link>. Les règles d'affectation et de temps de travail
        sont détaillées dans notre article{' '}
        <Link to="/blog/application-web-planning-equipes-sur-mesure">application web de planning des équipes</Link>.
      </p>

      <h2>L'espace client, argument commercial</h2>
      <p>
        Pouvoir montrer à un client les preuves de passage et les notes d'audit de ses sites est un argument fort en
        appel d'offres. L'espace client centralise aussi les demandes ponctuelles (remise en état, vitrerie), qui
        deviennent des missions puis des factures envoyées en comptabilité, par exemple{' '}
        <Link to="/integrations/pennylane">Pennylane</Link> ou <Link to="/integrations/sage-100">Sage 100</Link>. Le
        principe est celui d'un <Link to="/blog/espace-client-b2b-sur-mesure-prix-roi">espace client B2B</Link>.
      </p>

      <h2>Par quoi commencer ?</h2>
      <ol>
        <li>Lot 1 : contrats, sites, planning et application agent avec pointage.</li>
        <li>Lot 2 : remplacements, export paie, contrôles qualité.</li>
        <li>Lot 3 : espace client, demandes ponctuelles, facturation et indicateurs par contrat.</li>
      </ol>
      <p>
        Pour les entreprises qui réalisent aussi des interventions techniques, voir{' '}
        <Link to="/blog/application-web-gestion-interventions-techniciens-sur-mesure">application web de gestion des
        interventions</Link>. La reprise des plannings existants est décrite dans{' '}
        <Link to="/migration/excel">migrer Excel</Link>.
      </p>

      <ArticleCta
        title="Votre exploitation, enfin sous contrôle"
        text="Planning, pointage, remplacements, qualité et espace client : à prix ferme, code source livré, hébergé en France."
        offerHref="/cout/application-mobile-metier"
        offerLabel="Simuler le prix"
      />

      <h2>Questions fréquentes</h2>
      <h3>Combien coûte une application web pour entreprise de propreté ?</h3>
      <p>Entre 8 000 et 16 000 € chez Trinity Studio, livré en 10 à 16 semaines.</p>
      <h3>Comment prouver la prestation au client ?</h3>
      <p>Pointage sur site, tâches cochées, photos et audits consultables dans l'espace client.</p>
      <h3>Les remplacements sont-ils gérés ?</h3>
      <p>Oui, avec les agents disponibles et qualifiés proposés automatiquement.</p>
      <h2>À lire aussi</h2>
      <ul>
          <li><a href="/blog/application-web-securite-privee-gardiennage-sur-mesure">Application web pour entreprise de sécurité privée et gardiennage</a></li>
          <li><a href="/blog/application-web-paysagiste-espaces-verts-sur-mesure">Application web pour paysagiste et espaces verts</a></li>
          <li><a href="/blog/application-web-blanchisserie-industrielle-tracabilite-linge">Application web pour blanchisserie industrielle</a></li>
      </ul>
    </ArticleLayout>
  );
};

export default Article130;
