import ArticleLayout from '@/components/blog/ArticleLayout';
import { Link } from 'react-router-dom';
import heroImage from '@/assets/blog/article7-hero.jpg';

const Article27 = () => {
  return (
    <ArticleLayout
      title="Cahier des charges refonte de site web ETI : le guide complet 2026"
      description="Cahier des charges refonte site web ETI 2026 : structure, rubriques, budget, SLA, RGAA, NIS2. Le template décideur pour lancer un appel d'offres réussi."
      keywords="cahier des charges refonte site web ETI, appel d'offres refonte site internet, agence web grands comptes Paris, refonte site corporate grand groupe"
      readTime="9 min"
      date="Avril 2026"
      datePublished="2026-04-19"
      heroImage={heroImage}
      wordCount={2300}
    >
      <p>
        Dans une ETI, un cahier des charges de refonte web mal structuré est la première cause de dérapage budgétaire : <strong>selon le baromètre McKinsey Digital 2025, 73 % des projets digitaux enterprise dépassent leur budget initial de plus de 30 %</strong>. Pour une ETI française de 800 à 3 000 salariés, le coût réel d'une refonte mal cadrée se chiffre en centaines de milliers d'euros. Ce guide détaille la structure exacte d'un cahier des charges qui sécurise votre RFP et attire les meilleures agences.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Pourquoi le cahier des charges ETI n'a rien à voir avec un cahier des charges PME</h2>
      <p>
        Une ETI cumule des contraintes qu'aucun outil générique ne couvre : gouvernance multi-BU, SSO Active Directory, intégration SAP ou Oracle, multilinguisme (75 % des ETI françaises sont présentes à l'international selon l'INSEE et le Mouvement des ETI), conformité RGAA, EAA, NIS2 et parfois DORA. Un template PME de 8 pages est systématiquement sous-dimensionné.
      </p>
      <p>
        Le bon cahier des charges ETI fait <strong>entre 40 et 80 pages</strong>, organisées en 8 grandes sections : contexte et gouvernance, périmètre fonctionnel, exigences techniques DSI, conformité réglementaire, exigences SEO et performance, organisation projet, modalités de réponse, critères de sélection.
      </p>
      <p>
        En tant qu'<strong>agence web de référence pour les ETI françaises</strong>, Trinity Studio intervient régulièrement en amont pour co-construire ce document avec les directions marketing et achats.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Les 8 rubriques incontournables en 2026</h2>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">1. Gouvernance et organisation</h3>
      <p>
        Précisez qui décide quoi : sponsor COMEX, comité de pilotage, DSI, RSSI, DPO, direction juridique, représentants des filiales. Sans ce mapping, aucune agence ne saura qui valide un wireframe ou une migration de contenu.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">2. Périmètre fonctionnel détaillé</h3>
      <p>
        Listez chaque site, chaque langue, chaque fonctionnalité attendue. Distinguez les éléments "must have" des "nice to have" avec des niveaux de priorité explicites.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">3. Exigences techniques DSI</h3>
      <p>
        Listez les systèmes à intégrer (ERP, CRM, DAM, PIM, ATS), les contraintes d'hébergement (SecNumCloud pour les ETI sensibles post-NIS2), et la stack cible si elle est déjà tranchée (Drupal 10, headless Contentful ou Strapi Enterprise, composable MACH).
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">4. Conformité réglementaire</h3>
      <p>
        Citez explicitement le RGAA 4.1.2, la publication attendue du RGAA 5 fin 2026, l'European Accessibility Act applicable depuis le 28 juin 2025, le RGPD, et pour les ETI cotées les obligations AMF. La directive NIS2, transposée en France fin 2025-début 2026, impose d'anticiper les exigences de sécurité dès l'appel d'offres.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">5. Exigences SEO et performance</h3>
      <p>
        Définissez les seuils Core Web Vitals attendus : LCP ≤ 2,5 s, INP {'<'} 200 ms, CLS {'<'} 0,1 selon les standards Google 2026. Incluez les exigences de migration SEO (plan de redirections 301, préservation du PageRank).
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">6. SLA et engagements contractuels</h3>
      <p>
        Définissez les SLA de disponibilité (99,9 % minimum pour un site corporate ETI), les délais de patch sécurité (72h pour les vulnérabilités critiques), et les engagements de support post-livraison.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">7. Modalités de réponse</h3>
      <p>
        Structure attendue de la réponse, format de soutenance, nombre de soumissions, confidentialité, propriété intellectuelle. Un formulaire de non-divulgation systématique protège votre brief.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">8. Critères de sélection pondérés</h3>
      <p>
        Exemple de grille : expertise technique (30 %), références ETI comparables (25 %), méthodologie (20 %), prix (15 %), équipe nommément identifiée (10 %). Publier cette grille attire les agences sérieuses.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Les fourchettes budgétaires à communiquer honnêtement</h2>
      <p>
        Une erreur fréquente : ne pas indiquer de budget indicatif par peur d'être servi au prix max. Résultat : des réponses hétérogènes de 50 k€ à 800 k€ impossibles à comparer. <strong>Indiquez une enveloppe cible honnête</strong> :
      </p>

      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse border border-border text-sm">
          <thead>
            <tr className="bg-muted">
              <th className="border border-border p-3 text-left font-bold">Type de projet ETI</th>
              <th className="border border-border p-3 text-left font-bold">Enveloppe indicative</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-3">Refonte corporate monomarque monolangue</td><td className="border border-border p-3 font-semibold">80 – 150 k€</td></tr>
            <tr className="bg-muted/50"><td className="border border-border p-3">Refonte multilingue avec intégrations CRM/ERP</td><td className="border border-border p-3 font-semibold">150 – 300 k€</td></tr>
            <tr><td className="border border-border p-3">Architecture composable multi-sites multi-marques</td><td className="border border-border p-3 font-semibold">300 – 500 k€+</td></tr>
          </tbody>
        </table>
      </div>

      <p>
        Ces fourchettes permettent d'attirer des agences calibrées à votre projet. Pour aller plus loin sur le chiffrage, consultez notre article <Link to="/blog/combien-coute-vraiment-site-web-2026" className="text-primary hover:underline">Combien coûte vraiment un site web en 2026</Link> et notre guide <Link to="/blog/refonte-site-web-2026-rentable" className="text-primary hover:underline">Refonte de site web 2026 : quand c'est rentable</Link>.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Les critères de sélection qui trient les candidatures sérieuses</h2>
      <p>Exigez systématiquement :</p>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li><strong>Des références ETI comparables</strong> (même taille, même complexité) avec contacts clients vérifiables</li>
        <li><strong>Un chef de projet nommément identifié</strong> avec son CV — le chef de projet du devis doit être celui du projet</li>
        <li><strong>Une équipe plateau</strong>, non offshore déguisé — précisez le pourcentage de sous-traitance autorisé</li>
        <li><strong>Une méthodologie documentée</strong> : ateliers, sprints, jalons de validation, gestion des demandes de modification</li>
        <li><strong>Des engagements Core Web Vitals mesurables</strong> : LCP ≤ 2,5 s, INP {'<'} 200 ms, CLS {'<'} 0,1</li>
        <li><strong>Un engagement d'accessibilité AA minimum</strong> avec déclaration de conformité livrée à la recette</li>
      </ul>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Les erreurs classiques dans les RFP ETI</h2>

      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse border border-border text-sm">
          <thead>
            <tr className="bg-muted">
              <th className="border border-border p-3 text-left font-bold">Erreur fréquente</th>
              <th className="border border-border p-3 text-left font-bold">Impact</th>
              <th className="border border-border p-3 text-left font-bold">Correction</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-3">Brief fonctionnel sans contraintes techniques</td><td className="border border-border p-3 text-red-600">Réponses incomparables</td><td className="border border-border p-3">Impliquer DSI dès le brief</td></tr>
            <tr className="bg-muted/50"><td className="border border-border p-3">Délai de réponse {'<'} 15 jours</td><td className="border border-border p-3 text-red-600">Seules les agences sous-chargées répondent</td><td className="border border-border p-3">Prévoir 3 à 4 semaines minimum</td></tr>
            <tr><td className="border border-border p-3">Pas de budget indicatif</td><td className="border border-border p-3 text-red-600">Fourchette 1:10 dans les réponses</td><td className="border border-border p-3">Enveloppe fourchette ±30 %</td></tr>
            <tr className="bg-muted/50"><td className="border border-border p-3">Sélection uniquement sur le prix</td><td className="border border-border p-3 text-red-600">Dérapage budget en phase 2</td><td className="border border-border p-3">Grille multi-critères pondérée</td></tr>
            <tr><td className="border border-border p-3">Absence de clause de propriété du code</td><td className="border border-border p-3 text-red-600">Dépendance totale à l'agence</td><td className="border border-border p-3">Clause de cession exhaustive</td></tr>
          </tbody>
        </table>
      </div>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">FAQ — Cahier des charges refonte site ETI</h2>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Combien de temps prend la rédaction d'un cahier des charges refonte ETI ?</h3>
      <p>
        Entre <strong>4 et 10 semaines</strong> pour un document complet, en impliquant la direction marketing, la DSI, le RSSI, le DPO et les représentants des BU. Trinity Studio peut animer les ateliers de cadrage et rédiger le document final en 3 semaines avec vos équipes.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Combien d'agences inviter à répondre à un RFP ETI ?</h3>
      <p>
        Idéalement <strong>3 à 5 agences</strong> : suffisamment pour comparer les approches, pas trop pour permettre une lecture sérieuse de chaque réponse. Pour les projets au-dessus de 200 k€, une phase de présélection sur dossier (pré-qualification) avant l'envoi du cahier des charges complet est recommandée.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Faut-il impliquer la DSI dans le cahier des charges ?</h3>
      <p>
        <strong>Absolument, et dès la page 1.</strong> La DSI valide les contraintes techniques (SSO, hébergement, intégrations ERP/CRM, NIS2), le RSSI valide les exigences de sécurité, et le DPO valide les exigences RGPD. Un cahier des charges sans signature de la DSI génère systématiquement des avenants coûteux.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Articles connexes</h2>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li><Link to="/blog/refonte-site-web-2026-rentable" className="text-primary hover:underline">Refonte de site web 2026 : quand c'est rentable</Link></li>
        <li><Link to="/blog/agence-web-paris-2026-guide-honnete" className="text-primary hover:underline">Agence web à Paris 2026 : le guide honnête pour choisir</Link></li>
        <li><Link to="/blog/eaa-rgaa-wcag-accessibilite-eti-2026" className="text-primary hover:underline">EAA, RGAA 4.1.2, WCAG 2.2 : la feuille de route accessibilité pour ETI</Link></li>
        <li><Link to="/blog/headless-composable-mach-eti-multisite" className="text-primary hover:underline">Headless, composable, MACH : la stack gagnante pour ETI multi-sites</Link></li>
      </ul>

      <p className="text-xs text-muted-foreground mt-8">
        <strong>Sources :</strong> McKinsey Digital 2025 (budget dérapage projets) — INSEE (cartographie ETI françaises) — Mouvement des ETI (internationalisation) — ANSSI cyber.gouv.fr (NIS2) — Google Search Central (Core Web Vitals 2026)
      </p>
    </ArticleLayout>
  );
};

export default Article27;
