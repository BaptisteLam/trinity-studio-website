import { Link } from 'react-router-dom';
import ArticleLayout from '@/components/blog/ArticleLayout';
import heroImage from '@/assets/blog/article43-hero.jpg';

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Mon prestataire d'origine a fermé, est-ce un problème ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Non. L'audit initial permet de constater l'état du code et de définir la meilleure stratégie de modernisation, même sans documentation ni contact avec l'équipe d'origine." }
    },
    {
      "@type": "Question",
      "name": "Peut-on procéder à la refonte par étapes ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui, c'est même recommandé. Le Strangler Fig Pattern permet de migrer les modules un par un, en commençant par ceux à plus fort ROI, tout en maintenant l'application en production." }
    },
    {
      "@type": "Question",
      "name": "Combien de temps faut-il pour moderniser une application web legacy ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Un premier module fonctionnel est généralement livrable en quelques semaines. La refonte complète dépend du périmètre : de 3 mois pour une application simple à 12-18 mois pour une application métier complexe." }
    },
    {
      "@type": "Question",
      "name": "Quel est le budget d'une refonte d'application web legacy pour une PME ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Pour une PME, le renouvellement d'un outil vieillissant vers une solution moderne représente couramment un investissement de 30 000 à 40 000 €. La fourchette s'étend de 5 500 à 36 000 € pour les projets les plus simples, et au-delà selon la complexité." }
    }
  ]
};

const Article72 = () => {
  return (
    <ArticleLayout
      title="Refonte d'une application web legacy : moderniser votre application métier sans tout casser"
      description="Votre application métier est à bout de souffle ? Découvrez comment réussir la refonte de votre application legacy vers une stack moderne, sans interrompre votre activité. Budget, méthode et ROI pour PME et ETI en France, Suisse et Belgique."
      keywords="refonte application web legacy, moderniser application métier, migration stack moderne, dette technique PME, réécriture application web sur-mesure"
      readTime="16 min"
      date="Juin 2026"
      datePublished="2026-06-10"
      heroImage={heroImage}
      wordCount={2700}
      extraStructuredData={faqSchema}
    >
      <p>
        Si votre application métier repose sur une technologie en fin de vie (Visual Basic 6, vieilles versions de PHP ou Java, Flash)
        et qu'il devient un risque pour votre activité, la bonne réponse n'est presque jamais le « Big Bang » mais une
        modernisation progressive, pilotée par le ROI, pour un budget qui démarre souvent autour de <strong>30 000 €</strong> pour
        une PME. C'est le constat que nous faisons projet après projet chez Trinity Studio : une application web n'est pas éternelle, mais
        votre métier, lui, doit continuer de tourner.
      </p>
      <aside data-trinity-price className="not-prose my-8 p-5 rounded-2xl border border-primary/20 bg-primary/5">
        <p className="text-base text-foreground"><strong>Prix Trinity Studio :</strong> une application métier sur-mesure coûte <strong>5 000 à 10 000 €</strong>, livré en 8 à 16 semaines, code source compris. Les fourchettes de marché citées dans cet article (agences, ESN, éditeurs) sont plus élevées : nous travaillons par lots courts, plafonnés à 20 000 €.</p>
        <p className="text-base mt-2"><a href="/offres/application-metier" className="text-primary font-semibold">Voir l’offre et le planning</a> · <a href="/cout/application-metier" className="text-primary font-semibold">Simuler le prix</a> · <a href="/contact" className="text-primary font-semibold">Devis gratuit sous 24 h</a></p>
      </aside>
      <p>
        <a href="/contact"><strong>→ Demandez un audit gratuit de votre application métier — réponse sous 48h</strong></a>
      </p>

      <h2>Qu'est-ce qu'une application « legacy » et pourquoi devient-elle un risque ?</h2>
      <p>
        Une application legacy (ou « application héritée ») est une application web développée il y a 8, 10 ou 15 ans, qui reste critique
        pour l'entreprise — il contient toute votre intelligence business — mais qui présente aujourd'hui des limites techniques,
        ergonomiques et organisationnelles.
      </p>
      <p>Le danger est triple :</p>
      <ul>
        <li><strong>La sécurité</strong> : une technologie non maintenue accumule des failles non corrigées.</li>
        <li><strong>La dépendance humaine</strong> : souvent, un seul développeur sait encore faire tourner l'outil — son départ devient un risque stratégique majeur.</li>
        <li><strong>Le coût caché de l'inaction</strong> : saisies manuelles, erreurs de données, opportunités manquées. Rester otage d'une technologie du passé n'est pas une économie, c'est une dette.</li>
      </ul>

      <h2>Faut-il tout réécrire ou moderniser par étapes ?</h2>
      <p>La plupart des conseils en ligne vous enferment dans un choix binaire : « on rase tout » (Big Bang) ou « on garde tout ». En réalité, en 2026, l'approche industrielle est plus nuancée. Plusieurs stratégies coexistent :</p>
      <ul>
        <li><strong>Encapsulation</strong> : conserver le cœur de l'application et l'exposer via des API modernes.</li>
        <li><strong>Replatforming</strong> : migrer vers une infrastructure cloud avec des changements mineurs.</li>
        <li><strong>Refactoring</strong> : restructurer le code existant sans changer son comportement.</li>
        <li><strong>Réécriture / ré-architecture</strong> : reconstruire avec une stack moderne (React, Node.js, TypeScript).</li>
      </ul>
      <p>
        La stratégie la plus utilisée pour limiter les risques est le <strong>Strangler Fig Pattern</strong> : on construit un
        nouveau socle technologique à côté de l'existant, on migre les modules un à un, et l'ancien système est « étranglé »
        progressivement. On évite le Big Bang et on garantit la continuité de service.
      </p>

      <h2>Comment diagnostiquer votre situation avant de vous engager ?</h2>
      <p>Trois critères orientent la décision :</p>
      <ol>
        <li><strong>L'obsolescence technologique</strong> : si le langage ou le framework n'est plus maintenu, la refonte devient fortement recommandée.</li>
        <li><strong>La structure de la base de données</strong> : si le code est vieux mais la base propre, on peut souvent sauver la donnée et ne reconstruire que l'application.</li>
        <li><strong>L'adéquation métier</strong> : si créer une facture demande 15 clics, la refonte est l'occasion de corriger aussi le fonctionnel.</li>
      </ol>
      <p>
        L'enjeu absolu reste votre patrimoine de données. Vous avez 15 ans d'historique client, de commandes et de
        nomenclatures : la migration de données est un projet dans le projet (nettoyage des doublons, restructuration,
        archivage), à valider avant toute bascule en production.
      </p>

      <h2>Combien coûte une refonte d'application métier en 2026 ?</h2>
      <p>Les fourchettes observées sur le marché :</p>
      <ul>
        <li><strong>PME / périmètre limité</strong> : 5 500 € à 36 000 € pour le renouvellement d'un outil vieillissant.</li>
        <li><strong>Application métier complète</strong> : 30 000 € à 80 000 € selon la complexité et les intégrations.</li>
        <li><strong>Suisse</strong> : entre 45 000 et 90 000 CHF pour une application métier, selon le taux horaire des agences (120 à 200 CHF).</li>
        <li><strong>Belgique</strong> : les Chèques-Entreprises wallons peuvent cofinancer une partie significative du projet.</li>
      </ul>
      <p>
        Le bon calcul n'est pas le prix de la refonte mais le <strong>coût total sur 3 à 5 ans</strong>, comparé au coût actuel
        de l'inaction (temps perdu, erreurs, friction).
      </p>

      <h2>Les étapes d'un projet de modernisation réussi</h2>
      <ol>
        <li><strong>Audit de l'existant</strong> : état du code, dépendances, dette technique, cartographie des processus métier.</li>
        <li><strong>Définir la stratégie</strong> : encapsulation, refactoring ou réécriture — selon l'audit et le ROI attendu.</li>
        <li><strong>Sécuriser la migration des données</strong> : nettoyage, restructuration, tests de cohérence.</li>
        <li><strong>Développer en parallèle</strong> : le nouveau système coexiste avec l'ancien pendant toute la transition.</li>
        <li><strong>Former et basculer</strong> : formation des équipes, puis bascule progressive.</li>
      </ol>
      <p>
        <a href="/contact"><strong>→ Parlons de votre application web legacy — diagnostic gratuit, devis chiffré sous 48h</strong></a>
      </p>

      <h2>Pourquoi confier votre refonte à Trinity Studio ?</h2>
      <p>
        Reprendre un projet développé par une autre agence (parfois disparue) fait partie de notre quotidien. Notre méthode :
        un audit initial de l'existant, une cartographie des processus métier, puis une feuille de route progressive qui
        sécurise vos données et garantit la continuité de service. Vous êtes propriétaire du code livré, documenté et testé.
        Nous intervenons en France, en Suisse et en Belgique.
      </p>
      <aside data-guides-migration className="not-prose my-8 p-5 rounded-2xl border border-border bg-muted/30">
        <p className="font-semibold mb-2">Guides de migration par situation</p>
        <ul className="list-disc pl-5 space-y-1 text-sm">
          <li><Link to="/migration/windev">Migrer une application WinDev</Link></li>
          <li><Link to="/migration/microsoft-access">Remplacer une base Access</Link></li>
          <li><Link to="/migration/application-maison-obsolete">Reconstruire un outil maison obsolète</Link></li>
          <li><Link to="/migration">Toutes les migrations</Link></li>
          <li><Link to="/migration/filemaker">Migrer une application FileMaker</Link></li>
          <li><Link to="/migration/lotus-notes">Sortir de Lotus Notes</Link></li>
        </ul>
      </aside>
      <h2>À lire aussi</h2>
      <ul>
          <li><a href="/migration/application-php-maison">Moderniser une application PHP maison ancienne</a></li>
          <li><a href="/migration/application-delphi">Moderniser une application Delphi</a></li>
          <li><a href="/migration/visual-foxpro">Migrer une application Visual FoxPro</a></li>
          <li><a href="/migration/dynamics-nav">Sortir d'un Dynamics NAV vieillissant</a></li>
          <li><a href="/migration/progress-openedge">Sortir d'une application Progress OpenEdge</a></li>
          <li><a href="/migration/oracle-forms">Migrer une application Oracle Forms</a></li>
          <li><a href="/migration/dossiers-partages">Remplacer des dossiers partagés</a></li>
          <li><a href="/migration/application-cobol">Moderniser une application Cobol</a></li>
      </ul>
    </ArticleLayout>
  );
};

export default Article72;
