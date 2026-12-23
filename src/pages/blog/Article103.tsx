import { Link } from 'react-router-dom';
import ArticleLayout from '@/components/blog/ArticleLayout';
import { ArticleCta } from '@/components/blog/ArticleCta';
import heroImage from '@/assets/blog/article42-hero.jpg';

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Comment comparer deux devis de développement d'applications web ?",
      "acceptedAnswer": { "@type": "Answer", "text": "En ramenant les deux devis au même périmètre : liste des fonctions, nombre de jours par lot, intégrations, reprise de données, recette, hébergement, garantie et propriété du code. Un écart de prix important vient presque toujours d'une différence de périmètre ou d'une hypothèse non écrite." }
    },
    {
      "@type": "Question",
      "name": "Forfait ou régie : que choisir pour une application web sur-mesure ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Le forfait par lot convient quand le périmètre est cadré : le prix est fixé et le risque porté par le prestataire. La régie, payée au temps passé, convient à un produit très exploratoire. Pour un premier outil interne de PME, le forfait par lot court est généralement le plus sûr." }
    },
    {
      "@type": "Question",
      "name": "Quelles clauses vérifier dans un devis d'application web sur-mesure ?",
      "acceptedAnswer": { "@type": "Answer", "text": "La cession des droits sur le code source, la livraison du code et de la documentation, la durée de garantie après mise en production, le lieu d'hébergement des données, les modalités de changement de périmètre et le coût annuel de maintenance." }
    }
  ]
};

const Article103 = () => {
  return (
    <ArticleLayout
      title="Devis de développement d'applications web : comment le lire, le comparer et éviter les mauvaises surprises"
      description="Pourquoi deux devis d'application web sur-mesure varient du simple au triple, les 12 lignes à vérifier, forfait ou régie, clauses de propriété du code et grille de comparaison prête à l'emploi."
      keywords="devis développement d'applications web, comparer devis application web sur mesure, devis application métier, forfait ou régie développement, prix jour développeur, clauses contrat développement d'applications web"
      readTime="13 min"
      date="Octobre 2026"
      datePublished="2026-10-07"
      heroImage={heroImage}
      wordCount={2150}
      extraStructuredData={faqSchema}
    >
      <p>
        Vous avez demandé trois devis pour la même application. Vous recevez 8 000 €, 22 000 € et 45 000 €. Aucun n'est
        forcément malhonnête : ils ne décrivent simplement pas le même projet. Cet article vous apprend à lire un devis de
        développement d'applications web, à ramener plusieurs offres au même périmètre, et à repérer les clauses qui coûtent cher
        après la signature.
      </p>

      <h2>Pourquoi les écarts sont si importants</h2>
      <ul>
        <li><strong>Le périmètre réel</strong> : un prestataire a chiffré ce que vous avez écrit, un autre ce qu'il pense que vous voudrez.</li>
        <li><strong>La marge de risque</strong> : plus le besoin est flou, plus la provision pour imprévus est grosse.</li>
        <li><strong>Le prix de journée</strong>, qui varie selon la structure, la localisation et le niveau des profils.</li>
        <li><strong>Ce qui est inclus</strong> : recette, documentation, reprise de données, hébergement, garantie.</li>
        <li><strong>La méthode</strong> : un projet d'un bloc coûte plus cher qu'une succession de lots courts.</li>
      </ul>
      <p>
        Les prix de journée publiés par technologie et par région sont consultables sur nos pages{' '}
        <Link to="/tarifs-developpeur">tarifs des développeurs</Link>. Ils aident à vérifier qu'un nombre de jours et un
        montant sont cohérents.
      </p>

      <h2>Les 12 lignes à vérifier dans un devis</h2>
      <ol>
        <li><strong>La liste des fonctions</strong>, écran par écran ou user story par user story, et non un intitulé vague.</li>
        <li><strong>Le nombre de jours par lot</strong> ou par module : sans lui, impossible de comparer.</li>
        <li><strong>Les profils</strong> : qui travaille, à quel niveau, combien de temps.</li>
        <li><strong>Les intégrations</strong>, nommées une par une (ERP, comptabilité, messagerie), avec leur coût.</li>
        <li><strong>La reprise de données</strong> : volume, qui nettoie, combien d'itérations.</li>
        <li><strong>La conception des écrans</strong> : maquettes incluses ou non.</li>
        <li><strong>La recette</strong> : tests automatisés, période de validation par vos équipes.</li>
        <li><strong>La mise en production et l'hébergement</strong> : où, combien par mois, qui l'administre.</li>
        <li><strong>La garantie</strong> : durée de correction gratuite des anomalies après livraison.</li>
        <li><strong>La propriété du code</strong> et sa livraison.</li>
        <li><strong>La maintenance</strong> : coût annuel ou à l'acte.</li>
        <li><strong>Le traitement des changements</strong> de périmètre en cours de projet.</li>
      </ol>

      <ArticleCta
        title="Un devis détaillé, ligne par ligne"
        text="Chez Trinity Studio, chaque devis détaille modules, jours, intégrations et ce qui est inclus. Prix ferme par lot, plafonné à 20 000 €."
        offerHref="/offres"
        offerLabel="Voir les offres"
      />

      <h2>Forfait ou régie</h2>
      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-muted/50">
              <th className="border border-border p-3 text-left">Critère</th>
              <th className="border border-border p-3 text-left">Forfait par lot</th>
              <th className="border border-border p-3 text-left">Régie</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-3">Prix</td><td className="border border-border p-3">Fixé à l'avance</td><td className="border border-border p-3">Au temps passé</td></tr>
            <tr><td className="border border-border p-3">Risque de dépassement</td><td className="border border-border p-3">Porté par le prestataire</td><td className="border border-border p-3">Porté par le client</td></tr>
            <tr><td className="border border-border p-3">Souplesse</td><td className="border border-border p-3">Changements via avenant ou lot suivant</td><td className="border border-border p-3">Totale</td></tr>
            <tr><td className="border border-border p-3">Adapté à</td><td className="border border-border p-3">Outil interne, périmètre cadré</td><td className="border border-border p-3">Produit exploratoire, équipe dédiée</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Le forfait par lot court combine le meilleur des deux : prix ferme et possibilité d'ajuster le lot suivant après
        avoir utilisé le précédent. C'est le principe expliqué dans{' '}
        <Link to="/blog/application-web-sur-mesure-moins-de-10000-euros">application web sur-mesure à moins de 10 000 €</Link>.
      </p>

      <h2>Les signaux d'alerte</h2>
      <ul>
        <li>Un devis d'une page pour un projet de plusieurs mois.</li>
        <li>Aucune mention du code source ni de sa propriété.</li>
        <li>Un hébergement « inclus » sans précision de lieu ni de coût futur.</li>
        <li>Un prix très bas avec une maintenance obligatoire et chère.</li>
        <li>Une technologie propriétaire ou peu répandue qui vous lie au prestataire.</li>
        <li>Aucune démonstration avant la fin du projet.</li>
      </ul>
      <p>
        La question de la propriété et de la réversibilité est détaillée dans notre article{' '}
        <Link to="/blog/propriete-code-source-reversibilite-application-web-sur-mesure">propriété du code source et
        réversibilité</Link>, et celle de l'hébergement dans{' '}
        <Link to="/blog/hebergement-application-metier-france-cout">héberger une application métier en France</Link>.
      </p>

      <h2>La grille de comparaison</h2>
      <p>Pour chaque devis, remplissez une ligne :</p>
      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-muted/50">
              <th className="border border-border p-3 text-left">Critère</th>
              <th className="border border-border p-3 text-left">Devis A</th>
              <th className="border border-border p-3 text-left">Devis B</th>
              <th className="border border-border p-3 text-left">Devis C</th>
            </tr>
          </thead>
          <tbody>
            {['Fonctions couvertes (sur votre liste)', 'Jours totaux', 'Prix de journée moyen', 'Intégrations incluses', 'Reprise de données', 'Recette et garantie', 'Hébergement (lieu, coût mensuel)', 'Propriété et livraison du code', 'Maintenance annuelle', 'Première démonstration (semaine)', 'Coût total sur 3 ans'].map((c) => (
              <tr key={c}><td className="border border-border p-3">{c}</td><td className="border border-border p-3"></td><td className="border border-border p-3"></td><td className="border border-border p-3"></td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        La dernière ligne compte le plus : le <Link to="/blog/tma-cout-total-possession-application-sur-mesure">coût total
        de possession</Link> sur trois ans, développement, hébergement et maintenance compris. Pour que les devis soient
        comparables dès le départ, envoyez le même cahier des charges à tous : nos{' '}
        <Link to="/cahier-des-charges">modèles par solution</Link> le génèrent. Et pour choisir le prestataire lui-même,
        lisez <Link to="/blog/choisir-agence-developpement-web-sur-mesure">choisir son agence de développement</Link>.
      </p>

      <ArticleCta
        title="Comparez avec un devis transparent"
        text="Envoyez-nous le cahier des charges que vous avez déjà diffusé : vous recevez un devis détaillé, comparable ligne à ligne, sous 24 h."
        offerHref="/cout"
        offerLabel="Voir les prix par solution"
      />

      <h2>Questions fréquentes</h2>
      <h3>Comment comparer deux devis ?</h3>
      <p>En les ramenant au même périmètre : fonctions, jours, intégrations, reprise, recette, hébergement, garantie, propriété du code.</p>
      <h3>Forfait ou régie ?</h3>
      <p>Forfait par lot pour un outil cadré ; régie pour un produit exploratoire.</p>
      <h3>Quelles clauses vérifier ?</h3>
      <p>Cession des droits, livraison du code, garantie, hébergement, changements de périmètre et maintenance.</p>
      <aside data-lire-aussi-lot5 className="not-prose my-8 p-5 rounded-2xl border border-border bg-muted/30">
        <p className="font-semibold mb-2">À lire aussi</p>
        <ul className="list-disc pl-5 space-y-1 text-sm">
          <li><Link to="/blog/cahier-des-charges-application-web-sur-mesure-modele">Rédiger le cahier des charges en 9 rubriques</Link></li>
          <li><Link to="/blog/freelance-agence-studio-developpement-application-web-sur-mesure">Freelance, agence ou studio : qui choisir ?</Link></li>
        </ul>
      </aside>
    </ArticleLayout>
  );
};

export default Article103;
