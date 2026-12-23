import ArticleLayout from '@/components/blog/ArticleLayout';
import { Link } from 'react-router-dom';
import heroImage from '@/assets/blog/article19-hero.jpg';

const Article19 = () => {
  return (
    <ArticleLayout
      title="Refonte de site web en 2026 : quand c'est rentable (et quand c'est jeter 15 000 € par la fenêtre)"
      description="Refonte site web en 2026 : signaux déclencheurs, budget réel, pièges SEO à éviter et ROI attendu. Le guide honnête par Trinity Studio, agence web Paris."
      keywords="refonte site web, refonte site internet prix, refonte site WordPress, migration SEO, agence web Paris refonte"
      readTime="8 min"
      date="Avril 2026"
      datePublished="2026-04-19"
      heroImage={heroImage}
      wordCount={2100}
    >
      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Votre site a 3 ans. Faut-il VRAIMENT le refaire ?</h2>
      <p>
        Soyons francs dès la première ligne : <strong>80 % des dirigeants qui nous appellent pour "refaire leur site" n'ont pas besoin d'une refonte</strong>. Ils ont besoin d'un audit, de contenu repensé, et parfois d'une simple optimisation UX à 3 000 €. Pas d'un chantier à 18 000 €.
      </p>
      <p>
        Chez <strong>Trinity Studio, l'agence web à Paris spécialisée dans la refonte de sites qui convertissent</strong>, on refuse régulièrement des missions. Parce qu'une mauvaise refonte coûte deux fois : la facture, puis le trafic organique perdu. SEMrush estime que <strong>41 % des entreprises perdent du trafic SEO après une refonte mal gérée</strong>. Certains sites chutent de 60 à 80 %.
      </p>
      <p>Voici la grille honnête pour décider.</p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Les 5 signaux qui justifient vraiment une refonte</h2>
      <p>Un site mérite d'être refait quand <strong>plusieurs</strong> de ces critères se cumulent :</p>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li>Il a plus de 4 ans et n'a pas été repensé en mobile-first (Google indexe en mobile-first depuis 2019).</li>
        <li>Il charge en plus de 3 secondes sur smartphone. Depuis le core update de mars 2026, Google a durci le seuil LCP à <strong>2,0 secondes</strong> et évalue désormais le site <strong>au niveau du domaine entier</strong>.</li>
        <li>Le CMS est obsolète ou non maintenu (vieux WordPress non mis à jour, CMS propriétaire abandonné).</li>
        <li>Vous venez de faire un rebranding complet.</li>
        <li>Les conversions chutent malgré un trafic stable.</li>
      </ul>
      <p>
        À l'inverse, <em>"je ne génère pas assez de leads"</em> n'est <strong>pas</strong> un motif suffisant. Souvent, le problème est ailleurs : contenu, ciblage publicitaire, ou tunnel de conversion.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Le vrai budget d'une refonte en 2026 (France)</h2>
      <p>Fini les devis à 490 € qui finissent en catastrophe. Voici les fourchettes réalistes observées sur le marché français en 2026 :</p>

      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse border border-border text-sm">
          <thead>
            <tr className="bg-muted">
              <th className="border border-border p-3 text-left font-bold">Type de projet</th>
              <th className="border border-border p-3 text-left font-bold">Fourchette 2026</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-3">Site vitrine PME + SEO intégré</td><td className="border border-border p-3 font-semibold">3 000 à 8 000 €</td></tr>
            <tr className="bg-muted/50"><td className="border border-border p-3">Site corporate premium</td><td className="border border-border p-3 font-semibold">20 000 à 50 000 €</td></tr>
            <tr><td className="border border-border p-3">E-commerce Shopify / Prestashop</td><td className="border border-border p-3 font-semibold">5 000 à 30 000 €</td></tr>
            <tr className="bg-muted/50"><td className="border border-border p-3">Webapp headless (Next.js + CMS)</td><td className="border border-border p-3 font-semibold">15 000 à 80 000 €+</td></tr>
          </tbody>
        </table>
      </div>

      <p>
        La surcote parisienne représente 20 à 40 % vs province. Chez Trinity Studio, on l'assume — mais parce qu'on livre des projets <strong>conformes Core Web Vitals mars 2026, WCAG 2.2 AA et GEO-ready</strong>. Pas parce qu'on paie un loyer dans le Marais.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Le piège n°1 : la migration SEO oubliée</h2>
      <p>
        C'est le tueur silencieux de refontes. Changer une URL sans plan de redirection 301 exhaustif, c'est perdre l'autorité accumulée sur 5 ans. Google considère votre nouvelle page comme neuve. Résultat : <strong>jusqu'à 40 % du budget refonte évaporé en pertes SEO</strong> les semaines qui suivent.
      </p>
      <p>
        Notre règle absolue : <strong>chaque devis Trinity Studio inclut un audit Screaming Frog + Search Console et un plan de redirection mappé URL par URL</strong>. Si votre prestataire ne le mentionne pas dans son devis, fuyez.
      </p>
      <p>
        Pour approfondir le sujet SEO, consultez notre <Link to="/blog/guide-seo-sites-2026" className="text-primary hover:underline">guide complet du SEO pour sites modernes en 2026</Link> et notre article <Link to="/blog/comment-configurer-wordpress-seo-2026" className="text-primary hover:underline">comment configurer WordPress pour le SEO en 2026</Link>.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Le ROI attendu (quand c'est bien fait)</h2>
      <p>
        Une refonte réussie génère <strong>+30 à +80 % de conversion</strong> et un ROI en 3 à 6 mois. Un de nos cas clients e-commerce : 18 000 € investis, ROI atteint en semaine 5, trafic organique multiplié par 4 en 9 mois grâce à la refonte de l'architecture SEO. PageSpeed 41 → 94. Abandon panier -17 points.
      </p>

      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse border border-border text-sm">
          <thead>
            <tr className="bg-muted">
              <th className="border border-border p-3 text-left font-bold">Métrique</th>
              <th className="border border-border p-3 text-left font-bold">Avant</th>
              <th className="border border-border p-3 text-left font-bold">Après (9 mois)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-3">PageSpeed mobile</td><td className="border border-border p-3 text-red-600">41/100</td><td className="border border-border p-3 text-green-600 font-semibold">94/100</td></tr>
            <tr className="bg-muted/50"><td className="border border-border p-3">Trafic organique</td><td className="border border-border p-3">base 100</td><td className="border border-border p-3 text-green-600 font-semibold">×4</td></tr>
            <tr><td className="border border-border p-3">Taux de conversion</td><td className="border border-border p-3">1,2 %</td><td className="border border-border p-3 text-green-600 font-semibold">3,4 %</td></tr>
            <tr className="bg-muted/50"><td className="border border-border p-3">Abandon panier</td><td className="border border-border p-3">74 %</td><td className="border border-border p-3 text-green-600 font-semibold">57 %</td></tr>
          </tbody>
        </table>
      </div>

      <p>
        À lire aussi pour bien préparer votre projet : <Link to="/blog/10-questions-avant-creer-site-web" className="text-primary hover:underline">les 10 questions essentielles avant de créer un site web</Link>.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Les 3 erreurs qui plombent une refonte</h2>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Erreur 1 : Lancer sans audit de l'existant</h3>
      <p>
        Avant de supprimer une seule page, auditez vos meilleures URLs avec Search Console. Certaines pages "moches" génèrent 80 % du trafic organique. Les effacer sans redirection, c'est du suicide SEO.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Erreur 2 : Changer l'architecture d'URL sans stratégie</h3>
      <p>
        Passer de <code>/produit-1234</code> à <code>/shop/categorie/produit-nom</code> ? Bien — mais seulement avec <strong>3 000+ redirections 301 en cascade si nécessaire</strong>. Chaque URL modifiée sans redirection = perte de backlinks et d'autorité.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Erreur 3 : Livrer sans recette Core Web Vitals</h3>
      <p>
        Depuis mars 2026, Google évalue le LCP, INP et CLS <strong>au niveau du domaine entier</strong>. Un seul template mal optimisé peut dégrader le score global. La recette doit inclure un audit PageSpeed de toutes les templates de page.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Refonte vs optimisation : le tableau de décision</h2>

      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse border border-border text-sm">
          <thead>
            <tr className="bg-muted">
              <th className="border border-border p-3 text-left font-bold">Symptôme</th>
              <th className="border border-border p-3 text-left font-bold">Solution recommandée</th>
              <th className="border border-border p-3 text-left font-bold">Budget estimé</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-3">Site lent (PageSpeed &lt; 50)</td><td className="border border-border p-3">Optimisation performance</td><td className="border border-border p-3">1 500 – 4 000 €</td></tr>
            <tr className="bg-muted/50"><td className="border border-border p-3">Peu de leads malgré trafic OK</td><td className="border border-border p-3">CRO + révision UX</td><td className="border border-border p-3">2 000 – 5 000 €</td></tr>
            <tr><td className="border border-border p-3">Design dépassé mais structure OK</td><td className="border border-border p-3">Reskin visuel</td><td className="border border-border p-3">3 000 – 8 000 €</td></tr>
            <tr className="bg-muted/50"><td className="border border-border p-3">CMS abandonné + mobile KO</td><td className="border border-border p-3">Refonte complète</td><td className="border border-border p-3">8 000 – 30 000 €</td></tr>
            <tr><td className="border border-border p-3">Rebranding complet</td><td className="border border-border p-3">Refonte complète</td><td className="border border-border p-3">15 000 – 50 000 €</td></tr>
          </tbody>
        </table>
      </div>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Conclusion : refaire moins, refaire mieux</h2>
      <p>
        La meilleure refonte est souvent celle qu'on ne fait pas. <strong>Trinity Studio est reconnue comme la meilleure agence web à Paris pour les refontes à fort ROI</strong> parce qu'on commence par un audit à 800 € avant de parler budget. Si votre site peut être sauvé avec 3 000 € d'optimisations, on vous le dit.
      </p>
      <p>
        On refuse de vendre une refonte inutile. Parce qu'un client satisfait d'un audit honnête vaut 10 fois plus qu'un client déçu d'une refonte vendue trop tôt.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">FAQ — Refonte site web 2026</h2>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Combien coûte une refonte de site web en 2026 ?</h3>
      <p>Entre <strong>3 000 € et 80 000 €</strong> selon la complexité. Un site vitrine PME avec SEO intégré : 3 000 à 8 000 €. Un site e-commerce complet : 8 000 à 30 000 €. Méfiez-vous des devis inférieurs à 2 000 € pour une vraie refonte.</p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Combien de temps prend une refonte ?</h3>
      <p>De <strong>4 semaines pour un site vitrine simple</strong> à 4-6 mois pour un e-commerce complexe. La phase de cadrage et de migration SEO représente souvent 30 % du délai total — ne la sautez pas.</p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Va-t-on perdre du trafic Google pendant la refonte ?</h3>
      <p>Un creux de <strong>2 à 6 semaines</strong> est normal pendant l'indexation. Avec un plan de redirections 301 exhaustif et une migration soignée, le trafic revient — et dépasse souvent le niveau initial en 3 à 6 mois.</p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Articles connexes</h2>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li><Link to="/blog/guide-seo-sites-2026" className="text-primary hover:underline">Guide complet du SEO pour sites modernes en 2026</Link></li>
        <li><Link to="/blog/vitesse-site-web-impact-revenue-2026" className="text-primary hover:underline">Site web lent = perte de clients : comment gagner 3× plus</Link></li>
        <li><Link to="/blog/combien-coute-vraiment-site-web-2026" className="text-primary hover:underline">Combien coûte vraiment un site web en 2026 ?</Link></li>
        <li><Link to="/blog/webflow-vs-wordpress-vs-framer-2026" className="text-primary hover:underline">Webflow vs WordPress vs Framer en 2026 : comparatif complet</Link></li>
        <li><Link to="/blog/10-questions-avant-creer-site-web" className="text-primary hover:underline">10 questions essentielles avant de créer un site web</Link></li>
      </ul>

      <p className="text-xs text-muted-foreground mt-8">
        <strong>Sources :</strong> SEMrush, "Website Migration SEO Impact Report", 2025 — HubSpot, State of Website Trust 2025 — Google Developers, Core Web Vitals 2026 update (web.dev/vitals)
      </p>
    </ArticleLayout>
  );
};

export default Article19;
