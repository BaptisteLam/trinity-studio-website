import { Link } from 'react-router-dom';
import ArticleLayout from '@/components/blog/ArticleLayout';
import { ArticleCta } from '@/components/blog/ArticleCta';
import heroImage from '@/assets/blog/article62-hero.jpg';

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Que doit contenir le cahier des charges d'une application web sur-mesure ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Le contexte et l'objectif mesurable, les utilisateurs et leurs rôles, les processus actuels, la liste des fonctions classées par priorité, les données et leur volume, les outils à connecter, les contraintes (hébergement, sécurité, réglementation), le budget et le calendrier, et les critères de réception." }
    },
    {
      "@type": "Question",
      "name": "Quelle longueur pour un cahier des charges de PME ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Pour une application web de 5 000 à 20 000 €, cinq à quinze pages suffisent. Un document plus long n'est pas plus précis : ce qui compte, ce sont des exemples réels (fichiers, formulaires, cas difficiles) et des priorités claires." }
    },
    {
      "@type": "Question",
      "name": "Faut-il indiquer son budget dans le cahier des charges ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. Une fourchette de budget permet aux prestataires de proposer le bon périmètre pour un premier lot, au lieu de chiffrer un projet idéal hors de portée ou de deviner vos moyens." }
    }
  ]
};

const sections = [
  ['Contexte et objectif', "Qui vous êtes, ce qui ne fonctionne pas aujourd'hui, et le résultat attendu, chiffré si possible (heures gagnées, délai réduit, erreurs évitées)."],
  ['Utilisateurs et rôles', "Qui utilise l'outil, combien de personnes, sur quel appareil, et ce que chaque rôle peut voir ou modifier."],
  ['Processus actuel', "Le parcours réel d'une demande, d'une commande ou d'un dossier, étape par étape, avec les outils utilisés."],
  ['Fonctions par priorité', "Indispensable au premier lot, utile ensuite, confort. Cette colonne est la plus importante du document."],
  ['Données', "Les objets manipulés (clients, articles, interventions…), les volumes, et les fichiers existants à reprendre."],
  ['Outils à connecter', "Comptabilité, ERP, CRM, messagerie, signature, paiement : avec le nom exact de l'outil et ce qui doit circuler."],
  ['Contraintes', "Hébergement, sécurité, RGPD, réglementation sectorielle, accessibilité, fonctionnement hors ligne."],
  ['Budget et calendrier', "Une fourchette et une date souhaitée de mise en service, ainsi que les périodes à éviter."],
  ['Critères de réception', "Les cas concrets qui, s'ils fonctionnent, prouvent que l'application web faite ce qui était attendu."],
];

const Article108 = () => {
  return (
    <ArticleLayout
      title="Cahier des charges d'une application web sur-mesure : modèle gratuit et méthode en 9 rubriques"
      description="Rédiger le cahier des charges d'une application métier en une semaine : les 9 rubriques, les erreurs qui faussent les devis, un exemple de priorisation et des modèles par type d'application web."
      keywords="cahier des charges application web sur mesure, modèle cahier des charges application, cahier des charges application métier, rédiger cahier des charges application web, expression de besoin application web"
      readTime="12 min"
      date="Octobre 2026"
      datePublished="2026-10-07"
      heroImage={heroImage}
      wordCount={1900}
      extraStructuredData={faqSchema}
    >
      <p>
        Un bon cahier des charges ne fait pas cent pages. Il permet à un prestataire de comprendre votre besoin, de
        proposer un premier lot réaliste et de s'engager sur un prix. Pour une application web de 5 000 à 20 000 €, cinq à quinze
        pages suffisent, à condition de contenir les bonnes informations. Voici les neuf rubriques à remplir, les erreurs
        qui faussent les devis, et nos <Link to="/cahier-des-charges">modèles gratuits par type d'application web</Link>.
      </p>

      <h2>Les 9 rubriques d'un cahier des charges efficace</h2>
      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-muted/50">
              <th className="border border-border p-3 text-left">#</th>
              <th className="border border-border p-3 text-left">Rubrique</th>
              <th className="border border-border p-3 text-left">Ce qu'elle doit contenir</th>
            </tr>
          </thead>
          <tbody>
            {sections.map(([t, d], i) => (
              <tr key={t}><td className="border border-border p-3">{i + 1}</td><td className="border border-border p-3 font-medium">{t}</td><td className="border border-border p-3">{d}</td></tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>La rubrique qui change tout : les priorités</h2>
      <p>
        Un cahier des charges qui liste quarante fonctions au même niveau produit des devis incomparables et des projets
        trop longs. Classez chaque fonction :
      </p>
      <ul>
        <li><strong>Indispensable</strong> : sans elle, l'outil ne remplace pas l'existant. C'est le premier lot.</li>
        <li><strong>Utile</strong> : elle fait gagner du temps, mais peut attendre quelques semaines d'usage.</li>
        <li><strong>Confort</strong> : on la réévaluera une fois l'outil en main ; souvent, elle n'est plus demandée.</li>
      </ul>
      <p>
        Cette discipline permet de livrer un premier lot utile en quelques semaines, pour un budget maîtrisé : c'est la
        logique décrite dans <Link to="/blog/application-web-sur-mesure-moins-de-10000-euros">une application web sur-mesure à moins de
        10 000 €</Link>.
      </p>

      <ArticleCta
        title="Votre cahier des charges relu gratuitement"
        text="Envoyez-nous votre document, même incomplet : nous vous disons ce qui manque et vous envoyons un devis détaillé sous 24 h."
        offerHref="/cahier-des-charges"
        offerLabel="Voir les modèles"
      />

      <h2>Les 6 erreurs qui faussent les devis</h2>
      <ol>
        <li><strong>Décrire la solution au lieu du problème</strong> : « un bouton qui exporte en Excel » au lieu de « la direction veut suivre la marge par client chaque semaine ».</li>
        <li><strong>Oublier les cas difficiles</strong> : l'avoir partiel, le client avec deux adresses, la commande modifiée après validation. Ce sont eux qui coûtent.</li>
        <li><strong>Ne joindre aucun exemple</strong> : un vrai fichier, un vrai bon de commande, un vrai rapport valent dix paragraphes.</li>
        <li><strong>Taire les intégrations</strong> : chaque outil à connecter représente plusieurs jours ; voir nos pages <Link to="/integrations">intégrations par outil</Link>.</li>
        <li><strong>Sous-estimer la reprise de données</strong> : quinze ans d'historique dans un tableur ne s'importent pas en un clic ; voir nos guides <Link to="/migration">de migration</Link>.</li>
        <li><strong>Ne donner aucun budget</strong> : les prestataires chiffrent alors des projets très différents.</li>
      </ol>
      <p>
        Pour comparer ensuite les réponses ligne à ligne, utilisez la grille de notre article{' '}
        <Link to="/blog/devis-developpement-application-web-lire-comparer">lire et comparer un devis de développement</Link>.
      </p>

      <h2>Des modèles prêts à remplir</h2>
      <p>Chaque modèle reprend les rubriques ci-dessus avec les questions propres au type d'application web :</p>
      <ul>
        <li><Link to="/cahier-des-charges/application-metier">Application métier</Link> et <Link to="/cahier-des-charges/application-gestion-metier">application web de gestion métier</Link></li>
        <li><Link to="/cahier-des-charges/crm-b2b-sur-mesure">CRM B2B</Link> et <Link to="/cahier-des-charges/micro-crm-sur-mesure">micro-CRM</Link></li>
        <li><Link to="/cahier-des-charges/portail-client-b2b">Portail client B2B</Link> et <Link to="/cahier-des-charges/extranet-partenaires">extranet partenaires</Link></li>
        <li><Link to="/cahier-des-charges/application-mobile-metier">Application mobile métier</Link></li>
        <li><Link to="/cahier-des-charges/erp-sur-mesure">ERP</Link> et <Link to="/cahier-des-charges/application-logistique">application web logistique</Link></li>
        <li><Link to="/cahier-des-charges/plateforme-saas-abonnement">Plateforme SaaS par abonnement</Link></li>
      </ul>

      <h2>Et si vous n'avez pas le temps de l'écrire ?</h2>
      <p>
        C'est fréquent, et ce n'est pas bloquant. Un atelier de cadrage d'une demi-journée avec le prestataire, fichiers et
        exemples à l'appui, produit le même résultat. Chez Trinity Studio, ce cadrage aboutit à un document de quelques
        pages, un devis ferme par lot, et des <Link to="/offres">offres de 5 000 à 20 000 €</Link>. Les clauses à vérifier
        avant de signer sont dans <Link to="/blog/propriete-code-source-reversibilite-application-web-sur-mesure">propriété du
        code et réversibilité</Link>.
      </p>

      <ArticleCta
        title="Pas de cahier des charges ? Pas de problème"
        text="Un échange de 30 minutes et vos fichiers actuels suffisent pour un premier chiffrage. Devis gratuit sous 24 h."
        offerHref="/cout"
        offerLabel="Voir les prix par solution"
      />

      <h2>Questions fréquentes</h2>
      <h3>Que doit contenir le cahier des charges ?</h3>
      <p>Contexte, utilisateurs, processus, fonctions priorisées, données, intégrations, contraintes, budget, critères de réception.</p>
      <h3>Quelle longueur ?</h3>
      <p>Cinq à quinze pages pour une application web de 5 000 à 20 000 €, avec des exemples réels.</p>
      <h3>Faut-il indiquer son budget ?</h3>
      <p>Oui, une fourchette permet de proposer le bon premier lot.</p>
    </ArticleLayout>
  );
};

export default Article108;
