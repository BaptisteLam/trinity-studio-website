import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Building2,
  Users,
  Star,
  Briefcase,
  FileText,
  MessageSquare,
  BarChart2,
  Globe,
  Clock,
  Shield,
  Zap,
  MapPin,
  TrendingUp,
  Search,
} from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SEOHead from '@/components/SEOHead';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';

const ORIGIN = 'https://trinitystudio.fr';
const canonicalUrl = `${ORIGIN}/site-web-entreprise`;

const faqItems = [
  {
    q: "Quelle est la différence entre un site vitrine et un site corporate ?",
    a: "Un site vitrine présente votre entreprise et génère des contacts (formulaires, appels). C'est la solution idéale pour les TPE et PME. Un site corporate va plus loin : sections investisseurs, espace presse, carrières, reporting RSE, multi-langues et intégration CRM. C'est la norme pour les ETI et grandes entreprises. Trinity Studio crée les deux, avec des prix adaptés à chaque taille d'entreprise.",
  },
  {
    q: "Combien coûte un site web pour une entreprise ?",
    a: "Un site vitrine PME (5 à 8 pages) coûte entre 1 200 et 4 000 €, livré en 10 jours. Un site corporate ETI avec blog, espace presse, section carrières et multi-langue est devisé entre 5 000 et 15 000 €. Le devis est toujours gratuit, détaillé ligne par ligne, sans surprise. Nous adaptons la proposition à votre budget réel.",
  },
  {
    q: "En combien de temps livrez-vous un site d'entreprise ?",
    a: "Un site vitrine standard (5–8 pages) est livré en 10 jours ouvrés. Un site corporate complet prend 4 à 8 semaines selon le volume de pages et de contenu. Ces délais incluent le design sur Figma, le développement, l'intégration du contenu, les tests cross-device et 2 tours de révision. Nous ne dépassons jamais les délais annoncés.",
  },
  {
    q: "Peut-on gérer le site nous-mêmes après la livraison ?",
    a: "Oui. Nous intégrons un CMS headless adapté à votre niveau technique (Sanity, Strapi ou Notion selon les cas). Une formation de 2h est incluse dans chaque projet pour prendre le site en main. Vous pouvez ensuite modifier vos textes, images, actualités et pages sans toucher au code. Un support technique de 30 jours est inclus après la livraison.",
  },
  {
    q: "Le site sera-t-il bien référencé sur Google ?",
    a: "Oui, le SEO technique est inclus dans tous nos projets : structure de balises H1/H2/H3 optimisée, meta titles et descriptions, Core Web Vitals dans le vert (FCP < 1,5s), données structurées Schema.org Organisation/LocalBusiness, sitemap XML, robots.txt et maillage interne stratégique. Pour un référencement renforcé avec création de contenu et acquisition de liens, nous proposons un accompagnement SEO mensuel.",
  },
  {
    q: "Proposez-vous des sites multilingues pour les entreprises qui exportent ?",
    a: "Oui. Nous développons des sites bilingues (FR/EN) et multilingues avec hreflang correct, URLs localisées (ex: /en/, /de/), sitemaps par langue et gestion centralisée du contenu depuis un seul CMS. C'est idéal pour les PME/ETI qui exportent ou qui souhaitent capter des clients internationaux en France.",
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqItems.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Création de site web entreprise',
  description: 'Création de sites vitrines et corporate pour PME et ETI. Design professionnel sur-mesure, SEO inclus, livraison en 10 jours à 8 semaines.',
  provider: {
    '@type': 'Organization',
    name: 'Trinity Studio',
    url: ORIGIN,
    '@id': `${ORIGIN}/#organization`,
  },
  areaServed: 'FR',
  serviceType: 'Web Design & Corporate Website',
  url: canonicalUrl,
  offers: {
    '@type': 'AggregateOffer',
    lowPrice: '1200',
    highPrice: '15000',
    priceCurrency: 'EUR',
    description: 'Création site vitrine PME ou site corporate ETI avec SEO inclus',
  },
};

const modules = [
  { icon: Building2, title: 'Page entreprise & équipe', desc: 'Présentation des dirigeants, valeurs, histoire et organigramme. Humanisez votre marque et renforcez la confiance de vos prospects B2B.' },
  { icon: Briefcase, title: 'Catalogue de services', desc: 'Fiches services détaillées avec bénéfices clairs, processus illustré et preuves sociales. Chaque page est optimisée pour un mot-clé cible.' },
  { icon: Star, title: 'Témoignages & références', desc: 'Avis clients authentiques, logos partenaires et études de cas. Les signaux de confiance sont décisifs en B2B — 73% des acheteurs lisent les avis avant de contacter.' },
  { icon: FileText, title: 'Blog & actualités', desc: 'Espace de publication pour vos articles experts, press releases et actualités. Le blog génère en moyenne 60% du trafic organique de nos clients PME en 6 mois.' },
  { icon: MessageSquare, title: 'Formulaire de contact qualifiant', desc: 'Formulaire multi-étapes qui segment vos prospects par service, budget et délai. Connecté à votre CRM ou votre email. Zéro lead perdu.' },
  { icon: BarChart2, title: 'Analytics & tracking', desc: 'Google Analytics 4, événements de conversion personnalisés, heatmaps Hotjar. Vous savez exactement combien de leads votre site génère chaque mois.' },
  { icon: Globe, title: 'Multilingue & international', desc: 'Version FR/EN avec hreflang correct, URLs localisées et sitemaps par langue. Idéal pour les entreprises qui exportent ou ont une clientèle internationale.' },
  { icon: Users, title: 'Espace recrutement (carrières)', desc: 'Page carrières avec offres d\'emploi, présentation de la culture d\'entreprise et formulaire de candidature. Attirez les meilleurs talents.' },
];

const sectorLinks = [
  { label: 'Site web BTP & Construction', href: '/btp/creation-site-web' },
  { label: 'Site web Immobilier', href: '/immobilier/creation-site-web' },
  { label: 'Site web Avocat & Juridique', href: '/avocat/creation-site-web' },
  { label: 'Site web Médical & Santé', href: '/medical/creation-site-web' },
  { label: 'Site web Agence Marketing', href: '/agence-marketing/creation-site-web' },
  { label: 'Site web Artisan', href: '/artisan/creation-site-web' },
  { label: 'Site web Coach & Formation', href: '/coach/creation-site-web' },
  { label: 'Site web Restaurant', href: '/restaurant/creation-site-web' },
];

const caseStudies = [
  {
    name: 'Groupe Leroux Logistique',
    city: 'Lille',
    sector: 'Logistique & Transport',
    size: 'ETI · 180 salariés',
    result: '+65% de demandes B2B en 6 mois',
    desc: 'Refonte complète du site corporate avec espace client sécurisé pour le suivi des livraisons, section recrutement et blog sectoriel. Le site génère maintenant 25 demandes de partenariat qualifiées par mois, contre 8 avec l\'ancien site.',
    quote: "Le site de Trinity Studio a transformé notre image. Nos prospects nous disent que notre site nous fait paraître aussi professionnel que les grands groupes de logistique.",
    author: 'Pierre L., DG',
  },
  {
    name: 'Cabinet Expertise RH & Formation',
    city: 'Paris',
    sector: 'Conseil RH',
    size: 'PME · 12 consultants',
    result: 'x3 de leads en 90 jours',
    desc: 'Site vitrine avec blog expert RH (articles optimisés sur les tendances recrutement et formation), lead magnet (guide PDF téléchargeable), et formulaire qualifiant par type de besoin RH. Le blog génère aujourd\'hui 60% du trafic organique du cabinet.',
    quote: "En 3 mois, notre site est passé de 200 à 800 visiteurs par mois. Et surtout, les leads sont bien qualifiés — ce sont de vraies PME avec un vrai besoin.",
    author: 'Claire M., associée',
  },
  {
    name: 'Maison Gauthier Architectes',
    city: 'Strasbourg',
    sector: 'Architecture',
    size: 'Studio · 8 personnes',
    result: 'Position 1 "architecte Strasbourg", 12 projets signés',
    desc: 'Site vitrine premium avec galerie de projets filtrable par type (résidentiel, commercial, ERP), présentation de l\'équipe en storytelling et prise de rendez-vous en ligne. Le design épuré reflète l\'excellence du studio et inspire confiance immédiatement.',
    quote: "Notre ancien site ne montrait pas notre niveau d'expertise. Le nouveau site de Trinity Studio nous positionne exactement là où nous voulons être — en haut du marché.",
    author: 'Thomas G., architecte associé',
  },
];

const pricing = [
  {
    name: 'Site Vitrine',
    price: 'À partir de 1 200 €',
    delay: '10 jours',
    target: 'TPE · Auto-entrepreneur',
    features: [
      'Jusqu\'à 8 pages',
      'Design sur mesure mobile-first',
      'SEO technique inclus',
      'Formulaire de contact',
      'Hébergement 1 an inclus',
      'Formation CMS',
      'Support 30 jours',
    ],
    highlight: false,
  },
  {
    name: 'Site Corporate',
    price: 'À partir de 5 000 €',
    delay: '4–6 semaines',
    target: 'PME · ETI',
    features: [
      'Pages illimitées',
      'Blog & actualités',
      'Section carrières',
      'Témoignages & références',
      'Analytics avancés & heatmaps',
      'SEO complet + contenu',
      'Support 60 jours',
    ],
    highlight: true,
  },
  {
    name: 'Site Multilingue',
    price: 'Sur devis',
    delay: 'Selon volume',
    target: 'PME export · Internationale',
    features: [
      'FR + EN + autres langues',
      'Hreflang correct',
      'SEO international',
      'CMS multilingue centralisé',
      'Sitemap par langue',
      'Traduction pro disponible',
      'Suivi de positions par pays',
    ],
    highlight: false,
  },
];

const SiteWebEntreprise = () => (
  <div className="min-h-screen">
    <SEOHead
      title="Site Web Entreprise | Vitrine Pro Sur Mesure | Trinity Studio"
      description="Création de site web entreprise par Trinity Studio. Site vitrine, corporate, B2B. Livraison en 10 jours, SEO inclus, résultats garantis."
      keywords="site web entreprise, création site web entreprise, site vitrine entreprise, site corporate PME ETI, site internet professionnel B2B"
      canonicalUrl={canonicalUrl}
      breadcrumbs={[
        { name: 'Accueil', url: `${ORIGIN}/` },
        { name: 'Site Web Entreprise', url: canonicalUrl },
      ]}
      structuredData={[faqSchema, serviceSchema]}
    />
    <Header />

    <main>
      {/* Hero */}
      <section className="py-20 lg:py-28 bg-gradient-to-br from-background via-background to-primary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="mb-6">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link to="/" className="text-muted-foreground hover:text-primary transition-colors text-sm">Accueil</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage className="text-sm">Site Web Entreprise</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          <div className="max-w-4xl">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5 border border-primary/20">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              Site vitrine &amp; corporate · TPE, PME, ETI
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6" style={{ letterSpacing: '-0.02em', lineHeight: 1.05 }}>
              Site Web Entreprise —{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 ts-serif italic">
                Vitrine Professionnelle Sur Mesure
              </span>
            </h1>
            <p className="text-xl text-muted-foreground mb-4 leading-relaxed max-w-3xl">
              Votre site d'entreprise doit rassurer, convaincre et générer des contacts qualifiés — pas
              seulement présenter votre activité. Nous concevons des sites vitrines et corporate qui
              travaillent pour vous 24h/24, optimisés pour Google dès le premier jour.
            </p>
            <p className="text-base text-muted-foreground mb-8 leading-relaxed max-w-3xl">
              Un prospect B2B passe en moyenne 3 minutes sur votre site avant de décider s'il vous contacte.
              Ces 3 minutes doivent lui donner confiance en votre expertise, lui montrer des preuves concrètes
              (clients, projets, chiffres) et lui proposer une action simple pour vous joindre. C'est
              exactement ce que nous construisons pour chacun de nos clients. Résultat : nos clients PME
              voient en moyenne +120% de contacts entrants en 90 jours après le lancement.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground mb-8">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                <span>Vitrine livrée en <strong className="text-primary">10 jours</strong></span>
              </div>
              <span className="hidden sm:block w-1 h-1 rounded-full bg-muted-foreground/40" />
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-primary" />
                <span>SEO <strong className="text-primary">inclus</strong></span>
              </div>
              <span className="hidden sm:block w-1 h-1 rounded-full bg-muted-foreground/40" />
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-primary" />
                <span>Résultats en <strong className="text-primary">90 jours</strong></span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="btn-trinity-hero">
                <Link to="/contact">Devis gratuit sous 24h <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 border-y border-border/40 bg-gray-950/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { v: '10 jours', l: 'Délai site vitrine' },
              { v: '+120%', l: 'Leads à M+3 en moyenne' },
              { v: '< 1,5s', l: 'Chargement garanti' },
              { v: '4.9★', l: 'Note client moyenne' },
            ].map((s) => (
              <div key={s.v} className="text-center">
                <p className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 mb-1">{s.v}</p>
                <p className="text-sm text-muted-foreground">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Édito */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            <div>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5">
                Site vitrine vs site e-commerce
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6" style={{ letterSpacing: '-0.02em' }}>
                Quel type de site web pour votre entreprise ?
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed text-sm">
                <p>
                  Un site web d'entreprise peut prendre plusieurs formes selon votre activité et vos objectifs.
                  Un <strong className="text-foreground">site vitrine</strong> est l'outil de référence pour
                  les entreprises de services : il présente votre expertise, vos références, votre équipe et
                  génère des contacts qualifiés. C'est le choix de 80% des TPE et PME françaises.
                </p>
                <p>
                  Un <strong className="text-foreground">site corporate</strong> va plus loin : il intègre
                  un blog expert pour le SEO de contenu, une section recrutement, un espace presse, des
                  rapports RSE et parfois un espace client sécurisé. C'est la norme pour les ETI et les
                  entreprises avec des enjeux de réputation ou d'attractivité des talents.
                </p>
                <p>
                  La frontière avec le <strong className="text-foreground">site e-commerce</strong> est simple :
                  si vous vendez des produits en ligne avec un panier et un système de paiement, c'est un
                  e-commerce. Si vous vendez des services et souhaitez générer des rendez-vous ou des devis,
                  c'est un site vitrine ou corporate — parfois avec un module de réservation intégré.
                </p>
                <p>
                  Trinity Studio crée les trois types de sites. Nous commençons toujours par comprendre
                  votre modèle de croissance avant de vous recommander une solution. Certains de nos clients
                  ont commencé avec un site vitrine et l'ont enrichi progressivement avec un blog, puis
                  un e-commerce, au rythme de leur développement.
                </p>
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="font-semibold text-lg mb-4">Ce qui différencie notre approche :</h3>
              {[
                { icon: Shield, label: 'Orienté conversions', detail: 'Chaque page est conçue avec un objectif précis : générer un formulaire, un appel, une demande de devis. Pas seulement informer.' },
                { icon: Search, label: 'SEO intégré dès la conception', detail: 'Architecture des pages, balises, contenu, maillage interne : le référencement est pensé avant le premier pixel de design.' },
                { icon: Zap, label: 'Performance technique maximale', detail: 'React/Next.js au lieu de WordPress. FCP < 1,5s, Lighthouse > 90, Core Web Vitals dans le vert. Votre site charge plus vite que vos concurrents.' },
                { icon: BarChart2, label: 'Résultats mesurables', detail: 'GA4 configuré avec tracking des conversions dès le lancement. Vous voyez combien de leads votre site génère chaque mois, et d\'où ils viennent.' },
                { icon: Users, label: 'Expérience utilisateur B2B', detail: 'Un prospect B2B lit plus, compare plus et attend plus de crédibilité. Nos sites sont conçus pour rassurer et convaincre un acheteur exigeant.' },
                { icon: Globe, label: 'Évolutivité garantie', detail: 'Ajoutez un blog, un espace client ou une section carrières à tout moment. Notre architecture est pensée pour grandir avec votre entreprise.' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex gap-3 p-4 rounded-xl border border-border/50 bg-gray-900/30">
                    <Icon className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-sm">{item.label}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{item.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="py-20 bg-gray-950/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5">
              Modules disponibles
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Modules pour votre site d'entreprise</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Chaque module renforce votre crédibilité et votre capacité à générer des contacts qualifiés.
              Vous choisissez ceux dont vous avez besoin.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {modules.map((m) => {
              const Icon = m.icon;
              return (
                <div key={m.title} className="rounded-xl border border-border/50 bg-gray-900/40 p-5 hover:border-primary/30 transition-colors">
                  <Icon className="h-7 w-7 text-primary mb-3" />
                  <h3 className="font-semibold mb-2 text-sm">{m.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{m.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Case studies */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5">
              <Star className="w-4 h-4" />
              Résultats clients PME &amp; ETI
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Des sites d'entreprise qui génèrent du business</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {caseStudies.map((c) => (
              <div key={c.name} className="rounded-xl border border-border/50 bg-gray-900/40 p-6">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full border border-primary/20">{c.sector}</span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1"><MapPin className="w-3 h-3" />{c.city}</span>
                </div>
                <p className="text-xs text-muted-foreground mb-1">{c.size}</p>
                <p className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 mb-1">{c.result}</p>
                <p className="font-semibold mb-3">{c.name}</p>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{c.desc}</p>
                <blockquote className="text-sm text-muted-foreground italic border-l-2 border-primary/40 pl-3 mb-2">
                  "{c.quote}"
                </blockquote>
                <p className="text-xs text-muted-foreground">— {c.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-gray-950/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5">
              Tarifs transparents
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Nos formules</h2>
            <p className="text-lg text-muted-foreground">Prix transparents, sans surprise. Devis personnalisé gratuit sous 24h.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {pricing.map((p) => (
              <div key={p.name} className={`rounded-xl border p-6 ${p.highlight ? 'border-primary/50 bg-primary/5 ring-1 ring-primary/20' : 'border-border/50 bg-gray-900/40'}`}>
                {p.highlight && (
                  <p className="text-xs text-primary font-semibold uppercase tracking-wider mb-3">Le plus populaire</p>
                )}
                <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">{p.target}</div>
                <h3 className="text-xl font-bold mb-1">{p.name}</h3>
                <div className="text-2xl font-bold text-primary mb-1">{p.price}</div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground mb-5">
                  <Clock className="w-3.5 h-3.5" />
                  Livraison en {p.delay}
                </div>
                <ul className="space-y-2 mb-6">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button asChild className={`w-full ${p.highlight ? 'btn-trinity-hero' : ''}`} variant={p.highlight ? 'default' : 'outline'}>
                  <Link to="/contact">Demander un devis <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-4">Sites web entreprise par secteur d'activité</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Chaque secteur a ses codes de communication et ses attentes. Nous créons des sites adaptés
              au vocabulaire et aux besoins de vos clients.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {sectorLinks.map((s) => (
              <Link
                key={s.href}
                to={s.href}
                className="flex items-center gap-3 p-4 rounded-lg border border-border/50 bg-gray-900/30 hover:border-primary/30 hover:bg-gray-900/60 transition-colors group text-sm"
              >
                <ArrowRight className="h-4 w-4 text-primary flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
                <span className="group-hover:text-primary transition-colors">{s.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gray-950/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Questions fréquentes</h2>
            <p className="text-muted-foreground">Tout ce qu'il faut savoir sur la création de site web entreprise.</p>
          </div>
          <Accordion type="single" collapsible className="space-y-3">
            {faqItems.map((item, i) => (
              <AccordionItem key={i} value={`faq-${i}`} className="border border-border/50 rounded-xl px-6 bg-gray-900/30">
                <AccordionTrigger className="text-left font-medium py-5">{item.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Liens croisés */}
      <section className="py-12 border-t border-border/30 bg-gray-950/40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">Villes principales</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: 'Agence web Paris', href: '/creation-site-web-paris' },
                  { label: 'Agence web Lyon', href: '/creation-site-web-lyon' },
                  { label: 'Agence web Bordeaux', href: '/creation-site-web-bordeaux' },
                  { label: 'Agence web Toulouse', href: '/creation-site-web-toulouse' },
                  { label: 'Agence web Marseille', href: '/creation-site-web-marseille' },
                ].map((link) => (
                  <Link key={link.href} to={link.href} className="text-sm px-3 py-1.5 rounded-lg border border-border/50 text-muted-foreground hover:border-primary/40 hover:text-primary transition-colors">{link.label}</Link>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">Services associés</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: 'Agence web France', href: '/agence-web-france' },
                  { label: 'Refonte site web', href: '/refonte-site-web' },
                  { label: 'Création site e-commerce', href: '/creation-site-ecommerce' },
                  { label: 'Nos services', href: '/services' },
                ].map((link) => (
                  <Link key={link.href} to={link.href} className="text-sm px-3 py-1.5 rounded-lg border border-border/50 text-muted-foreground hover:border-primary/40 hover:text-primary transition-colors">{link.label}</Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-primary/10 via-background to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Donnez à votre entreprise le site qu'elle mérite</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Devis gratuit en 24h. Nous étudions votre secteur, vos concurrents et vos objectifs
            avant de vous proposer une solution adaptée à votre budget.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="btn-trinity-hero">
              <Link to="/contact">Demander un devis gratuit <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="tel:+33648891550">06 48 89 15 50</a>
            </Button>
          </div>
        </div>
      </section>
    </main>

    <Footer />
  </div>
);

export default SiteWebEntreprise;
