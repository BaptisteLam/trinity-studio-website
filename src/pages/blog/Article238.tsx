import { Link } from 'react-router-dom';
import ArticleLayout from '@/components/blog/ArticleLayout';
import { ArticleCta } from '@/components/blog/ArticleCta';
import { PriceScope } from '@/components/blog/PriceScope';
import heroImage from '@/assets/blog/article26-hero.jpg';

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Combien coûte un CRM sur-mesure pour un cabinet de conseil ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Chez Trinity Studio, un CRM sur-mesure pour cabinet de conseil (prospects, propositions chiffrées en jours, missions, staffing, saisie des temps, facturation et rentabilité) coûte entre 10 000 et 18 000 € pour un premier périmètre, livré en 10 à 16 semaines." }
    },
    {
      "@type": "Question",
      "name": "Le CRM gère-t-il le staffing des consultants ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. Le planning croise les disponibilités, les compétences et les missions signées ou probables, pour affecter les consultants et anticiper l'intercontrat." }
    },
    {
      "@type": "Question",
      "name": "Peut-on facturer au temps passé ou à l'avancement ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. Les deux modes coexistent : la facturation se prépare à partir des temps validés ou des jalons atteints, puis part vers l'outil comptable sans double saisie." }
    }
  ]
};

const Article238 = () => {
  return (
    <ArticleLayout
      title="CRM sur-mesure pour cabinet de conseil : prospects, propositions, missions, staffing et facturation"
      description="Cabinets de conseil, ESN et sociétés de services B2B : prospects et comptes, propositions commerciales, suivi des missions, affectation des consultants, temps passés, facturation et rentabilité par client. De 10 000 à 18 000 €."
      keywords="CRM cabinet de conseil sur mesure, CRM société de services, CRM ESN, CRM missions consultants, CRM propositions commerciales, CRM staffing"
      readTime="10 min"
      date="Octobre 2026"
      datePublished="2026-10-08"
      heroImage={heroImage}
      wordCount={1350}
      extraStructuredData={faqSchema}
    >
      <p>
        Un cabinet de conseil ne vend pas des produits mais du temps et de l'expertise : chaque affaire devient une mission, avec des consultants à affecter, des jours à suivre et une facturation à l'avancement. Les CRM du marché s'arrêtent à la signature, et la suite vit dans des tableurs. Un <strong>CRM sur-mesure</strong>, en application web, suit l'affaire de la première prise de contact jusqu'à la rentabilité de la mission : chez Trinity Studio, un premier périmètre coûte <strong>entre 10 000 et 18 000 €</strong>.
      </p>

      <h2>Que couvre l'application web ?</h2>
      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-muted/50">
              <th className="border border-border p-3 text-left">Besoin</th>
              <th className="border border-border p-3 text-left">Réponse sur-mesure</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-3">Prospects</td><td className="border border-border p-3">Comptes, contacts, sources, relances</td></tr>
            <tr><td className="border border-border p-3">Propositions</td><td className="border border-border p-3">Modèles, versions, chiffrage en jours</td></tr>
            <tr><td className="border border-border p-3">Missions</td><td className="border border-border p-3">Jalons, livrables, avancement</td></tr>
            <tr><td className="border border-border p-3">Staffing</td><td className="border border-border p-3">Disponibilités, compétences, affectations</td></tr>
            <tr><td className="border border-border p-3">Temps</td><td className="border border-border p-3">Saisie hebdomadaire, validation</td></tr>
            <tr><td className="border border-border p-3">Rentabilité</td><td className="border border-border p-3">Par mission, client, consultant</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Le socle est celui d'un <Link to="/offres/crm-b2b-sur-mesure">CRM B2B sur-mesure</Link> ;
        le <Link to="/cout/crm-b2b-sur-mesure">simulateur de prix</Link> donne une première fourchette.
      </p>
      <PriceScope />

      <ArticleCta
        title="De la proposition à la rentabilité de chaque mission"
        text="Décrivez votre activité, vos équipes et vos outils actuels : vous recevez un devis détaillé sous 24 h, prix ferme plafonné à 20 000 € par lot."
        offerHref="/offres/crm-b2b-sur-mesure"
        offerLabel="Voir l'offre"
      />

      <h2>Prospects et propositions commerciales</h2>
      <p>
        Comptes, contacts et sources d'affaires sont suivis avec leurs relances. Les propositions partent d'un modèle, se chiffrent en jours par profil et gardent leurs versions jusqu'à la signature. Voir aussi notre article sur le <Link to="/blog/prix-crm-sur-mesure-pme-2026">prix d'un CRM sur-mesure</Link> et notre comparatif <Link to="/blog/crm-sur-mesure-vs-saas-cout-roi-2026">CRM sur-mesure ou SaaS</Link>.
      </p>

      <h2>Missions et affectation des consultants</h2>
      <p>
        Une proposition signée devient une mission, avec ses jalons et ses livrables. Le planning de staffing croise disponibilités et compétences pour affecter les bons consultants, et les temps passés se saisissent chaque semaine. Les clients peuvent suivre l'avancement dans un <Link to="/blog/portail-client-extranet-b2b-sur-mesure">portail client</Link>.
      </p>

      <h2>Facturation et rentabilité</h2>
      <p>
        La facturation suit l'avancement ou le temps passé, et se synchronise avec votre outil comptable, par exemple <Link to="/integrations/sage-100">Sage 100</Link>. La direction voit la rentabilité par mission, par client et par consultant. Le <Link to="/blog/application-web-metier-sur-mesure-par-secteur-guide">guide par secteur</Link> complète.
      </p>

      <h2>Par quoi commencer ?</h2>
      <ol>
        <li>Lot 1 : prospects, comptes et propositions commerciales.</li>
        <li>Lot 2 : missions, staffing et saisie des temps.</li>
        <li>Lot 3 : facturation, synchronisation comptable et rentabilité.</li>
      </ol>
      <p>
        Si votre CRM actuel coûte trop cher pour ce qu'il apporte, voir <Link to="/migration/hubspot-trop-cher">quitter un HubSpot trop cher</Link>. Les plannings tenus dans des tableurs se reprennent ; voir <Link to="/migration/excel">migrer depuis Excel</Link>.
      </p>

      <ArticleCta
        title="Votre cabinet piloté de l'affaire à la marge"
        text="Prospects, propositions, missions, staffing, temps et facturation : lot par lot, à prix ferme, code source livré, hébergé en France."
        offerHref="/cout/crm-b2b-sur-mesure"
        offerLabel="Simuler le prix"
      />

      <h2>Questions fréquentes</h2>
      <h3>Combien coûte un CRM pour cabinet de conseil ?</h3>
      <p>Entre 10 000 et 18 000 € pour un premier périmètre chez Trinity Studio, livré en 10 à 16 semaines.</p>
      <h3>Le CRM gère-t-il le staffing ?</h3>
      <p>Oui, disponibilités, compétences et affectations.</p>
      <h3>Peut-on facturer au temps ou à l'avancement ?</h3>
      <p>Oui, les deux modes, sans double saisie.</p>
      <h2>À lire aussi</h2>
      <ul>
          <li><a href="/blog/crm-sur-mesure-pme-industrielle-commerciaux-terrain">CRM pour PME industrielle</a></li>
          <li><a href="/blog/crm-sur-mesure-agents-commerciaux-multicartes">CRM pour agents commerciaux</a></li>
      </ul>
    </ArticleLayout>
  );
};

export default Article238;
