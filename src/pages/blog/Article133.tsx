import { Link } from 'react-router-dom';
import ArticleLayout from '@/components/blog/ArticleLayout';
import { ArticleCta } from '@/components/blog/ArticleCta';
import heroImage from '@/assets/blog/article70-hero.jpg';

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Combien coûte une application web sur-mesure pour un service d'aide à domicile ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Chez Trinity Studio, une application web sur-mesure pour service d'aide et d'accompagnement à domicile (bénéficiaires, plans d'aide, planning des intervenants, application mobile de pointage, transmissions, facturation et préparation de la paie) coûte entre 8 000 et 16 000 € pour un premier périmètre, livrée en 10 à 16 semaines. Le prix est ferme et le code source vous appartient." }
    },
    {
      "@type": "Question",
      "name": "L'application de pointage fonctionne-t-elle sans réseau ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. L'intervenant pointe son arrivée et son départ, coche les tâches réalisées et saisit ses transmissions même sans couverture mobile. Les données se synchronisent dès que le téléphone retrouve du réseau, avec l'heure réelle du pointage." }
    },
    {
      "@type": "Question",
      "name": "Peut-on garder notre outil de paie ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. Les heures réalisées, les kilomètres et les temps de trajet sont calculés dans l'application web sur-mesure puis transmis à votre outil de paie, par exemple Silae ou PayFit, au format qu'il attend. Plus de ressaisie des feuilles d'heures." }
    }
  ]
};

const Article133 = () => {
  return (
    <ArticleLayout
      title="Application web pour service d'aide à domicile : planning des intervenants, pointage mobile et facturation"
      description="Services d'aide et d'accompagnement à domicile : bénéficiaires, plans d'aide, planning, pointage mobile, transmissions, facturation et paie. Premier périmètre de 8 000 à 16 000 €."
      keywords="application web aide à domicile, application web SAAD sur mesure, application pointage aide à domicile, planning intervenants domicile, télégestion aide à domicile, application web services à la personne"
      readTime="12 min"
      date="Octobre 2026"
      datePublished="2026-10-08"
      heroImage={heroImage}
      wordCount={1750}
      extraStructuredData={faqSchema}
    >
      <p>
        Un service d'aide à domicile, c'est un planning qui change tous les jours. Une intervenante est malade, un
        bénéficiaire est hospitalisé, une famille demande une heure de plus le dimanche. Derrière, il faut prévenir les
        bons intervenants, recalculer les heures, facturer le bon financeur et préparer une paie juste. Beaucoup de
        structures le font encore avec un outil vieillissant, des tableurs et des dizaines d'appels par jour. Une{' '}
        <strong>application web sur-mesure</strong> remet de l'ordre : chez Trinity Studio, un premier périmètre coûte{' '}
        <strong>entre 8 000 et 16 000 €</strong>.
      </p>

      <h2>Pourquoi les outils du marché frustrent</h2>
      <p>
        Les outils spécialisés couvrent l'essentiel, mais chaque structure a ses particularités : plusieurs agences,
        des activités mixtes (aide à domicile, portage de repas, petits travaux), des financeurs aux règles différentes,
        une organisation en équipes autonomes. Quand l'outil ne suit pas, les responsables de secteur compensent à la
        main. Le temps qu'ils passent à recoller les morceaux, c'est du temps en moins pour les bénéficiaires et pour le
        recrutement, qui reste le premier problème du secteur.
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
            <tr><td className="border border-border p-3">Dossier bénéficiaire</td><td className="border border-border p-3">Coordonnées, entourage, plan d'aide, financeurs, consignes d'accès au domicile</td></tr>
            <tr><td className="border border-border p-3">Planning</td><td className="border border-border p-3">Tournées par secteur, compétences, temps de trajet, remplacements proposés en un clic</td></tr>
            <tr><td className="border border-border p-3">Pointage mobile</td><td className="border border-border p-3">Arrivée et départ horodatés, tâches cochées, fonctionnement sans réseau</td></tr>
            <tr><td className="border border-border p-3">Transmissions</td><td className="border border-border p-3">Observations de l'intervenant, alertes au responsable de secteur, cahier de liaison numérique</td></tr>
            <tr><td className="border border-border p-3">Facturation</td><td className="border border-border p-3">Répartition entre bénéficiaire et financeurs, factures et relevés mensuels</td></tr>
            <tr><td className="border border-border p-3">Paie</td><td className="border border-border p-3">Heures réalisées, trajets et kilomètres transmis à l'outil de paie</td></tr>
            <tr><td className="border border-border p-3">Espace famille</td><td className="border border-border p-3">Planning à venir, passages réalisés, factures, messages</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Le socle est celui d'une <Link to="/offres/application-mobile-metier">application mobile métier</Link> ; le{' '}
        <Link to="/cout/application-mobile-metier">simulateur de prix</Link> donne une fourchette selon vos modules.
      </p>

      <ArticleCta
        title="Un planning qui se répare en un clic"
        text="Décrivez vos agences, vos activités et vos financeurs : vous recevez un devis détaillé sous 24 h, prix ferme plafonné à 20 000 € par lot."
        offerHref="/offres/application-mobile-metier"
        offerLabel="Voir l'offre"
      />

      <h2>Le planning, cœur du système</h2>
      <p>
        Un bon planning d'aide à domicile tient compte de bien plus que des disponibilités. Il connaît les compétences de
        chaque intervenant (toilette, aide au repas, accompagnement aux courses), les préférences du bénéficiaire, la
        continuité des passages (la même personne autant que possible) et les temps de trajet entre deux domiciles. Quand
        une absence tombe, l'application web liste les remplaçants possibles, classés par proximité et par heures restantes
        dans leur contrat, et envoie la proposition par SMS ou notification. La mécanique générale est décrite dans notre
        article sur la <Link to="/blog/application-web-planning-equipes-sur-mesure">application web de planning des équipes</Link>.
      </p>

      <h2>Le pointage sur téléphone</h2>
      <p>
        L'application mobile remplace les feuilles d'heures et les appels du soir. L'intervenant voit sa journée, l'adresse
        et le code d'accès, les consignes, puis pointe à l'arrivée et au départ. Les tâches réalisées et les observations
        remontent au responsable de secteur. Une chute, un frigo vide, un comportement inhabituel : l'alerte arrive tout de
        suite, pas trois jours plus tard. Les principes techniques, dont le mode hors connexion, sont détaillés dans{' '}
        <Link to="/blog/application-mobile-metier-sur-mesure-terrain">application mobile métier pour le terrain</Link>.
        La logique est proche de celle d'une{' '}
        <Link to="/blog/application-web-gestion-interventions-techniciens-sur-mesure">application web d'interventions</Link>, avec une
        dimension humaine en plus.
      </p>

      <h2>Facturer juste, du premier coup</h2>
      <p>
        Chaque passage peut être payé par plusieurs financeurs, avec des plafonds, des taux horaires et des règles de
        majoration différents selon le jour et l'heure. L'application web applique ces règles aux heures réellement pointées,
        produit les factures et les relevés, et signale les écarts avec le plan d'aide avant l'envoi. La réforme de la
        facturation électronique concerne aussi le secteur ; voir{' '}
        <Link to="/blog/facture-electronique-2026-application-web-facturation-sur-mesure">facture électronique et
        facturation sur-mesure</Link>.
      </p>

      <h2>Une paie sans ressaisie</h2>
      <p>
        Les heures, les dimanches, les temps de trajet et les indemnités kilométriques sortent directement du pointage. Ils
        partent vers l'outil de paie, par exemple <Link to="/integrations/silae">Silae</Link> ou{' '}
        <Link to="/integrations/payfit">PayFit</Link>. C'est souvent là que le gain est le plus visible : des jours de
        préparation de paie économisés chaque mois et beaucoup moins de réclamations des salariés.
      </p>

      <h2>Données sensibles</h2>
      <p>
        Les informations sur l'état de santé et l'autonomie des bénéficiaires sont sensibles. Les accès sont limités par
        rôle, chaque consultation est tracée, et lorsque des données de santé sont traitées, l'hébergement doit être
        adapté. Nous détaillons ces obligations dans notre article sur le{' '}
        <Link to="/blog/portail-patient-sur-mesure-e-sante-hds-rgpd">portail patient, HDS et RGPD</Link>.
      </p>

      <h2>Par quoi commencer ?</h2>
      <ol>
        <li>Lot 1 : dossiers bénéficiaires, planning et application de pointage.</li>
        <li>Lot 2 : facturation multi-financeurs et export vers la paie.</li>
        <li>Lot 3 : espace famille, transmissions avancées, tableaux de bord par agence.</li>
      </ol>
      <p>
        Les plannings tenus dans des tableurs se reprennent proprement ; voir{' '}
        <Link to="/migration/excel">migrer depuis Excel</Link>. Si votre outil actuel est ancien, la démarche est
        détaillée dans <Link to="/migration/application-maison-obsolete">remplacer un outil maison obsolète</Link>.
      </p>

      <ArticleCta
        title="Plus de temps pour les bénéficiaires"
        text="Planning, pointage mobile, facturation et paie : lot par lot, à prix ferme, code source livré, hébergé en France."
        offerHref="/cout/application-mobile-metier"
        offerLabel="Simuler le prix"
      />

      <h2>Questions fréquentes</h2>
      <h3>Combien coûte une application web pour service d'aide à domicile ?</h3>
      <p>Entre 8 000 et 16 000 € pour un premier périmètre chez Trinity Studio, livré en 10 à 16 semaines.</p>
      <h3>Le pointage fonctionne-t-il sans réseau ?</h3>
      <p>Oui, les pointages se synchronisent dès que le téléphone retrouve du réseau.</p>
      <h3>Peut-on garder notre outil de paie ?</h3>
      <p>Oui, les heures et les trajets lui sont transmis automatiquement.</p>
      <h2>À lire aussi</h2>
      <ul>
          <li><a href="/blog/application-web-creche-micro-creche-sur-mesure">Application web pour crèche et micro-crèche</a></li>
          <li><a href="/blog/application-web-ambulance-transport-sanitaire-regulation">Application web pour ambulances et transport sanitaire</a></li>
          <li><a href="/blog/application-web-residence-services-seniors-sur-mesure">Application web pour résidence services seniors</a></li>
      </ul>
    </ArticleLayout>
  );
};

export default Article133;
