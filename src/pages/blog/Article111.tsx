import { Link } from 'react-router-dom';
import ArticleLayout from '@/components/blog/ArticleLayout';
import { ArticleCta } from '@/components/blog/ArticleCta';
import heroImage from '@/assets/blog/article68-hero.jpg';

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Combien coûte une GMAO sur-mesure ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Chez Trinity Studio, une GMAO sur-mesure (parc d'équipements, demandes d'intervention, maintenance préventive, application mobile pour les techniciens, stock de pièces et indicateurs) coûte entre 8 000 et 16 000 €, livrée en 8 à 16 semaines. Un premier lot centré sur le parc, les demandes et le préventif démarre autour de 8 000 €." }
    },
    {
      "@type": "Question",
      "name": "Qu'est-ce qu'une GMAO ?",
      "acceptedAnswer": { "@type": "Answer", "text": "La gestion de maintenance assistée par ordinateur regroupe l'inventaire des équipements, les demandes et ordres de travail, la maintenance préventive planifiée, l'historique des interventions, le stock de pièces détachées et les indicateurs comme le temps moyen entre pannes." }
    },
    {
      "@type": "Question",
      "name": "GMAO du marché ou sur-mesure ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Une GMAO du marché convient à un parc et à des procédures standard. Le sur-mesure se justifie quand vos équipements, vos gammes de contrôle, vos obligations réglementaires ou vos liens avec la production et l'ERP sont spécifiques, ou quand le coût par utilisateur pèse sur plusieurs années." }
    }
  ]
};

const Article111 = () => {
  return (
    <ArticleLayout
      title="GMAO sur-mesure : gérer la maintenance de vos équipements sans tableur ni application web surdimensionnée"
      description="Parc d'équipements, demandes d'intervention, préventif, application technicien, pièces détachées et indicateurs de disponibilité. Ce qu'une GMAO sur-mesure apporte, pour 8 000 à 16 000 €."
      keywords="GMAO sur mesure, application web maintenance industrielle, application web GMAO PME, maintenance préventive application web, gestion parc équipements, application maintenance technicien"
      readTime="12 min"
      date="Octobre 2026"
      datePublished="2026-10-07"
      heroImage={heroImage}
      wordCount={1850}
      extraStructuredData={faqSchema}
    >
      <p>
        Dans beaucoup d'usines, de collectivités, de réseaux de magasins ou de gestionnaires d'immeubles, la maintenance
        vit dans un tableur, un cahier et la mémoire des techniciens. Les GMAO du marché sont souvent conçues pour de
        grands sites et deviennent lourdes pour une équipe de cinq à trente personnes. Une{' '}
        <strong>GMAO sur-mesure</strong> coûte chez Trinity Studio <strong>entre 8 000 et 16 000 €</strong>, livrée en 8 à
        16 semaines, et colle à vos équipements et à vos procédures.
      </p>

      <h2>Ce que fait une GMAO</h2>
      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-muted/50">
              <th className="border border-border p-3 text-left">Module</th>
              <th className="border border-border p-3 text-left">Rôle</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-3">Parc d'équipements</td><td className="border border-border p-3">Arborescence site, ligne, machine, composant ; fiches, documents, QR code collé sur la machine</td></tr>
            <tr><td className="border border-border p-3">Demandes d'intervention</td><td className="border border-border p-3">Signalement d'une panne en scannant le QR code, avec photo et priorité</td></tr>
            <tr><td className="border border-border p-3">Ordres de travail</td><td className="border border-border p-3">Affectation, temps passé, pièces utilisées, compte rendu</td></tr>
            <tr><td className="border border-border p-3">Maintenance préventive</td><td className="border border-border p-3">Gammes par équipement, échéances par date ou par compteur, contrôles réglementaires</td></tr>
            <tr><td className="border border-border p-3">Pièces détachées</td><td className="border border-border p-3">Stock, seuils, consommation par équipement</td></tr>
            <tr><td className="border border-border p-3">Indicateurs</td><td className="border border-border p-3">Disponibilité, temps moyen entre pannes et de réparation, coût de maintenance par équipement</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Pourquoi les PME passent au sur-mesure</h2>
      <ul>
        <li><strong>Des équipements atypiques</strong> : machines spéciales, véhicules, installations techniques de bâtiments.</li>
        <li><strong>Des contrôles réglementaires propres au secteur</strong>, avec preuves à conserver et échéances à ne pas manquer.</li>
        <li><strong>Un lien avec la production</strong> : arrêter une ligne pour le préventif au bon moment, informer l'atelier.</li>
        <li><strong>Des utilisateurs occasionnels</strong> nombreux (opérateurs qui signalent), qui coûtent cher en licences.</li>
      </ul>
      <p>
        Le raisonnement est le même que pour toute <Link to="/blog/application-metier-sur-mesure-vs-saas">application
        métier face au SaaS</Link> : on compare le coût sur cinq ans et l'adéquation au terrain.
      </p>

      <ArticleCta
        title="Votre maintenance, sous contrôle"
        text="Envoyez-nous votre liste d'équipements et vos gammes actuelles : vous recevez un devis détaillé sous 24 h, prix ferme plafonné à 20 000 €."
        offerHref="/offres/application-mobile-metier"
        offerLabel="Voir l'offre"
      />

      <h2>L'application des techniciens</h2>
      <p>
        Le technicien ouvre l'ordre de travail sur son téléphone, scanne la machine, consulte l'historique et la
        documentation, saisit le temps et les pièces, prend une photo et clôture. Tout fonctionne sans réseau, ce qui
        compte dans un local technique ou une chaufferie. C'est le même socle que notre{' '}
        <Link to="/blog/application-web-gestion-interventions-techniciens-sur-mesure">application web de gestion des interventions</Link>,
        orienté vers vos propres équipements plutôt que vers des clients. Voir aussi les{' '}
        <Link to="/blog/application-mobile-metier-sur-mesure-terrain">applications mobiles terrain</Link>.
      </p>

      <h2>Les connexions utiles</h2>
      <ul>
        <li><strong>L'ERP ou la gestion des achats</strong>, pour commander les pièces : <Link to="/integrations/sage-100">Sage 100</Link>, <Link to="/integrations/odoo">Odoo</Link>, <Link to="/integrations/business-central">Business Central</Link>.</li>
        <li><strong>Microsoft 365</strong>, pour la connexion unique et le classement des rapports : <Link to="/integrations/microsoft-365">intégration Microsoft 365</Link>.</li>
        <li><strong>Un tableau de bord</strong> de direction : voir <Link to="/blog/tableau-de-bord-decisionnel-bi-sur-mesure-pme">tableau de bord décisionnel</Link>.</li>
      </ul>

      <h2>Démarrer en trois étapes</h2>
      <ol>
        <li><strong>Inventorier le parc</strong> à partir des tableurs existants : la reprise est décrite dans <Link to="/migration/excel">migrer Excel</Link>.</li>
        <li><strong>Lancer les demandes et les ordres de travail</strong> avec les QR codes : le gain est visible dès la première semaine.</li>
        <li><strong>Ajouter le préventif et les indicateurs</strong> une fois l'historique alimenté.</li>
      </ol>
      <p>
        Notre <Link to="/cahier-des-charges/application-mobile-metier">modèle de cahier des charges</Link> et l'article{' '}
        <Link to="/blog/cahier-des-charges-application-web-sur-mesure-modele">cahier des charges en 9 rubriques</Link> vous aident à
        cadrer le premier lot.
      </p>

      <ArticleCta
        title="Moins de pannes, moins de papier"
        text="Parc, demandes, préventif et application technicien hors ligne : une GMAO à votre mesure, code source livré, hébergée en France."
        offerHref="/cout/application-mobile-metier"
        offerLabel="Simuler le prix"
      />

      <h2>Questions fréquentes</h2>
      <h3>Combien coûte une GMAO sur-mesure ?</h3>
      <p>Entre 8 000 et 16 000 € chez Trinity Studio, livrée en 8 à 16 semaines.</p>
      <h3>Qu'est-ce qu'une GMAO ?</h3>
      <p>L'application web qui gère équipements, demandes, ordres de travail, préventif, pièces et indicateurs de maintenance.</p>
      <h3>GMAO du marché ou sur-mesure ?</h3>
      <p>Le sur-mesure se justifie pour des équipements, contrôles ou intégrations spécifiques, ou quand les licences pèsent.</p>
      <aside data-lire-aussi-lot5 className="not-prose my-8 p-5 rounded-2xl border border-border bg-muted/30">
        <p className="font-semibold mb-2">À lire aussi</p>
        <ul className="list-disc pl-5 space-y-1 text-sm">
          <li><Link to="/blog/application-web-suivi-production-atelier-sur-mesure">Application web de suivi de production sur-mesure</Link></li>
          <li><Link to="/blog/application-web-qualite-tracabilite-non-conformites-sur-mesure">Application web qualité et traçabilité sur-mesure</Link></li>
        </ul>
      </aside>
      <h2>À lire aussi</h2>
      <ul>
          <li><a href="/blog/application-web-maintenance-securite-incendie-extincteurs">Application web pour maintenance sécurité incendie</a></li>
          <li><a href="/blog/application-web-ascensoriste-maintenance-ascenseurs-sur-mesure">Application web pour ascensoriste</a></li>
          <li><a href="/blog/application-web-metier-sur-mesure-par-secteur-guide">Guide des applications métier par secteur</a></li>
      </ul>
    </ArticleLayout>
  );
};

export default Article111;
