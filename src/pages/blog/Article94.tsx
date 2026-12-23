import { Link } from 'react-router-dom';
import ArticleLayout from '@/components/blog/ArticleLayout';
import { ArticleCta } from '@/components/blog/ArticleCta';
import heroImage from '@/assets/blog/article75-hero.jpg';

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Combien coûte un ERP sur-mesure pour une PME ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Chez Trinity Studio, un ERP léger sur-mesure coûte entre 8 000 et 20 000 €, livré par lots. Le premier lot couvre en général deux ou trois modules (par exemple achats et stocks, ou ventes et facturation) ; les suivants s'ajoutent au rythme de l'entreprise." }
    },
    {
      "@type": "Question",
      "name": "Quand un ERP sur-mesure est-il préférable à Odoo ou Sage ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Quand le cœur de métier ne rentre pas dans les modules standard (production à la commande, prestations complexes, traçabilité spécifique), quand le paramétrage et les développements spécifiques sur un progiciel coûtent déjà plus cher qu'un outil dédié, ou quand l'entreprise n'utilise qu'une petite partie d'un progiciel tout en payant des licences pour tous." }
    },
    {
      "@type": "Question",
      "name": "Peut-on garder sa comptabilité actuelle avec un ERP sur-mesure ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui, c'est même la règle. L'ERP sur-mesure gère les flux opérationnels (achats, stocks, production, ventes) et transmet les écritures à l'outil comptable existant par export ou par API. On ne redéveloppe pas une comptabilité générale." }
    },
    {
      "@type": "Question",
      "name": "Combien de temps dure un projet d'ERP sur-mesure ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Le premier lot est utilisable en quelques semaines. Un ERP couvrant tous les flux d'une PME se construit en 16 à 36 semaines au total, par lots successifs, ce qui évite le basculement brutal d'un seul coup." }
    }
  ]
};

const Article94 = () => {
  return (
    <ArticleLayout
      title="ERP sur-mesure pour PME : prix, périmètre, et quand Odoo ou Sage ne suffisent plus"
      description="ERP léger sur-mesure de 8 000 à 20 000 € : modules, planning par lots, comparaison avec Odoo et Sage, signaux qui montrent qu'un progiciel ne suffit plus, et méthode pour migrer sans casser l'existant."
      keywords="ERP sur mesure PME, prix ERP sur mesure, ERP léger, alternative Odoo, ERP personnalisé PME, application web de gestion sur mesure, développer son ERP"
      readTime="14 min"
      date="Octobre 2026"
      datePublished="2026-10-07"
      heroImage={heroImage}
      wordCount={2400}
      extraStructuredData={faqSchema}
    >
      <p>
        Pour beaucoup de PME, l'ERP est un mot qui fait peur : projets de dix-huit mois, budgets à six chiffres,
        consultants à demeure. Il existe une autre voie, l'<strong>ERP léger sur-mesure</strong>, construit autour des
        flux réels de l'entreprise et livré par lots. Son budget se situe <strong>entre 8 000 et 20 000 €</strong>. Cet
        article explique ce qu'il couvre, quand il bat un progiciel comme Odoo ou Sage, et comment le mettre en place sans
        tout casser.
      </p>

      <h2>Les signaux qui montrent que votre progiciel ne suffit plus</h2>
      <p>
        Un progiciel bien choisi est souvent la bonne réponse. Mais certains symptômes reviennent chez les PME qui ont
        dépassé ce que leur outil sait faire :
      </p>
      <ul>
        <li><strong>Des fichiers Excel autour de l'ERP</strong> pour gérer ce qu'il ne gère pas : planning de production, suivi des retours, calcul de marge réelle.</li>
        <li><strong>Des développements spécifiques empilés</strong> sur le progiciel, qui cassent à chaque montée de version.</li>
        <li><strong>Des licences payées pour tout le monde</strong> alors que la moitié des utilisateurs ne consulte qu'un écran.</li>
        <li><strong>Des ressaisies</strong> entre l'ERP, le site e-commerce, l'application web de transport et la comptabilité.</li>
        <li><strong>Des contournements assumés</strong> : « dans l'application web, on met ça dans le champ commentaire ».</li>
      </ul>
      <p>
        Si vous cochez trois de ces cases, l'outil vous coûte probablement plus qu'il ne vous rapporte. Notre article{' '}
        <Link to="/blog/developpement-odoo-sur-mesure-vs-configuration">développement Odoo ou configuration</Link> détaille
        la frontière entre paramétrage raisonnable et dérive.
      </p>

      <h2>Ce que couvre un ERP léger sur-mesure</h2>
      <p>
        Un ERP léger ne cherche pas à tout faire. Il couvre les flux qui font tourner l'entreprise, et laisse la
        comptabilité générale et la paie aux outils spécialisés. Les modules types :
      </p>
      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-muted/50">
              <th className="border border-border p-3 text-left">Module</th>
              <th className="border border-border p-3 text-left">Contenu</th>
              <th className="border border-border p-3 text-left">Priorité typique</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-3">Cadrage et modèle de données</td><td className="border border-border p-3">Articles, nomenclatures, clients, fournisseurs, sites</td><td className="border border-border p-3">Toujours en premier</td></tr>
            <tr><td className="border border-border p-3">Achats et réceptions</td><td className="border border-border p-3">Demandes d'achat, commandes fournisseurs, contrôle à réception</td><td className="border border-border p-3">Négoce, industrie</td></tr>
            <tr><td className="border border-border p-3">Stocks et traçabilité</td><td className="border border-border p-3">Multi-dépôts, inventaires, lots et numéros de série</td><td className="border border-border p-3">Négoce, agroalimentaire</td></tr>
            <tr><td className="border border-border p-3">Production ou prestations</td><td className="border border-border p-3">Ordres de fabrication, temps passés, suivi d'avancement</td><td className="border border-border p-3">Industrie, services</td></tr>
            <tr><td className="border border-border p-3">Ventes et facturation</td><td className="border border-border p-3">Devis, commandes, livraisons, factures, encours</td><td className="border border-border p-3">Tous secteurs</td></tr>
            <tr><td className="border border-border p-3">Intégrations et reprise</td><td className="border border-border p-3">Comptabilité, e-commerce, transporteurs, import de l'existant</td><td className="border border-border p-3">En fin de chaque lot</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Le premier lot regroupe en général deux ou trois modules. Un négociant commencera par achats et stocks ; une PME
        de services, par prestations et facturation. Les détails et le planning type sont sur l'
        <Link to="/offres/erp-sur-mesure">offre ERP sur-mesure</Link>, et le simulateur sur la page{' '}
        <Link to="/cout/erp-sur-mesure">prix d'un ERP sur-mesure</Link>.
      </p>

      <ArticleCta
        title="Quel serait le premier lot de votre ERP ?"
        text="Décrivez vos flux (achats, stocks, production, ventes) : nous vous proposons un premier lot et son prix ferme sous 24 h."
        offerHref="/offres/erp-sur-mesure"
        offerLabel="Voir l'offre ERP"
      />

      <h2>ERP sur-mesure, Odoo ou Sage : comment choisir</h2>
      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-muted/50">
              <th className="border border-border p-3 text-left">Critère</th>
              <th className="border border-border p-3 text-left">Progiciel (Odoo, Sage…)</th>
              <th className="border border-border p-3 text-left">ERP léger sur-mesure</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-3">Processus standard</td><td className="border border-border p-3">Excellent, prêt à l'emploi</td><td className="border border-border p-3">Possible mais pas son intérêt</td></tr>
            <tr><td className="border border-border p-3">Processus spécifique</td><td className="border border-border p-3">Développements spécifiques coûteux</td><td className="border border-border p-3">Conçu pour</td></tr>
            <tr><td className="border border-border p-3">Coût récurrent</td><td className="border border-border p-3">Licences par utilisateur et par module</td><td className="border border-border p-3">Hébergement et maintenance, sans licence</td></tr>
            <tr><td className="border border-border p-3">Montées de version</td><td className="border border-border p-3">Imposées, parfois coûteuses avec du spécifique</td><td className="border border-border p-3">À votre rythme</td></tr>
            <tr><td className="border border-border p-3">Comptabilité et paie</td><td className="border border-border p-3">Souvent intégrées</td><td className="border border-border p-3">Laissées à vos outils actuels, reliés par export ou API</td></tr>
            <tr><td className="border border-border p-3">Mise en route</td><td className="border border-border p-3">Rapide si on accepte le standard</td><td className="border border-border p-3">Par lots, premier lot en quelques semaines</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        La conclusion honnête : si votre activité ressemble à celle de milliers d'autres PME, un progiciel bien paramétré
        est le meilleur rapport qualité-prix. Le sur-mesure se justifie quand votre façon de travailler est un avantage
        concurrentiel que l'outil standard vous oblige à abandonner. Il existe aussi une voie intermédiaire : garder le
        progiciel pour la comptabilité et développer autour une{' '}
        <Link to="/solutions/application-metier">application métier</Link> pour le cœur de métier, reliée par{' '}
        <Link to="/glossaire/api">API</Link>.
      </p>

      <h2>Combien coûte un ERP léger, selon votre profil</h2>
      <ul>
        <li>
          <strong>Négoce et distribution</strong> : achats, stocks multi-dépôts, ventes. La{' '}
          <Link to="/solutions/application-gestion-commerciale">application web de gestion commerciale</Link> (6 000 à 12 000 €)
          couvre souvent l'essentiel avant d'aller vers un ERP complet.
        </li>
        <li>
          <strong>Industrie et production à la commande</strong> : nomenclatures, ordres de fabrication, traçabilité. C'est
          le cas où l'ERP sur-mesure apporte le plus ; voir la page{' '}
          <Link to="/secteurs/industrie-manufacturing">industrie</Link>.
        </li>
        <li>
          <strong>Logistique</strong> : si le besoin est centré sur l'entrepôt, une{' '}
          <Link to="/solutions/application-logistique">application web logistique</Link> dédiée (8 000 à 16 000 €) est plus adapté.
          Notre article <Link to="/blog/application-web-logistique-wms-sur-mesure-cout-roi">WMS sur-mesure</Link> détaille ce cas.
        </li>
        <li>
          <strong>Services et BTP</strong> : prestations, temps passés, situations de travaux. Voir la{' '}
          <Link to="/blog/application-web-chantier-btp-sur-mesure-prix-fonctionnalites">application web de chantier BTP</Link>.
        </li>
      </ul>

      <h2>Migrer sans tout casser : la méthode par lots</h2>
      <ol>
        <li><strong>Cartographier les flux réels</strong>, pas ceux de l'organigramme : qui saisit quoi, où, et pourquoi.</li>
        <li><strong>Choisir le flux le plus douloureux</strong> pour le premier lot, celui qui génère le plus de ressaisies ou d'erreurs.</li>
        <li><strong>Faire cohabiter</strong> l'ancien et le nouvel outil pendant quelques semaines, avec synchronisation si besoin.</li>
        <li><strong>Reprendre les données</strong> par vagues, en commençant par les référentiels (articles, clients, fournisseurs).</li>
        <li><strong>Basculer</strong> un flux à la fois, puis ajouter le lot suivant.</li>
      </ol>
      <p>
        Cette approche limite le risque, étale l'investissement et permet d'arrêter à tout moment avec un outil qui
        fonctionne. Pour la partie technique, notre guide sur la{' '}
        <Link to="/blog/refonte-application-web-legacy-modernisation-application-metier">modernisation d'un outil existant</Link>{' '}
        et celui sur l'<Link to="/blog/integration-erp-connecteurs-api-interoperabilite-si">intégration ERP</Link>{' '}
        complètent cette méthode. Le <Link to="/cahier-des-charges/erp-sur-mesure">modèle de cahier des charges ERP</Link>{' '}
        vous aide à formaliser le premier lot.
      </p>

      <ArticleCta
        title="Un ERP qui suit votre façon de travailler"
        text="Livré par lots, sans licence par utilisateur, relié à votre comptabilité. Devis gratuit sous 24 h."
        offerHref="/cout/erp-sur-mesure"
        offerLabel="Simuler le prix"
      />

      <h2>Questions fréquentes</h2>
      <h3>Combien coûte un ERP sur-mesure pour une PME ?</h3>
      <p>Entre 8 000 et 20 000 € pour un ERP léger, livré par lots de deux ou trois modules.</p>
      <h3>Quand est-il préférable à Odoo ou Sage ?</h3>
      <p>
        Quand le cœur de métier ne rentre pas dans les modules standard, quand le spécifique sur le progiciel coûte déjà
        trop cher, ou quand on paie des licences pour des usages très partiels.
      </p>
      <h3>Peut-on garder sa comptabilité actuelle ?</h3>
      <p>Oui. L'ERP léger transmet les écritures à l'outil comptable par export ou par API.</p>
      <h3>Combien de temps dure le projet ?</h3>
      <p>Le premier lot est utilisable en quelques semaines ; l'ensemble se construit en 16 à 36 semaines, par lots.</p>
      <h2>À lire aussi</h2>
      <ul>
          <li><a href="/blog/propriete-code-source-reversibilite-application-web-sur-mesure">Propriété du code source et réversibilité</a></li>
          <li><a href="/migration/odoo-trop-personnalise">Alléger un Odoo trop personnalisé</a></li>
          <li><a href="/migration/dynamics-nav">Sortir d'un Dynamics NAV vieillissant</a></li>
          <li><a href="/migration/progress-openedge">Sortir d'une application Progress OpenEdge</a></li>
          <li><a href="/migration/oracle-forms">Migrer une application Oracle Forms</a></li>
          <li><a href="/migration/sage-100">Faire évoluer Sage 100</a></li>
          <li><a href="/migration/divalto">Faire évoluer Divalto</a></li>
          <li><a href="/migration/cegid">Faire évoluer Cegid</a></li>
          <li><a href="/migration/business-central-limite">Dépasser les limites de Business Central</a></li>
          <li><a href="/blog/erp-sur-mesure-sous-traitant-industriel-usinage">ERP pour sous-traitant industriel</a></li>
      </ul>
      <aside data-guides-migration className="not-prose my-8 p-5 rounded-2xl border border-border bg-muted/30">
        <p className="font-semibold mb-2">Pour aller plus loin</p>
        <ul className="list-disc pl-5 space-y-1 text-sm">
          <li><Link to="/migration/erp-trop-rigide">Compléter un ERP trop rigide sans le remplacer</Link></li>
          <li><Link to="/integrations/odoo">Intégrer Odoo</Link></li>
          <li><Link to="/integrations/business-central">Intégrer Business Central</Link></li>
          <li><Link to="/integrations/sage-100">Intégrer Sage 100</Link></li>
        </ul>
      </aside>
      <aside data-lire-aussi-lot5 className="not-prose my-8 p-5 rounded-2xl border border-border bg-muted/30">
        <p className="font-semibold mb-2">À lire aussi</p>
        <ul className="list-disc pl-5 space-y-1 text-sm">
          <li><Link to="/blog/application-web-suivi-production-atelier-sur-mesure">Application web de suivi de production sur-mesure</Link></li>
          <li><Link to="/blog/application-web-qualite-tracabilite-non-conformites-sur-mesure">Application web qualité et traçabilité sur-mesure</Link></li>
        </ul>
      </aside>
    </ArticleLayout>
  );
};

export default Article94;
