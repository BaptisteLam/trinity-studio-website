import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Globe, Zap, Users, Star, Shield, Target, MapPin, Clock, TrendingUp, Building2, Laptop } from 'lucide-react';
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
const canonicalUrl = `${ORIGIN}/agence-web-france`;

const faqItems = [
  {
    q: "Où est basée Trinity Studio ?",
    a: "Trinity Studio est une agence web française basée à Paris, mais qui intervient sur toute la France. Tous nos projets sont menés à distance via des outils de collaboration efficaces. Nous avons des clients actifs à Paris, Lyon, Bordeaux, Toulouse, Marseille, Nantes, Lille et dans toutes les grandes villes françaises.",
  },
  {
    q: "Combien coûte un site web chez Trinity Studio ?",
    a: "Nos tarifs démarrent à 500 € pour une landing page livrée en 5 jours, 1 200 € pour un site web professionnel multi-pages livré en 10 jours, et à partir de 4 000 € pour une application web ou SaaS. Ces prix incluent le design sur-mesure, le développement, le SEO de base et l'hébergement la première année. Devis gratuit et transparent sous 24h.",
  },
  {
    q: "En combien de temps livrez-vous un site web ?",
    a: "Une landing page est livrée en 5 jours ouvrés. Un site vitrine complet est livré en 10 jours. Un projet e-commerce prend 3 semaines et une application web 3 à 6 semaines. Ces délais sont fermes et contractuels — nous ne décalons pas les livraisons.",
  },
  {
    q: "Le SEO est-il inclus dans votre prestation ?",
    a: "Oui, l'optimisation SEO technique est incluse dans toutes nos prestations : structure de balises HTML optimisée, meta tags, performance Core Web Vitals, données structurées Schema.org, sitemap XML, robots.txt et maillage interne. Pour les projets ambitieux, nous proposons une stratégie de contenu SEO complète avec recherche de mots-clés.",
  },
  {
    q: "Utilisez-vous WordPress ?",
    a: "Non. Nous développons avec des technologies modernes — React, Next.js, Vite — associées à des CMS headless (Sanity, Strapi) quand le client a besoin de gérer son contenu. Ce choix garantit des performances bien supérieures à WordPress : chargement en moins de 1,5 seconde, Core Web Vitals excellents, sécurité renforcée et zéro plugin obsolète.",
  },
  {
    q: "Puis-je gérer mon site moi-même après livraison ?",
    a: "Oui. Nous intégrons un CMS headless simple qui vous permet de modifier vos textes, images et pages sans toucher au code. Une formation à la prise en main est incluse dans chaque projet. Nous assurons aussi un support post-livraison de 30 jours pour répondre à toutes vos questions.",
  },
  {
    q: "Travaillez-vous avec des clients dans toute la France ?",
    a: "Oui, 100% de nos projets sont menés à distance. Nous avons des clients dans plus de 30 villes françaises : Paris, Lyon, Marseille, Toulouse, Bordeaux, Nantes, Strasbourg, Lille, Rennes, Grenoble, Nice, Montpellier et bien d'autres. La distance n'impacte jamais la qualité ni les délais.",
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

const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${ORIGIN}/#organization`,
  name: 'Trinity Studio',
  url: ORIGIN,
  logo: `${ORIGIN}/logo.png`,
  description: 'Agence web française spécialisée en création de sites web professionnels, refonte, e-commerce et applications sur mesure pour TPE, PME et startups.',
  email: 'contact@trinitystudio.fr',
  areaServed: 'FR',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Paris',
    addressRegion: 'Île-de-France',
    addressCountry: 'FR',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+33648891550',
    contactType: 'sales',
    availableLanguage: 'French',
  },
  sameAs: ['https://www.linkedin.com/company/trinity-studio-fr'],
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${ORIGIN}/#website`,
  url: ORIGIN,
  name: 'Trinity Studio',
  publisher: { '@id': `${ORIGIN}/#organization` },
  potentialAction: {
    '@type': 'SearchAction',
    target: { '@type': 'EntryPoint', urlTemplate: `${ORIGIN}/blog?q={search_term_string}` },
    'query-input': 'required name=search_term_string',
  },
};

const stats = [
  { value: '50+', label: 'clients en France' },
  { value: '5 jours', label: 'délai landing page' },
  { value: '100%', label: 'remote possible' },
  { value: '4.9★', label: 'note moyenne' },
];

const services = [
  { icon: Globe, title: 'Sites vitrine & corporate', desc: 'Présence en ligne professionnelle pour convaincre vos prospects et rassurer vos partenaires. Design sur-mesure, SEO natif, livraison en 10 jours.' },
  { icon: Zap, title: 'Landing pages haute conversion', desc: 'Pages optimisées pour convertir vos visiteurs en leads ou en clients, avec une structure copywriting éprouvée (AIDA) et un tracking des conversions.' },
  { icon: Target, title: 'E-commerce sur mesure', desc: 'Boutiques en ligne B2C et B2B avec paiement sécurisé, gestion des stocks, SEO produit et tunnel de conversion optimisé. De 0 à vos premières ventes en 3 semaines.' },
  { icon: Shield, title: 'Applications web & SaaS', desc: 'Plateformes métier, dashboards, espaces clients et outils internes développés avec React/Next.js et une architecture scalable.' },
  { icon: Users, title: 'Refonte de site web', desc: 'Migration SEO-safe, modernisation du design et amélioration des performances. Vos positions Google sont préservées pendant toute la transition.' },
  { icon: Star, title: 'SEO & stratégie digitale', desc: 'Audit SEO, optimisation technique, stratégie de contenu et acquisition de liens. Trafic organique qualifié et durable, mesuré chaque mois.' },
];

const caseStudies = [
  {
    name: 'Cabinet Martin & Associés',
    city: 'Lyon',
    sector: 'Avocat',
    result: '+280% de demandes de consultation',
    period: 'en 3 mois',
    desc: 'Refonte complète du site avec une architecture centrée sur les domaines d\'expertise. Résultat : 42 prises de contact qualifiées par mois via le SEO local et les pages pratique.',
  },
  {
    name: 'BTP Normandie',
    city: 'Rouen',
    sector: 'BTP',
    result: 'Position 1 sur 30 requêtes locales',
    period: 'en 5 mois',
    desc: 'Création d\'un site vitrine avec galerie de réalisations et formulaire de devis intelligent. 25 demandes qualifiées par semaine depuis le référencement naturel local.',
  },
  {
    name: 'Boutique Beauté Nature',
    city: 'Lyon',
    sector: 'E-commerce',
    result: '180k€ de CA en 6 mois',
    period: 'depuis le lancement',
    desc: 'Boutique e-commerce B2C avec tunnel de conversion optimisé, fiches produit SEO et emails automatisés. ROI de la prestation atteint en 5 semaines.',
  },
];

const sectors = [
  { label: 'BTP & Construction', href: '/btp/creation-site-web' },
  { label: 'Immobilier', href: '/immobilier/creation-site-web' },
  { label: 'Restaurant & Restauration', href: '/restaurant/creation-site-web' },
  { label: 'Médical & Santé', href: '/medical/creation-site-web' },
  { label: 'Avocat & Juridique', href: '/avocat/creation-site-web' },
  { label: 'Coach & Formation', href: '/coach/creation-site-web' },
  { label: 'Photographe', href: '/photographe/creation-site-web' },
  { label: 'Artisan', href: '/artisan/creation-site-web' },
];

const cities = [
  { label: 'Paris', href: '/creation-site-web-paris' },
  { label: 'Lyon', href: '/creation-site-web-lyon' },
  { label: 'Bordeaux', href: '/creation-site-web-bordeaux' },
  { label: 'Toulouse', href: '/creation-site-web-toulouse' },
  { label: 'Marseille', href: '/creation-site-web-marseille' },
];

const AgenceWebFrance = () => (
  <div className="min-h-screen">
    <SEOHead
      title="Agence Web France | Sites Pro, SEO & Applications | Trinity Studio"
      description="Trinity Studio, agence web française. Création de sites professionnels, refonte, e-commerce et apps sur mesure. Résultats mesurables, prix transparents."
      keywords="agence web france, agence web française, création site web france, agence digitale france, site internet professionnel"
      canonicalUrl={canonicalUrl}
      breadcrumbs={[
        { name: 'Accueil', url: `${ORIGIN}/` },
        { name: 'Agence Web France', url: canonicalUrl },
      ]}
      structuredData={[faqSchema, orgSchema, websiteSchema]}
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
                  <BreadcrumbPage className="text-sm">Agence Web France</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          <div className="max-w-4xl">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5 border border-primary/20">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              Agence nationale · Paris &amp; toute la France
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6" style={{ letterSpacing: '-0.02em', lineHeight: 1.05 }}>
              Agence Web en France —{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 ts-serif italic">Trinity Studio</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-4 leading-relaxed max-w-3xl">
              De Paris à Marseille, de Bordeaux à Lyon : Trinity Studio conçoit des sites web professionnels,
              des boutiques e-commerce et des applications web pour les TPE, PME et startups françaises.
              Livraison rapide, SEO inclus, résultats mesurables.
            </p>
            <p className="text-base text-muted-foreground mb-8 leading-relaxed max-w-3xl">
              Nous ne vendons pas des sites web, nous créons des outils de croissance. Chaque projet commence
              par une question simple : qu'est-ce que ce site doit vous rapporter ? La réponse détermine
              l'architecture, le contenu, le design et la stratégie SEO. Nos clients voient des résultats
              mesurables en 30 à 90 jours.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground mb-8">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                <span>Landing page en <strong className="text-primary">5 jours</strong></span>
              </div>
              <span className="hidden sm:block w-1 h-1 rounded-full bg-muted-foreground/40" />
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-primary" />
                <span>Devis gratuit <strong className="text-primary">sous 24h</strong></span>
              </div>
              <span className="hidden sm:block w-1 h-1 rounded-full bg-muted-foreground/40" />
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-primary" />
                <span>Intervention <strong className="text-primary">partout en France</strong></span>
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
            {stats.map((s) => (
              <div key={s.value} className="text-center">
                <p className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 mb-1">{s.value}</p>
                <p className="text-sm text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Présentation éditoriale */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            <div>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5">
                Notre positionnement
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6" style={{ letterSpacing: '-0.02em' }}>
                Une agence web française taillée pour les résultats
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Trinity Studio n'est pas une agence web comme les autres. Là où les agences traditionnelles
                  facturent des mois de travail pour livrer un site WordPress en retard, nous livrons des sites
                  performants en 5 à 10 jours, développés avec React et Next.js — les technologies que les
                  grands groupes utilisent — et optimisés dès le premier jour pour le référencement naturel.
                </p>
                <p>
                  Basée à Paris, notre équipe travaille avec des clients dans toute la France. La distance
                  n'est jamais un frein : nos processus de travail à distance sont rodés, nos outils de
                  collaboration efficaces, et nos clients à Lyon, Bordeaux, Toulouse ou Marseille obtiennent
                  exactement le même niveau de service qu'à Paris.
                </p>
                <p>
                  Notre philosophie est simple : chaque euro investi dans votre site web doit générer un retour
                  mesurable. Que ce soit plus de leads, plus de ventes en ligne ou une meilleure notoriété
                  dans votre secteur, nous concevons des sites orientés performance — pas seulement beaux à
                  regarder. Nos clients voient des résultats concrets : +280% de leads en 3 mois, position 1
                  sur Google en 5 mois, 180 000 € de CA en 6 mois depuis le lancement.
                </p>
              </div>
            </div>
            <div className="space-y-4">
              {[
                { icon: Zap, title: 'Livraison express', desc: '5 jours pour une landing page, 10 jours pour un site pro. Des délais fermes et contractuels, jamais repoussés.' },
                { icon: TrendingUp, title: 'SEO natif', desc: 'Le référencement est intégré dès la conception, pas ajouté en dernier. Structure, performance, contenu : tout est pensé pour Google dès le premier commit.' },
                { icon: Laptop, title: 'Technologies modernes', desc: 'React, Next.js, Vite — pas de WordPress. Des sites 3x plus rapides, plus sécurisés, avec des Core Web Vitals excellents.' },
                { icon: Shield, title: 'Prix transparents', desc: 'Devis détaillé avant toute signature. Pas de frais cachés, pas de suppléments surprise. Ce qui est annoncé est ce qui est facturé.' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex gap-4 p-5 rounded-xl border border-border/50 bg-gray-900/40">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-gray-950/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5">
              <Building2 className="w-4 h-4" />
              Nos prestations
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Du site vitrine à l'application SaaS</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Nous couvrons l'ensemble de vos besoins digitaux. Chaque solution est sur-mesure, livrée dans les délais et optimisée pour Google.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.title} className="rounded-xl border border-border/50 bg-gray-900/40 p-6 hover:border-primary/30 transition-colors">
                  <Icon className="h-8 w-8 text-primary mb-4" />
                  <h3 className="text-lg font-semibold mb-2">{s.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
                </div>
              );
            })}
          </div>
          <div className="flex flex-wrap justify-center gap-3 mt-10">
            <Link to="/site-web-entreprise" className="text-sm px-4 py-2 rounded-lg border border-border/50 bg-gray-900/40 text-muted-foreground hover:border-primary/40 hover:text-primary transition-colors">Site web entreprise</Link>
            <Link to="/refonte-site-web" className="text-sm px-4 py-2 rounded-lg border border-border/50 bg-gray-900/40 text-muted-foreground hover:border-primary/40 hover:text-primary transition-colors">Refonte site web</Link>
            <Link to="/creation-site-ecommerce" className="text-sm px-4 py-2 rounded-lg border border-border/50 bg-gray-900/40 text-muted-foreground hover:border-primary/40 hover:text-primary transition-colors">Création site e-commerce</Link>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Notre process en 5 étapes</h2>
            <p className="text-lg text-muted-foreground">Un processus clair, sans surprise, avec vous à chaque étape.</p>
          </div>
          <div className="grid md:grid-cols-5 gap-6">
            {[
              { n: '01', t: 'Découverte', d: 'Appel gratuit de 30 min pour comprendre votre projet, vos objectifs, votre cible et vos concurrents.' },
              { n: '02', t: 'Brief & devis', d: 'Cahier des charges et devis détaillé envoyé sous 24h. Aucune surprise budgétaire, tout est contractualisé.' },
              { n: '03', t: 'Design', d: 'Maquettes Figma pour validation avant tout développement. 2 tours de révisions inclus dans chaque forfait.' },
              { n: '04', t: 'Développement', d: 'Code propre, performant, accessible. Tests multi-navigateurs, mobile-first et Core Web Vitals vérifiés.' },
              { n: '05', t: 'Mise en ligne', d: 'Déploiement, formation, Google Search Console, analytics et support post-lancement 30 jours inclus.' },
            ].map((step) => (
              <div key={step.n} className="text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary font-bold text-sm">{step.n}</span>
                </div>
                <h3 className="font-semibold mb-2">{step.t}</h3>
                <p className="text-sm text-muted-foreground">{step.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tarifs */}
      <section className="py-20 bg-gray-950/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5">
              Tarifs indicatifs
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Des prix clairs, sans mauvaise surprise</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Devis personnalisé et gratuit sous 24h. Ces fourchettes sont indicatives.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                name: 'Landing Page',
                price: 'À partir de 500 €',
                delay: '5 jours',
                target: 'TPE · Startup',
                features: ['1 page optimisée conversion', 'Copywriting inclus', 'SEO technique', 'Hébergement 1 an inclus', 'Formulaire connecté email', 'Tracking analytics'],
                highlight: false,
              },
              {
                name: 'Site Web Pro',
                price: 'À partir de 1 200 €',
                delay: '10 jours',
                target: 'PME · ETI',
                features: ['5 à 10 pages', 'Design premium sur-mesure', 'SEO avancé + blog', 'Core Web Vitals optimisés', 'CMS pour gérer le contenu', 'Support 30 jours inclus'],
                highlight: true,
              },
              {
                name: 'Application Web',
                price: 'À partir de 4 000 €',
                delay: '3–6 semaines',
                target: 'Startup · PME tech',
                features: ['MVP ou SaaS complet', 'Dashboard & back-office', 'Auth multi-rôles', 'Paiement Stripe intégré', 'API REST sécurisée', 'Déploiement cloud'],
                highlight: false,
              },
            ].map((plan) => (
              <div key={plan.name} className={`p-7 rounded-2xl border ${plan.highlight ? 'border-primary bg-primary/5 shadow-lg shadow-primary/10' : 'border-border/50 bg-gray-900/40'}`}>
                {plan.highlight && (
                  <div className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full mb-4 inline-block border border-primary/20">Le plus demandé</div>
                )}
                <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">{plan.target}</div>
                <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
                <div className="text-2xl font-bold text-primary mb-1">{plan.price}</div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground mb-5">
                  <Clock className="w-3.5 h-3.5" />
                  Livraison en {plan.delay}
                </div>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button asChild className={`w-full ${plan.highlight ? 'btn-trinity-hero' : ''}`} variant={plan.highlight ? 'default' : 'outline'}>
                  <Link to="/contact">Demander un devis <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case studies */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5">
              <Star className="w-4 h-4" />
              Résultats clients
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Des résultats mesurables</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Nos clients voient des retours concrets. Voici quelques exemples récents.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {caseStudies.map((c) => (
              <div key={c.name} className="rounded-xl border border-border/50 bg-gray-900/40 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full border border-primary/20">{c.sector}</span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1"><MapPin className="w-3 h-3" />{c.city}</span>
                </div>
                <p className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 mb-0.5">{c.result}</p>
                <p className="text-sm text-muted-foreground mb-3">{c.period}</p>
                <p className="font-semibold mb-2">{c.name}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors & Cities */}
      <section className="py-20 bg-gray-950/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-14">
            <div>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5">
                <Building2 className="w-4 h-4" />
                Secteurs d'expertise
              </span>
              <h2 className="text-3xl font-bold mb-4">Un site web adapté à votre métier</h2>
              <p className="text-muted-foreground mb-8">
                Chaque secteur a ses spécificités. Nos templates SEO et nos stratégies de contenu sont
                calibrés pour les requêtes de vos clients potentiels, pas pour les requêtes génériques.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {sectors.map((s) => (
                  <Link key={s.href} to={s.href} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors group">
                    <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="group-hover:underline">{s.label}</span>
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5">
                <MapPin className="w-4 h-4" />
                Couverture nationale
              </span>
              <h2 className="text-3xl font-bold mb-4">Partout en France</h2>
              <p className="text-muted-foreground mb-8">
                100% remote possible. Nous avons des clients dans plus de 30 villes françaises.
                La distance n'impacte jamais la qualité ni les délais de livraison.
              </p>
              <div className="flex flex-wrap gap-3 mb-6">
                {cities.map((c) => (
                  <Link key={c.href} to={c.href} className="px-4 py-2 rounded-lg border border-border/50 bg-gray-900/40 text-sm hover:border-primary/40 hover:text-primary transition-colors">
                    Agence web {c.label}
                  </Link>
                ))}
              </div>
              <p className="text-sm text-muted-foreground">
                Aussi : Nantes, Strasbourg, Rennes, Grenoble, Nice, Montpellier, Lille, Dijon…
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Questions fréquentes</h2>
            <p className="text-muted-foreground">Toutes les réponses à vos questions sur notre agence web en France.</p>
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

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-primary/10 via-background to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Prêt à lancer votre projet ?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Devis gratuit sous 24h. Livraison en 5 à 10 jours. Résultats mesurables dès le premier mois.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="btn-trinity-hero">
              <Link to="/contact">Obtenir un devis gratuit <ArrowRight className="ml-2 h-4 w-4" /></Link>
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

export default AgenceWebFrance;
