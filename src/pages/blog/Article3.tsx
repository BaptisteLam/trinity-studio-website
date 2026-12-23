import ArticleLayout from '@/components/blog/ArticleLayout';
import heroImage from '@/assets/blog/article3-hero.jpg';

const Article3 = () => {
  return (
    <ArticleLayout
      title="Site web qui rapporte : 7 éléments clés en 2026"
      description="85% des sites web ne génèrent aucun client. Découvrez les 7 éléments indispensables pour transformer votre site en machine à clients. Conseils d'agence web Paris."
      keywords="site web qui rapporte, créer un site qui génère clients, site web clients, conversion site web, augmenter conversions site, agence web Paris"
      readTime="18 min"
      date="Avril 2026"
      datePublished="2026-03-20"
      heroImage={heroImage}
      wordCount={3000}
    >
      <h2>Introduction (Le problème)</h2>
      <p>Vous avez un site web.</p>
      <p>Mais <strong>voici la vérité difficile</strong> :</p>
      <p><strong>85% des sites web ne génèrent AUCUN client.</strong></p>
      <p>Pourquoi ? Parce qu'avoir un site ≠ avoir un site qui rapporte.</p>
      <p>La différence entre :</p>
      <ul>
        <li>Un site qui reste invisible et ne rapporte rien</li>
        <li>Un site qui génère 5-10 clients par mois</li>
      </ul>
      <p><strong>Ce sont ces 7 éléments.</strong></p>
      <p>Manquez un seul de ces éléments, et votre site devient une <strong>dépense inutile au lieu d'une machine à clients</strong>.</p>

      <hr />

      <h2>La vérité sur les sites qui échouent</h2>
      <h3>Les statistiques qui font peur</h3>
      <ul>
        <li><strong>92%</strong> des visiteurs quittent un site en moins de 3 secondes s'il n'est pas attrayant</li>
        <li><strong>68%</strong> abandonnent leur panier s'il y a des frictions</li>
        <li><strong>44%</strong> ne reviennent jamais si l'expérience est mauvaise</li>
        <li><strong>88%</strong> ne font confiance à un site avec un mauvais design</li>
      </ul>
      <p><strong>Traduction</strong> : Votre site a 3 secondes pour convaincre. Une erreur = un client perdu.</p>

      <hr />

      <h2>Élément 1 : Une proposition de valeur CRISTAL CLEAR</h2>
      <p><strong>C'est l'élément le plus important. Et aussi le plus souvent raté.</strong></p>

      <h3>Qu'est-ce qu'une proposition de valeur ?</h3>
      <p>C'est la réponse en 3-5 secondes à la question implicite du visiteur : <strong>"Pourquoi je devrais rester sur ce site ?"</strong></p>

      <h3>L'erreur classique</h3>
      <p>❌ <strong>Mauvais</strong> :</p>
      <ul>
        <li>"Nous sommes une agence digitale spécialisée dans les solutions web intégrées"</li>
        <li>"Solutions innovantes pour votre transformation numérique"</li>
        <li>"Expertise depuis 15 ans"</li>
      </ul>
      <p><strong>Pourquoi c'est mauvais ?</strong> C'est vague, parle DE VOUS pas du client, n'offre aucun bénéfice clair.</p>

      <h3>Le bon modèle</h3>
      <p>✅ <strong>Bon</strong> :</p>
      <ul>
        <li>"Augmentez votre chiffre d'affaires de 30% en 6 mois avec notre stratégie marketing éprouvée"</li>
        <li>"Créez votre site en 48h, prêt à vendre"</li>
        <li>"Récupérez 2h par jour grâce à notre automation CRM"</li>
      </ul>

      <h3>La formule parfaite</h3>
      <pre><code>[Bénéfice concret] + [Spécificité chiffrée] + [Délai] = Proposition irrésistible</code></pre>

      <h3>Exemple secteur par secteur</h3>
      <table>
        <thead>
          <tr><th>Secteur</th><th>Mauvais</th><th>BON</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Freelance</strong></td><td>"Je suis développeur web"</td><td>"Sites web qui rapportent 5-10 clients/mois"</td></tr>
          <tr><td><strong>SaaS</strong></td><td>"Plateforme CRM"</td><td>"Fermez 40% plus de deals avec notre CRM"</td></tr>
          <tr><td><strong>Coaching</strong></td><td>"Coaching business"</td><td>"Passez de 5k€ à 50k€/mois en 6 mois"</td></tr>
          <tr><td><strong>E-commerce</strong></td><td>"Boutique en ligne"</td><td>"Lancez votre boutique et vendez dès demain"</td></tr>
          <tr><td><strong>Consulting</strong></td><td>"Conseil stratégique"</td><td>"Augmentez votre EBITDA de 25% en 90 jours"</td></tr>
          <tr><td><strong>Agence</strong></td><td>"Agence marketing"</td><td>"Tripler votre trafic SEO en 12 mois"</td></tr>
        </tbody>
      </table>

      <h3>Où placer la proposition de valeur</h3>
      <p>✅ <strong>OBLIGATOIRE</strong> : Titre principal (H1), sous-titre hero, meta description SEO, première ligne du contenu, bouton CTA.</p>
      <p>❌ <strong>À éviter</strong> : Caché dans le footer, dans le menu seulement, trop long (max 10 mots).</p>

      <h3>Test simple pour valider</h3>
      <p>Montrez votre homepage à quelqu'un qui ne vous connaît pas. Posez UNE question : <strong>"Sans lire d'autre texte, que propose ce site ?"</strong> S'il ne peut pas répondre en 3 secondes → votre proposition est trop floue.</p>

      <hr />

      <h2>Élément 2 : Un design professionnel (le jugement en 0.05 secondes)</h2>
      <p><strong>C'est objectif</strong> : Un site amateur ne vend pas.</p>

      <h3>Pourquoi le design compte autant</h3>
      <p>Le cerveau humain juge en <strong>0.05 secondes</strong>. Cette décision est basée sur les couleurs, la typographie, l'espacement, l'image de marque.</p>

      <h3>Les éléments d'un design professionnel</h3>
      <h4>1. Hiérarchie visuelle claire</h4>
      <pre><code>{`1. Titre principal (h1) - Le plus gros, le plus visible
2. Sous-titre - Explique le titre
3. Image/vidéo - Donne confiance
4. Bénéfices clés - Pourquoi agir
5. Preuve sociale - Témoignages, avis
6. CTA - Bouton d'action`}</code></pre>

      <h4>2. Typographie cohérente</h4>
      <ul>
        <li>Maximum 2 polices (1 pour titres, 1 pour corps)</li>
        <li>Police lisible (pas de Comic Sans)</li>
        <li>Taille lisible (minimum 16px pour le corps)</li>
      </ul>

      <h4>3. Palette de couleurs</h4>
      <ul>
        <li>1 couleur principale (votre marque)</li>
        <li>1-2 couleurs secondaires</li>
        <li>Beaucoup de blanc/espace</li>
        <li>Contraste suffisant (lisibilité)</li>
      </ul>

      <h4>4. Espacement (whitespace)</h4>
      <p>L'espace blanc n'est pas "vide". C'est du design. <strong>Ratio recommandé</strong> : 40% d'espace blanc / 60% de contenu.</p>

      <h4>5. Images de qualité</h4>
      <ul>
        <li>Professionnelles (pas d'images pixelisées)</li>
        <li>Pertinentes (pas d'images génériques)</li>
        <li>Optimisées (chargement rapide)</li>
        <li>Cohérentes (même style)</li>
      </ul>

      <h4>6. Responsive design</h4>
      <p><strong>Indispensable</strong> : 70% du trafic vient du mobile. CTA facile à cliquer, menus adaptés, temps de chargement rapide.</p>

      <h4>7. Cohérence globale</h4>
      <p>Tous les éléments visuels doivent "parler la même langue" : même style de boutons, d'icônes, d'images.</p>

      <hr />

      <h2>Élément 3 : Des appels à l'action visibles et irrésistibles</h2>
      <p><strong>Un site sans CTA efficace = des clients perdus.</strong></p>

      <h3>Erreurs courantes</h3>
      <p>❌ <strong>Mauvais CTA</strong> : "Envoyer", "Valider", "OK", "Cliquez ici" - Petit, gris, perdu dans la page.</p>
      <p>✅ <strong>Bon CTA</strong> : "Réserver mon appel gratuit", "Voir la démo (gratuit)", "Commencer maintenant" - Grand, couleur contrastante, visible.</p>

      <h3>Les 3 règles du CTA efficace</h3>
      <h4>Règle 1 : Verbe d'action clair</h4>
      <ul>
        <li>❌ "Valider" → ✅ "Réserver un appel de 15 min"</li>
        <li>❌ "Envoyer" → ✅ "Recevoir mon devis gratuit"</li>
      </ul>

      <h4>Règle 2 : Visible et accessible</h4>
      <ul>
        <li><strong>Couleur contrastante</strong> : Doit se détacher du reste</li>
        <li><strong>Position stratégique</strong> : Après chaque argument, minimum 2-3 sur la page</li>
        <li><strong>Taille</strong> : Suffisamment grand pour mobile</li>
      </ul>

      <h4>Règle 3 : Créer de l'urgence (optionnel mais puissant)</h4>
      <ul>
        <li>❌ "Réserver un appel" → ✅ "Réserver mon appel gratuit (5 spots restants)"</li>
        <li>❌ "Commencer" → ✅ "Débloquer l'accès aujourd'hui (avant demain 23h59)"</li>
      </ul>

      <h3>Placement optimal des CTA</h3>
      <table>
        <thead>
          <tr><th>Position</th><th>Impact</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Header hero</strong></td><td>⭐⭐⭐⭐⭐ CRITIQUE</td></tr>
          <tr><td><strong>Après chaque section d'argument</strong></td><td>⭐⭐⭐⭐⭐ TRÈS IMPORTANT</td></tr>
          <tr><td><strong>Après chaque preuve sociale</strong></td><td>⭐⭐⭐⭐ Important</td></tr>
          <tr><td><strong>Sticky (bas de l'écran)</strong></td><td>⭐⭐⭐⭐ Très efficace mobile</td></tr>
          <tr><td><strong>Footer</strong></td><td>⭐⭐ Secondaire</td></tr>
        </tbody>
      </table>

      <hr />

      <h2>Élément 4 : Des preuves sociales CONCRÈTES</h2>
      <p><strong>Les gens ne vous font confiance que s'il y a des preuves.</strong></p>
      <p><strong>Statistique clé</strong> : 92% des décisions d'achat sont influencées par les avis d'autres. Sans preuves = pas de clients.</p>

      <h3>Types de preuves sociales</h3>
      <h4>1. Avis clients (testimonials) — Le PLUS puissant</h4>
      <p><strong>Éléments importants</strong> :</p>
      <ul>
        <li>✅ Nom et entreprise/position (OBLIGATOIRE)</li>
        <li>✅ Photo du client (augmente crédibilité de 70%)</li>
        <li>✅ Résultat chiffré (€, %, mois)</li>
        <li>✅ Citation courte (15-30 mots)</li>
        <li>✅ Lien vers leur site/LinkedIn si possible</li>
      </ul>
      <p><strong>Erreur courante</strong> : "Excellent service !" — Anonyme → C'est useless</p>
      <p><strong>À faire</strong> : Minimum 3-5 avis visibles sur homepage, variés et actualisés.</p>

      <h4>2. Résultats clients (case studies)</h4>
      <p>Format : Client + problème initial + solution + résultats chiffrés + photo/logo.</p>

      <h4>3. Chiffres d'impact</h4>
      <ul>
        <li>✅ "500+ clients satisfaits"</li>
        <li>✅ "15M€ de CA générés pour nos clients"</li>
        <li>✅ "4.8/5 étoiles (487 avis)"</li>
        <li>✅ "98% de satisfaction client"</li>
      </ul>

      <h4>4. Certifications et prix</h4>
      <p>Badges professionnels, prix gagnés, partenariats avec grandes marques.</p>

      <h3>La hiérarchie de la preuve sociale</h3>
      <ol>
        <li>Avis clients nommés (PLUS puissant)</li>
        <li>Case studies détaillées</li>
        <li>Résultats chiffrés ("500+ clients")</li>
        <li>Certifications/prix</li>
        <li>Logos de clients connus</li>
        <li>Témoignage anonyme (MOINS puissant)</li>
      </ol>
      <p>❌ <strong>Erreur critique</strong> : Fake reviews / faux témoignages. Ça détruit votre crédibilité. Ne le faites JAMAIS.</p>

      <hr />

      <h2>Élément 5 : Une structure simple et logique</h2>
      <p><strong>Le visiteur ne doit pas réfléchir.</strong></p>

      <h3>La structure idéale d'une homepage</h3>
      <ol>
        <li><strong>HEADER + NAV</strong> : Logo, menu simple (max 5 items), CTA en évidence</li>
        <li><strong>HERO SECTION</strong> : Proposition de valeur, image impactante, CTA primaire</li>
        <li><strong>SECTION PROBLÈME</strong> : "Vous traversez ça ?" + 3-4 problèmes clés</li>
        <li><strong>SECTION SOLUTION</strong> : Comment vous résolvez + bénéfices + CTA soft</li>
        <li><strong>PREUVES SOCIALES</strong> : Avis, case studies, résultats, logos</li>
        <li><strong>SERVICES</strong> : Ce que vous offrez, pourquoi c'est unique + CTA medium</li>
        <li><strong>PRICING/OFFRE</strong> : Options claires, prix transparent + CTA PRINCIPAL</li>
        <li><strong>FAQ</strong> : Objections courantes + CTA final</li>
        <li><strong>FINAL PUSH</strong> : Urgence, CTA très visible</li>
        <li><strong>FOOTER</strong> : Liens, contact, réseaux sociaux, mentions légales</li>
      </ol>

      <h3>Pages essentielles</h3>
      <p><strong>MINIMUM</strong> : Accueil, Services/Produits, À propos, Contact</p>
      <p><strong>RECOMMANDÉ</strong> : Blog (SEO), Pricing, FAQ, Mentions légales + CGU</p>

      <h3>Navigation simple</h3>
      <p>❌ Menu avec 10+ items, menus imbriqués complexes.</p>
      <p>✅ Max 5-6 items principaux, logique claire, CTA visible en haut à droite.</p>

      <hr />

      <h2>Élément 6 : Optimisation mobile (70% du trafic)</h2>
      <p><strong>Si c'est pas bon sur mobile = vous perdez 70% de vos clients potentiels.</strong></p>

      <h3>Checklist mobile</h3>
      <ul>
        <li>✅ Texte lisible (min 16px)</li>
        <li>✅ Boutons grands et tapables (min 44px)</li>
        <li>✅ Espacement entre éléments</li>
        <li>✅ Images optimisées</li>
        <li>✅ Formulaires simples (max 3 champs si possible)</li>
        <li>✅ Chargement rapide (&lt; 3 sec)</li>
        <li>✅ Menu mobile ergonomique</li>
      </ul>

      <h3>Vitesse mobile (facteur SEO et conversion)</h3>
      <p>Chaque seconde = 7% d'abandons</p>
      <ul>
        <li>✅ &lt; 3 secondes : excellent</li>
        <li>⚠️ 3-5 secondes : acceptable</li>
        <li>❌ &gt; 5 secondes : perte de clients</li>
      </ul>
      <p><strong>Optimisation rapide</strong> : Compressez les images, minifiez CSS/JS, utilisez un CDN, lazy load les images, cache du navigateur.</p>

      <hr />

      <h2>Élément 7 : SEO + Contenu structuré</h2>
      <p><strong>Un site invisible = zéro client.</strong></p>

      <h3>SEO Basics qui changent tout</h3>
      <h4>On-page SEO</h4>
      <p><strong>1. Mots-clés</strong> : Titre (H1) avec mot-clé principal, premiers 100 mots, titres H2/H3 avec variantes, alt text sur images.</p>
      <p><strong>2. Meta tags</strong></p>
      <pre><code>{`<title>Créer un site web professionnel en 2026 | Agence XYZ</title>
<meta name="description" content="Guide complet pour créer un site web pro. Design, SEO, conversion.">`}</code></pre>
      <p><strong>3. Structure du contenu</strong> : 1500-2500 mots minimum, bien structuré, avec images et vidéos, internal linking.</p>
      <p><strong>4. Vitesse (Core Web Vitals)</strong> : LCP &lt; 2.5s, FID &lt; 100ms, CLS &lt; 0.1</p>

      <h4>Off-page SEO</h4>
      <ul>
        <li>Backlinks de sites pertinents</li>
        <li>Partages sociaux</li>
        <li>Local SEO (Google My Business)</li>
        <li>Avis clients</li>
      </ul>

      <hr />

      <h2>Les 7 éléments résumés (checklist)</h2>
      <ul>
        <li>✅ Proposition de valeur cristal clear (dans la 1ère seconde)</li>
        <li>✅ Design professionnel (responsive, moderne)</li>
        <li>✅ CTA visibles et persuasifs (minimum 3-5 sur la page)</li>
        <li>✅ Preuves sociales concrètes (avis, chiffres, cases)</li>
        <li>✅ Structure logique et simple</li>
        <li>✅ Optimisé mobile à 100%</li>
        <li>✅ SEO + contenu structuré pour Google et conversion</li>
      </ul>
      <p>Manquez un seul de ces éléments → votre taux de conversion baisse. Tous les 7 présents → conversion x3 à x5.</p>

      <hr />

      <h2>Audit : Votre site a-t-il ces 7 éléments ?</h2>
      <table>
        <thead>
          <tr><th>Élément</th><th>Oui</th><th>Partial</th><th>Non</th></tr>
        </thead>
        <tbody>
          <tr><td>Proposition de valeur claire en &lt; 3 sec</td><td>☐</td><td>☐</td><td>☐</td></tr>
          <tr><td>Design professionnel + moderne</td><td>☐</td><td>☐</td><td>☐</td></tr>
          <tr><td>3+ CTA visibles et persuasifs</td><td>☐</td><td>☐</td><td>☐</td></tr>
          <tr><td>3+ avis/témoignages nommés</td><td>☐</td><td>☐</td><td>☐</td></tr>
          <tr><td>Structure simple et logique</td><td>☐</td><td>☐</td><td>☐</td></tr>
          <tr><td>Parfait sur mobile</td><td>☐</td><td>☐</td><td>☐</td></tr>
          <tr><td>SEO optimisé + contenu 1500+ mots</td><td>☐</td><td>☐</td><td>☐</td></tr>
        </tbody>
      </table>
      <p><strong>Score</strong> : 7/7 ✅ = Excellent | 5-6/7 ⚠️ = Bon mais peut mieux faire | &lt; 5/7 ❌ = Trop de faiblesses</p>

      <hr />

      <h2>Combien coûte un site avec ces 7 éléments ?</h2>

      <h3>Scénario 1 : Vous faites seul (DIY)</h3>
      <ul>
        <li><strong>Coût</strong> : 50€-500€ + 40-50h de travail</li>
        <li><strong>Résultat</strong> : Moyen (manquer probablement plusieurs éléments)</li>
        <li><strong>Conversion attendue</strong> : Très basse</li>
      </ul>

      <h3>Scénario 2 : Agence full service</h3>
      <ul>
        <li><strong>Coût</strong> : 5000€-15 000€+</li>
        <li><strong>Résultat</strong> : Excellent</li>
        <li><strong>Problème</strong> : Très cher pour PME/freelance</li>
      </ul>

      <h3>Scénario 3 : Freelance expert ← LE MEILLEUR CHOIX</h3>
      <ul>
        <li><strong>Coût</strong> : 1500€-3000€</li>
        <li><strong>Résultat</strong> : Excellent (spécialisé dans conversion)</li>
        <li><strong>Avantage</strong> : Meilleur ratio qualité/prix</li>
      </ul>

      <hr />

      <h2>Conclusion : le site que vous devez créer</h2>
      <p>Un site web efficace est un <strong>système de conversion</strong>, pas juste un joli design.</p>
      <p>Ces 7 éléments ne sont pas optionnels — ils sont la base.</p>
      <p><strong>Sans eux</strong>, vous brûlez de l'argent. <strong>Avec eux</strong>, vous créez une machine à clients.</p>
      <p><strong>La maths est simple</strong> : 2000€ → 50 000€ = ROI de 2400%.</p>

      <hr />
      <p><em>Article mis à jour en avril 2026. Basé sur les meilleures pratiques actuelles en UX, conversion et SEO.</em></p>
    </ArticleLayout>
  );
};

export default Article3;
