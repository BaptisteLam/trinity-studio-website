import { Link } from 'react-router-dom';
import ArticleLayout from '@/components/blog/ArticleLayout';
import { ArticleCta } from '@/components/blog/ArticleCta';
import heroImage from '@/assets/blog/article2-hero.jpg';

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Peut-on faire développer une application web sur-mesure pour moins de 10 000 € ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui, à condition de cadrer un premier lot resserré : une application métier qui remplace un fichier Excel partagé, un micro-CRM, un outil de facturation, un tableau de bord ou une automatisation entre deux outils. Chez Trinity Studio, ces projets se situent entre 5 000 et 10 000 €, livrés en 4 à 12 semaines, code source compris." }
    },
    {
      "@type": "Question",
      "name": "Qu'est-ce qui fait dépasser 10 000 € à une application web sur-mesure ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Trois facteurs principalement : le nombre d'intégrations avec d'autres outils (comptez 1 200 à 2 500 € par connecteur), le nombre de profils d'utilisateurs aux droits différents, et les exigences de conformité (données de santé, archivage légal). Un cadrage sérieux identifie ces points avant le devis." }
    },
    {
      "@type": "Question",
      "name": "Une application web à moins de 10 000 € est-elle de moins bonne qualité ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Non, il est plus petit, pas moins bien construit. Le budget réduit vient d'un périmètre volontairement limité aux fonctions utilisées chaque semaine, pas d'un code bâclé. L'application web est conçue pour accueillir de nouveaux modules ensuite, financés au rythme des besoins." }
    },
    {
      "@type": "Question",
      "name": "Faut-il payer un abonnement après la livraison ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Il n'y a aucune licence par utilisateur. Restent l'hébergement (souvent 30 à 150 € par mois pour ce type d'outil) et, si vous le souhaitez, un contrat de maintenance. Vous êtes propriétaire du code et pouvez le confier à une autre équipe." }
    }
  ]
};

const Article92 = () => {
  return (
    <ArticleLayout
      title="Application web sur-mesure à moins de 10 000 € : ce que vous pouvez vraiment obtenir en 2026"
      description="Application métier, micro-CRM, facturation, tableau de bord : ce qu'un budget de 5 000 à 10 000 € permet de développer sur-mesure, ce qui fait grimper la facture et comment cadrer le premier lot."
      keywords="application web sur mesure pas cher, application web sur mesure moins de 10000 euros, application métier prix, développement sur mesure petit budget, application web sur mesure PME prix"
      readTime="13 min"
      date="Octobre 2026"
      datePublished="2026-10-07"
      heroImage={heroImage}
      wordCount={2300}
      extraStructuredData={faqSchema}
    >
      <p>
        « Le sur-mesure, c'est pour les grands comptes. » C'est la phrase qu'on entend le plus souvent chez les dirigeants
        de PME, et elle repose sur des devis réels : 40 000, 60 000, parfois 100 000 € pour un outil interne. Pourtant, une
        grande partie des besoins des petites entreprises tient dans un <strong>budget de 5 000 à 10 000 €</strong>, à
        condition de changer la façon dont le projet est découpé. Cet article détaille ce que ce budget permet d'obtenir,
        ce qui le fait exploser, et la méthode pour rester dedans.
      </p>

      <h2>Pourquoi les devis d'application web sur-mesure sont si élevés</h2>
      <p>
        Un devis de 50 000 € n'est pas forcément abusif. Il reflète souvent un <strong>projet conçu d'un bloc</strong> :
        toutes les fonctions imaginées en réunion, tous les profils d'utilisateurs, toutes les intégrations, livrés en une
        fois après six mois. Ce format cumule trois coûts cachés :
      </p>
      <ul>
        <li>
          <strong>Les fonctions qui ne serviront jamais.</strong> Dans la plupart des projets internes, une petite partie
          des écrans concentre l'essentiel de l'usage quotidien. Le reste a été demandé « au cas où ».
        </li>
        <li>
          <strong>Le risque, facturé d'avance.</strong> Plus le périmètre est flou, plus le prestataire ajoute une marge de
          sécurité. Sur un forfait de six mois, elle peut représenter un quart du prix.
        </li>
        <li>
          <strong>La coordination.</strong> Un gros projet mobilise chef de projet, architecte, plusieurs développeurs,
          comités de pilotage. Ces heures ne produisent pas de code.
        </li>
      </ul>
      <p>
        La réponse n'est pas de rogner sur la qualité, mais de <strong>livrer par lots courts</strong> : un premier lot qui
        résout le problème le plus coûteux, mis en production en quelques semaines, puis des modules ajoutés quand le besoin
        est prouvé. C'est le principe de nos <Link to="/offres">offres au forfait</Link>, toutes plafonnées à 20 000 €.
      </p>

      <h2>Ce qu'on peut développer pour moins de 10 000 €</h2>
      <p>
        Voici les projets qui tiennent le plus souvent dans ce budget. Les fourchettes viennent de notre modèle de chiffrage,
        publié en détail sur les <Link to="/cout">pages de prix</Link> ; elles valent pour un périmètre type, avant cadrage.
      </p>
      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-muted/50">
              <th className="border border-border p-3 text-left">Projet</th>
              <th className="border border-border p-3 text-left">Budget</th>
              <th className="border border-border p-3 text-left">Délai</th>
              <th className="border border-border p-3 text-left">Remplace typiquement</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-3"><Link to="/offres/micro-crm-sur-mesure">Micro-CRM</Link></td><td className="border border-border p-3">5 000 – 8 000 €</td><td className="border border-border p-3">4 à 8 semaines</td><td className="border border-border p-3">Un tableur de prospects, des relances notées sur papier</td></tr>
            <tr><td className="border border-border p-3"><Link to="/offres/application-metier">Application métier</Link></td><td className="border border-border p-3">5 000 – 10 000 €</td><td className="border border-border p-3">8 à 16 semaines</td><td className="border border-border p-3">Un fichier Excel partagé devenu ingérable</td></tr>
            <tr><td className="border border-border p-3"><Link to="/offres/application-facturation">Application web de facturation</Link></td><td className="border border-border p-3">5 000 – 10 000 €</td><td className="border border-border p-3">6 à 12 semaines</td><td className="border border-border p-3">Des factures faites à la main dans un traitement de texte</td></tr>
            <tr><td className="border border-border p-3"><Link to="/offres/dashboard-bi">Tableau de bord</Link></td><td className="border border-border p-3">5 000 – 12 000 €</td><td className="border border-border p-3">6 à 12 semaines</td><td className="border border-border p-3">Des exports consolidés chaque lundi matin</td></tr>
            <tr><td className="border border-border p-3"><Link to="/offres/outil-automatisation-metier">Automatisation de processus</Link></td><td className="border border-border p-3">5 000 – 12 000 €</td><td className="border border-border p-3">5 à 12 semaines</td><td className="border border-border p-3">Des ressaisies entre deux outils</td></tr>
            <tr><td className="border border-border p-3"><Link to="/offres/chatbot-ia-entreprise">Assistant IA interne</Link></td><td className="border border-border p-3">5 000 – 12 000 €</td><td className="border border-border p-3">4 à 12 semaines</td><td className="border border-border p-3">Les mêmes questions posées dix fois par jour au support</td></tr>
            <tr><td className="border border-border p-3"><Link to="/offres/saas-startup">MVP de SaaS</Link></td><td className="border border-border p-3">5 000 – 15 000 €</td><td className="border border-border p-3">6 à 12 semaines</td><td className="border border-border p-3">Une idée validée qu'il faut mettre devant de vrais clients</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        La liste complète des solutions par palier est sur la page{' '}
        <Link to="/offres/moins-de-10000-euros">applications web sur-mesure à moins de 10 000 €</Link>. Pour un budget un peu
        plus large, voir aussi les paliers <Link to="/offres/de-10000-a-15000-euros">de 10 000 à 15 000 €</Link> et{' '}
        <Link to="/offres/de-15000-a-20000-euros">de 15 000 à 20 000 €</Link>.
      </p>

      <h3>Exemple type : remplacer un fichier Excel de suivi des commandes</h3>
      <p>
        Prenons une PME de distribution de 30 personnes. Les commandes clients sont suivies dans un fichier partagé :
        trois personnes le modifient en même temps, les versions se contredisent, et personne ne sait quelle commande est
        bloquée. Le premier lot d'une <Link to="/solutions/application-metier">application métier</Link> couvrirait :
      </p>
      <ul>
        <li>une base de données des commandes avec statuts (reçue, en préparation, expédiée, facturée) ;</li>
        <li>des écrans de saisie et de recherche adaptés aux trois profils (commercial, logistique, comptabilité) ;</li>
        <li>une vue « commandes en retard » qui remplace le tour de table du lundi ;</li>
        <li>un import de l'historique Excel pour ne rien perdre ;</li>
        <li>un export comptable au format attendu par le cabinet.</li>
      </ul>
      <p>
        Ce périmètre se chiffre dans le bas de la fourchette. La connexion à l'ERP ou au site e-commerce viendra dans un
        deuxième lot, si le premier a prouvé sa valeur. C'est exactement la démarche décrite dans notre guide{' '}
        <Link to="/blog/remplacer-excel-application-web-sur-mesure">remplacer Excel par une application web</Link>.
      </p>

      <ArticleCta
        title="Votre besoin tient-il dans 10 000 € ?"
        text="Décrivez-le en quelques lignes : nous vous répondons sous 24 h avec un périmètre de premier lot et une fourchette de prix, gratuitement."
        offerHref="/offres/moins-de-10000-euros"
        offerLabel="Voir les offres à moins de 10 000 €"
      />

      <h2>Les 5 facteurs qui font dépasser le budget</h2>
      <p>
        Un projet ne dérape pas par hasard. Ces cinq paramètres expliquent l'essentiel des écarts entre deux devis pour un
        même besoin apparent.
      </p>
      <ol>
        <li>
          <strong>Les intégrations.</strong> Chaque connexion avec un autre outil (ERP, comptabilité, CRM existant,
          messagerie) ajoute 1 200 à 2 500 € selon la qualité de son API. Deux intégrations, c'est déjà 3 000 à 5 000 €.
          Notre article sur les <Link to="/blog/integration-erp-connecteurs-api-interoperabilite-si">connecteurs et
          l'interopérabilité</Link> explique comment les estimer, et le <Link to="/glossaire/api">glossaire</Link> rappelle
          ce qu'est une <Link to="/glossaire/api-rest">API REST</Link> ou un <Link to="/glossaire/webhook">webhook</Link>.
        </li>
        <li>
          <strong>Le nombre de profils.</strong> Un outil utilisé par un seul service est simple. Dès qu'il faut des droits
          différents pour les commerciaux, les managers, les clients externes et les administrateurs, chaque écran se
          démultiplie.
        </li>
        <li>
          <strong>L'authentification.</strong> Un identifiant et un mot de passe suffisent souvent. Une connexion via le
          compte Microsoft ou Google de l'entreprise (<Link to="/glossaire/sso">SSO</Link>) est utile au-delà d'une
          trentaine d'utilisateurs, mais elle a un coût.
        </li>
        <li>
          <strong>La conformité.</strong> Données de santé (hébergement <Link to="/glossaire/hebergement-hds">HDS</Link>),
          archivage à valeur probante, traçabilité réglementaire : ces exigences sont légitimes mais pèsent sur le budget.
          Mieux vaut les connaître dès le cadrage.
        </li>
        <li>
          <strong>La reprise de données.</strong> Importer un historique propre prend une journée. Importer dix ans de
          fichiers incohérents, avec doublons et formats variables, peut en prendre dix.
        </li>
      </ol>

      <h2>La méthode pour rester sous 10 000 €</h2>
      <h3>1. Partir du coût du problème, pas de la liste de fonctions</h3>
      <p>
        Avant de parler écrans, chiffrez ce que le problème coûte aujourd'hui. Si trois personnes passent chacune deux
        heures par semaine à ressaisir des commandes, cela représente plus de 300 heures par an. À 35 € de l'heure chargée,
        c'est environ 11 000 € par an. Un outil à 8 000 € qui supprime cette ressaisie est rentabilisé en moins d'un an.
        Ce calcul oriente le périmètre : on développe d'abord ce qui supprime ces heures.
      </p>
      <h3>2. Écrire un cahier des charges court</h3>
      <p>
        Inutile de produire cinquante pages. Un bon cahier des charges de premier lot tient en quelques pages : contexte,
        utilisateurs, cinq à dix fonctions prioritaires, données à reprendre, contraintes. Nos{' '}
        <Link to="/cahier-des-charges">modèles de cahier des charges</Link> par solution (par exemple pour une{' '}
        <Link to="/cahier-des-charges/application-metier">application métier</Link> ou un{' '}
        <Link to="/cahier-des-charges/crm-b2b-sur-mesure">CRM</Link>) génèrent ce document en cochant des cases.
      </p>
      <h3>3. Exiger un forfait par lot, pas une régie</h3>
      <p>
        Un forfait par lot fixe le prix et le périmètre. La régie (paiement au temps passé) se justifie pour un projet très
        exploratoire, rarement pour un premier outil interne. Demandez aussi ce qui est inclus : code source, documentation,
        hébergement, période de garantie. Notre article sur le{' '}
        <Link to="/blog/tma-cout-total-possession-application-sur-mesure">coût total de possession</Link> détaille les
        frais à prévoir après la livraison.
      </p>
      <h3>4. Vérifier qu'un SaaS ne fait pas déjà le travail</h3>
      <p>
        Le sur-mesure n'est pas toujours la bonne réponse. Si un outil du marché couvre 90 % de votre besoin pour
        quelques dizaines d'euros par mois, prenez-le. Le sur-mesure devient rentable quand votre processus est spécifique,
        quand vous payez des licences pour beaucoup d'utilisateurs, ou quand vous empilez trois outils qui ne se parlent
        pas. Le comparatif <Link to="/blog/application-metier-sur-mesure-vs-saas">application métier sur-mesure ou
        SaaS</Link> donne les critères, et notre page <Link to="/blog/no-code-vs-developpement-sur-mesure-quand-basculer">no-code
        ou sur-mesure</Link> traite le cas des outils comme Airtable ou Bubble.
      </p>

      <h2>Ce que comprend un projet à moins de 10 000 € chez Trinity Studio</h2>
      <ul>
        <li><strong>Un cadrage gratuit</strong> d'une à deux heures pour délimiter le premier lot.</li>
        <li><strong>Un prix ferme</strong> par lot, sans dépassement facturé si le périmètre ne change pas.</li>
        <li><strong>Une démonstration chaque semaine</strong> sur un environnement de test.</li>
        <li><strong>Le code source</strong> et la documentation, livrés à la fin du projet : vous en êtes propriétaire.</li>
        <li><strong>L'hébergement en France</strong>, sans licence par utilisateur.</li>
      </ul>
      <p>
        Pour estimer votre cas, les pages de prix proposent un simulateur par solution, par exemple pour une{' '}
        <Link to="/cout/application-metier">application métier</Link>, un{' '}
        <Link to="/cout/micro-crm-sur-mesure">micro-CRM</Link> ou une{' '}
        <Link to="/cout/application-facturation">application web de facturation</Link>. Vous pouvez aussi lire nos articles sur le{' '}
        <Link to="/blog/prix-crm-sur-mesure-pme-2026">prix d'un CRM sur-mesure</Link> et sur l'
        <Link to="/blog/erp-sur-mesure-pme-prix-quand-odoo-ne-suffit-plus">ERP sur-mesure pour PME</Link>, ainsi que
        nos guides sur les <Link to="/blog/agents-ia-pme-cas-usage-rentables">agents IA rentables en PME</Link> et la{' '}
        <Link to="/blog/plateforme-reservation-sur-mesure-prise-rendez-vous">plateforme de réservation sur-mesure</Link>.
      </p>

      <ArticleCta
        title="Obtenez le périmètre et le prix de votre premier lot"
        text="Un cadrage gratuit, un forfait ferme, le code source livré. Réponse sous 24 h."
        offerHref="/offres"
        offerLabel="Toutes les offres"
      />

      <h2>Questions fréquentes</h2>
      <h3>Peut-on faire développer une application web sur-mesure pour moins de 10 000 € ?</h3>
      <p>
        Oui, pour un premier lot resserré : application métier, micro-CRM, facturation, tableau de bord ou automatisation.
        Comptez 5 000 à 10 000 €, livrés en 4 à 12 semaines, code source compris.
      </p>
      <h3>Qu'est-ce qui fait dépasser 10 000 € ?</h3>
      <p>
        Surtout les intégrations (1 200 à 2 500 € chacune), le nombre de profils aux droits différents et les exigences de
        conformité. Un cadrage sérieux les identifie avant le devis.
      </p>
      <h3>Une application web à moins de 10 000 € est-elle de moins bonne qualité ?</h3>
      <p>
        Il est plus petit, pas moins bien construit. Elle est conçu pour accueillir de nouveaux modules, financés au rythme
        des besoins.
      </p>
      <h3>Faut-il payer un abonnement après la livraison ?</h3>
      <p>
        Pas de licence par utilisateur. Restent l'hébergement, souvent 30 à 150 € par mois, et une maintenance optionnelle.
      </p>
      <h2>À lire aussi</h2>
      <ul>
          <li><a href="/blog/devis-developpement-application-web-lire-comparer">Devis de développement d'applications web : le lire et le comparer</a></li>
          <li><a href="/blog/propriete-code-source-reversibilite-application-web-sur-mesure">Propriété du code source et réversibilité</a></li>
      </ul>
      <aside data-lire-aussi-lot5 className="not-prose my-8 p-5 rounded-2xl border border-border bg-muted/30">
        <p className="font-semibold mb-2">À lire aussi</p>
        <ul className="list-disc pl-5 space-y-1 text-sm">
          <li><Link to="/blog/cahier-des-charges-application-web-sur-mesure-modele">Le cahier des charges d'un premier lot</Link></li>
        </ul>
      </aside>
    </ArticleLayout>
  );
};

export default Article92;
