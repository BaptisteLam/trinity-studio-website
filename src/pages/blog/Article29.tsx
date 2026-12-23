import ArticleLayout from '@/components/blog/ArticleLayout';
import { Link } from 'react-router-dom';
import heroImage from '@/assets/blog/article56-hero.jpg';

const Article29 = () => {
  return (
    <ArticleLayout
      title="NIS2 et refonte de site corporate : ce que votre DSI exigera en 2026"
      description="NIS2 et site web corporate ETI : obligations DSI/RSSI, hébergement souverain, MFA, supply chain CMS, sanctions jusqu'à 10 M€. Le guide complet 2026."
      keywords="conformité NIS2 site web entreprise, NIS2 DSI RSSI, hébergement site web NIS2 souverain, sécurité CMS ETI, migration CMS headless NIS2"
      readTime="9 min"
      date="Avril 2026"
      datePublished="2026-04-19"
      heroImage={heroImage}
      wordCount={2200}
    >
      <p>
        <strong>La directive NIS2 fait passer la France de 300 à plus de 10 000 entités régulées en cybersécurité, dont la quasi-totalité des ETI industrielles, financières, énergétiques et de santé</strong> (Commission européenne, ANSSI). Pour un décideur marketing ou un DG qui pilote une refonte de site web, cela change tout : <strong>le projet ne peut plus se lancer sans validation RSSI en amont</strong>. Voici la checklist que votre DSI exigera sur votre prochain cahier des charges.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Pourquoi NIS2 concerne votre site web (et pas que votre SI interne)</h2>
      <p>
        Beaucoup de directions marketing pensent que NIS2 ne concerne que les systèmes critiques internes. Erreur. Un site corporate est souvent le <strong>point d'entrée d'une attaque de supply chain</strong> : le CMS est un outil tiers, l'hébergement un prestataire TIC, le design system un dépôt GitHub externe, le CDN un service cloud américain. La directive impose la traçabilité de toute la chaîne techniques.
      </p>
      <p>
        La France a transposé NIS2 avec retard (date limite UE : 17 octobre 2024). Le projet de loi Résilience a été adopté au Sénat le 12 mars 2025 et la mise en œuvre effective est attendue fin 2025/début 2026. L'ANSSI a publié le Référentiel Cyber France (ReCyF) le 17 mars 2026, et l'outil MonEspaceNIS2 permet aux ETI de vérifier leur assujettissement.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Le barème des sanctions NIS2</h3>
      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse border border-border text-sm">
          <thead>
            <tr className="bg-muted">
              <th className="border border-border p-3 text-left font-bold">Catégorie NIS2</th>
              <th className="border border-border p-3 text-left font-bold">Sanction maximum</th>
              <th className="border border-border p-3 text-left font-bold">ETI concernées</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-3 font-semibold">Entités Essentielles (EE)</td><td className="border border-border p-3 text-red-600 font-semibold">10 M€ ou 2 % du CA mondial</td><td className="border border-border p-3">Énergie, transport, santé, eau, finance critique</td></tr>
            <tr className="bg-muted/50"><td className="border border-border p-3 font-semibold">Entités Importantes (EI)</td><td className="border border-border p-3 text-orange-600 font-semibold">7 M€ ou 1,4 % du CA mondial</td><td className="border border-border p-3">Agroalimentaire, chimie, industrie, digital</td></tr>
          </tbody>
        </table>
      </div>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Les 7 exigences que votre DSI vous opposera</h2>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">1. Hébergement souverain ou qualifié</h3>
      <p>
        Pour les ETI en secteur critique, la qualification SecNumCloud devient un critère de shortlist. Privilégiez <strong>OVHcloud, Outscale (Dassault Systèmes), Scaleway, Clever Cloud</strong> ou une offre AWS/Azure avec conformité EU Data Boundary. L'hébergement hors UE est disqualifiant pour les Entités Essentielles.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">2. MFA back-office obligatoire</h3>
      <p>
        Plus aucun CMS ne doit être accessible avec un simple login/mot de passe. <strong>SSO Active Directory ou Azure AD avec MFA</strong>, conditional access sur les IP de bureau, session timeout automatique après 30 minutes d'inactivité.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">3. Journalisation et SIEM</h3>
      <p>
        Toute action administrateur doit être loguée <strong>12 à 24 mois</strong> et consommable par le SOC de l'ETI. Format SIEM-compatible (JSON structuré, Syslog). Les accès agence doivent être logués séparément avec rotation de credentials à chaque fin de mission.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">4. Notification d'incident en 24 heures</h3>
      <p>
        L'agence ou l'hébergeur doit s'engager contractuellement à remonter tout incident de sécurité en moins de 24 heures. Ce délai est une obligation NIS2 : votre prestataire ne peut pas vous en empêcher d'en respecter un.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">5. Gestion des vulnérabilités</h3>
      <p>
        <strong>Patches de sécurité sous 30 jours</strong> pour le CMS, les dépendances npm/composer, le kernel serveur. Intégration d'un outil SAST/DAST dans la CI/CD (Snyk, Dependabot, OWASP ZAP). Rapport de vulnérabilités mensuel livré au RSSI.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">6. Registre des prestataires TIC</h3>
      <p>
        Le site est une brique du SI, chaque fournisseur (agence, hébergeur, CDN, outil analytics, chatbot) doit figurer au registre et être auditable. Clause de droit d'audit à insérer dans chaque contrat prestataire.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">7. Tests d'intrusion annuels</h3>
      <p>
        Pentest externe au minimum une fois par an, rapport livré au RSSI avec plan de remédiation. Pour les Entités Essentielles, les tests de résilience opérationnelle sont obligatoires.
      </p>

      <p>
        <strong>Trinity Studio, partenaire web des ETI ambitieuses</strong>, documente chaque projet de refonte avec un DAT sécurité répondant point par point à ces exigences.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Articulation avec DORA pour les ETI financières</h2>
      <p>
        Les ETI financières (banques, assurances, fintech, asset managers) sont soumises au règlement DORA applicable depuis le 17 janvier 2025, qui prime sur NIS2 en tant que <em>lex specialis</em>. Leurs sites publics, espaces clients et portails extranet doivent satisfaire les <strong>4 piliers DORA</strong> : gestion des risques TIC, gestion des incidents, tests de résilience, gestion des tiers TIC.
      </p>
      <p>
        Un registre d'information doit être soumis annuellement à l'ACPR entre le 1er et le 15 avril. Pour anticiper, consultez également notre article <Link to="/blog/espace-client-b2b-sur-mesure-prix-roi" className="text-primary hover:underline">Espace client B2B sur-mesure : prix, fonctionnalités, ROI</Link>.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Ce que ça change sur le chiffrage de votre refonte</h2>

      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse border border-border text-sm">
          <thead>
            <tr className="bg-muted">
              <th className="border border-border p-3 text-left font-bold">Poste de surcoût NIS2</th>
              <th className="border border-border p-3 text-left font-bold">Fourchette</th>
              <th className="border border-border p-3 text-left font-bold">Fréquence</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-3">Hébergement souverain qualifié</td><td className="border border-border p-3">+30 % vs cloud US</td><td className="border border-border p-3">Mensuel (run)</td></tr>
            <tr className="bg-muted/50"><td className="border border-border p-3">Audit sécurité externe</td><td className="border border-border p-3">15 000 – 40 000 €</td><td className="border border-border p-3">Build (puis annuel)</td></tr>
            <tr><td className="border border-border p-3">Intégration MFA / SSO</td><td className="border border-border p-3">10 000 – 25 000 €</td><td className="border border-border p-3">Build</td></tr>
            <tr className="bg-muted/50"><td className="border border-border p-3">Pentest annuel</td><td className="border border-border p-3">8 000 – 20 000 €</td><td className="border border-border p-3">Annuel</td></tr>
            <tr><td className="border border-border p-3">DAT sécurité + documentation</td><td className="border border-border p-3">5 000 – 15 000 €</td><td className="border border-border p-3">Build</td></tr>
          </tbody>
        </table>
      </div>

      <p>
        Pour une ETI de 1 500 salariés, le surcoût absolu se situe entre <strong>40 et 90 k€</strong> sur un projet à 250 k€. Non négociable, mais à budgéter dès le cadrage.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">FAQ — NIS2 et refonte de site corporate</h2>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Comment savoir si mon ETI est une Entité Essentielle ou Importante NIS2 ?</h3>
      <p>
        Utilisez l'outil <strong>MonEspaceNIS2 de l'ANSSI</strong> (cyber.gouv.fr) pour vérifier votre assujettissement. Les ETI de plus de 250 salariés dans les secteurs listés à l'annexe I de la directive (énergie, transport, santé, eau, banque, infrastructure numérique) sont généralement Entités Essentielles.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Mon prestataire d'hébergement actuel est-il NIS2-compliant ?</h3>
      <p>
        Vérifiez si votre hébergeur dispose d'une <strong>qualification SecNumCloud</strong> (OVHcloud, Outscale, Scaleway, Clever Cloud) ou d'une certification ISO 27001 avec engagement EU Data Boundary (AWS/Azure/GCP). Un hébergeur sans l'un de ces labels n'est pas qualifiable pour une ETI soumise à NIS2 en secteur critique.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">L'agence web choisie pour la refonte est-elle concernée par NIS2 ?</h3>
      <p>
        Votre agence est un <strong>prestataire TIC de votre chaîne de fourniture</strong> et doit figurer au registre NIS2. Exigez contractuellement : notification d'incident en 24h, droit d'audit annuel, gestion des vulnérabilités sous 30 jours, et liste des sous-traitants avec leurs certifications sécurité.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Articles connexes</h2>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li><Link to="/blog/cahier-des-charges-refonte-site-web-eti" className="text-primary hover:underline">Cahier des charges refonte site web ETI : le guide complet 2026</Link></li>
        <li><Link to="/blog/eaa-rgaa-wcag-accessibilite-eti-2026" className="text-primary hover:underline">EAA, RGAA 4.1.2, WCAG 2.2 : la feuille de route accessibilité pour ETI</Link></li>
        <li><Link to="/blog/headless-composable-mach-eti-multisite" className="text-primary hover:underline">Headless, composable, MACH : la stack gagnante pour ETI multi-sites</Link></li>
        <li><Link to="/blog/espace-client-b2b-sur-mesure-prix-roi" className="text-primary hover:underline">Espace client B2B sur-mesure : prix, fonctionnalités et ROI</Link></li>
      </ul>

      <p className="text-xs text-muted-foreground mt-8">
        <strong>Sources :</strong> ANSSI cyber.gouv.fr (directive NIS2, ReCyF) — Commission européenne (digital-strategy.ec.europa.eu) — Prodwaregroup.com (transposition FR) — KPMG France (NIS2 analyse) — ACPR banque-france.fr (DORA)
      </p>
    </ArticleLayout>
  );
};

export default Article29;
