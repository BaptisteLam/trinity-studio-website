import ArticleLayout from '@/components/blog/ArticleLayout';
import { Link } from 'react-router-dom';
import article10Hero from '@/assets/blog/article10-hero.jpg';

const Article10 = () => {
  return (
    <ArticleLayout
      title="Guide complet du SEO pour sites modernes en 2026"
      description="Guide SEO complet 2026. Core Web Vitals, meta tags, backlinks, contenu. Webflow, WordPress, Framer. Optimisation détaillée pas à pas."
      keywords="SEO 2026, optimisation site web, core web vitals, webflow seo, wordpress seo, framer seo, guide seo complet, agence SEO Paris"
      readTime="16 min"
      date="Avril 2026"
      datePublished="2026-04-03"
      heroImage={article10Hero}
      wordCount={2800}
    >
      <p>
        Le SEO en 2026 c'est plus compliqué et plus simple en même temps. Plus compliqué parce que Google a des centaines de critères de ranking. Plus simple parce que les trois critères <strong>VRAIMENT importants</strong> sont clairs : <strong>contenu, Core Web Vitals, autorité (backlinks)</strong>.
      </p>
      <p>
        Cet article est un guide complet et pratique. Pas de bullshit. Juste ce qui marche VRAIMENT en 2026. Et ça marche sur Webflow, WordPress, Framer, et pratiquement tous les outils modernes.
      </p>
      <p>
        Si vous avez besoin d'un <strong>audit SEO personnalisé</strong>, <Link to="/contact" className="text-primary hover:underline font-semibold">contactez Trinity Studio à Paris</Link>.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Les 3 piliers du SEO en 2026</h2>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Pilier 1 : Contenu de qualité</h3>
      <p>Votre page doit répondre à la question du visiteur <strong>mieux que vos compétiteurs</strong>. Vous devez écrire le meilleur contenu sur votre sujet. Point.</p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Pilier 2 : Expérience utilisateur (Core Web Vitals)</h3>
      <p>Votre site doit être rapide, mobile-friendly et facile à naviguer. Google mesure ceci avec trois métriques : <strong>LCP, FID, CLS</strong>.</p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Pilier 3 : Autorité & Confiance</h3>
      <p>Vous devez être une autorité. Comment ? <strong>Backlinks. Mentions. Avis. Données structurées.</strong> Quelqu'un d'autre doit vous recommander.</p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Section 1 : Contenu qui ranke</h2>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">1.1 Mots-clés : ne pas les oublier</h3>
      <p><strong>La formule gagnante</strong> : Volume moyen (500-5000 rech/mois) + Competition basse-moyen.</p>
      <p>Volume très élevé (50k+) = Google dominé par des géants. Volume très bas ({'<'} 50) = personne cherche. Volume 500-5000 = sweet spot.</p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">1.2 Structure du contenu</h3>
      <p>Google aime les contenus bien structurés :</p>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li>Un seul H1 par page (votre titre principal)</li>
        <li>Ne jamais sauter un niveau (pas H1 → H3 directement)</li>
        <li>Hiérarchie logique H1 → H2 → H3</li>
        <li>Intro 100-150 mots, paragraphes 150-300 mots</li>
      </ul>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">1.3 Longueur et profondeur</h3>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li><strong>Guide complet</strong> : 2000-3000 mots minimum</li>
        <li><strong>Article d'expertise</strong> : 1500-2500 mots</li>
        <li><strong>Page de service</strong> : 800-1500 mots</li>
      </ul>
      <blockquote className="border-l-4 border-primary pl-4 my-6 italic text-muted-foreground">
        Un article de 500 mots parfait {'>'} article de 3000 mots rempli de filler.
      </blockquote>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">1.4 Intégration naturelle des mots-clés</h3>
      <p>Votre mot-clé principal doit être présent dans :</p>
      <ul className="list-disc pl-6 space-y-1 my-3">
        <li><strong>Titre (H1)</strong> — OBLIGATOIRE</li>
        <li><strong>Premiers 100 mots</strong> — OBLIGATOIRE</li>
        <li><strong>Titres H2/H3</strong> — Au moins une fois</li>
        <li><strong>URL/slug</strong> — Idéal</li>
        <li><strong>Alt text des images</strong> — Si applicable</li>
      </ul>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Section 2 : Core Web Vitals</h2>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">2.1 LCP (Largest Contentful Paint)</h3>
      <p><strong>Cible Google : {'<'} 2.5 secondes.</strong> Serveur rapide, images optimisées, lazy loading.</p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">2.2 FID (First Input Delay)</h3>
      <p><strong>Cible Google : {'<'} 100ms.</strong> Minimiser le JavaScript, defer les scripts lourds.</p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">2.3 CLS (Cumulative Layout Shift)</h3>
      <p><strong>Cible Google : {'<'} 0.1.</strong> Dimensions fixes pour images/vidéos, pas de contenu qui shift.</p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">2.4 Outils de test gratuits</h3>
      <ul className="list-disc pl-6 space-y-1 my-3">
        <li><a href="https://pagespeed.web.dev" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Google PageSpeed Insights</a></li>
        <li><a href="https://gtmetrix.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">GTmetrix</a></li>
        <li>Lighthouse (dans Chrome DevTools)</li>
      </ul>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">2.5 Vitesse par plateforme</h3>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li><strong>Webflow</strong> : Excellent. Déjà optimisé. Attention au JS custom.</li>
        <li><strong>WordPress</strong> : Dépend de l'hébergement et plugins. Utilisez WP Fastest Cache.</li>
        <li><strong>Framer</strong> : Extrêmement rapide. React optimisé.</li>
      </ul>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Section 3 : Technical SEO</h2>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">3.1 Sitemaps et robots.txt</h3>
      <p>Google utilise deux fichiers essentiels : <strong>sitemap.xml</strong> (liste toutes vos pages) et <strong>robots.txt</strong> (dit à Google quoi crawler).</p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">3.2 Meta tags essentiels</h3>
      <p>Chaque page doit avoir : <strong>Title</strong> ({'<'} 60 caractères), <strong>Meta description</strong> (150-160 caractères), <strong>Canonical URL</strong>, <strong>Open Graph</strong>.</p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">3.3 Schema Markup (données structurées)</h3>
      <p>Google comprend mieux votre contenu avec le Schema Markup (JSON-LD). Google vous récompense en montrant des "rich snippets" dans les résultats.</p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">3.4 Mobile-Friendly</h3>
      <p>Plus de 60% du trafic vient du mobile. Points clés : font min 16px, boutons tapables min 44x44px, pas de horizontal scroll, viewport tag présent.</p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Section 4 : Backlinks et Autorité</h2>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Stratégies de backlinks efficaces</h3>
      <ol className="list-decimal pl-6 space-y-3 my-4">
        <li><strong>Guest posting</strong> — Écrivez pour d'autres blogs avec un lien retour</li>
        <li><strong>Directories</strong> — Google Business Profile, PagesJaunes, Kompass (gratuits)</li>
        <li><strong>Contenu "linkable"</strong> — Créez un contenu tellement bon que les gens le lient naturellement</li>
        <li><strong>Relations et PR</strong> — Construisez des relations avec d'autres sites/blogueurs</li>
      </ol>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Local SEO (Paris, Île-de-France)</h3>
      <p><strong>Google My Business : OBLIGATOIRE.</strong> Remplissez complètement, demandez des avis, postez régulièrement. "Agence web Paris" → GMB en premier.</p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Section 5 : SEO par plateforme</h2>

      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse border border-border text-sm">
          <thead>
            <tr className="bg-muted">
              <th className="border border-border p-3 text-left font-bold">Plateforme</th>
              <th className="border border-border p-3 text-left font-bold">SEO natif</th>
              <th className="border border-border p-3 text-left font-bold">Plugin recommandé</th>
              <th className="border border-border p-3 text-left font-bold">Vitesse</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-3 font-semibold">Webflow</td><td className="border border-border p-3">Excellent</td><td className="border border-border p-3">Aucun nécessaire</td><td className="border border-border p-3">Très rapide</td></tr>
            <tr className="bg-muted/50"><td className="border border-border p-3 font-semibold">WordPress</td><td className="border border-border p-3">Bon (avec plugins)</td><td className="border border-border p-3">RankMath + WP Fastest Cache</td><td className="border border-border p-3">Variable</td></tr>
            <tr><td className="border border-border p-3 font-semibold">Framer</td><td className="border border-border p-3">Basique</td><td className="border border-border p-3">Sitemap manuel</td><td className="border border-border p-3">Extrêmement rapide</td></tr>
          </tbody>
        </table>
      </div>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Section 6 : Measuring et Monitoring</h2>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li><strong>Google Search Console</strong> — Mots-clés, position, CTR, erreurs crawl</li>
        <li><strong>Google Analytics 4</strong> — Trafic, comportement, conversions</li>
        <li><strong>Outils payants</strong> — Ahrefs (200$/mois), SEMrush (120$/mois), Moz Pro (99$/mois)</li>
      </ul>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Plan d'action SEO en 4 semaines</h2>
      <div className="space-y-4 my-4">
        <div className="p-4 bg-muted/30 rounded-lg">
          <p className="font-bold text-foreground">Semaine 1 : Foundation</p>
          <p>Mobile-friendly test, Core Web Vitals, soumettre sitemap.xml, robots.txt</p>
        </div>
        <div className="p-4 bg-muted/30 rounded-lg">
          <p className="font-bold text-foreground">Semaine 2 : On-Page</p>
          <p>Titles {'<'} 60 chars, meta descriptions, alt text images, hiérarchie H1/H2/H3</p>
        </div>
        <div className="p-4 bg-muted/30 rounded-lg">
          <p className="font-bold text-foreground">Semaine 3 : Contenu</p>
          <p>1-2 articles longs (2000+ mots), mots-clés, images, internal links</p>
        </div>
        <div className="p-4 bg-muted/30 rounded-lg">
          <p className="font-bold text-foreground">Semaine 4 : Promotion</p>
          <p>Soumettre URLs à GSC, réseaux sociaux, guest posts, Google My Business</p>
        </div>
      </div>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Conclusion : SEO est un marathon, pas un sprint</h2>
      <p>Bon contenu + vitesse + autorité = trafic dans 3-6 mois. Mais une fois que vous rankez, le trafic est passif et continu. Un article en position 1 peut vous générer des clients pendant 2 ans.</p>
      <p className="mt-4">
        <strong>Besoin d'un audit SEO complet ?</strong> Trinity Studio à Paris peut créer un plan d'action personnalisé pour votre site.{' '}
        <Link to="/contact" className="text-primary hover:underline font-semibold">Consultez-nous →</Link>
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Articles connexes</h2>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li><Link to="/blog/meilleurs-outils-creer-site-web-2026" className="text-primary hover:underline">Top 10 meilleurs outils pour créer un site en 2026</Link></li>
        <li><Link to="/blog/comment-configurer-wordpress-seo-2026" className="text-primary hover:underline">Comment configurer WordPress pour le SEO en 2026</Link></li>
        <li><Link to="/blog/webflow-vs-wordpress-vs-framer-2026" className="text-primary hover:underline">Webflow vs WordPress vs Framer en 2026</Link></li>
        <li><Link to="/blog/site-web-qui-rapporte-clients" className="text-primary hover:underline">7 éléments pour un site qui rapporte des clients</Link></li>
        <li><Link to="/blog/10-erreurs-fatales-site-web" className="text-primary hover:underline">Les 10 erreurs fatales pour votre site web</Link></li>
      </ul>
    </ArticleLayout>
  );
};

export default Article10;
