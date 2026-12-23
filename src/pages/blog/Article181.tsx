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
      "name": "Combien coûte une application web sur-mesure pour un ascensoriste ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Chez Trinity Studio, une application web sur-mesure pour ascensoriste ou société de maintenance d'ascenseurs (parc d'appareils, contrats, visites périodiques, pannes et astreinte, application technicien, devis de travaux et portail des syndics) coûte entre 8 000 et 16 000 € pour un premier périmètre, livrée en 10 à 16 semaines." }
    },
    {
      "@type": "Question",
      "name": "Le technicien d'astreinte est-il alerté automatiquement ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. Un appel de panne la nuit ou le week-end alerte le technicien d'astreinte sur son téléphone, avec l'adresse, l'appareil et l'historique, et l'heure d'arrivée est enregistrée pour mesurer le délai d'intervention." }
    },
    {
      "@type": "Question",
      "name": "Les syndics peuvent-ils consulter les visites réalisées ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. Chaque gestionnaire voit les appareils de ses immeubles, les visites faites, les pannes et les devis en cours, et peut signaler un problème en ligne." }
    }
  ]
};

const Article181 = () => {
  return (
    <ArticleLayout
      title="Application web sur-mesure pour ascensoriste : maintenance des ascenseurs, pannes, visites réglementaires et techniciens mobiles"
      description="Ascensoristes et sociétés de maintenance d'ascenseurs : parc d'appareils, contrats, visites périodiques, appels de panne, astreinte, application technicien, devis de travaux et portail des syndics. De 8 000 à 16 000 €."
      keywords="application web ascensoriste sur mesure, application web maintenance ascenseurs, gestion pannes ascenseur astreinte, application technicien ascenseur, portail syndic maintenance ascenseur, visites périodiques ascenseurs"
      readTime="10 min"
      date="Octobre 2026"
      datePublished="2026-10-08"
      heroImage={heroImage}
      wordCount={1350}
      extraStructuredData={faqSchema}
    >
      <p>
        Une société de maintenance d'ascenseurs gère des centaines d'appareils répartis chez des syndics, des bailleurs et des entreprises, chacun avec son contrat, ses visites périodiques et son historique de pannes. Une personne bloquée en cabine déclenche une intervention urgente, de jour comme de nuit, et chaque visite doit être prouvée. Quand le parc vit dans un tableur et les comptes rendus sur papier, les retards et les litiges s'accumulent. Une <strong>application web sur-mesure</strong> tient le parc et les équipes : chez Trinity Studio, un premier périmètre coûte <strong>entre 8 000 et 16 000 €</strong>.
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
            <tr><td className="border border-border p-3">Parc</td><td className="border border-border p-3">Appareils, sites, caractéristiques, contrats et historique</td></tr>
            <tr><td className="border border-border p-3">Visites</td><td className="border border-border p-3">Tournées de visites périodiques générées et réparties</td></tr>
            <tr><td className="border border-border p-3">Pannes</td><td className="border border-border p-3">Appels, priorité, astreinte, technicien le plus proche</td></tr>
            <tr><td className="border border-border p-3">Terrain</td><td className="border border-border p-3">Application technicien, photos, pièces, signature</td></tr>
            <tr><td className="border border-border p-3">Travaux</td><td className="border border-border p-3">Devis de modernisation, suivi et facturation</td></tr>
            <tr><td className="border border-border p-3">Clients</td><td className="border border-border p-3">Portail des syndics et bailleurs, rapports, demandes</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Le socle est celui d'une <Link to="/offres/application-mobile-metier">application mobile métier</Link> ;
        le <Link to="/cout/application-mobile-metier">simulateur de prix</Link> donne une première fourchette.
      </p>
      <PriceScope />

      <ArticleCta
        title="Chaque appareil suivi, chaque panne tracée"
        text="Décrivez votre activité, vos équipes et vos outils actuels : vous recevez un devis détaillé sous 24 h, prix ferme plafonné à 20 000 € par lot."
        offerHref="/offres/application-mobile-metier"
        offerLabel="Voir l'offre"
      />

      <h2>Pannes et astreinte</h2>
      <p>
        Un appel de panne crée une intervention avec l'appareil, l'adresse et le niveau d'urgence. Une personne bloquée passe en priorité absolue et le technicien d'astreinte est alerté sur son téléphone. Les délais d'intervention promis au contrat sont mesurés. Les principes sont détaillés dans notre article sur la <Link to="/blog/application-web-gestion-interventions-techniciens-sur-mesure">application web d'interventions</Link>, et les tours d'astreinte suivent la logique du <Link to="/blog/application-web-planning-equipes-sur-mesure">planning des équipes</Link>.
      </p>

      <h2>Visites périodiques et historique</h2>
      <p>
        Chaque contrat génère ses visites, regroupées en tournées par secteur. Sur place, le technicien suit sa liste de contrôle, prend des photos et consigne les pièces changées. L'historique complet de chaque appareil prépare les devis de modernisation. Les règles exactes de périodicité et de contrôle sont validées avec vous au cadrage. Le principe rejoint celui d'une <Link to="/blog/gmao-sur-mesure-application-web-maintenance-pme">GMAO sur-mesure</Link> et de l'<Link to="/blog/application-mobile-metier-sur-mesure-terrain">application mobile de terrain</Link>.
      </p>

      <h2>Syndics, bailleurs et contrats</h2>
      <p>
        Les gestionnaires consultent leurs appareils, les visites réalisées, les pannes et les devis dans un espace dédié, et signalent un problème en ligne. Les échéances de contrats et les révisions de prix sont suivies, comme dans notre article sur la <Link to="/blog/application-web-gestion-contrats-echeances-sur-mesure">gestion des contrats</Link>. L'espace s'inspire de la <Link to="/blog/application-web-syndic-copropriete-extranet-sur-mesure">application web de syndic</Link>, et les devis se signent avec <Link to="/integrations/yousign">Yousign</Link>.
      </p>

      <h2>Par quoi commencer ?</h2>
      <ol>
        <li>Lot 1 : parc d'appareils, contrats et appels de panne.</li>
        <li>Lot 2 : application technicien, visites périodiques et astreinte.</li>
        <li>Lot 3 : portail des syndics, devis de travaux et tableaux de bord.</li>
      </ol>
      <p>
        Les parcs tenus dans des tableurs se reprennent ; voir <Link to="/migration/excel">migrer depuis Excel</Link>. Si votre outil actuel vous limite, voir <Link to="/migration/saas-limite">quitter un SaaS trop limité</Link>.
      </p>

      <ArticleCta
        title="Moins de pannes subies, plus de contrats tenus"
        text="Parc, pannes, visites, astreinte et portail clients : lot par lot, à prix ferme, code source livré, hébergé en France."
        offerHref="/cout/application-mobile-metier"
        offerLabel="Simuler le prix"
      />

      <h2>Questions fréquentes</h2>
      <h3>Combien coûte une application web pour ascensoriste ?</h3>
      <p>Entre 8 000 et 16 000 € pour un premier périmètre chez Trinity Studio, livré en 10 à 16 semaines.</p>
      <h3>L'astreinte est-elle alertée automatiquement ?</h3>
      <p>Oui, avec l'appareil, l'adresse et l'historique.</p>
      <h3>Les syndics voient-ils les visites ?</h3>
      <p>Oui, dans leur espace, avec pannes et devis.</p>
      <h2>À lire aussi</h2>
      <ul>
          <li><a href="/blog/application-web-entreprise-electricite-devis-chantiers-sur-mesure">Application web pour entreprise d'électricité</a></li>
          <li><a href="/blog/application-web-plombier-chauffagiste-depannage-entretien">Application web pour plombier-chauffagiste</a></li>
          <li><a href="/blog/application-web-bureau-controle-organisme-inspection-rapports">Application web pour bureau de contrôle</a></li>
      </ul>
    </ArticleLayout>
  );
};

export default Article181;
