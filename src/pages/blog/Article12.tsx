import ArticleLayout from '@/components/blog/ArticleLayout';
import { Link } from 'react-router-dom';
import article12Hero from '@/assets/blog/article12-hero.jpg';

const howToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "Comment configurer WordPress pour le SEO en 2026",
  "description": "Guide complet pour configurer WordPress afin de maximiser son SEO : RankMath, vitesse, Core Web Vitals, backlinks et indexation Google.",
  "inLanguage": "fr-FR",
  "totalTime": "P1D",
  "tool": [
    { "@type": "HowToTool", "name": "WordPress" },
    { "@type": "HowToTool", "name": "Plugin RankMath SEO" },
    { "@type": "HowToTool", "name": "Google Search Console" },
    { "@type": "HowToTool", "name": "Google Analytics" }
  ],
  "step": [
    {
      "@type": "HowToStep",
      "position": 1,
      "name": "Vérifier les prérequis",
      "text": "Disposer d'un hébergement performant, d'une version à jour de WordPress, d'un thème léger et d'un accès admin au site."
    },
    {
      "@type": "HowToStep",
      "position": 2,
      "name": "Installer RankMath",
      "text": "Installer et activer le plugin RankMath SEO, meilleur qu'Yoast en 2026. Lancer le Setup Wizard et connecter Google Search Console et Google Analytics."
    },
    {
      "@type": "HowToStep",
      "position": 3,
      "name": "Configurer le site dans RankMath",
      "text": "Renseigner les informations de l'entreprise (nom, logo, réseaux sociaux), activer les schemas (Organization, LocalBusiness, Article) et le sitemap XML."
    },
    {
      "@type": "HowToStep",
      "position": 4,
      "name": "Optimiser les titres et URLs",
      "text": "Définir des templates de titre avec mots-clés, des meta descriptions attractives et des URLs courtes, descriptives, sans stop-words."
    },
    {
      "@type": "HowToStep",
      "position": 5,
      "name": "Optimiser les images",
      "text": "Compresser les images (ShortPixel, Imagify), servir en WebP/AVIF, ajouter systématiquement le texte alternatif (alt) et activer le lazy loading natif."
    },
    {
      "@type": "HowToStep",
      "position": 6,
      "name": "Configurer la vitesse et les Core Web Vitals",
      "text": "Installer un plugin de cache (WP Rocket ou LiteSpeed), activer CDN Cloudflare, minifier CSS/JS, cibler LCP <2.5s, CLS <0.1, INP <200ms."
    },
    {
      "@type": "HowToStep",
      "position": 7,
      "name": "Optimiser le contenu (on-page SEO)",
      "text": "Rédiger des contenus de 1500+ mots avec un mot-clé principal, des synonymes, un H1 unique, des H2/H3 structurés et du maillage interne."
    },
    {
      "@type": "HowToStep",
      "position": 8,
      "name": "Travailler les backlinks et l'autorité",
      "text": "Obtenir des liens éditoriaux via guest posts, annuaires de qualité et partenariats, en ciblant des domaines au DR élevé et thématiquement pertinents."
    },
    {
      "@type": "HowToStep",
      "position": 9,
      "name": "Soumettre le site à Google",
      "text": "Vérifier la propriété dans Google Search Console, soumettre le sitemap.xml et demander l'indexation des pages clés via l'outil d'inspection URL."
    },
    {
      "@type": "HowToStep",
      "position": 10,
      "name": "Publier régulièrement (blogging SEO)",
      "text": "Publier 2 à 4 articles par mois ciblant des mots-clés de longue traîne, avec un maillage interne vers les pages piliers et les pages services."
    },
    {
      "@type": "HowToStep",
      "position": 11,
      "name": "Installer les plugins essentiels",
      "text": "Compléter avec des plugins essentiels : Wordfence (sécurité), UpdraftPlus (sauvegarde), WP Rocket (cache), Broken Link Checker (liens cassés)."
    }
  ]
};

const Article12 = () => {
  return (
    <ArticleLayout
      title="Comment configurer WordPress pour le SEO en 2026"
      description="Guide complet WordPress SEO 2026. Configuration RankMath, vitesse, Core Web Vitals, backlinks. Étape par étape pour débutants et avancés."
      keywords="wordpress seo, configurer wordpress seo, rankmath wordpress, seo wordpress 2026, guide wordpress, agence wordpress paris"
      readTime="13 min"
      date="Avril 2026"
      datePublished="2026-04-05"
      heroImage={article12Hero}
      wordCount={2500}
      extraStructuredData={howToSchema}
    >
      <p>
        WordPress est excellent pour le SEO. Mais seulement si <strong>configuré correctement</strong>. Mal configuré ? Vous perdez <strong>80% de votre potentiel SEO</strong>.
      </p>
      <p>
        Cet article vous montre exactement comment configurer WordPress pour dominer le SEO en 2026. C'est un guide pratique avec des actions copier-coller.
      </p>
      <p>
        Si vous préférez qu'un expert configure tout pour vous, <Link to="/contact" className="text-primary hover:underline font-semibold">contactez Trinity Studio à Paris</Link>.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Étape 0 : Prérequis</h2>
      <p>Assurez-vous que vous avez :</p>
      <ul className="list-disc pl-6 space-y-1 my-3">
        <li>Un hébergement décent (pas un truc à 2€/mois)</li>
        <li>WordPress actualisé</li>
        <li>Un thème performant</li>
        <li>Accès admin</li>
      </ul>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Étape 1 : Installer RankMath</h2>
      <p><strong>RankMath est LE plugin SEO en 2026.</strong> Meilleur que Yoast.</p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Installer</h3>
      <p>Allez à <strong>Plugins → Ajouter → Rechercher "RankMath SEO"</strong>. Installez la version gratuite.</p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Configurer</h3>
      <p>Suivez la "RankMath Setup Wizard" — connectez Google Search Console et Google Analytics.</p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Vérifier les settings</h3>
      <p>Allez à <strong>RankMath → Settings → General</strong>. Activez :</p>
      <ul className="list-disc pl-6 space-y-1 my-3">
        <li>✅ Focus Keyword Usage</li>
        <li>✅ Readability Analysis</li>
        <li>✅ SEO Analysis</li>
        <li>✅ Internal Linking Suggestions</li>
      </ul>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Étape 2 : Configurer votre site dans RankMath</h2>
      <p>Allez à <strong>RankMath → Settings → Titles & Meta</strong>.</p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Homepage</h3>
      <ul className="list-disc pl-6 space-y-1 my-3">
        <li><strong>Title</strong> : "Accueil | Votre Business Name" ({'<'} 60 caractères)</li>
        <li><strong>Meta Description</strong> : Description de votre site (150-160 caractères)</li>
      </ul>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Blog Posts</h3>
      <p>Format automatique : "%title% | %sitename%". Activez les breadcrumbs (fil d'Ariane).</p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Étape 3 : Optimiser les titres et URLs</h2>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Titres</h3>
      <ul className="list-disc pl-6 space-y-1 my-3">
        <li>H1 : Votre titre principal (contient mot-clé)</li>
        <li>Pas de plusieurs H1 par page</li>
        <li>H2/H3 : Logiquement hiérarchisés</li>
        <li>Pas de sauts (H1 → H3 directement)</li>
      </ul>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">URLs (slugs)</h3>
      <p>Changez les permalinks en <code className="bg-muted px-2 py-1 rounded text-sm">/%category%/%postname%/</code>. Les slugs doivent être courts, descriptifs, lowercase avec tirets.</p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Étape 4 : Optimiser les images</h2>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Compresser</h3>
      <p>Avant d'uploader, compressez avec <a href="https://tinypng.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">TinyPNG</a> ou <a href="https://squoosh.app" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Squoosh</a>. Cible : {'<'} 100KB par image.</p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Alt text</h3>
      <p>Pour chaque image, remplissez un alt text descriptif de 5-10 mots incluant le mot-clé si naturel.</p>
      <blockquote className="border-l-4 border-primary pl-4 my-6 italic text-muted-foreground">
        Bon : "Photo d'un site web professionnel créé avec Webflow" — Mauvais : "image1", "photo", "screenshot"
      </blockquote>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Étape 5 : Configuration vitesse et Core Web Vitals</h2>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Installer WP Fastest Cache</h3>
      <p>Installez et activez. Puis activez :</p>
      <ul className="list-disc pl-6 space-y-1 my-3">
        <li>✅ Caching</li>
        <li>✅ Minify CSS & JavaScript</li>
        <li>✅ Combine CSS & JS</li>
        <li>✅ GZIP Compression</li>
        <li>✅ Browser Caching</li>
      </ul>
      <p>Votre site sera <strong>2-3x plus rapide immédiatement</strong>.</p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Vérifier la vitesse</h3>
      <p>Allez à <a href="https://pagespeed.web.dev" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">PageSpeed Insights</a>. Vous devriez voir un score {'>'} 70.</p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Core Web Vitals</h3>
      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse border border-border text-sm">
          <thead>
            <tr className="bg-muted">
              <th className="border border-border p-3 text-left font-bold">Métrique</th>
              <th className="border border-border p-3 text-left font-bold">Cible</th>
              <th className="border border-border p-3 text-left font-bold">Signification</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-3 font-semibold">LCP</td><td className="border border-border p-3">{'<'} 2.5 sec</td><td className="border border-border p-3">Temps de chargement du plus gros élément</td></tr>
            <tr className="bg-muted/50"><td className="border border-border p-3 font-semibold">FID</td><td className="border border-border p-3">{'<'} 100ms</td><td className="border border-border p-3">Délai de réponse au premier clic</td></tr>
            <tr><td className="border border-border p-3 font-semibold">CLS</td><td className="border border-border p-3">{'<'} 0.1</td><td className="border border-border p-3">Stabilité visuelle de la page</td></tr>
          </tbody>
        </table>
      </div>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Étape 6 : Optimiser le contenu (on-page SEO)</h2>
      <p>Chaque article doit inclure le mot-clé dans :</p>
      <ul className="list-disc pl-6 space-y-1 my-3">
        <li>Titre (H1)</li>
        <li>Premiers 100 mots</li>
        <li>Au moins un H2</li>
        <li>Alt text d'au moins une image</li>
      </ul>
      <p>Écrivez jusqu'à <strong>Content Score {'>'} 70</strong> et <strong>Readability Score {'>'} 60</strong> dans RankMath.</p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Étape 7 : Backlinks et autorité</h2>
      <ol className="list-decimal pl-6 space-y-2 my-4">
        <li>Écrivez un article excellent sur votre sujet</li>
        <li>Trouvez 10 sites dans votre niche</li>
        <li>Contactez les éditeurs et proposez un guest post</li>
        <li>Incluez un lien vers votre article</li>
      </ol>
      <p>Si vous êtes local (<strong>agence à Paris</strong>, plombier à Lyon), créez votre <strong>Google My Business</strong>. Ça peut générer 20-30% de votre trafic.</p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Étape 8 : Soumettre à Google</h2>
      <ol className="list-decimal pl-6 space-y-2 my-4">
        <li>Allez à <a href="https://search.google.com/search-console/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Google Search Console</a></li>
        <li>Ajoutez votre site</li>
        <li>Allez à <strong>Sitemaps → Ajouter/tester</strong></li>
        <li>Entrez <code className="bg-muted px-2 py-1 rounded text-sm">https://votresite.com/sitemap.xml</code></li>
      </ol>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Étape 9 : Blogging pour le SEO</h2>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li><strong>Fréquence</strong> : Au moins 1 article tous les 2 semaines, idéalement 1/semaine</li>
        <li><strong>Stratégie long-tail</strong> : 80% mots-clés long-tail (3-5 mots), 20% short-tail</li>
        <li><strong>Interlinking</strong> : Liez vos articles entre eux avec des liens naturels</li>
      </ul>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Étape 10 : Plugins essentiels</h2>
      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse border border-border text-sm">
          <thead>
            <tr className="bg-muted">
              <th className="border border-border p-3 text-left font-bold">Plugin</th>
              <th className="border border-border p-3 text-left font-bold">Fonction</th>
              <th className="border border-border p-3 text-left font-bold">Prix</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-3 font-semibold">RankMath</td><td className="border border-border p-3">SEO complet</td><td className="border border-border p-3">Gratuit</td></tr>
            <tr className="bg-muted/50"><td className="border border-border p-3 font-semibold">WP Fastest Cache</td><td className="border border-border p-3">Performance</td><td className="border border-border p-3">Gratuit</td></tr>
            <tr><td className="border border-border p-3 font-semibold">Wordfence</td><td className="border border-border p-3">Sécurité</td><td className="border border-border p-3">Gratuit</td></tr>
            <tr className="bg-muted/50"><td className="border border-border p-3 font-semibold">Broken Link Checker</td><td className="border border-border p-3">Détecte liens cassés</td><td className="border border-border p-3">Gratuit</td></tr>
            <tr><td className="border border-border p-3 font-semibold">Akismet</td><td className="border border-border p-3">Anti-spam</td><td className="border border-border p-3">Gratuit</td></tr>
          </tbody>
        </table>
      </div>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Checklist finale avant lancement</h2>
      <ul className="list-disc pl-6 space-y-1 my-3">
        <li>✅ RankMath installé et configuré</li>
        <li>✅ WP Fastest Cache activé</li>
        <li>✅ Images compressées et alt text</li>
        <li>✅ PageSpeed {'>'} 70</li>
        <li>✅ Core Web Vitals verts</li>
        <li>✅ Google Search Console connecté</li>
        <li>✅ Sitemap soumis</li>
        <li>✅ Google My Business créé (si local)</li>
        <li>✅ Site en HTTPS</li>
        <li>✅ 5 premiers articles écrits et optimisés</li>
      </ul>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Erreurs courantes à éviter</h2>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li>❌ Installer trop de plugins (site devient lent)</li>
        <li>❌ Écrire pour Google au lieu des humains</li>
        <li>❌ Oublier les images</li>
        <li>❌ Pas mettre à jour WordPress/plugins</li>
        <li>❌ Changer vos URLs après publication</li>
        <li>❌ Pas faire de internal linking</li>
      </ul>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Résumé en 5 étapes rapides</h2>
      <ol className="list-decimal pl-6 space-y-2 my-4">
        <li>Installez RankMath</li>
        <li>Installez WP Fastest Cache</li>
        <li>Optimisez vos images</li>
        <li>Connectez Google Search Console</li>
        <li>Écrivez 5 articles optimisés</li>
      </ol>
      <p>Vous avez <strong>80% du SEO</strong>. Les 20% restants c'est les backlinks (vient avec le temps).</p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Monitoring continu</h2>
      <p>Chaque mois : vérifier Google Search Console, vitesse, backlinks, écrire 2-4 nouveaux articles, mettre à jour ancien contenu.</p>
      <blockquote className="border-l-4 border-primary pl-4 my-6 italic text-muted-foreground">
        Après 3 mois : trafic visible. Après 6 mois : trafic significatif. Après 12 mois : trafic passif continu.
      </blockquote>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Conclusion : WordPress SEO, c'est faisable</h2>
      <p>WordPress bien configuré peut dominer votre niche. Les 11 étapes ci-dessus vous donnent la fondation. Le reste est contenu continu + backlinks + patience.</p>
      <p className="mt-4">
        <strong>Besoin d'aide ?</strong> Trinity Studio à Paris peut configurer votre WordPress SEO et créer un plan de contenu.{' '}
        <Link to="/contact" className="text-primary hover:underline font-semibold">Consultez-nous →</Link>
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Articles connexes</h2>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li><Link to="/blog/guide-seo-sites-2026" className="text-primary hover:underline">Guide complet du SEO pour sites modernes en 2026</Link></li>
        <li><Link to="/blog/webflow-vs-wordpress-vs-framer-2026" className="text-primary hover:underline">Webflow vs WordPress vs Framer en 2026</Link></li>
        <li><Link to="/blog/meilleurs-outils-creer-site-web-2026" className="text-primary hover:underline">Top 10 meilleurs outils pour créer un site en 2026</Link></li>
        <li><Link to="/blog/comment-creer-site-web-professionnel" className="text-primary hover:underline">Comment créer un site web professionnel en 2026</Link></li>
        <li><Link to="/blog/10-erreurs-fatales-site-web" className="text-primary hover:underline">Les 10 erreurs fatales pour votre site web</Link></li>
      </ul>
      <h2>À lire aussi</h2>
      <ul>
          <li><a href="/migration/wordpress-detourne">Sortir l'application d'un site WordPress détourné</a></li>
      </ul>
    </ArticleLayout>
  );
};

export default Article12;
