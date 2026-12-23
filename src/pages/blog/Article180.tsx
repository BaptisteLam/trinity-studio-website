import { Link } from 'react-router-dom';
import ArticleLayout from '@/components/blog/ArticleLayout';
import { ArticleCta } from '@/components/blog/ArticleCta';
import { PriceScope } from '@/components/blog/PriceScope';
import heroImage from '@/assets/blog/article29-hero.jpg';

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Combien coûte une application web sur-mesure pour un plombier-chauffagiste ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Chez Trinity Studio, une application web sur-mesure pour plombier, chauffagiste ou entreprise de génie climatique (demandes de dépannage, contrats d'entretien, planning des techniciens, intervention sur mobile, devis, stock véhicule et facturation) coûte entre 8 000 et 16 000 € pour un premier périmètre, livrée en 10 à 16 semaines." }
    },
    {
      "@type": "Question",
      "name": "Les entretiens annuels sont-ils planifiés automatiquement ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. Chaque contrat génère sa visite annuelle, le client reçoit un rappel avec un lien pour choisir son créneau, et l'attestation est produite à la fin de la visite." }
    },
    {
      "@type": "Question",
      "name": "La facture peut-elle partir dès la fin de l'intervention ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. Les pièces posées et le temps passé produisent la facture sur place, le client la signe et peut payer en ligne, ce qui réduit fortement les retards de paiement." }
    }
  ]
};

const Article180 = () => {
  return (
    <ArticleLayout
      title="Application web sur-mesure pour plombier-chauffagiste : dépannages, entretiens de chaudières, devis et interventions mobiles"
      description="Plombiers, chauffagistes et entreprises de génie climatique : demandes de dépannage, contrats d'entretien de chaudières et PAC, planning des techniciens, intervention sur mobile, devis, stock véhicule et facturation. De 8 000 à 16 000 €."
      keywords="application web plombier chauffagiste sur mesure, contrat entretien chaudière application web, planning dépannage plomberie, application intervention chauffagiste, devis plomberie mobile, stock véhicule technicien"
      readTime="10 min"
      date="Octobre 2026"
      datePublished="2026-10-08"
      heroImage={heroImage}
      wordCount={1350}
      extraStructuredData={faqSchema}
    >
      <p>
        Une entreprise de plomberie-chauffage jongle entre les dépannages urgents, les entretiens annuels de chaudières et de pompes à chaleur, les chantiers de rénovation et les devis à envoyer vite. Les techniciens sont sur la route toute la journée, avec un stock dans leur véhicule. Quand tout passe par le téléphone et des bons papier, les factures partent en retard et les entretiens sont oubliés. Une <strong>application web sur-mesure</strong> remet de l'ordre : chez Trinity Studio, un premier périmètre coûte <strong>entre 8 000 et 16 000 €</strong>.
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
            <tr><td className="border border-border p-3">Demandes</td><td className="border border-border p-3">Dépannages reçus en ligne ou par téléphone, urgence qualifiée</td></tr>
            <tr><td className="border border-border p-3">Contrats d'entretien</td><td className="border border-border p-3">Chaudières et PAC, échéances, rappels automatiques</td></tr>
            <tr><td className="border border-border p-3">Planning</td><td className="border border-border p-3">Techniciens affectés selon zone, compétence et urgence</td></tr>
            <tr><td className="border border-border p-3">Intervention mobile</td><td className="border border-border p-3">Fiche, photos, pièces posées, attestation, signature</td></tr>
            <tr><td className="border border-border p-3">Devis</td><td className="border border-border p-3">Devis créé sur place ou au bureau, signé en ligne</td></tr>
            <tr><td className="border border-border p-3">Stock et facturation</td><td className="border border-border p-3">Stock véhicule, facture émise dès la fin de l'intervention</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Le socle est celui d'une <Link to="/offres/application-mobile-metier">application mobile métier</Link> ;
        le <Link to="/cout/application-mobile-metier">simulateur de prix</Link> donne une première fourchette.
      </p>
      <PriceScope />

      <ArticleCta
        title="Des dépannages rapides, des entretiens jamais oubliés"
        text="Décrivez vos équipes, vos contrats et vos outils actuels : vous recevez un devis détaillé sous 24 h, prix ferme plafonné à 20 000 € par lot."
        offerHref="/offres/application-mobile-metier"
        offerLabel="Voir l'offre"
      />

      <h2>Dépannages et entretiens planifiés</h2>
      <p>
        Les demandes de dépannage arrivent en ligne avec la description, les photos et le niveau d'urgence, et le technicien disponible le plus proche est proposé. Les contrats d'entretien génèrent automatiquement les visites annuelles et les rappels aux clients. Les principes sont détaillés dans notre article sur la <Link to="/blog/application-web-gestion-interventions-techniciens-sur-mesure">application web d'interventions</Link>, et la prise de rendez-vous en ligne dans celui sur la <Link to="/blog/plateforme-reservation-sur-mesure-prise-rendez-vous">plateforme de réservation</Link>.
      </p>

      <h2>Le technicien équipé</h2>
      <p>
        Sur téléphone, le technicien retrouve l'historique de l'installation, prend des photos, note les pièces posées, génère l'attestation d'entretien et fait signer le client. Le stock du véhicule se met à jour et le réapprovisionnement est proposé. Le principe est détaillé dans notre article sur l'<Link to="/blog/application-mobile-metier-sur-mesure-terrain">application mobile de terrain</Link>, et le stock suit la logique de la <Link to="/blog/application-web-gestion-stock-sur-mesure-pme">gestion de stock</Link>.
      </p>

      <h2>Devis, facturation et chantiers</h2>
      <p>
        Le devis de remplacement se crée sur place et se signe avec <Link to="/integrations/yousign">Yousign</Link>. La facture part dès la fin de l'intervention, avec paiement en ligne par <Link to="/integrations/stripe">Stripe</Link>, et l'écriture vers la comptabilité, par exemple <Link to="/integrations/pennylane">Pennylane</Link>. Les chantiers de rénovation suivent la logique de la <Link to="/blog/application-web-chantier-btp-sur-mesure-prix-fonctionnalites">application web de chantier</Link>, et les installateurs de PAC trouveront des points communs avec l'<Link to="/blog/application-web-installateur-photovoltaique-pompe-a-chaleur">installateur photovoltaïque et PAC</Link>.
      </p>

      <h2>Par quoi commencer ?</h2>
      <ol>
        <li>Lot 1 : demandes de dépannage, contrats d'entretien et planning.</li>
        <li>Lot 2 : application technicien, attestations et stock véhicule.</li>
        <li>Lot 3 : devis, facturation immédiate et tableaux de bord.</li>
      </ol>
      <p>
        Les fichiers clients et carnets d'entretien tenus dans des tableurs se reprennent ; voir <Link to="/migration/excel">migrer depuis Excel</Link>. Si votre outil actuel vous limite, voir <Link to="/migration/saas-limite">quitter un SaaS trop limité</Link>.
      </p>

      <ArticleCta
        title="Plus d'interventions facturées, moins de paperasse"
        text="Dépannages, entretiens, devis, stock et facturation : lot par lot, à prix ferme, code source livré, hébergé en France."
        offerHref="/cout/application-mobile-metier"
        offerLabel="Simuler le prix"
      />

      <h2>Questions fréquentes</h2>
      <h3>Combien coûte une application web pour plombier-chauffagiste ?</h3>
      <p>Entre 8 000 et 16 000 € pour un premier périmètre chez Trinity Studio, livré en 10 à 16 semaines.</p>
      <h3>Les entretiens annuels sont-ils automatiques ?</h3>
      <p>Oui, avec rappel au client et attestation générée.</p>
      <h3>La facture part-elle tout de suite ?</h3>
      <p>Oui, sur place, avec paiement en ligne possible.</p>
      <h2>À lire aussi</h2>
      <ul>
          <li><a href="/blog/application-web-pisciniste-construction-entretien-piscines">Application web pour pisciniste</a></li>
          <li><a href="/blog/application-web-entreprise-electricite-devis-chantiers-sur-mesure">Application web pour entreprise d'électricité</a></li>
          <li><a href="/blog/application-web-assainissement-vidange-curage-tournees">Application web pour entreprise d'assainissement</a></li>
          <li><a href="/blog/application-web-metier-sur-mesure-par-secteur-guide">Guide des applications métier par secteur</a></li>
      </ul>
    </ArticleLayout>
  );
};

export default Article180;
