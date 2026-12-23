import { Link } from 'react-router-dom';
import ArticleLayout from '@/components/blog/ArticleLayout';
import { ArticleCta } from '@/components/blog/ArticleCta';
import heroImage from '@/assets/blog/article56-hero.jpg';

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Qui est propriétaire du code d'une application web développée par un prestataire ?",
      "acceptedAnswer": { "@type": "Answer", "text": "En droit français, les droits d'auteur sur une application web développée par un prestataire extérieur restent à ce prestataire, sauf cession écrite. Contrairement au cas d'un salarié, payer la facture ne suffit pas : le contrat doit prévoir une cession des droits qui précise les droits cédés, leur étendue, leur destination, le territoire et la durée." }
    },
    {
      "@type": "Question",
      "name": "Qu'est-ce que la réversibilité d'une application web ?",
      "acceptedAnswer": { "@type": "Answer", "text": "C'est la capacité de reprendre l'application web et ses données pour le confier à une autre équipe ou un autre hébergeur sans repartir de zéro. Elle suppose l'accès au code source et à son historique, une documentation technique, des technologies répandues et des données exportables dans un format standard." }
    },
    {
      "@type": "Question",
      "name": "Le code source est-il livré avec une application web sur-mesure Trinity Studio ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. Le code source, son historique, la documentation et les accès sont livrés, avec la cession des droits prévue au contrat. L'entreprise peut faire évoluer son application web avec une autre équipe." }
    }
  ]
};

const Article104 = () => {
  return (
    <ArticleLayout
      title="Propriété du code source et réversibilité : ce que votre contrat d'application web sur-mesure doit prévoir"
      description="Qui possède le code d'une application web sur-mesure ? Cession des droits, livraison du code, documentation, dépôt, technologies et données : la checklist pour ne jamais dépendre de votre prestataire."
      keywords="propriété code source application web sur mesure, cession droits application web, réversibilité application web, contrat développement d'applications web, dépendance prestataire, livraison code source"
      readTime="11 min"
      date="Octobre 2026"
      datePublished="2026-10-07"
      heroImage={heroImage}
      wordCount={1800}
      extraStructuredData={faqSchema}
    >
      <p>
        Vous avez payé votre application web sur-mesure. Vous pensez donc en être propriétaire. Juridiquement, ce n'est pas
        automatique, et c'est l'une des surprises les plus coûteuses pour une PME qui veut changer de prestataire. Cet
        article explique les règles, la checklist contractuelle et les choix techniques qui garantissent que votre outil
        vous appartient vraiment. Cet article est une information générale, pas un conseil juridique : faites relire votre
        contrat par un avocat.
      </p>

      <h2>Ce que dit le droit</h2>
      <p>
        En France, une application web est protégée par le droit d'auteur. Quand elle est écrite par un salarié dans le cadre de ses
        fonctions, les droits patrimoniaux reviennent à l'employeur. Quand il est écrit par un <strong>prestataire
        extérieur</strong>, ils restent au prestataire, sauf <strong>cession écrite</strong>. Et cette cession doit être
        précise : chaque droit cédé (reproduction, modification, adaptation, distribution) doit être mentionné, avec son
        étendue, sa destination, le territoire et la durée. Une phrase vague du type « le client est propriétaire des
        livrables » peut ne pas suffire.
      </p>

      <h2>La checklist contractuelle</h2>
      <ol>
        <li><strong>Une clause de cession des droits</strong> détaillée, effective au paiement de chaque lot.</li>
        <li><strong>La livraison du code source</strong> et de son historique (le dépôt complet, pas une archive figée).</li>
        <li><strong>La documentation</strong> : installation, architecture, modèle de données.</li>
        <li><strong>Les accès</strong> : hébergement, noms de domaine, services tiers, ouverts au nom de votre entreprise.</li>
        <li><strong>La liste des composants tiers</strong> et de leurs licences, pour éviter une dépendance cachée.</li>
        <li><strong>Une clause de réversibilité</strong> : assistance à la reprise par un autre prestataire, à un tarif fixé.</li>
        <li><strong>L'export des données</strong> dans un format standard, à tout moment.</li>
      </ol>
      <p>
        Pour une application web critique que le prestataire continue d'héberger, un dépôt du code auprès d'un tiers de confiance
        (séquestre) peut compléter le dispositif. Nos conseils pour lire un devis sont dans{' '}
        <Link to="/blog/devis-developpement-application-web-lire-comparer">devis de développement d'applications web : le lire et le
        comparer</Link>.
      </p>

      <ArticleCta
        title="Votre application web, votre code"
        text="Chez Trinity Studio, le code source, la documentation et les accès sont livrés, avec la cession des droits au contrat."
        offerHref="/offres"
        offerLabel="Voir les offres"
      />

      <h2>La réversibilité se prépare aussi techniquement</h2>
      <p>
        Avoir le code ne suffit pas si personne d'autre ne sait le reprendre. Les choix qui facilitent la reprise :
      </p>
      <ul>
        <li><strong>Des technologies répandues</strong>, pour lesquelles il est facile de trouver des développeurs (voir nos pages <Link to="/expertise">expertises</Link>).</li>
        <li><strong>Une base de données standard</strong>, de préférence une <Link to="/glossaire/base-de-donnees-relationnelle">base relationnelle</Link> documentée.</li>
        <li><strong>Un déploiement automatisé</strong> (<Link to="/glossaire/ci-cd">CI/CD</Link>), décrit dans le dépôt.</li>
        <li><strong>Des tests automatisés</strong>, qui permettent à une nouvelle équipe de modifier sans casser.</li>
        <li><strong>Un hébergement portable</strong>, par exemple en <Link to="/glossaire/conteneur-docker">conteneurs</Link>, déplaçable d'un fournisseur à l'autre.</li>
      </ul>

      <h2>Le piège des plateformes propriétaires</h2>
      <p>
        Un outil construit sur une plateforme no-code ou un progiciel fortement personnalisé pose la même question sous
        une autre forme : vous possédez votre paramétrage, pas la plateforme. Si l'éditeur change ses prix ou ses
        conditions, vous suivez. C'est un critère à intégrer dans le choix, détaillé dans{' '}
        <Link to="/blog/no-code-vs-developpement-sur-mesure-quand-basculer">no-code ou sur-mesure</Link> et dans{' '}
        <Link to="/blog/developpement-odoo-sur-mesure-vs-configuration">développement Odoo ou configuration</Link>.
      </p>

      <h2>Et après la livraison ?</h2>
      <p>
        La propriété n'empêche pas de confier la maintenance au prestataire d'origine ; elle vous laisse simplement le
        choix. Comptez en général 15 à 20 % du coût de développement par an pour la maintenance et les petites
        évolutions, comme l'explique l'article sur le{' '}
        <Link to="/blog/tma-cout-total-possession-application-sur-mesure">coût total de possession</Link>. Pour reprendre
        un ancien outil dont vous n'avez pas le code, voir{' '}
        <Link to="/blog/refonte-application-web-legacy-modernisation-application-metier">modernisation d'une application web
        existante</Link>.
      </p>

      <ArticleCta
        title="Un projet sans dépendance"
        text="Technologies standard, code livré, hébergement en France, données exportables. Devis gratuit sous 24 h."
        offerHref="/cout"
        offerLabel="Voir les prix"
      />

      <h2>Questions fréquentes</h2>
      <h3>Qui est propriétaire du code d'une application web faite par un prestataire ?</h3>
      <p>Le prestataire, sauf cession écrite et détaillée des droits dans le contrat.</p>
      <h3>Qu'est-ce que la réversibilité ?</h3>
      <p>La capacité de reprendre application web et données avec une autre équipe sans repartir de zéro.</p>
      <h3>Le code est-il livré chez Trinity Studio ?</h3>
      <p>Oui : code, historique, documentation et accès, avec la cession des droits au contrat.</p>
    </ArticleLayout>
  );
};

export default Article104;
