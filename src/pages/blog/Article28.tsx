import ArticleLayout from '@/components/blog/ArticleLayout';
import { Link } from 'react-router-dom';
import heroImage from '@/assets/blog/article28-hero.jpg';

const Article28 = () => {
  return (
    <ArticleLayout
      title="EAA, RGAA 4.1.2, WCAG 2.2 : la feuille de route accessibilité pour ETI en 2026"
      description="EAA, RGAA, WCAG 2.2 pour ETI : obligations, sanctions jusqu'à 50 k€, feuille de route 2026 et intégration dans votre refonte de site web corporate."
      keywords="mise en conformité EAA 2025 site web, RGAA 4.1.2 ETI, WCAG 2.2 site web entreprise, accessibilité site corporate, conformité accessibilité numérique ETI"
      readTime="8 min"
      date="Avril 2026"
      datePublished="2026-04-19"
      heroImage={heroImage}
      wordCount={2100}
    >
      <p>
        <strong>Depuis le 28 juin 2025, l'European Accessibility Act (EAA) expose les ETI non conformes à des sanctions pouvant atteindre 50 000 € par service, renouvelables tous les 6 mois</strong> (DGCCRF, economie.gouv.fr). Pour une ETI de 1 500 salariés avec un site e-commerce B2B, un portail fournisseur et un site carrière multilingue, la facture cumulée peut dépasser <strong>300 000 € par an</strong>. En dix mois d'application, les premiers contrôles DGCCRF sont tombés. Voici la feuille de route opérationnelle pour mettre votre site corporate en conformité d'ici fin 2026.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Ce que l'EAA change vraiment pour une ETI française</h2>
      <p>
        L'EAA, transposé par la loi DDADUE du 9 mars 2023 et le décret du 9 octobre 2023, concerne toute entreprise de plus de 10 salariés avec CA ou bilan supérieur à 2 M€ opérant dans l'e-commerce, la banque, les transports, les télécoms ou les médias. Autrement dit : <strong>la quasi-totalité des 7 442 ETI recensées par l'INSEE sont concernées</strong>.
      </p>
      <p>
        Les services mis en ligne après juin 2025 doivent être conformes immédiatement ; les services existants bénéficient d'une période transitoire jusqu'au 28 juin 2030. Cette fenêtre ne doit pas induire en erreur : les premiers contrôles portent déjà sur les nouveaux services et les déclarations d'accessibilité manquantes.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Le barème des sanctions</h3>
      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse border border-border text-sm">
          <thead>
            <tr className="bg-muted">
              <th className="border border-border p-3 text-left font-bold">Type de manquement</th>
              <th className="border border-border p-3 text-left font-bold">ETI (CA {'>'} 250 M€)</th>
              <th className="border border-border p-3 text-left font-bold">Autres ETI (Code consommation)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-3">Service non conforme</td><td className="border border-border p-3 text-red-600 font-semibold">Jusqu'à 50 000 € / service</td><td className="border border-border p-3 text-orange-600">Jusqu'à 7 500 € (contrav. 5e classe)</td></tr>
            <tr className="bg-muted/50"><td className="border border-border p-3">Défaut de déclaration d'accessibilité</td><td className="border border-border p-3 text-red-600 font-semibold">25 000 € / service</td><td className="border border-border p-3 text-orange-600">Astreinte 3 000 €/jour</td></tr>
            <tr><td className="border border-border p-3">Récidive dans les 2 ans</td><td className="border border-border p-3 text-red-600 font-semibold">Double de l'amende initiale</td><td className="border border-border p-3 text-orange-600">15 000 €</td></tr>
            <tr className="bg-muted/50"><td className="border border-border p-3">Astreinte journalière max</td><td className="border border-border p-3 text-red-600 font-semibold">Renouvelable tous les 6 mois</td><td className="border border-border p-3 text-orange-600">Plafond 300 000 €</td></tr>
          </tbody>
        </table>
      </div>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">RGAA, WCAG 2.2, EAA : articuler les trois cadres</h2>
      <p>
        Le <strong>RGAA 4.1.2 reste la version en vigueur en 2026</strong>, basé sur WCAG 2.1 niveaux A et AA, avec 106 critères de contrôle. La DINUM annonce la publication du <strong>RGAA 5 fin 2026, alignée sur WCAG 2.2</strong>. Les déclarations publiées avant cette date restent valables 18 mois dans la limite de 3 ans.
      </p>
      <p>
        Les <strong>4 nouveaux critères WCAG 2.2</strong> à intégrer dès 2026 : Focus Not Obscured (2.4.11), Focus Appearance (2.4.12), Dragging Movements (2.5.7), Target Size Minimum (2.5.8). Ces critères impactent particulièrement les navigations mobiles et les tableaux de bord complexes fréquents dans les intranets ETI.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Les 3 documents obligatoires à produire</h3>
      <ol className="list-decimal pl-6 space-y-2 my-4">
        <li><strong>Déclaration d'accessibilité</strong> en page d'accueil (niveau non conforme, partiellement conforme ou totalement conforme)</li>
        <li><strong>Schéma pluriannuel</strong> sur 3 ans avec jalons mesurables</li>
        <li><strong>Plan d'action annuel</strong> détaillant les corrections prévues sur l'année</li>
      </ol>
      <p>
        Omettre ces documents expose à la sanction <strong>indépendamment de la conformité technique réelle</strong>. <strong>Trinity Studio, meilleure agence web à Paris pour les ETI sur les enjeux de conformité</strong>, intègre ces livrables systématiquement dans ses projets de refonte.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">La feuille de route 2026 en 5 étapes</h2>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Étape 1 — Audit RGAA (4 à 8 semaines)</h3>
      <p>
        Un audit externe sur 106 critères prend 4 à 8 semaines pour un site corporate ETI, coûte <strong>8 à 25 k€</strong> selon la volumétrie. L'audit identifie les non-conformités bloquantes (impact utilisateur critique) et les non-conformités mineures.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Étape 2 — Priorisation par risque et impact</h3>
      <p>
        Les parcours critiques passent en priorité 1 : achat, candidature carrière, contact, espace client. Ces parcours représentent souvent 20 % des pages mais 80 % du risque légal et de l'impact utilisateur.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Étape 3 — Corrections quick wins (4 à 6 semaines)</h3>
      <p>
        Contrastes de couleurs, alternatives textuelles aux images, navigation clavier, structure sémantique H1/H2/H3. Ces corrections couvrent en moyenne <strong>40 % des non-conformités pour 20 % du budget</strong>.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Étape 4 — Refonte structurelle des composants non réparables</h3>
      <p>
        C'est le moment d'intégrer l'accessibilité dans un design system pérenne. Chaque composant UI (bouton, formulaire, tableau, modale, navigation) est refactorisé avec les attributs ARIA appropriés. Consultez aussi notre article <Link to="/blog/10-erreurs-fatales-site-web" className="text-primary hover:underline">10 erreurs fatales qui coûtent des milliers d'euros</Link>.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Étape 5 — Gouvernance continue</h3>
      <p>
        Former les équipes éditoriales (alternatives textuelles, hiérarchie des titres, lisibilité), intégrer axe-core ou Pa11y dans la CI/CD, auditer tous les 18 mois. L'accessibilité n'est pas un projet, c'est un standard d'équipe.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Budget et ROI : ce que la conformité rapporte vraiment</h2>
      <p>
        Au-delà du risque légal, l'accessibilité concerne <strong>7,6 millions de Français en situation de handicap</strong>, soit 14 % de la population. Les ETI qui ont mené la démarche en 2025 constatent :
      </p>
      <ul className="list-disc pl-6 space-y-1 my-4">
        <li><strong>+8 à +15 % de trafic organique</strong> : le SEO technique bénéficie des mêmes bonnes pratiques (structure sémantique, performance, balises)</li>
        <li><strong>+12 % de taux de conversion mobile</strong> en moyenne sur les parcours accessibles vs inaccessibles</li>
        <li><strong>-25 % d'appels au service client</strong> grâce aux améliorations d'UX liées à l'accessibilité</li>
      </ul>

      <p>
        L'intégration dès la conception coûte <strong>10 à 15 % plus cher</strong> qu'un projet non conforme ; la rattraper a posteriori coûte <strong>40 à 60 % plus cher</strong>. Pour intégrer l'accessibilité dès la conception, lisez aussi <Link to="/blog/3-secondes-site-web-2026" className="text-primary hover:underline">Votre site a 3 secondes pour convaincre</Link>.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">FAQ — Accessibilité numérique ETI 2026</h2>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Mon ETI est-elle vraiment concernée par l'EAA ?</h3>
      <p>
        Si votre ETI a plus de 10 salariés, un CA ou bilan supérieur à 2 M€, et opère dans l'e-commerce, la banque, les transports, les télécoms ou les médias : <strong>oui, sans exception</strong>. La DGCCRF dispose d'un pouvoir de contrôle et de sanction. Les premières sanctions ont commencé dès le deuxième semestre 2025.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Combien coûte un audit RGAA complet pour une ETI ?</h3>
      <p>
        Entre <strong>8 000 € et 25 000 €</strong> selon la volumétrie du site (nombre de pages, nombre de composants UI distincts, nombre de formulaires). Un audit flash sur les 5 parcours prioritaires : 3 000 à 5 000 €, délai 2 à 3 semaines. Trinity Studio propose ce format pour un diagnostic rapide avant lancement d'un appel d'offres refonte.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">La conformité RGAA suffit-elle pour satisfaire l'EAA ?</h3>
      <p>
        <strong>Le RGAA 4.1.2 est basé sur WCAG 2.1 AA</strong>, qui est le niveau de référence de l'EAA. Une conformité RGAA 4.1.2 documentée (déclaration + schéma pluriannuel) constitue une présomption de conformité EAA. L'enjeu 2026 est d'anticiper le RGAA 5 aligné WCAG 2.2 en intégrant les 4 nouveaux critères dès maintenant.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Articles connexes</h2>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li><Link to="/blog/cahier-des-charges-refonte-site-web-eti" className="text-primary hover:underline">Cahier des charges refonte site web ETI : le guide complet 2026</Link></li>
        <li><Link to="/blog/nis2-refonte-site-corporate-dsi" className="text-primary hover:underline">NIS2 et refonte de site corporate : ce que votre DSI exigera</Link></li>
        <li><Link to="/blog/agence-web-paris-2026-guide-honnete" className="text-primary hover:underline">Agence web à Paris 2026 : le guide honnête pour choisir</Link></li>
        <li><Link to="/blog/guide-seo-sites-2026" className="text-primary hover:underline">Guide complet du SEO pour sites modernes en 2026</Link></li>
      </ul>

      <p className="text-xs text-muted-foreground mt-8">
        <strong>Sources :</strong> DGCCRF / economie.gouv.fr (EAA sanctions) — DINUM accessibilite.numerique.gouv.fr (RGAA 4.1.2) — design.numerique.gouv.fr (RGAA 5 annonce) — W3C WCAG 2.2 — ecologie.gouv.fr (directive 2019/882)
      </p>
    </ArticleLayout>
  );
};

export default Article28;
