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
      "name": "Combien coûte une application web sur-mesure pour une entreprise de sécurité privée ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Chez Trinity Studio, une application web sur-mesure pour entreprise de sécurité privée, de gardiennage ou de surveillance (sites et consignes, planning des agents, pointage mobile géolocalisé, rondes, main courante numérique, rapports clients, préparation de la paie) coûte entre 8 000 et 16 000 € pour un premier périmètre, livrée en 10 à 16 semaines." }
    },
    {
      "@type": "Question",
      "name": "La main courante peut-elle être tenue sur téléphone ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. L'agent consigne chaque événement avec l'heure, une photo et sa position. Les incidents graves alertent immédiatement le responsable, et le client consulte la main courante de son site depuis son espace, sans attendre le rapport mensuel." }
    },
    {
      "@type": "Question",
      "name": "L'application web vérifie-t-elle les cartes professionnelles des agents ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Il suit les dates de validité des cartes professionnelles, des qualifications et des formations obligatoires, et bloque l'affectation d'un agent dont un document est expiré. Les règles précises sont paramétrées avec vous au cadrage." }
    }
  ]
};

const Article145 = () => {
  return (
    <ArticleLayout
      title="Application web sur-mesure pour entreprise de sécurité privée : planning des agents, rondes et main courante"
      description="Sécurité privée, gardiennage et surveillance : planning des agents, pointage mobile, rondes, main courante numérique, rapports clients et préparation de la paie. De 8 000 à 16 000 €."
      keywords="application web sécurité privée, application web gardiennage sur mesure, main courante numérique, application ronde agent de sécurité, planning agents de sécurité, application web société de surveillance"
      readTime="10 min"
      date="Octobre 2026"
      datePublished="2026-10-08"
      heroImage={heroImage}
      wordCount={1500}
      extraStructuredData={faqSchema}
    >
      <p>
        Une entreprise de sécurité vend de la présence et de la preuve. Le client paie pour qu'un agent qualifié soit au
        bon endroit, aux bonnes heures, et pour savoir ce qui s'est passé. Derrière, il faut un planning qui tient malgré
        les absences, des agents aux cartes professionnelles valides, des rondes réellement faites et une main courante
        lisible. Beaucoup de sociétés le gèrent encore avec un planning tableur et des cahiers papier. Une{' '}
        <strong>application web sur-mesure</strong> rend tout cela fiable : chez Trinity Studio, un premier périmètre coûte{' '}
        <strong>entre 8 000 et 16 000 €</strong>.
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
            <tr><td className="border border-border p-3">Sites</td><td className="border border-border p-3">Consignes, plans, contacts d'urgence, qualifications exigées par poste</td></tr>
            <tr><td className="border border-border p-3">Planning</td><td className="border border-border p-3">Vacations, repos réglementaires, remplacements, heures de nuit et de week-end</td></tr>
            <tr><td className="border border-border p-3">Conformité</td><td className="border border-border p-3">Cartes professionnelles, qualifications et formations suivies avec alertes</td></tr>
            <tr><td className="border border-border p-3">Pointage</td><td className="border border-border p-3">Prise et fin de poste sur téléphone, horodatées et localisées</td></tr>
            <tr><td className="border border-border p-3">Rondes</td><td className="border border-border p-3">Points de contrôle scannés, ronde incomplète signalée</td></tr>
            <tr><td className="border border-border p-3">Main courante</td><td className="border border-border p-3">Événements avec photo, alertes, consultation par le client</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Le socle est celui d'une <Link to="/offres/application-mobile-metier">application mobile métier</Link> ; le{' '}
        <Link to="/cout/application-mobile-metier">simulateur de prix</Link> donne une fourchette selon vos modules.
      </p>

      <ArticleCta
        title="La preuve de chaque heure facturée"
        text="Décrivez vos sites, vos effectifs et vos outils actuels : vous recevez un devis détaillé sous 24 h, prix ferme plafonné à 20 000 € par lot."
        offerHref="/offres/application-mobile-metier"
        offerLabel="Voir l'offre"
      />

      <h2>Un planning qui respecte les règles</h2>
      <p>
        Le planning d'une société de sécurité combine les besoins des sites, les qualifications exigées, les repos
        obligatoires et les contraintes de la convention collective. L'application web signale les conflits avant publication,
        propose les remplaçants disponibles et qualifiés quand un agent manque, et calcule les heures de nuit, de dimanche
        et de jours fériés. Les principes sont ceux de notre article sur la{' '}
        <Link to="/blog/application-web-planning-equipes-sur-mesure">application web de planning des équipes</Link>, appliqués à un
        métier très encadré. Les règles de calcul exactes sont validées avec votre service paie.
      </p>

      <h2>Rondes et main courante sur le terrain</h2>
      <p>
        L'agent scanne les points de contrôle de sa ronde, consigne les événements avec photo et position, et déclenche
        une alerte si la situation l'exige. Une ronde incomplète est signalée au responsable en temps réel. L'application
        fonctionne hors connexion dans les sous-sols et les zones sans réseau ; voir{' '}
        <Link to="/blog/application-mobile-metier-sur-mesure-terrain">application mobile métier pour le terrain</Link>.
        Le travailleur isolé peut aussi disposer d'une alerte de détresse, à cadrer selon vos procédures.
      </p>

      <h2>L'espace client, un argument commercial</h2>
      <p>
        Le client consulte la main courante de son site, les rondes réalisées, les incidents et les rapports mensuels,
        sans attendre un envoi par e-mail. Lors d'un appel d'offres, cette transparence fait souvent la différence. Le
        principe est celui d'un <Link to="/blog/portail-client-extranet-b2b-sur-mesure">portail client B2B</Link>.
      </p>

      <h2>Paie et facturation</h2>
      <p>
        Les heures pointées alimentent la paie, par exemple vers <Link to="/integrations/silae">Silae</Link>, et la
        facturation des clients selon leurs contrats. Les écarts entre heures prévues et réalisées sont visibles chaque
        semaine, avant qu'ils ne coûtent une marge. Les entreprises de propreté qui partagent ces enjeux trouveront un cas
        proche dans notre article sur la{' '}
        <Link to="/blog/application-web-entreprise-proprete-services-multi-sites">application web pour entreprise de
        propreté</Link>.
      </p>

      <h2>Par quoi commencer ?</h2>
      <ol>
        <li>Lot 1 : sites, agents, qualifications et planning.</li>
        <li>Lot 2 : application agent avec pointage, rondes et main courante.</li>
        <li>Lot 3 : espace client, export de paie, facturation et tableaux de bord.</li>
      </ol>
      <p>
        Les plannings tenus dans des tableurs se reprennent ; voir <Link to="/migration/excel">migrer depuis Excel</Link>,
        et pour les mains courantes papier, <Link to="/migration/papier-email">sortir du papier</Link>.
      </p>

      <ArticleCta
        title="Des sites couverts, des clients rassurés"
        text="Planning, pointage, rondes, main courante et espace client : lot par lot, à prix ferme, code source livré, hébergé en France."
        offerHref="/cout/application-mobile-metier"
        offerLabel="Simuler le prix"
      />

      <h2>Questions fréquentes</h2>
      <h3>Combien coûte une application web pour société de sécurité ?</h3>
      <p>Entre 8 000 et 16 000 € pour un premier périmètre chez Trinity Studio, livré en 10 à 16 semaines.</p>
      <h3>La main courante est-elle numérique ?</h3>
      <p>Oui, sur téléphone, avec photo, position et consultation par le client.</p>
      <h3>Les cartes professionnelles sont-elles suivies ?</h3>
      <p>Oui, avec alertes d'échéance et blocage des affectations non conformes.</p>
      <h2>À lire aussi</h2>
      <ul>
          <li><a href="/blog/application-web-maintenance-securite-incendie-extincteurs">Application web pour maintenance sécurité incendie</a></li>
      </ul>
    </ArticleLayout>
  );
};

export default Article145;
