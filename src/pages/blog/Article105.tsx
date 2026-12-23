import { Link } from 'react-router-dom';
import ArticleLayout from '@/components/blog/ArticleLayout';
import { ArticleCta } from '@/components/blog/ArticleCta';
import heroImage from '@/assets/blog/article64-hero.jpg';

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Combien coûte l'hébergement d'une application métier ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Pour une application métier de PME (quelques dizaines à quelques centaines d'utilisateurs), comptez souvent 30 à 150 € par mois chez un hébergeur français, sauvegardes comprises. Les besoins de haute disponibilité, l'hébergement de données de santé ou une qualification de sécurité avancée augmentent ce coût." }
    },
    {
      "@type": "Question",
      "name": "Pourquoi héberger une application métier en France ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Pour simplifier la conformité au RGPD, limiter l'exposition à des lois étrangères à portée extraterritoriale, répondre aux exigences de clients publics ou de grands comptes, et bénéficier d'une faible latence pour des utilisateurs situés en France." }
    },
    {
      "@type": "Question",
      "name": "Qu'est-ce que l'hébergement HDS ?",
      "acceptedAnswer": { "@type": "Answer", "text": "C'est une certification obligatoire en France pour héberger des données de santé à caractère personnel pour le compte d'un tiers. Une application qui traite de telles données doit être hébergée chez un hébergeur certifié HDS." }
    }
  ]
};

const Article105 = () => {
  return (
    <ArticleLayout
      title="Héberger une application métier en France : options, sécurité et coûts réels"
      description="Où et comment héberger une application métier ou une application web sur-mesure : hébergeurs français, cloud souverain, HDS, sauvegardes, plan de reprise. Coûts mensuels réels pour une PME."
      keywords="hébergement application métier, hébergement application web France, cloud souverain PME, hébergement HDS, coût hébergement application web, sauvegarde application métier"
      readTime="11 min"
      date="Octobre 2026"
      datePublished="2026-10-07"
      heroImage={heroImage}
      wordCount={1850}
      extraStructuredData={faqSchema}
    >
      <p>
        L'hébergement est souvent la ligne la moins détaillée d'un devis, et pourtant elle engage la sécurité de vos
        données, la disponibilité de l'outil et une partie de son coût sur des années. Pour une application métier de PME,
        l'hébergement en France coûte en général <strong>30 à 150 € par mois</strong>. Voici les options, les exigences à
        poser et les pièges à éviter.
      </p>

      <h2>Les trois grandes options</h2>
      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-muted/50">
              <th className="border border-border p-3 text-left">Option</th>
              <th className="border border-border p-3 text-left">Pour qui</th>
              <th className="border border-border p-3 text-left">Ordre de grandeur mensuel</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-3">Plateforme applicative gérée chez un hébergeur français</td><td className="border border-border p-3">La plupart des outils internes de PME</td><td className="border border-border p-3">30 à 150 €</td></tr>
            <tr><td className="border border-border p-3">Serveurs ou conteneurs administrés</td><td className="border border-border p-3">Charges variables, besoins techniques particuliers</td><td className="border border-border p-3">80 à 400 €, plus l'administration</td></tr>
            <tr><td className="border border-border p-3">Offre qualifiée ou certifiée (données sensibles, santé, secteur public)</td><td className="border border-border p-3">Exigences réglementaires fortes</td><td className="border border-border p-3">Nettement plus, selon le niveau exigé</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Ces montants sont des ordres de grandeur observés pour des applications de PME ; ils dépendent du volume de
        données, du nombre d'utilisateurs et des exigences de disponibilité.
      </p>

      <h2>Pourquoi la France (ou l'Union européenne)</h2>
      <ul>
        <li><strong>Le RGPD</strong> : des données qui restent dans l'Union européenne simplifient la conformité et la documentation.</li>
        <li><strong>La souveraineté</strong> : un hébergeur soumis au seul droit européen limite l'exposition à des lois étrangères à portée extraterritoriale. Voir <Link to="/glossaire/cloud-souverain">cloud souverain</Link>.</li>
        <li><strong>Les appels d'offres</strong> : clients publics et grands comptes l'exigent de plus en plus.</li>
        <li><strong>La performance</strong> : des serveurs proches des utilisateurs.</li>
      </ul>

      <ArticleCta
        title="Une application web livrée avec son hébergement en France"
        text="Chaque projet Trinity Studio est livré avec un hébergement en France, des sauvegardes testées et les accès à votre nom."
        offerHref="/offres"
        offerLabel="Voir les offres"
      />

      <h2>Les exigences à poser, quel que soit l'hébergeur</h2>
      <ol>
        <li><strong>Sauvegardes</strong> quotidiennes, conservées hors du site principal, et <strong>testées</strong> : une sauvegarde jamais restaurée n'est pas une sauvegarde. La règle <Link to="/glossaire/sauvegarde-3-2-1">3-2-1</Link> est une bonne base.</li>
        <li><strong>Plan de reprise</strong> : en combien de temps l'outil redémarre-t-il après un incident, et avec quelle perte de données ? Voir <Link to="/glossaire/pra-pca">PRA et PCA</Link>.</li>
        <li><strong>Chiffrement</strong> des échanges et des sauvegardes.</li>
        <li><strong>Mises à jour de sécurité</strong> appliquées régulièrement, par qui et à quelle fréquence.</li>
        <li><strong>Supervision</strong> : alerte en cas d'indisponibilité ou d'erreur.</li>
        <li><strong>Comptes à votre nom</strong>, pour ne pas dépendre du prestataire ; voir <Link to="/blog/propriete-code-source-reversibilite-application-web-sur-mesure">propriété du code et réversibilité</Link>.</li>
      </ol>

      <h2>Les cas particuliers</h2>
      <h3>Données de santé</h3>
      <p>
        Une application qui stocke des données de santé à caractère personnel pour le compte d'un tiers doit être hébergée
        chez un hébergeur certifié <Link to="/glossaire/hebergement-hds">HDS</Link>. C'est le cas d'un{' '}
        <Link to="/solutions/portail-patient-sante">portail patient</Link> ; notre article{' '}
        <Link to="/blog/portail-patient-sur-mesure-e-sante-hds-rgpd">portail patient et HDS</Link> détaille les
        obligations.
      </p>
      <h3>Intelligence artificielle</h3>
      <p>
        Un <Link to="/blog/agents-ia-pme-cas-usage-rentables">agent IA</Link> envoie des extraits de vos documents à un
        modèle de langage. Il faut alors choisir entre une offre de modèle hébergée en Europe, sans réutilisation des
        données, et un modèle ouvert auto-hébergé en France. Le sujet est traité dans{' '}
        <Link to="/blog/agent-ia-souverainete-donnees-rgpd-ai-act">agent IA et souveraineté des données</Link>.
      </p>
      <h3>Montée en charge</h3>
      <p>
        Une <Link to="/blog/plateforme-abonnement-saas-facturation-recurrente">plateforme SaaS</Link> ou un service grand
        public doit absorber des pics. Les solutions <Link to="/glossaire/serverless">serverless</Link> ou les{' '}
        <Link to="/glossaire/kubernetes">orchestrateurs de conteneurs</Link> répondent à ce besoin, mais sont rarement
        nécessaires pour un outil interne.
      </p>

      <h2>Le coût total sur trois ans</h2>
      <p>
        L'hébergement ne représente qu'une partie du coût après livraison. Ajoutez la maintenance et les petites
        évolutions, souvent 15 à 20 % du développement par an. Pour un outil à 10 000 €, le coût total sur trois ans se
        situe donc autour de 16 000 à 21 000 €, sans aucune licence par utilisateur. Le calcul complet est dans{' '}
        <Link to="/blog/tma-cout-total-possession-application-sur-mesure">coût total de possession</Link>.
      </p>

      <ArticleCta
        title="Des données en France, un outil disponible"
        text="Hébergement, sauvegardes testées, supervision et plan de reprise, inclus dans chaque projet."
        offerHref="/cout"
        offerLabel="Voir les prix"
      />

      <h2>Questions fréquentes</h2>
      <h3>Combien coûte l'hébergement d'une application métier ?</h3>
      <p>Souvent 30 à 150 € par mois pour une PME chez un hébergeur français, sauvegardes comprises.</p>
      <h3>Pourquoi héberger en France ?</h3>
      <p>Conformité RGPD simplifiée, souveraineté, exigences des appels d'offres et performance.</p>
      <h3>Qu'est-ce que l'hébergement HDS ?</h3>
      <p>Une certification obligatoire pour héberger des données de santé à caractère personnel pour un tiers.</p>
    </ArticleLayout>
  );
};

export default Article105;
