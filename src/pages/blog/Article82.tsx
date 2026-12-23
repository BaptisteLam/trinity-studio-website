import ArticleLayout from '@/components/blog/ArticleLayout';

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Combien coûte un intranet d'entreprise sur-mesure ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Chez Trinity Studio, un intranet d'entreprise sur-mesure coûte 10 000 à 18 000 € (lots courts plafonnés à 20 000 €). Repères du marché : entre 15 000 € et 60 000 € selon le périmètre. Un socle (annuaire, actualités, GED simple, SSO) démarre autour de 15 000–25 000 €. Un intranet complet (portail RH self-service, espaces projet, recherche full-text, application mobile, intégrations SI) se situe entre 35 000 et 60 000 €." }
    },
    {
      "@type": "Question",
      "name": "Sur-mesure ou SharePoint / LumApps : que choisir ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Les solutions du marché (SharePoint, LumApps, Powell) sont pertinentes pour des besoins standards, mais facturent une licence par utilisateur et par an qui explose avec vos effectifs. Le sur-mesure devient rentable dès que vos process sont spécifiques ou que le coût de licence dépasse l'investissement initial sur 3 à 4 ans — et vous possédez l'outil et vos données." }
    },
    {
      "@type": "Question",
      "name": "Quel est le délai de réalisation d'un intranet sur-mesure ?",
      "acceptedAnswer": { "@type": "Answer", "text": "8 à 16 semaines selon le périmètre, en sprints avec livrables réguliers. Le cadrage initial (cartographie des usages réels) conditionne l'adoption et donc le ROI." }
    },
    {
      "@type": "Question",
      "name": "Comment mesurer le ROI d'un intranet ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Sur trois leviers concrets : le temps de recherche d'un document (souvent divisé par 5 avec une recherche full-text), le taux d'adoption à 60 jours, et la baisse des tickets RH grâce au self-service (congés, attestations, notes de frais)." }
    }
  ]
};

const Article82 = () => {
  return (
    <ArticleLayout
      title="Combien coûte un intranet d'entreprise sur-mesure en 2026 ?"
      description="Prix d'un intranet d'entreprise sur-mesure : 10 000 à 18 000 € chez Trinity Studio (15 000 à 60 000 € sur le marché), ce qui fait varier le budget, comparatif SharePoint/LumApps, ROI et délais."
      keywords="coût intranet sur-mesure, prix intranet entreprise, créer un intranet, intranet sur-mesure prix, budget intranet PME ETI, alternative SharePoint LumApps"
      readTime="12 min"
      date="Juin 2026"
      datePublished="2026-06-18"
      wordCount={1400}
      extraStructuredData={faqSchema}
    >
      <p>
        Le budget d'un <strong>intranet d'entreprise sur-mesure</strong> se situe en 2026 entre{' '}
        <strong>15 000 € et 60 000 €</strong> selon le périmètre fonctionnel. Mais le vrai sujet n'est pas le prix
        initial : c'est le <strong>coût total sur 4 ans</strong>, où le sur-mesure rattrape puis dépasse les solutions à
        licence par utilisateur (SharePoint, LumApps, Powell) dès que vos effectifs grossissent ou que vos process sortent
        du standard.
      </p>
      <aside data-trinity-price className="not-prose my-8 p-5 rounded-2xl border border-primary/20 bg-primary/5">
        <p className="text-base text-foreground"><strong>Prix Trinity Studio :</strong> un intranet d'entreprise sur-mesure coûte <strong>10 000 à 18 000 €</strong>, livré en 8 à 16 semaines, code source compris. Les fourchettes de marché citées dans cet article (agences, ESN, éditeurs) sont plus élevées : nous travaillons par lots courts, plafonnés à 20 000 €.</p>
        <p className="text-base mt-2"><a href="/offres/intranet-entreprise" className="text-primary font-semibold">Voir l’offre et le planning</a> · <a href="/cout/intranet-entreprise" className="text-primary font-semibold">Simuler le prix</a> · <a href="/contact" className="text-primary font-semibold">Devis gratuit sous 24 h</a></p>
      </aside>
      <p>
        <a href="/contact"><strong>→ Obtenez un chiffrage précis de votre intranet sous 24h</strong></a>
      </p>

      <h2>Fourchettes de prix d'un intranet sur-mesure</h2>
      <p>Trois niveaux de périmètre couvrent la majorité des projets PME/ETI :</p>
      <ul>
        <li><strong>Socle (15 000 – 25 000 €)</strong> : fil d'actualités interne, annuaire collaborateurs, GED simple avec recherche, authentification SSO (Microsoft Entra ID, Google Workspace).</li>
        <li><strong>Standard (25 000 – 40 000 €)</strong> : ajout d'espaces d'équipe/projet avec droits granulaires, portail RH self-service (congés, notes de frais, documents), tableau de bord par rôle.</li>
        <li><strong>Complet (40 000 – 60 000 €)</strong> : recherche full-text avancée, application mobile pour les équipes terrain, intégrations au SI (SIRH, ERP, Microsoft 365), provisioning automatique des comptes (SCIM).</li>
      </ul>

      <h2>Ce qui fait vraiment varier le budget</h2>
      <p>Cinq facteurs expliquent l'essentiel de l'écart de prix :</p>
      <ul>
        <li><strong>Les intégrations au système d'information</strong> : connecter l'intranet au SIRH, à l'ERP ou à Microsoft 365 sans double saisie représente souvent 20 à 30 % du budget.</li>
        <li><strong>La gestion fine des droits</strong> par service, site ou rôle.</li>
        <li><strong>La mobilité</strong> : une application mobile pour les équipes atelier/terrain qui n'ont pas de poste fixe.</li>
        <li><strong>Le volume documentaire</strong> et le niveau de recherche (full-text, filtres, versioning).</li>
        <li><strong>La conduite du changement</strong> : un intranet non adopté est un budget perdu — l'UX et l'accompagnement priment sur la liste de fonctionnalités.</li>
      </ul>

      <h2>Sur-mesure vs SharePoint / LumApps : le calcul du coût total</h2>
      <p>
        Les plateformes du marché facturent une <strong>licence par utilisateur et par an</strong>. Pour 300 collaborateurs,
        une licence à 6–10 € / utilisateur / mois représente <strong>21 600 à 36 000 € par an</strong> — soit, sur 4 ans,
        86 000 à 144 000 € sans jamais posséder l'outil. Un intranet sur-mesure à 35 000 € livré une fois, avec une TMA
        annuelle de 15 à 20 %, reste largement en dessous sur la durée — et le code source vous appartient.
      </p>
      <p>
        Le sur-mesure s'impose donc quand : vos process sont spécifiques, vos effectifs dépassent ~150 personnes, ou vous
        voulez l'indépendance vis-à-vis d'un éditeur. Les solutions du marché restent pertinentes pour un besoin standard
        et un effectif réduit.
      </p>

      <h2>Quel ROI attendre ?</h2>
      <p>
        Le retour sur investissement d'un intranet se mesure sur des indicateurs concrets : <strong>temps de recherche
        d'un document divisé par 5</strong> grâce à la recherche full-text, <strong>taux d'adoption supérieur à 85 %</strong>{' '}
        en 60 jours quand l'UX est soignée, et <strong>baisse des tickets RH</strong> via le self-service (congés,
        attestations). Sur une ETI de plusieurs centaines de personnes, ces gains se chiffrent rapidement en dizaines de
        milliers d'euros par an.
      </p>

      <h2>Délais et conformité</h2>
      <p>
        Comptez <strong>8 à 16 semaines</strong> en sprints. Côté données, un intranet manipule des informations internes
        sensibles (RH, contrats, fiches de paie) : nous privilégions un <strong>hébergement souverain en France</strong>{' '}
        (OVH, Scaleway) et une conformité RGPD de bout en bout. Pour la Suisse, la nLPD s'applique ; pour la Belgique, le
        RGPD.
      </p>

      <h2>Pourquoi Trinity Studio</h2>
      <p>
        Nous cadrons d'abord les usages internes réels (RH, communication, documentation, support) avant la moindre ligne
        de code, puis livrons un intranet pensé pour l'adoption, intégré à votre SI, avec le code source livré et un
        transfert de compétences. Pas de licence par utilisateur, pas de dépendance éditeur.
      </p>
      <p>
        <a href="/solutions/intranet-entreprise"><strong>→ Découvrir notre offre intranet d'entreprise sur-mesure</strong></a>
        {' '}ou <a href="/contact"><strong>demander un devis sous 24h</strong></a>.
      </p>
      <h2>À lire aussi</h2>
      <ul>
          <li><a href="/blog/intranet-reseau-magasins-multi-sites-sur-mesure">Intranet pour réseau de magasins</a></li>
          <li><a href="/migration/lumapps-limite">Dépasser les limites de LumApps</a></li>
      </ul>
    </ArticleLayout>
  );
};

export default Article82;
