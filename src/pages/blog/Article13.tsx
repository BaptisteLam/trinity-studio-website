import ArticleLayout from '@/components/blog/ArticleLayout';
import { Link } from 'react-router-dom';
import article13Hero from '@/assets/blog/article13-hero.jpg';

const Article13 = () => {
  return (
    <ArticleLayout
      title="Freelance web designer : combien ça rapporte VRAIMENT en 2026"
      description="Combien gagne un freelance web designer en France ? Données 2026, salaires réels, comment augmenter ses revenus. Guide complet."
      keywords="salaire freelance web designer, freelance web design tarif, combien gagne freelance, revenu freelance 2026, freelance paris"
      readTime="12 min"
      date="Avril 2026"
      datePublished="2026-04-09"
      heroImage={article13Hero}
      wordCount={2400}
    >
      <p>
        J'ai reçu un message hier d'une fille qui venait de se lancer freelance.
      </p>
      <p>
        <em>"J'ai créé mon site. J'ai mis mon portfolio. Mais je sais pas quel tarif demander. Tout le monde dit des choses différentes. Certains disent 500€ par site, d'autres 5000€. Comment je sais c'est quoi la vraie norme ?"</em>
      </p>
      <p>
        C'est la question que tout freelance web designer se pose. Et honnêtement ? Les infos qu'on trouve online c'est du bullshit 80% du temps. Soit trop optimiste (<em>"gagnez 100k€ par an"</em>), soit trop pessimiste (<em>"c'est saturé, impossible"</em>).
      </p>
      <p>
        Voilà pourquoi j'ai creusé les <strong>vraies données</strong>. Glassdoor, PayScale, SalaryExpert, études 2026. Chiffres réels. Et je vous les partage.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Les salaires réels en France : ce que disent les données</h2>
      <p>
        Selon les données 2026 de <strong>PayScale</strong> (basé sur 19 réponses de vrais web designers), le salaire brut annuel varie de <strong>28 000€ à 51 000€</strong>. Le médian, c'est autour de <strong>40 300€ par an</strong>.
      </p>
      <p>
        <strong>Glassdoor pour Paris</strong> montre un salaire moyen de <strong>37 000€ par an</strong>. Mais c'est une moyenne trompeuse. Le 25e percentile c'est 29 700€. Le 75e percentile c'est 43 000€.
      </p>
      <p>
        <strong>SalaryExpert</strong> va plus loin : <strong>69 107€ en brut moyen à Paris</strong>. Mais attention, c'est pour les salariés, pas les freelances. Et Paris est 51% plus cher que la France en général.
      </p>
      <p>
        La réalité pour les freelances ? C'est très différent. Un freelance web designer junior (1-4 ans d'expérience) gagne entre <strong>26 500€ et 30 600€</strong> par an selon PayScale.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Combien gagne un freelance web designer réellement ?</h2>
      <p>Oubliez les salaires. Parlons <strong>chiffre d'affaires et revenu net</strong>.</p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">À l'heure</h3>
      <p>
        Les tarifs en France vont de <strong>20€/heure</strong> (junior débutant) à <strong>75€/heure</strong> (senior, très demandé). La majorité des freelances compétents facturent entre <strong>35€ et 60€ de l'heure</strong>.
      </p>
      <p>
        Si vous travaillez 35 heures par semaine à 45€/heure : <strong>6 300€ par mois brut</strong>. Après charges (cotisations sociales, impôts), vous restez avec <strong>3 500-4 000€ net</strong>.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Au forfait</h3>
      <p>
        C'est plus variable. Un petit site vitrine simple ? <strong>1 000-2 000€</strong>. Un site e-commerce ? <strong>5 000-15 000€</strong>. Une refonte complète ? <strong>10 000-30 000€</strong>.
      </p>
      <p>
        Si vous faites 3 sites de 3 000€ par mois, c'est 9 000€ de CA. Après frais, c'est <strong>5 000-6 000€ net</strong>.
      </p>

      <blockquote className="border-l-4 border-primary pl-4 my-6 italic text-muted-foreground">
        En réalité, un freelance web designer compétent gagne entre <strong className="text-foreground">2 000€ et 8 000€ net par mois</strong>. Ça dépend de la localisation, l'expérience, la spécialisation, la capacité à vendre et la productivité.
      </blockquote>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Les vrais chiffres par niveau d'expérience</h2>

      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse border border-border text-sm">
          <thead>
            <tr className="bg-muted">
              <th className="border border-border p-3 text-left font-bold">Niveau</th>
              <th className="border border-border p-3 text-left font-bold">Expérience</th>
              <th className="border border-border p-3 text-left font-bold">Revenu annuel net</th>
              <th className="border border-border p-3 text-left font-bold">Tarif</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-3 font-semibold">Junior</td><td className="border border-border p-3">0-2 ans</td><td className="border border-border p-3">20 000€ - 35 000€</td><td className="border border-border p-3">20-35€/h ou 800-2 000€/projet</td></tr>
            <tr className="bg-muted/50"><td className="border border-border p-3 font-semibold">Mid-level</td><td className="border border-border p-3">2-5 ans</td><td className="border border-border p-3">35 000€ - 60 000€</td><td className="border border-border p-3">40-60€/h ou 2 000-8 000€/projet</td></tr>
            <tr><td className="border border-border p-3 font-semibold">Senior</td><td className="border border-border p-3">5+ ans</td><td className="border border-border p-3">60 000€ - 150 000€+</td><td className="border border-border p-3">60-100€/h ou 10 000-50 000€+/projet</td></tr>
          </tbody>
        </table>
      </div>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Pourquoi ces chiffres varient tant ?</h2>
      <p>Il y a une différence <strong>ÉNORME</strong> entre un freelance qui :</p>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li><strong>A)</strong> Crée des sites génériques qui ne convertissent pas → facture 2 000€, le client n'est pas heureux</li>
        <li><strong>B)</strong> Crée des sites qui <strong>génèrent des clients</strong> pour ses clients → facture 5 000€, client TRÈS heureux, peut tripler le tarif</li>
      </ul>
      <p>
        Les freelances qui gagnent <strong>100k€+ par an</strong> ne vendent pas des "sites". Ils vendent des <strong>"solutions qui génèrent du revenue"</strong>. C'est un pitch complètement différent.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Comment augmenter vos revenus en tant que freelance</h2>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Option 1 : Augmenter le tarif</h3>
      <p>Au lieu de facturer 2 000€, facturez 3 000€. Augmentez <strong>10% par an minimum</strong>. Ne sautez pas de 2 000€ à 8 000€ d'un coup.</p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Option 2 : Se spécialiser</h3>
      <p>
        <em>"Je fais des sites"</em> = 30€/heure. <em>"Je fais des sites e-commerce Shopify optimisés pour conversion"</em> = <strong>70€/heure</strong>. Plus votre spécialisation est précise, plus cher vous pouvez vendre.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Option 3 : Faire des projets plus complexes</h3>
      <p>Simple vitrine = 1-2 semaines = 2 000€ = 1 000€/semaine. Site complexe = 4-6 semaines = 12 000€ = <strong>2 000-3 000€/semaine</strong>.</p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Option 4 : Vendre plusieurs fois le même travail</h3>
      <p>C'est le secret des agences : créer une fois, vendre dix fois.</p>
      <ul className="list-disc pl-6 space-y-1 my-3">
        <li>Template de site qu'on vend à 500€ × 20 clients = <strong>10 000€</strong></li>
        <li>Système de design réutilisable (+5 000€ par projet)</li>
        <li>Plugin ou outil en abonnement</li>
      </ul>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Les gros risques pour freelances</h2>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Risque 1 : Tarif trop bas</h3>
      <p>Vous débutez, vous avez peur, vous facturez 500€ un site qui mérite 3 000€. Résultat : vous gagnez rien et vous attirez des clients de mauvaise qualité. <strong>Fixez un tarif minimum. Respectez-le.</strong></p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Risque 2 : Dépendre d'une source de revenus</h3>
      <p>Si 70% de vos revenus viennent d'un seul client et il s'en va... faillite. <strong>Diversifiez</strong> : clients différents, types de projets différents, produits.</p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Risque 3 : Pas d'investissement dans votre business</h3>
      <p>Les freelances qui restent à 2 000€/mois après 5 ans n'ont pas investi. Investissez <strong>5-10% de vos revenus</strong> dans votre business : portfolio, blog, ads, formation.</p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Quelle stratégie choisir selon votre niveau ?</h2>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Si vous débutez</h3>
      <ul className="list-disc pl-6 space-y-1 my-3">
        <li>Commencez à 30-40€/heure (ou 1 500-2 500€ par petit projet)</li>
        <li>Construisez un portfolio (prenez des clients "d'apprentissage" moins cher)</li>
        <li>Après 20 projets, passez à 50€/heure (ou 3 000-5 000€ par projet)</li>
      </ul>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Si vous êtes confirmé</h3>
      <ul className="list-disc pl-6 space-y-1 my-3">
        <li>Arrêtez la facturation à l'heure → allez au <strong>forfait basé sur la valeur</strong></li>
        <li>Spécialisez-vous (pas "web designer", mais <em>"expert Webflow SEO pour PMEs"</em>)</li>
        <li>Ciblez des clients qui ont un vrai besoin (pas juste une vitrine)</li>
      </ul>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Si vous êtes senior (5+ ans)</h3>
      <ul className="list-disc pl-6 space-y-1 my-3">
        <li>Ciblez uniquement les projets {'>'} 10 000€</li>
        <li>Investissez dans des produits (templates, cours, communauté)</li>
        <li>Passez à agence ou consulting/stratégie</li>
      </ul>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">La vérité honnête</h2>
      <p>
        Un freelance web designer français gagne entre <strong>2 000€ et 8 000€ net par mois</strong> en moyenne. Les meilleurs en gagnent <strong>15 000€+</strong>. Les débutants en gagnent 500-1 500€.
      </p>
      <p>
        La différence ? La capacité à <strong>vendre</strong>, à <strong>se spécialiser</strong>, et à <strong>augmenter les tarifs progressivement</strong>.
      </p>
      <p>
        C'est viable. Très viable. Mais c'est pas "on lance et on gagne". C'est un <strong>vrai business qu'il faut construire</strong>.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">FAQ — Freelance Web Designer Salaire</h2>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Q : Combien gagne un freelance web designer débutant en France ?</h3>
      <p>Entre <strong>20 000€ et 35 000€ net par an</strong>, soit environ 1 700-2 900€ par mois. Le tarif horaire tourne autour de 20-35€.</p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Q : Quel tarif demander pour créer un site web en freelance ?</h3>
      <p>Pour un site vitrine simple : <strong>1 500-3 000€</strong>. Pour un site e-commerce : <strong>5 000-15 000€</strong>. Adaptez selon votre expérience et la complexité du projet.</p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Q : Le freelance web design est-il toujours rentable en 2026 ?</h3>
      <p>Oui, si vous êtes <strong>spécialisé</strong> et capable de démontrer la valeur créée. Les généralistes à bas prix souffrent, les spécialistes prospèrent.</p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Articles connexes</h2>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li><Link to="/blog/freelance-obtenir-premiers-clients" className="text-primary hover:underline">Comment obtenir vos 10 premiers clients en freelance</Link></li>
        <li><Link to="/blog/combien-coute-site-web" className="text-primary hover:underline">Combien coûte un site web en 2026 ?</Link></li>
        <li><Link to="/blog/site-web-qui-rapporte-clients" className="text-primary hover:underline">Créer un site web qui rapporte des clients</Link></li>
        <li><Link to="/blog/modeles-sites-web-rentables-2026" className="text-primary hover:underline">5 modèles de sites web rentables en 2026</Link></li>
        <li><Link to="/blog/comment-creer-site-web-professionnel" className="text-primary hover:underline">Comment créer un site web professionnel en 2026</Link></li>
      </ul>
    </ArticleLayout>
  );
};

export default Article13;