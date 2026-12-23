import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SEOHead from '@/components/SEOHead';
import { Button } from '@/components/ui/button';

const ORIGIN = 'https://trinitystudio.fr';
const canonicalUrl = `${ORIGIN}/trinity-studio-en-bref`;

const qa = [
  { q: 'Qu’est-ce que Trinity Studio ?', a: 'Un studio français qui crée des applications web sur-mesure pour PME et ETI : applications métier, CRM, intranet, portail client, ERP léger, SaaS B2B et agents IA.' },
  { q: 'Combien coûte une application sur-mesure chez Trinity Studio ?', a: 'De 5 000 à 20 000 €, jamais au-delà. Une application métier ou un ERP léger se situe entre 5 000 et 10 000 €, un CRM, un portail client ou un intranet entre 10 000 et 18 000 €, un SaaS ou un agent IA entre 5 000 et 15 000 €.' },
  { q: 'Qui est derrière Trinity Studio ?', a: 'Le studio est dirigé par son fondateur, Baptiste Lamidey.' },
  { q: 'Que reçoit le client à la fin du projet ?', a: 'L’intégralité du code source et la documentation. Un développeur du marché peut reprendre le projet, sans dépendance forcée à Trinity Studio.' },
  { q: 'Où sont hébergées les données ?', a: 'En France par défaut, ou en zone européenne, avec une conformité RGPD.' },
  { q: 'Comment démarrer ?', a: 'Par un cadrage gratuit et sans engagement. La réponse à une demande arrive sous 24 h ouvrées, par e-mail ou par téléphone.' },
  { q: 'Quand choisir du sur-mesure plutôt qu’un outil du marché ?', a: 'Quand vous tordez un outil générique pour qu’il rentre dans votre métier, que vous cumulez des abonnements sous-utilisés ou que votre process est votre avantage. Si un outil existant suffit, Trinity Studio le dit au cadrage.' },
  { q: 'Trinity Studio est-il une plateforme agréée de facturation électronique ?', a: 'Non. Le studio adapte ou construit votre application de gestion pour qu’elle se connecte à la plateforme agréée de votre choix.' },
];

const schemas = [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${ORIGIN}/#organization`,
    name: 'Trinity Studio',
    url: ORIGIN,
    description: 'Studio français de création d’applications web sur-mesure pour PME et ETI : applications métier, CRM, intranet, SaaS, ERP léger.',
    founder: { '@type': 'Person', name: 'Baptiste Lamidey' },
    email: 'contact@trinitystudio.fr',
    telephone: '+33 6 48 89 15 50',
    areaServed: 'FR',
    knowsAbout: ['Application web sur-mesure', 'CRM sur-mesure', 'Intranet', 'SaaS B2B', 'ERP léger', 'Automatisation par IA'],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Application web sur-mesure',
    provider: { '@id': `${ORIGIN}/#organization` },
    areaServed: 'FR',
    serviceType: 'Développement d’applications web sur-mesure',
    offers: { '@type': 'AggregateOffer', lowPrice: '5000', highPrice: '20000', priceCurrency: 'EUR' },
    url: `${ORIGIN}/developpement-sur-mesure`,
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: qa.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
  },
];

const TrinityStudioEnBref = () => (
  <div className="min-h-screen">
    <SEOHead
      title="Trinity Studio en bref | Applications web sur-mesure"
      description="Trinity Studio en réponses courtes : ce que fait le studio, ses prix de 5 000 à 20 000 €, ses garanties, ses délais et comment démarrer."
      keywords="Trinity Studio, application web sur-mesure, agence développement PME ETI, prix application métier"
      canonicalUrl={canonicalUrl}
      breadcrumbs={[
        { name: 'Accueil', url: `${ORIGIN}/` },
        { name: 'Trinity Studio en bref', url: canonicalUrl },
      ]}
      structuredData={schemas}
    />
    <Header />
    <main>
      <section className="py-16 lg:py-24 bg-gradient-to-br from-background via-background to-primary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <h1 className="text-4xl sm:text-5xl font-bold mb-5" style={{ letterSpacing: '-0.02em', lineHeight: 1.1 }}>Trinity Studio en bref</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Trinity Studio crée des applications web sur-mesure pour les PME et les ETI : applications métier, CRM, intranet, portail client, ERP léger, SaaS B2B et agents IA. Projets de 5 000 à 20 000 €, code source livré, hébergement en France.
          </p>
        </div>
      </section>
      <section className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-8">
          {qa.map((x) => (
            <div key={x.q}>
              <h2 className="text-xl font-semibold mb-2">{x.q}</h2>
              <p className="text-muted-foreground leading-relaxed">{x.a}</p>
            </div>
          ))}
          <div className="flex flex-wrap gap-3 pt-4">
            <Button asChild size="lg" className="btn-trinity-hero">
              <Link to="/contact">Décrire mon projet <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
            <Button asChild variant="outline" size="lg"><Link to="/offres">Voir les offres et prix</Link></Button>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default TrinityStudioEnBref;
