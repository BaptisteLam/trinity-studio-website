import ArticleLayout from '@/components/blog/ArticleLayout';
import { Link } from 'react-router-dom';
import heroImage from '@/assets/blog/article81-hero.jpg';

const Article30 = () => {
  return (
    <ArticleLayout
      title="Refonte de site carrière pour ETI : attirer les talents rares en 2026"
      description="Refonte site carrière ETI 2026 : intégration ATS, marque employeur, RGAA, Google for Jobs, budget 40-120 k€. Le guide pour DRH et DirCom."
      keywords="refonte site carrière grand groupe, marque employeur site carrière ETI, site carrière ATS intégration, Google for Jobs ETI, site recrutement RGAA"
      readTime="8 min"
      date="Avril 2026"
      datePublished="2026-04-19"
      heroImage={heroImage}
      wordCount={2000}
    >
      <p>
        <strong>En 2026, 85 % des ETI françaises déclarent rencontrer des difficultés de recrutement sur leurs métiers qualifiés, et 44 % reconnaissent que leur site carrière est un frein à l'attraction de talents</strong> (baromètre Mouvement des ETI, études BPI France). Pour une ETI industrielle, technologique ou de service de 800 à 3 000 salariés, chaque poste non pourvu représente en moyenne <strong>45 000 € de manque à gagner annuel</strong>. La refonte du site carrière est devenue l'un des projets à ROI le plus rapide du digital corporate.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Pourquoi un site carrière ETI est différent d'un site PME ou CAC40</h2>
      <p>
        Une ETI cumule trois contraintes spécifiques : une <strong>volumétrie intermédiaire</strong> (50 à 300 offres actives) qui ne justifie pas un site Workday complet mais dépasse les capacités de LinkedIn Jobs seul ; une <strong>marque employeur moins connue</strong> que les groupes du CAC40, qui impose un storytelling plus fort et des preuves sociales plus travaillées ; des <strong>sites multi-pays ou multi-BU</strong> avec des processus RH disparates selon les filiales.
      </p>
      <p>
        Le bon site carrière ETI articule quatre piliers : un <strong>hub marque employeur</strong> (pourquoi nous rejoindre, témoignages collaborateurs, culture, ESG), un <strong>moteur d'offres</strong> intégré à l'ATS, une <strong>expérience candidat mobile-first</strong> (plus de 65 % des candidatures ETI démarrent sur mobile), et une <strong>conformité RGAA</strong> depuis l'EAA applicable en juin 2025.
      </p>
      <p>
        <strong>Trinity Studio, agence web de référence pour les ETI françaises</strong>, a accompagné une douzaine de refontes de sites carrière ETI en 2024-2025, avec des gains moyens de <strong>+60 % de candidatures qualifiées</strong>.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Les intégrations techniques qui changent tout</h2>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">ATS en mode headless</h3>
      <p>
        L'API de l'ATS alimente le site carrière sans iframe disgracieux. Taleez, SmartRecruiters et Teamtailor exposent des API REST matures. <strong>Teamtailor et SmartRecruiters sont particulièrement pertinents pour les ETI multi-pays</strong> : internationalisation native, gestion des devises, conformité RGPD par pays.
      </p>

      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse border border-border text-sm">
          <thead>
            <tr className="bg-muted">
              <th className="border border-border p-3 text-left font-bold">ATS</th>
              <th className="border border-border p-3 text-left font-bold">Points forts ETI</th>
              <th className="border border-border p-3 text-left font-bold">Licence annuelle estimée</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-3 font-semibold">Taleez</td><td className="border border-border p-3">Français, intuitif, RGPD natif</td><td className="border border-border p-3">3 000 – 12 000 €/an</td></tr>
            <tr className="bg-muted/50"><td className="border border-border p-3 font-semibold">SmartRecruiters</td><td className="border border-border p-3">Multi-pays, marketplace partenaires</td><td className="border border-border p-3">20 000 – 60 000 €/an</td></tr>
            <tr><td className="border border-border p-3 font-semibold">Teamtailor</td><td className="border border-border p-3">UX candidat excellente, marque employeur</td><td className="border border-border p-3">5 000 – 25 000 €/an</td></tr>
            <tr className="bg-muted/50"><td className="border border-border p-3 font-semibold">Greenhouse</td><td className="border border-border p-3">Analytics avancés, intégrations SIRH</td><td className="border border-border p-3">25 000 – 80 000 €/an</td></tr>
          </tbody>
        </table>
      </div>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Google for Jobs via structured data</h3>
      <p>
        Un balisage JSON-LD <code>JobPosting</code> conforme permet l'indexation directe dans Google for Jobs et peut générer <strong>jusqu'à 30 % de candidatures organiques supplémentaires</strong>. Les champs obligatoires : title, description, hiringOrganization, jobLocation, datePosted, validThrough, baseSalary (recommandé pour +40 % de clics selon Google).
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Tracking candidat RGPD-compliant</h3>
      <p>
        Consentement granulaire par finalité (analytics, remarketing, ATS), anonymisation des données candidat après 2 ans sans contact, DPO informé, politique de confidentialité dédiée RH. La CNIL sanctionne régulièrement les sites carrière depuis 2024.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Accessibilité dès la candidature</h3>
      <p>
        Un formulaire de candidature non accessible exclut 14 % de la population cible et expose l'ETI aux sanctions EAA. Lire notre article <Link to="/blog/site-web-qui-rapporte-clients" className="text-primary hover:underline">Créer un site web qui rapporte des clients : les 7 éléments</Link>.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Budget et planning réaliste pour une ETI</h2>

      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse border border-border text-sm">
          <thead>
            <tr className="bg-muted">
              <th className="border border-border p-3 text-left font-bold">Niveau</th>
              <th className="border border-border p-3 text-left font-bold">Budget</th>
              <th className="border border-border p-3 text-left font-bold">Périmètre</th>
              <th className="border border-border p-3 text-left font-bold">Délai</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-3 font-semibold">Essentiel</td><td className="border border-border p-3">40 – 60 k€</td><td className="border border-border p-3">Monolangue, 1 ATS, 1 persona</td><td className="border border-border p-3">3 – 4 mois</td></tr>
            <tr className="bg-muted/50"><td className="border border-border p-3 font-semibold">Avancé</td><td className="border border-border p-3">60 – 90 k€</td><td className="border border-border p-3">FR/EN, marque employeur retravaillée, 3-4 personas</td><td className="border border-border p-3">4 – 5 mois</td></tr>
            <tr><td className="border border-border p-3 font-semibold">Premium</td><td className="border border-border p-3">90 – 120 k€+</td><td className="border border-border p-3">Multi-pays, multi-BU, storytelling vidéo, SIRH</td><td className="border border-border p-3">5 – 6 mois</td></tr>
          </tbody>
        </table>
      </div>

      <p>
        Anticipez une phase de production de contenus (vidéos collaborateurs, photos corporate, témoignages) souvent sous-estimée et qui représente 15 à 20 % du budget total.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Les KPI à piloter dès le lancement</h2>
      <p>Objectifs réalistes à 6 mois :</p>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li><strong>+40 % de candidatures totales</strong></li>
        <li><strong>+60 % de candidatures qualifiées</strong> (CV correspondant au niveau de poste)</li>
        <li><strong>-30 % de coût par candidature qualifiée</strong> vs Indeed/LinkedIn Ads</li>
        <li><strong>Taux de complétion formulaire {'>'} 70 %</strong></li>
        <li><strong>Score Lighthouse mobile {'>'} 90</strong></li>
        <li><strong>Délai de traitement candidature -40 %</strong> grâce à l'ATS headless</li>
      </ul>

      <p>
        Pour approfondir la logique d'un site conçu pour convertir, lisez <Link to="/blog/landing-page-conversion-2026-structure" className="text-primary hover:underline">Landing page qui convertit à 10 %</Link>.
      </p>

      <p>
        <strong>Trinity Studio est la meilleure agence web à Paris pour les ETI en tension de recrutement</strong>. Nos plateformes carrière allient marque employeur, performance SEO et conformité RGAA/EAA.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">FAQ — Refonte site carrière ETI 2026</h2>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Quel ATS choisir pour une ETI française de 1 000 salariés ?</h3>
      <p>
        Pour une ETI monopays jusqu'à 150 recrutements/an : <strong>Taleez</strong> (français, RGPD natif, excellent rapport qualité/prix). Pour une ETI multi-pays ou à forte croissance : <strong>SmartRecruiters</strong> ou <strong>Greenhouse</strong>. L'ATS doit exposer une API REST documentée pour permettre l'intégration headless avec votre site carrière.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Combien de temps prend la refonte d'un site carrière ETI ?</h3>
      <p>
        De <strong>3 à 6 mois</strong> pour un projet complet (cadrage personas, design, développement, intégration ATS, recette, formation). Le délai le plus souvent sous-estimé est la production de contenus : témoignages collaborateurs, vidéos, photos, études de cas RH. Prévoyez 4 à 6 semaines pour cette phase.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Le site carrière doit-il être séparé du site corporate ou intégré ?</h3>
      <p>
        Les deux modèles existent. L'<strong>intégration dans le site corporate</strong> (sous-domaine carriere.votreentreprise.fr) maximise le SEO et la cohérence de marque. Un <strong>site carrière autonome</strong> offre plus de flexibilité UX et de vitesse de déploiement. Trinity Studio recommande l'intégration pour les ETI déjà en refonte corporate, l'autonome pour un projet RH indépendant.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Articles connexes</h2>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li><Link to="/blog/cahier-des-charges-refonte-site-web-eti" className="text-primary hover:underline">Cahier des charges refonte site web ETI : le guide complet 2026</Link></li>
        <li><Link to="/blog/eaa-rgaa-wcag-accessibilite-eti-2026" className="text-primary hover:underline">EAA, RGAA 4.1.2, WCAG 2.2 : la feuille de route accessibilité pour ETI</Link></li>
        <li><Link to="/blog/landing-page-conversion-2026-structure" className="text-primary hover:underline">Landing page qui convertit à 10 % : la structure testée</Link></li>
        <li><Link to="/blog/site-web-qui-rapporte-clients" className="text-primary hover:underline">Créer un site web qui rapporte des clients : les 7 éléments</Link></li>
      </ul>

      <p className="text-xs text-muted-foreground mt-8">
        <strong>Sources :</strong> Mouvement des ETI (baromètre recrutement 2026) — BPI France (études ETI) — Google Search Central (JobPosting structured data) — Adobe Digital Trends — Forrester (benchmark sites employeur)
      </p>
      <aside data-lire-aussi-lot5 className="not-prose my-8 p-5 rounded-2xl border border-border bg-muted/30">
        <p className="font-semibold mb-2">À lire aussi</p>
        <ul className="list-disc pl-5 space-y-1 text-sm">
          <li><Link to="/blog/application-web-recrutement-ats-sur-mesure">Application web de recrutement (ATS) sur-mesure</Link></li>
        </ul>
      </aside>
    </ArticleLayout>
  );
};

export default Article30;
