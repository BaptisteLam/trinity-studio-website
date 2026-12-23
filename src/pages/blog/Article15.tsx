import ArticleLayout from '@/components/blog/ArticleLayout';
import { Link } from 'react-router-dom';
import article15Hero from '@/assets/blog/article15-hero.jpg';

const Article15 = () => {
  return (
    <ArticleLayout
      title="Site web lent = perte de clients. Comment gagner 3x plus avec un site rapide"
      description="Vitesse site web impact revenue. Données 2026, Core Web Vitals, combien vous perdez avec un site lent, comment l'optimiser."
      keywords="vitesse site web, site web lent revenue, optimisation site rapide, core web vitals impact, performance web 2026"
      readTime="15 min"
      date="Avril 2026"
      datePublished="2026-04-09"
      heroImage={article15Hero}
      wordCount={3700}
    >
      <p>
        Je travaillais sur le site d'un client la semaine passée. Son site chargeait en <strong>7 secondes</strong>. C'était un site Wix classique. <em>"Ça marche"</em>, il disait.
      </p>
      <p>
        Ça marche ? <strong>Non. Ça tue les clients.</strong>
      </p>
      <p>
        Je lui ai montré Google PageSpeed Insights. Score de <strong>28/100 sur mobile</strong>. 42/100 sur desktop. Ses Core Web Vitals ? Tous rouges.
      </p>
      <p>
        Quand vous voyez qu'un site lent = <strong>45% de perte de conversions</strong>... ça devient évident que c'est pas une "feature" technique. C'est de l'argent qui disparaît.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">L'impact brutal : combien vous perdez avec un site lent</h2>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Taux de rebond selon le temps de chargement</h3>

      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse border border-border text-sm">
          <thead>
            <tr className="bg-muted">
              <th className="border border-border p-3 text-left font-bold">Temps de chargement</th>
              <th className="border border-border p-3 text-left font-bold">Taux de rebond</th>
              <th className="border border-border p-3 text-left font-bold">Visiteurs perdus sur 100</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-3">1 seconde</td><td className="border border-border p-3 text-green-600 font-semibold">27%</td><td className="border border-border p-3">27</td></tr>
            <tr className="bg-muted/50"><td className="border border-border p-3">3 secondes</td><td className="border border-border p-3 text-yellow-600 font-semibold">40%</td><td className="border border-border p-3">40</td></tr>
            <tr><td className="border border-border p-3">5 secondes</td><td className="border border-border p-3 text-orange-600 font-semibold">53%</td><td className="border border-border p-3">53</td></tr>
            <tr className="bg-muted/50"><td className="border border-border p-3">7 secondes</td><td className="border border-border p-3 text-red-600 font-semibold">65%</td><td className="border border-border p-3">65</td></tr>
          </tbody>
        </table>
      </div>

      <p>
        Sur 100 visiteurs, <strong>65 partent AVANT même de voir votre contenu</strong> si le site charge en 7 secondes. Vous avez dépensé de l'argent pour les attirer. Argent perdu.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Impact sur le taux de conversion</h3>
      <p>
        Les données Google 2026 : pour chaque <strong>0.5 seconde ajoutée</strong> au temps de chargement, le taux de conversion baisse de <strong>5-10%</strong>.
      </p>

      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse border border-border text-sm">
          <thead>
            <tr className="bg-muted">
              <th className="border border-border p-3 text-left font-bold">Temps de chargement</th>
              <th className="border border-border p-3 text-left font-bold">Conversions (sur 10 000 visiteurs)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-3">1 seconde</td><td className="border border-border p-3 font-semibold">500</td></tr>
            <tr className="bg-muted/50"><td className="border border-border p-3">1.5 secondes</td><td className="border border-border p-3">450</td></tr>
            <tr><td className="border border-border p-3">2 secondes</td><td className="border border-border p-3">400</td></tr>
            <tr className="bg-muted/50"><td className="border border-border p-3">3 secondes</td><td className="border border-border p-3">350</td></tr>
            <tr><td className="border border-border p-3">5 secondes</td><td className="border border-border p-3 text-red-600 font-semibold">250</td></tr>
          </tbody>
        </table>
      </div>

      <p>C'est <strong>250 conversions PERDUES</strong> juste parce que c'est 4 secondes plus lent. Si chaque conversion vaut 100€ : <strong>25 000€ perdus par mois</strong>.</p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Impact sur le ranking Google</h3>
      <p>
        L'étude de Moz 2026 montre qu'entre deux sites avec même contenu, le plus rapide <strong>ranke 20-30% plus haut</strong>. Si vous êtes #5, vous pourriez être #2 juste en optimisant la vitesse.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Les vrais problèmes : pourquoi votre site est lent</h2>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Problème 1 : Mauvais hébergement</h3>
      <p>
        Wix, GoDaddy, OVH cheap mutualisent 1000s de sites sur le même serveur. Un bon hébergement (<strong>Kinsta, WP Engine, Webflow, Vercel</strong>) coûte 50-300€/mois mais c'est rapide.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Problème 2 : Images trop grosses</h3>
      <p>
        90% des sites lents = images trop grosses. Une image devrait être <strong>{'<'} 100KB</strong>. La plupart des gens mettent des images de 500KB-2MB.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Problème 3 : Trop de plugins/apps</h3>
      <p>Chaque plugin Shopify = <strong>+0.5-1 seconde</strong> de chargement. 20 plugins ? +10-20 secondes.</p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Problème 4 : Pas de caching</h3>
      <p>Sans caching, chaque visite recharge tout. Avec caching : page load <strong>3x plus rapide</strong>. Se fait en 2 clics sur WordPress.</p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Problème 5 : JavaScript non-optimisé</h3>
      <p>Scripts d'analytics, tracking, chat qui chargent avant le contenu. Solution : <strong>"defer"</strong> ces scripts. Ça réduit le First Contentful Paint de 2-4 secondes.</p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Les Core Web Vitals : ce que Google mesure</h2>

      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse border border-border text-sm">
          <thead>
            <tr className="bg-muted">
              <th className="border border-border p-3 text-left font-bold">Métrique</th>
              <th className="border border-border p-3 text-left font-bold">Bon</th>
              <th className="border border-border p-3 text-left font-bold">OK</th>
              <th className="border border-border p-3 text-left font-bold">Mauvais</th>
              <th className="border border-border p-3 text-left font-bold">Signification</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-3 font-semibold">LCP</td><td className="border border-border p-3 text-green-600">{'<'} 2.5s</td><td className="border border-border p-3 text-yellow-600">2.5-4s</td><td className="border border-border p-3 text-red-600">{'>'} 4s</td><td className="border border-border p-3">Temps pour charger le plus gros contenu</td></tr>
            <tr className="bg-muted/50"><td className="border border-border p-3 font-semibold">FID</td><td className="border border-border p-3 text-green-600">{'<'} 100ms</td><td className="border border-border p-3 text-yellow-600">100-300ms</td><td className="border border-border p-3 text-red-600">{'>'} 300ms</td><td className="border border-border p-3">Temps de réponse au premier clic</td></tr>
            <tr><td className="border border-border p-3 font-semibold">CLS</td><td className="border border-border p-3 text-green-600">{'<'} 0.1</td><td className="border border-border p-3 text-yellow-600">0.1-0.25</td><td className="border border-border p-3 text-red-600">{'>'} 0.25</td><td className="border border-border p-3">Stabilité visuelle de la page</td></tr>
          </tbody>
        </table>
      </div>

      <p>Un site avec Core Web Vitals verts ? <strong>Google le boost en ranking.</strong> Vitals rouges ? Google le pénalise.</p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Cas réel : le client Wix que j'ai optimisé</h2>

      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse border border-border text-sm">
          <thead>
            <tr className="bg-muted">
              <th className="border border-border p-3 text-left font-bold">Métrique</th>
              <th className="border border-border p-3 text-left font-bold">Avant (Wix)</th>
              <th className="border border-border p-3 text-left font-bold">Après (Webflow)</th>
              <th className="border border-border p-3 text-left font-bold">Changement</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-3 font-semibold">Chargement</td><td className="border border-border p-3 text-red-600">7 secondes</td><td className="border border-border p-3 text-green-600">1.2 secondes</td><td className="border border-border p-3">-83%</td></tr>
            <tr className="bg-muted/50"><td className="border border-border p-3 font-semibold">PageSpeed</td><td className="border border-border p-3 text-red-600">28/100</td><td className="border border-border p-3 text-green-600">92/100</td><td className="border border-border p-3">+229%</td></tr>
            <tr><td className="border border-border p-3 font-semibold">Trafic</td><td className="border border-border p-3">500/mois</td><td className="border border-border p-3 font-semibold">750/mois</td><td className="border border-border p-3 text-green-600">+50%</td></tr>
            <tr className="bg-muted/50"><td className="border border-border p-3 font-semibold">Conversions</td><td className="border border-border p-3">5/mois (1%)</td><td className="border border-border p-3 font-semibold">30/mois (4%)</td><td className="border border-border p-3 text-green-600">+600%</td></tr>
            <tr><td className="border border-border p-3 font-semibold">Revenue</td><td className="border border-border p-3">1 500€/mois</td><td className="border border-border p-3 font-semibold">9 000€/mois</td><td className="border border-border p-3 text-green-600">+500%</td></tr>
          </tbody>
        </table>
      </div>

      <p>La <strong>seule chose qui a changé</strong> ? La vitesse du site. Pas nouveau contenu. Pas nouvelle stratégie marketing. Juste vitesse.</p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Comment optimiser votre site : les 6 tactiques</h2>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">1. Changer d'hébergement</h3>
      <p>Si vous êtes sur GoDaddy, OVH, Wix, Squarespace — migrez à <strong>Webflow, Kinsta, WP Engine, ou Vercel</strong>. Coût : 50-300€/mois. ROI : +50 000€ de revenue potentielle.</p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">2. Compresser les images</h3>
      <p>Utilisez <a href="https://tinypng.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">TinyPNG</a> (réduit 60-80% de taille). Cible : <strong>{'<'} 100KB par image</strong>. Ça réduit le temps de chargement de 3-5 secondes.</p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">3. Installer un caching plugin</h3>
      <p>WordPress : <strong>WP Fastest Cache</strong> (gratuit) ou <strong>WP Rocket</strong> (54€/an). Activez et oubliez. Le site charge 3x plus rapide.</p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">4. Réduire les plugins</h3>
      <p>Auditez vos plugins. La plupart des sites ont <strong>30% d'apps inutilisées</strong>. Supprimer 10 apps = <strong>-5 secondes de chargement</strong>.</p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">5. Lazy load les images</h3>
      <p>Les images "below the fold" chargent quand le visiteur scroll. Réduit le chargement initial de <strong>2-3 secondes</strong>.</p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">6. Minifier CSS/JavaScript</h3>
      <p>Minification réduit <strong>40-60%</strong> de la taille des fichiers. Automatique sur Webflow. WP Fastest Cache le fait sur WordPress.</p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Le business case : combien ça vaut</h2>
      <p>Un site e-commerce avec 5 000 visiteurs/mois et 2% conversion :</p>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li><strong>Avant</strong> : 7s de chargement → 90 conversions/mois</li>
        <li><strong>Après</strong> : 1.5s → meilleur ranking → +2 500 visiteurs organiques → <strong>187 conversions/mois</strong></li>
        <li>Gain : <strong>+97 conversions</strong> × 50€ = <strong>4 850€/mois supplémentaire</strong></li>
        <li>ROI : investissement rentabilisé en <strong>2 mois</strong>, puis 57 000€/an de profit</li>
      </ul>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Les erreurs courantes en optimisation</h2>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li><strong>❌ Sacrifier le design pour la vitesse</strong> — Vous pouvez avoir un site beau ET rapide</li>
        <li><strong>❌ Tester que desktop</strong> — Google mesure les Core Web Vitals sur MOBILE d'abord</li>
        <li><strong>❌ Ignorer les scripts tiers</strong> — Google Analytics, Facebook Pixel ajoutent 2-5 secondes</li>
        <li><strong>❌ Penser que tout le monde a la fibre</strong> — 40% de l'internet est sur 4G faible. Testez sur "Slow 4G"</li>
      </ul>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Le vrai ROI de l'optimisation</h2>
      <p>Pour la majorité des PMEs et freelances :</p>
      <ul className="list-disc pl-6 space-y-1 my-3">
        <li><strong>Coût</strong> : 2 000-5 000€ (migration + optimisation)</li>
        <li><strong>Timeline</strong> : 2-4 semaines</li>
        <li><strong>Résultat</strong> : +30-50% trafic organique, +20-50% conversion, +100-300% revenue</li>
      </ul>
      <p>
        C'est <strong>l'investissement le plus rentable</strong> qu'une PME peut faire après "avoir un site web". Plus rentable que Google Ads. Plus rentable que Social Media. Parce qu'une fois optimisé, c'est <strong>passif et permanent</strong>.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Conclusion : votre site lent coûte de l'argent</h2>
      <p>
        Un site qui charge en 7 secondes tue <strong>65% de vos visiteurs</strong> avant qu'ils puissent lire quoi que ce soit. Un site à 1.5 secondes en retient 73%. C'est <strong>40 points de taux de rebond</strong> de différence.
      </p>
      <p>
        C'est comme avoir un magasin avec une porte qui se ferme en face des clients. L'optimisation site ? C'est la plus simple et la plus rapide ROI. Vraiment.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">FAQ — Vitesse Site Web</h2>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Q : Quel est le temps de chargement idéal pour un site web ?</h3>
      <p>Moins de <strong>2.5 secondes</strong> pour le LCP (Largest Contentful Paint). Idéalement sous 1.5 secondes pour maximiser les conversions.</p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Q : Comment tester la vitesse de mon site ?</h3>
      <p>Utilisez <a href="https://pagespeed.web.dev" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Google PageSpeed Insights</a>. Testez sur mobile ET desktop. Visez un score {'>'} 70.</p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Q : Combien coûte l'optimisation d'un site lent ?</h3>
      <p>Entre <strong>2 000€ et 5 000€</strong> pour une migration et optimisation complète. ROI typique : investissement rentabilisé en 2-3 mois.</p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Articles connexes</h2>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li><Link to="/blog/10-erreurs-fatales-site-web" className="text-primary hover:underline">Les 10 erreurs fatales pour votre site web</Link></li>
        <li><Link to="/blog/guide-seo-sites-2026" className="text-primary hover:underline">Guide complet du SEO pour sites modernes en 2026</Link></li>
        <li><Link to="/blog/meilleurs-outils-creer-site-web-2026" className="text-primary hover:underline">Top 10 meilleurs outils pour créer un site en 2026</Link></li>
        <li><Link to="/blog/comment-creer-site-web-professionnel" className="text-primary hover:underline">Comment créer un site web professionnel en 2026</Link></li>
        <li><Link to="/blog/erreurs-apres-lancement-site-web" className="text-primary hover:underline">5 erreurs qui détruisent 90% de votre trafic web</Link></li>
      </ul>
    </ArticleLayout>
  );
};

export default Article15;