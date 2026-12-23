import ArticleLayout from '@/components/blog/ArticleLayout';
import { Link } from 'react-router-dom';
import heroImage from '@/assets/blog/article2-hero.jpg';

const Article48 = () => {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: "Puis-je créer mon site web moi-même pour moins cher ?",
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Oui, avec Wix, Squarespace ou Webflow (50-200 €/mois). Le résultat est généralement 50 % moins performant qu'une agence sur le plan SEO et conversion, avec un design générique. Si vous avez le temps et que votre activité est en phase de test, c'est viable. Si vous avez un business à faire croître, l'investissement dans une agence se rentabilise bien plus vite.",
        },
      },
      {
        '@type': 'Question',
        name: "Quel est le budget minimum pour un site web vraiment efficace ?",
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Le minimum pour un site professionnel qui convertit vraiment est de 2 500 à 3 500 €. En dessous, vous obtenez un site sans stratégie ni optimisation SEO réelle. Au-dessus de 4 000 €, vous entrez dans le territoire des sites qui font vraiment la différence commercialement.",
        },
      },
      {
        '@type': 'Question',
        name: "Quels sont les coûts cachés d'un site web à surveiller ?",
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Les principaux coûts souvent oubliés : rédaction du contenu (photos, textes), hébergement et domaine annuels, maintenance et mises à jour (200-600 €/an pour un vitrine), intégrations CRM ou outils tiers, et budget SEO/blog mensuel. Demandez systématiquement à votre prestataire ce qui est inclus vs hors-scope.",
        },
      },
      {
        '@type': 'Question',
        name: "Quel ROI peut-on attendre d'un site web professionnel ?",
        acceptedAnswer: {
          '@type': 'Answer',
          text: "Le SEO B2B atteint 748 % de ROI mesuré sur 3 ans (First Page Sage, Directive Consulting). Pour un investissement site de 11 750 € sur 3 ans (création + maintenance + SEO), on peut projeter 87 700 € de revenus générés en B2B services, soit un profit net de 76 000 €.",
        },
      },
    ],
  };

  return (
    <ArticleLayout
      title="Combien coûte un site web professionnel en 2026 ? Tarifs, facteurs et ROI réel"
      description="Prix site web 2026 : landing page 200-2 500 €, vitrine 2 000-4 000 €, e-commerce 5 000-12 000 €. Coûts cachés, ROI SEO 748 %, guide complet des tarifs transparents."
      keywords="prix site web 2026, coût création site web, tarif agence web 2026, budget site web professionnel, ROI site web, coût site e-commerce, maintenance site web, coût site vitrine PME"
      readTime="15 min"
      date="Mai 2026"
      datePublished="2026-05-05"
      heroImage={heroImage}
      wordCount={3900}
      extraStructuredData={faqSchema}
    >
      <p>
        « Combien coûte un site web ? » est la mauvaise question. <strong>La bonne question est : combien va me rapporter mon site web ?</strong> Mais avant d'en arriver au ROI, voici les tarifs réels du marché en 2026 — sans détour et sans frais cachés.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Les fourchettes de prix par type de site en 2026</h2>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Landing page (one-pager)</h3>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li><strong>Template/DIY (Unbounce, Leadpages) :</strong> 70-500 € (abonnement mensuel + setup)</li>
        <li><strong>Freelance :</strong> 500-1 500 € (page custom)</li>
        <li><strong>Petite agence :</strong> 1 000-2 500 €</li>
      </ul>
      <p>
        Timing : 1 à 2 semaines. Cas d'usage : campagne de lancement, lead gen, prélancement produit.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Site vitrine professionnel (5-15 pages)</h3>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li><strong>Freelance :</strong> 1 500-3 000 €</li>
        <li><strong>Petite ou moyenne agence :</strong> 2 000-4 000 € HT (PandiWeb 2026)</li>
        <li><strong>Agence reconnue :</strong> 4 000-10 000 €</li>
        <li><strong>Grande agence Paris/top tier :</strong> 10 000-40 000 €</li>
      </ul>
      <p>
        Timing : 3 à 6 semaines. Exemple réaliste pour une agence indépendante sérieuse : 10 pages avec design custom, intégration CMS (WordPress/Webflow), SEO on-page de base, hébergement 1 an inclus = <strong>2 500 à 3 500 €.</strong>
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Site e-commerce (50-500+ produits)</h3>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li><strong>Petit catalogue (50 produits) :</strong> 3 000-5 000 €</li>
        <li><strong>Catalogue moyen (100-500 produits) :</strong> 5 000-12 000 € (Shopify France 2026)</li>
        <li><strong>Grand catalogue (1 000+ produits) :</strong> 12 000-50 000 €</li>
      </ul>
      <p>
        À inclure : intégration paiement (Stripe, PayPal), gestion inventory, emails de commande/suivi, SEO product pages.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Site institutionnel / collectivité</h3>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li><strong>PME locale :</strong> 3 000-8 000 €</li>
        <li><strong>Collectivité petite :</strong> 5 000-15 000 €</li>
        <li><strong>Collectivité moyenne :</strong> 15 000-40 000 €</li>
      </ul>
      <p>
        Exigences spécifiques : accessibilité WCAG AAA, multi-langue, conformité RGI (Référentiel Général d'Interopérabilité).
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">SaaS / intranet / plateforme custom</h3>
      <p>
        À partir de <strong>15 000 €</strong>, sans plafond. Délai : 4 à 6 mois de développement minimum.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Ce qui fait vraiment varier les tarifs</h2>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">1. Type de prestataire</h3>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li>DIY/CMS gratuit : 0 € (mais résultats généralement nuls sans compétences)</li>
        <li>Freelance : 1 500-5 000 € (bon rapport qualité/prix)</li>
        <li>Petite agence (&lt; 5 pers) : 3 000-8 000 €</li>
        <li>Agence 10-20 pers : 5 000-15 000 €</li>
        <li>Grande agence (50+) : 15 000-100 000 €</li>
      </ul>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">2. Nombre de pages et complexité</h3>
      <p>
        5 pages = prix de base. 15 pages = +30 à 40 %. 50+ pages = +100 à 200 % (ou forfait spécial).
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">3. Design custom vs template</h3>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li>Template adapté : 800-2 000 € (résultat plus générique)</li>
        <li>Design semi-custom : 2 000-5 000 €</li>
        <li>Design full custom : 5 000-20 000 € (unique, par designer reconnu)</li>
      </ul>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">4. Fonctionnalités ajoutées</h3>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li>Formulaires simples : inclus</li>
        <li>Intégration CRM (HubSpot, Pipedrive) : +800-2 000 €</li>
        <li>Chatbot IA : +1 500-3 000 €</li>
        <li>Espace membre/login : +1 000-2 500 €</li>
        <li>Paiement intégré : +500-1 500 €</li>
        <li>Marketplace : +5 000 €+</li>
      </ul>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">5. Multilingue</h3>
      <p>
        1 langue : prix de base. 2 langues : +20 %. 3+ langues : +40 à 50 %. Implique traduction technique, pas juste un plugin de traduction automatique.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">6. Urgence du délai</h3>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li>2-3 mois : prix standard</li>
        <li>4-6 semaines : +15 à 20 %</li>
        <li>2 semaines (urgent) : +50 %</li>
        <li>1 semaine (ultra-urgent) : +100 %</li>
      </ul>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">7. SEO inclus ou non</h3>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li>SEO on-page basique (H1, meta) : normalement inclus</li>
        <li>SEO technique complet (structures de données, redirects, sitemap XML) : +500-1 000 €</li>
        <li>Contenu SEO initial (5-10 articles avec keyword research) : +1 500-3 000 €</li>
      </ul>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Les coûts récurrents : l'argent qu'on oublie toujours</h2>
      <p>
        Un site web n'est pas une dépense unique. Voici les coûts annuels à budgéter dès le départ.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Hébergement</h3>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li>Partagé petit : 5-15 €/mois</li>
        <li>Dédié/VPS : 30-100 €/mois</li>
        <li>Managed WordPress : 20-50 €/mois</li>
        <li>SaaS e-commerce (Shopify) : 29-300 €/mois</li>
      </ul>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Domaine et SSL</h3>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li>Domaine .fr/.com : 10-15 €/an</li>
        <li>SSL : gratuit via Let's Encrypt (automatique chez la plupart des hébergeurs)</li>
      </ul>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Maintenance annuelle</h3>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li>Site vitrine : 200-600 €/an (mises à jour, sauvegardes, sécurité)</li>
        <li>E-commerce : 800-2 000 €/an (plugins, sécurité, performance)</li>
      </ul>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Outils complémentaires</h3>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li>Email marketing (Brevo, Klaviyo) : 20-200 €/mois</li>
        <li>Analytics (Google Analytics 4) : gratuit</li>
        <li>SEO tools (Semrush, Ahrefs) : 100-400 €/mois si vous gérez vous-même</li>
      </ul>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Le coût total réel sur 3 ans</h2>
      <p>
        Pour un site vitrine professionnel type (agence moyenne, 10 pages, design semi-custom) :
      </p>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li><strong>Année 1 :</strong> création 3 000 € + hébergement/domaine 150 € + maintenance 300 € + email marketing 200 € + blog (4 articles) 800 € = <strong>4 450 €</strong></li>
        <li><strong>Années 2-3 (chacune) :</strong> maintenance 300 € + hébergement 150 € + email 200 € + blog (12 articles) 2 400 € + SEO technique 600 € = <strong>3 650 €/an</strong></li>
        <li><strong>Total 3 ans : 11 750 €</strong> soit <strong>326 €/mois</strong></li>
      </ul>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Le ROI : ce qu'un site professionnel vous rapporte vraiment</h2>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Benchmark SEO B2B : 748 % de ROI sur 3 ans</h3>
      <p>
        D'après une analyse multi-années de <strong>First Page Sage</strong>, relayée par Directive Consulting (2025) : <strong>le SEO B2B atteint 748 % de ROI mesuré sur 3 ans.</strong>
      </p>
      <p>
        Comparaison :
      </p>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li>Email marketing : 261 % ROI</li>
        <li>Webinaires : 213 % ROI</li>
        <li>Google Ads (PPC) : 36 % ROI (mais break-even en 4 mois, plus rapide)</li>
      </ul>
      <p>
        Concrètement : <strong>votre investissement de 11 750 € sur 3 ans génère 87 700 € de revenu.</strong> Profit net : 76 000 €.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Cas pratique : B2B services consulting</h3>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li>Trafic cible : 500 visiteurs/mois (après 6-12 mois de SEO)</li>
        <li>Conversion landing page : 8 % (top quartile)</li>
        <li>Leads/mois : 40</li>
        <li>Conversion lead → client : 25 %</li>
        <li>Clients/mois : 10</li>
        <li>Valeur client moyenne : 2 000 €</li>
        <li><strong>Revenu mensuel du site : 20 000 €</strong></li>
        <li><strong>ROI de l'investissement initial : 2 040 %</strong> (en année 2-3)</li>
        <li>Break-even point : 1,5 mois</li>
      </ul>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Comment optimiser votre budget site web</h2>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">1. Avoir un brief écrit avant tout contact d'agence</h3>
      <p>
        Définissez par écrit : vos 3 objectifs, vos personas cibles, vos concurrents, votre budget et votre délai. Cela évite 30 % des révisions inutiles et des malentendus facturés.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">2. Comparer au moins 3 devis</h3>
      <p>
        Un freelance, une petite agence, une agence reconnue. Regardez précisément ce qui est inclus dans chaque devis — pas seulement le prix total.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">3. Lancer un MVP (5-10 pages) plutôt que 50 pages d'un coup</h3>
      <p>
        Économie initiale de 30 à 40 %. Vous pourrez ajouter des pages après le lancement selon les retours réels des utilisateurs.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">4. Choisir la bonne plateforme selon votre usage</h3>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li><strong>WordPress :</strong> flexible, moins cher à créer, mais maintenance demande expertise</li>
        <li><strong>Webflow :</strong> plus cher à créer, mais très facile à mettre à jour sans développeur</li>
        <li><strong>Shopify/WooCommerce :</strong> pour l'e-commerce, abonnement mensuel vs paiement unique</li>
      </ul>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">5. Vérifier que ces 3 éléments sont inclus dans le devis</h3>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li><strong>SEO on-page</strong> : mots-clés, meta descriptions, structure sémantique</li>
        <li><strong>Google Analytics 4</strong> : installation et configuration de base</li>
        <li><strong>Formation back-office</strong> : 2 à 3 heures pour que vous puissiez mettre à jour votre site</li>
      </ul>
      <p>
        Si ce n'est pas inclus, c'est un signal d'alerte.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">FAQ — Prix et budget site web 2026</h2>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Puis-je créer mon site moi-même ?</h3>
      <p>
        Oui, avec Wix, Squarespace ou Webflow (50-200 €/mois). Résultat généralement 50 % moins performant qu'une agence sur le SEO et la conversion, design générique. Si vous avez le temps, c'est viable. Si vous avez un business à faire croître, ce n'est pas la priorité.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Quel est le minimum pour un site vraiment efficace ?</h3>
      <p>
        <strong>2 500 à 3 500 €</strong> pour un site qui convertit vraiment. En dessous, vous obtenez un site sans âme ni optimisation. Au-dessus, c'est du nice-to-have selon votre secteur.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Quels sont les coûts cachés à surveiller ?</h3>
      <p>
        Les vrais coûts cachés : rédaction de contenu (souvent non incluse), photos et vidéos professionnelles, formation de l'équipe, intégrations complexes (CRM, ERP). Demandez explicitement ce qui est inclus vs hors-scope avant de signer.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Combien investir en SEO après le lancement ?</h3>
      <p>
        <strong>500 à 2 000 €/mois</strong> sur 12 à 24 mois. C'est là que le ROI décolle vraiment — pas en année 1, mais en années 2 et 3.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Trinity Studio : prix clairs, sans frais cachés</h2>
      <p>
        Vous en avez assez d'appels avec des agences qui vous disent « ça dépend, on revient vers vous avec un devis dans 2 semaines » ? Trinity Studio fonctionne différemment : <strong>des prix transparents, sans surprise.</strong>
      </p>
      <p>
        Nos tarifs indicatifs :
      </p>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li><strong>Landing page pro :</strong> 1 200-2 000 €</li>
        <li><strong>Site vitrine 10 pages :</strong> 2 800-4 200 € HT</li>
        <li><strong>E-commerce petit catalogue :</strong> 4 500-7 500 € HT</li>
        <li>Maintenance incluse année 1 : oui</li>
        <li>Formation back-office (2-3 heures) : incluse</li>
        <li>Hébergement 1 an : inclus</li>
      </ul>
      <p>
        <strong>Devis gratuit en 24 heures, sans engagement.</strong> On vous pose les bonnes questions, on analyse vos besoins réels, et on vous propose un plan sur-mesure avec des prix transparents.
      </p>
      <p>
        <Link to="/contact" className="text-primary hover:underline font-semibold">
          → Demander votre devis gratuit — réponse en 24 heures
        </Link>
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Articles connexes recommandés</h2>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li>
          <Link to="/blog/creer-site-web-professionnel-2026-guide-tendances-erreurs" className="text-primary hover:underline">
            Créer un site web professionnel en 2026 : structure, tendances et erreurs à éviter
          </Link>
        </li>
        <li>
          <Link to="/blog/landing-pages-2026-optimisation-conversion-leviers" className="text-primary hover:underline">
            Landing pages 2026 : les leviers qui font passer votre conversion de 2 % à 10 %
          </Link>
        </li>
        <li>
          <Link to="/blog/strategie-digitale-pme-aeronautique-toulouse-occitanie-2026" className="text-primary hover:underline">
            Pourquoi votre entreprise aéronautique Toulouse-Occitanie a besoin d'un site web stratégique
          </Link>
        </li>
      </ul>
    </ArticleLayout>
  );
};

export default Article48;
