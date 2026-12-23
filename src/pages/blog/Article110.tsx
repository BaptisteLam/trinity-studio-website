import { Link } from 'react-router-dom';
import ArticleLayout from '@/components/blog/ArticleLayout';
import { ArticleCta } from '@/components/blog/ArticleCta';
import heroImage from '@/assets/blog/article6-hero.jpg';

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Freelance ou agence pour développer une application web sur-mesure ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Un freelance convient à un projet court et bien cadré, quand vous pouvez piloter vous-même et accepter qu'une seule personne porte le projet. Une agence ou un studio convient quand l'application web devient critique : continuité en cas d'absence, relecture du code, design, hébergement, maintenance et engagement contractuel sur un prix ferme." }
    },
    {
      "@type": "Question",
      "name": "Un freelance coûte-t-il moins cher qu'une agence ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Son prix de journée est souvent plus bas, mais le coût total dépend du temps de pilotage que vous y consacrez, des compétences à compléter (design, hébergement, tests) et du risque d'interruption. Un studio qui travaille en lots courts à prix ferme peut afficher un coût total comparable, avec moins de risque." }
    },
    {
      "@type": "Question",
      "name": "Que vérifier avant de choisir un prestataire ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Des projets comparables en production, la cession des droits et la livraison du code, les technologies utilisées, la garantie après livraison, l'hébergement, la maintenance, et qui reprend le projet si la personne principale n'est plus disponible." }
    }
  ]
};

const Article110 = () => {
  return (
    <ArticleLayout
      title="Freelance, agence ou studio : qui choisir pour développer votre application web sur-mesure ?"
      description="Comparatif honnête pour une PME : coût réel, continuité, compétences, risques et contrat. Les questions à poser avant de signer, et quand chaque option est la bonne."
      keywords="freelance ou agence développement, développeur freelance application web sur mesure, agence développement d'applications web PME, choisir prestataire développement, studio développement d'applications web"
      readTime="11 min"
      date="Octobre 2026"
      datePublished="2026-10-07"
      heroImage={heroImage}
      wordCount={1750}
      extraStructuredData={faqSchema}
    >
      <p>
        Pour développer un outil interne, une PME a trois options : un développeur freelance, une agence, ou un studio
        spécialisé qui travaille en petits lots. Aucune n'est meilleure dans l'absolu. Le bon choix dépend de la
        criticité de l'application web, de votre temps disponible pour piloter, et de ce qui se passera après la livraison. Cet
        article compare les trois options sans langue de bois.
      </p>

      <h2>Le comparatif</h2>
      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-muted/50">
              <th className="border border-border p-3 text-left">Critère</th>
              <th className="border border-border p-3 text-left">Freelance</th>
              <th className="border border-border p-3 text-left">Grande agence</th>
              <th className="border border-border p-3 text-left">Studio en lots courts</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-3">Prix de journée</td><td className="border border-border p-3">Le plus bas</td><td className="border border-border p-3">Le plus élevé</td><td className="border border-border p-3">Intermédiaire</td></tr>
            <tr><td className="border border-border p-3">Mode de prix</td><td className="border border-border p-3">Souvent au temps passé</td><td className="border border-border p-3">Forfait sur un grand périmètre</td><td className="border border-border p-3">Prix ferme par lot</td></tr>
            <tr><td className="border border-border p-3">Pilotage demandé</td><td className="border border-border p-3">Important</td><td className="border border-border p-3">Faible</td><td className="border border-border p-3">Faible</td></tr>
            <tr><td className="border border-border p-3">Continuité</td><td className="border border-border p-3">Dépend d'une personne</td><td className="border border-border p-3">Assurée</td><td className="border border-border p-3">Assurée</td></tr>
            <tr><td className="border border-border p-3">Design, tests, hébergement</td><td className="border border-border p-3">À compléter</td><td className="border border-border p-3">Inclus</td><td className="border border-border p-3">Inclus</td></tr>
            <tr><td className="border border-border p-3">Taille de projet adaptée</td><td className="border border-border p-3">Petit, bien cadré</td><td className="border border-border p-3">Gros, plusieurs centaines de jours</td><td className="border border-border p-3">5 000 à 20 000 € par lot</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Les prix de journée par technologie et par région sont publiés sur nos pages{' '}
        <Link to="/tarifs-developpeur">tarifs des développeurs</Link>.
      </p>

      <h2>Quand le freelance est le bon choix</h2>
      <ul>
        <li>Un besoin court et bien délimité : un connecteur, un script d'automatisation, une petite évolution.</li>
        <li>Vous avez en interne quelqu'un pour piloter, tester et décider vite.</li>
        <li>L'outil n'est pas critique : son arrêt quelques jours ne bloque pas l'activité.</li>
      </ul>
      <p>
        Dans ce cas, exigez quand même la livraison du code, la documentation et des comptes d'hébergement à votre nom,
        comme expliqué dans <Link to="/blog/propriete-code-source-reversibilite-application-web-sur-mesure">propriété du code
        et réversibilité</Link>.
      </p>

      <h2>Quand une structure est préférable</h2>
      <ul>
        <li>L'application web porte un processus critique : commandes, facturation, interventions, production.</li>
        <li>Il faut plusieurs compétences : conception d'écrans, développement, intégrations, hébergement, sécurité.</li>
        <li>Vous voulez un prix ferme et une garantie, pas une facture au temps passé.</li>
        <li>Vous prévoyez des évolutions sur plusieurs années.</li>
      </ul>

      <ArticleCta
        title="Le sérieux d'un studio, le budget d'une PME"
        text="Trinity Studio livre des applications web sur-mesure de 5 000 à 20 000 € par lot, à prix ferme, code source livré, hébergé en France."
        offerHref="/offres"
        offerLabel="Voir les offres"
      />

      <h2>Les 8 questions à poser à tout prestataire</h2>
      <ol>
        <li>Pouvez-vous me montrer un projet comparable en production, et me mettre en contact avec le client ?</li>
        <li>Le prix est-il ferme ? Qu'est-ce qui le ferait évoluer ?</li>
        <li>Qui travaille sur le projet, et qui reprend si cette personne est absente ?</li>
        <li>Quand verrai-je une première version utilisable ?</li>
        <li>Le code, la documentation et les accès me sont-ils livrés, avec la cession des droits ?</li>
        <li>Quelles technologies, et pourquoi ? Sont-elles répandues ?</li>
        <li>Où sera hébergé l'application web, et combien cela coûtera-t-elle chaque mois ?</li>
        <li>Combien coûte la maintenance après la garantie ?</li>
      </ol>
      <p>
        Les réponses se comparent ensuite avec la grille de notre article{' '}
        <Link to="/blog/devis-developpement-application-web-lire-comparer">lire et comparer un devis</Link>. Pour un choix plus
        large incluant le site web, voir aussi <Link to="/blog/choisir-agence-developpement-web-sur-mesure">choisir son
        agence de développement</Link>.
      </p>

      <h2>Et le no-code ?</h2>
      <p>
        Pour tester une idée, un outil no-code monté en interne peut suffire. Il atteint ses limites dès que les volumes,
        les droits ou les intégrations se compliquent : notre article{' '}
        <Link to="/blog/no-code-vs-developpement-sur-mesure-quand-basculer">no-code ou sur-mesure</Link> donne les signaux,
        et nos guides pour <Link to="/migration/airtable">quitter Airtable</Link> ou{' '}
        <Link to="/migration/bubble">migrer une application Bubble</Link> décrivent la bascule.
      </p>

      <ArticleCta
        title="Comparez avec un devis transparent"
        text="Décrivez votre besoin en quelques lignes : vous recevez un devis détaillé par lot sous 24 h, sans engagement."
        offerHref="/cout"
        offerLabel="Voir les prix par solution"
      />

      <h2>Questions fréquentes</h2>
      <h3>Freelance ou agence ?</h3>
      <p>Freelance pour un besoin court et cadré que vous pilotez ; structure pour une application web critique, à prix ferme et maintenue dans la durée.</p>
      <h3>Un freelance coûte-t-il moins cher ?</h3>
      <p>Son prix de journée oui ; le coût total dépend du pilotage, des compétences à compléter et du risque d'interruption.</p>
      <h3>Que vérifier avant de choisir ?</h3>
      <p>Références en production, prix ferme, continuité, livraison du code, technologies, hébergement et maintenance.</p>
      <aside data-lire-aussi-lot5 className="not-prose my-8 p-5 rounded-2xl border border-border bg-muted/30">
        <p className="font-semibold mb-2">Guides de migration</p>
        <ul className="list-disc pl-5 space-y-1 text-sm">
          <li><Link to="/migration/notion">Sortir de Notion</Link></li>
          <li><Link to="/migration/monday">Quitter monday.com</Link></li>
        </ul>
      </aside>
      <h2>À lire aussi</h2>
      <ul>
          <li><a href="/migration/application-php-maison">Moderniser une application PHP maison ancienne</a></li>
      </ul>
    </ArticleLayout>
  );
};

export default Article110;
