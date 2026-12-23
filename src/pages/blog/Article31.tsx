import ArticleLayout from '@/components/blog/ArticleLayout';
import { Link } from 'react-router-dom';
import heroImage from '@/assets/blog/article31-hero.jpg';

const Article31 = () => {
  return (
    <ArticleLayout
      title="Headless, composable, MACH : la stack gagnante pour ETI multi-sites en 2026"
      description="Headless CMS, composable, MACH pour ETI 2026 : TCO, choix Contentful vs Strapi vs Hygraph, multi-sites, multi-marques. Le guide pour DSI et CDO."
      keywords="architecture composable MACH, migration CMS headless, Contentful vs Strapi vs Hygraph, design system multi-marques ETI, usine à sites multi-marques Drupal"
      readTime="10 min"
      date="Avril 2026"
      datePublished="2026-04-19"
      heroImage={heroImage}
      wordCount={2600}
    >
      <p>
        <strong>Selon le MACH Alliance Global Research 2025, 87 % des organisations enterprise ont largement implémenté des technologies MACH, et 61 % des stacks techniques enterprise seront MACH-based d'ici fin 2026</strong> (MACH Alliance). Pour une ETI multi-marques ou multi-pays, le passage d'un CMS monolithique (Drupal, WordPress, AEM, eZ/Ibexa, Jahia) à une architecture composable n'est plus une hypothèse : c'est la prochaine refonte. Voici le guide de décision pour DSI et CDO.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Monolithique vs headless vs composable : clarifier une fois pour toutes</h2>

      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse border border-border text-sm">
          <thead>
            <tr className="bg-muted">
              <th className="border border-border p-3 text-left font-bold">Modèle</th>
              <th className="border border-border p-3 text-left font-bold">Définition</th>
              <th className="border border-border p-3 text-left font-bold">Exemples</th>
              <th className="border border-border p-3 text-left font-bold">Pour qui</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-3 font-semibold">Monolithique</td><td className="border border-border p-3">Back-office + BDD + rendu + front dans un seul applicatif</td><td className="border border-border p-3">Drupal 10, WordPress, AEM, Jahia</td><td className="border border-border p-3">1 site, équipe éditoriale unique, budget run limité</td></tr>
            <tr className="bg-muted/50"><td className="border border-border p-3 font-semibold">CMS Headless</td><td className="border border-border p-3">Back-office API-first, front découplé (Next.js, Nuxt…)</td><td className="border border-border p-3">Contentful, Strapi, Hygraph, Sanity, Storyblok</td><td className="border border-border p-3">2-5 sites, multi-canal, équipe dev interne</td></tr>
            <tr><td className="border border-border p-3 font-semibold">Composable MACH</td><td className="border border-border p-3">Microservices + API-first + Cloud-native + Headless — briques best-of-breed</td><td className="border border-border p-3">Contentful + Commercetools + Algolia + Stripe</td><td className="border border-border p-3">5+ sites, multi-marques, e-commerce B2B international</td></tr>
          </tbody>
        </table>
      </div>

      <p>
        <strong>Trinity Studio, partenaire web des ETI ambitieuses</strong>, pilote les projets composables de bout en bout : audit du legacy, choix des briques, intégration, migration de contenu, formation équipes.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Quand passer au headless ou au composable (et quand rester monolithique)</h2>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Restez monolithique si…</h3>
      <p>
        Vous avez <strong>un seul site</strong>, une équipe éditoriale unique, un catalogue contenu simple, et pas de projet mobile ou chatbot IA à 3 ans. Drupal 10 ou WordPress bien configuré reste excellent jusqu'à 500 k€ de budget. Voir notre comparatif <Link to="/blog/webflow-vs-wordpress-vs-framer-2026" className="text-primary hover:underline">Webflow vs WordPress vs Framer en 2026</Link>.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Passez au headless si…</h3>
      <ul className="list-disc pl-6 space-y-1 my-3">
        <li>Vous avez 2 à 5 sites avec des contenus partiellement communs</li>
        <li>Vous avez besoin de réutiliser le contenu sur plusieurs canaux (web + app mobile + bornes + chatbot IA)</li>
        <li>Vous avez une équipe dev interne capable de maintenir un front Next.js ou Nuxt</li>
        <li>Vos Core Web Vitals actuels sont insuffisants (LCP {'>'} 2,5 s sur mobile)</li>
      </ul>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Passez au composable MACH si…</h3>
      <ul className="list-disc pl-6 space-y-1 my-3">
        <li>Vous gérez plus de 5 sites, plusieurs marques ou BU</li>
        <li>Vous avez une activité e-commerce B2B internationale</li>
        <li>Votre stratégie est omnicanale (web + app + kiosques + API partenaires)</li>
        <li>Votre time-to-market est un avantage concurrentiel clé</li>
      </ul>

      <p>
        Les ETI industrielles exportatrices (75 % des ETI françaises sont présentes à l'international selon le Mouvement des ETI) sont les premières bénéficiaires de l'architecture composable.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Contentful, Strapi, Hygraph, Sanity : quel CMS headless pour une ETI française</h2>

      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse border border-border text-sm">
          <thead>
            <tr className="bg-muted">
              <th className="border border-border p-3 text-left font-bold">CMS</th>
              <th className="border border-border p-3 text-left font-bold">Origine</th>
              <th className="border border-border p-3 text-left font-bold">Points forts ETI</th>
              <th className="border border-border p-3 text-left font-bold">Licence annuelle</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-3 font-semibold">Contentful</td><td className="border border-border p-3">Allemagne / US</td><td className="border border-border p-3">Leader enterprise, écosystème riche, support premium</td><td className="border border-border p-3">50 000 – 150 000 €</td></tr>
            <tr className="bg-muted/50"><td className="border border-border p-3 font-semibold">Strapi Enterprise</td><td className="border border-border p-3">France 🇫🇷</td><td className="border border-border p-3">Open-source, souveraineté EU, NIS2-friendly, self-hosted</td><td className="border border-border p-3">20 000 – 80 000 €</td></tr>
            <tr><td className="border border-border p-3 font-semibold">Hygraph</td><td className="border border-border p-3">Allemagne</td><td className="border border-border p-3">GraphQL natif, multi-pays éditoriaux</td><td className="border border-border p-3">30 000 – 90 000 €</td></tr>
            <tr className="bg-muted/50"><td className="border border-border p-3 font-semibold">Sanity</td><td className="border border-border p-3">Norvège</td><td className="border border-border p-3">Expérience éditoriale exceptionnelle, GROQ</td><td className="border border-border p-3">15 000 – 60 000 €</td></tr>
            <tr><td className="border border-border p-3 font-semibold">Storyblok</td><td className="border border-border p-3">Autriche</td><td className="border border-border p-3">Visual editor pour équipes marketing, montée rapide</td><td className="border border-border p-3">10 000 – 40 000 €</td></tr>
          </tbody>
        </table>
      </div>

      <p>
        Notre recommandation : <strong>Strapi Enterprise pour les ETI sensibles NIS2 avec données hébergées en France</strong>, Contentful pour les ETI multi-pays avec besoin de support premium, Storyblok pour les équipes marketing non techniques qui veulent piloter le contenu sans dev.
      </p>

      <p>
        Pour un site carrière ou un hub investor relations, lisez aussi <Link to="/blog/refonte-site-web-2026-rentable" className="text-primary hover:underline">Refonte de site web 2026 : quand c'est rentable</Link>.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">TCO 5 ans : le calcul qui convainc le COMEX</h2>
      <p>
        Pour une ETI de 1 500 salariés avec 3 sites corporate et 2 sites carrière multilingues, le TCO 5 ans type :
      </p>

      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse border border-border text-sm">
          <thead>
            <tr className="bg-muted">
              <th className="border border-border p-3 text-left font-bold">Poste</th>
              <th className="border border-border p-3 text-left font-bold">Monolithique Drupal 10</th>
              <th className="border border-border p-3 text-left font-bold">Headless Strapi Enterprise</th>
              <th className="border border-border p-3 text-left font-bold">Composable MACH</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-3">Build initial</td><td className="border border-border p-3">180 k€</td><td className="border border-border p-3">240 k€</td><td className="border border-border p-3">380 k€</td></tr>
            <tr className="bg-muted/50"><td className="border border-border p-3">Licences annuelles</td><td className="border border-border p-3">8 k€/an</td><td className="border border-border p-3">35 k€/an</td><td className="border border-border p-3">90 k€/an</td></tr>
            <tr><td className="border border-border p-3">Run / maintenance</td><td className="border border-border p-3">45 k€/an</td><td className="border border-border p-3">55 k€/an</td><td className="border border-border p-3">75 k€/an</td></tr>
            <tr className="bg-muted/50"><td className="border border-border p-3 font-bold">TCO 5 ans</td><td className="border border-border p-3 font-semibold">~445 k€</td><td className="border border-border p-3 font-semibold">~690 k€</td><td className="border border-border p-3 font-semibold">~1 205 k€</td></tr>
            <tr><td className="border border-border p-3">Time-to-market nouvelle fonctionnalité</td><td className="border border-border p-3 text-orange-600">6 – 10 sem.</td><td className="border border-border p-3 text-yellow-600">3 – 5 sem.</td><td className="border border-border p-3 text-green-600 font-semibold">1 – 3 sem.</td></tr>
          </tbody>
        </table>
      </div>

      <p>
        Le composable coûte <strong>2,7× plus cher sur 5 ans</strong> mais délivre un time-to-market <strong>3 à 5 fois plus rapide</strong>. Sur un marché B2B où chaque mois d'avance vaut plusieurs millions d'euros de pipeline, l'équation devient vite favorable aux ETI en forte croissance.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">La question de la gouvernance éditoriale multi-marques</h2>
      <p>
        La question technique est souvent résolue avant la question organisationnelle. Une ETI qui adopte un CMS headless doit répondre à trois enjeux de gouvernance :
      </p>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li><strong>Qui décide des modèles de contenu ?</strong> Le CMS headless expose des content types (Article, Produit, Offre d'emploi…) — leur définition est structurante et doit impliquer les équipes métier et IT.</li>
        <li><strong>Comment partager sans contraindre ?</strong> Un design system commun aux 3 marques doit permettre des variations de couleurs, typo et ton sans coder une nouvelle brique à chaque fois.</li>
        <li><strong>Qui peut publier sans validation ?</strong> Un workflow d'approbation (draft → review → published) avec rôles par BU est indispensable dès plusieurs équipes éditoriales.</li>
      </ul>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">FAQ — Headless et MACH pour ETI 2026</h2>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Peut-on migrer de Drupal 7 vers une architecture headless directement ?</h3>
      <p>
        Oui, mais c'est une migration en deux temps : d'abord migrer le contenu et les fonctionnalités vers Drupal 10 ou un CMS headless (Strapi, Contentful), puis développer le nouveau front Next.js ou Nuxt. La <strong>migration Drupal 7 vers Drupal 10 est urgente</strong> (fin du support Drupal 7 en novembre 2025) et représente l'occasion idéale pour passer au headless.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Faut-il une équipe dev interne pour maintenir une architecture headless ?</h3>
      <p>
        Pas nécessairement, mais recommandé. Un contrat de TMA (Tierce Maintenance Applicative) avec Trinity Studio ou une agence partenaire peut couvrir les 55 à 75 k€/an de run. L'alternative : Storyblok ou Contentful avec un visual editor permettent aux équipes marketing de publier sans développeur.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">MACH est-il compatible avec les exigences NIS2 ?</h3>
      <p>
        Oui, à condition de choisir des briques <strong>certifiées ISO 27001 avec hébergement EU</strong>. Strapi self-hosted sur OVHcloud ou Scaleway est NIS2-compatible. Contentful propose une option EU Data Residency. Les architectures MACH bien documentées facilitent d'ailleurs le registre des prestataires TIC exigé par NIS2.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Articles connexes</h2>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li><Link to="/blog/cahier-des-charges-refonte-site-web-eti" className="text-primary hover:underline">Cahier des charges refonte site web ETI : le guide complet 2026</Link></li>
        <li><Link to="/blog/nis2-refonte-site-corporate-dsi" className="text-primary hover:underline">NIS2 et refonte de site corporate : ce que votre DSI exigera</Link></li>
        <li><Link to="/blog/webflow-vs-wordpress-vs-framer-2026" className="text-primary hover:underline">Webflow vs WordPress vs Framer en 2026 : comparatif complet</Link></li>
        <li><Link to="/blog/creer-saas-2026-cout-stack-mvp" className="text-primary hover:underline">Créer un SaaS en 2026 : coût, stack et délai MVP</Link></li>
      </ul>

      <p className="text-xs text-muted-foreground mt-8">
        <strong>Sources :</strong> MACH Alliance Global Research 2025 (composable.com) — Mouvement des ETI (internationalisation ETI françaises) — Google Search Central (Core Web Vitals 2026) — ANSSI (NIS2, SecNumCloud)
      </p>
    </ArticleLayout>
  );
};

export default Article31;
