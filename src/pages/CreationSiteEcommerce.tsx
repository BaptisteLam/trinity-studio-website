import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ShoppingCart,
  CreditCard,
  BarChart2,
  Search,
  Zap,
  Shield,
  Package,
  Users,
  Clock,
  Star,
  MapPin,
  TrendingUp,
  Globe,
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
const canonicalUrl = `${ORIGIN}/creation-site-ecommerce`;

const faqItems = [
  {
    q: "Vaut-il mieux un site e-commerce sur mesure ou Shopify / WooCommerce ?",
    a: "Shopify et WooCommerce conviennent pour des catalogues simples et des budgets serrés. Mais ils ont des limites importantes : frais de transaction Shopify (jusqu'à 2% du CA), plugins payants qui s'accumulent, performances dégradées avec un gros catalogue, et impossibilité de personnaliser le tunnel de vente en profondeur. Un site sur mesure s'impose dès que vous avez des besoins spécifiques (B2B, marketplace, intégration ERP) ou dès que les frais récurrents des SaaS dépassent le coût de développement. Nous vous conseillons honnêtement sur la solution la plus adaptée à votre situation.",
  },
  {
    q: "Combien coûte la création d'une boutique e-commerce ?",
    a: "Une boutique e-commerce B2C standard (jusqu'à 200 produits, paiement Stripe, espace client) coûte entre 3 000 et 6 000 €. Un site B2B avec gestion de comptes clients, devis en ligne et conditions tarifaires va de 6 000 à 15 000 €. Une marketplace multi-vendeurs démarre à 12 000 €. Chaque devis est gratuit, détaillé et sans engagement. Nous vous présentons plusieurs options avec leur rapport coût/ROI estimé.",
  },
  {
    q: "En combien de temps est livrée une boutique e-commerce ?",
    a: "Une boutique B2C avec catalogue standard (jusqu'à 200 produits) est livrée en 3 à 5 semaines. Un projet plus complexe (B2B avec gestion de comptes, marketplace, intégration ERP/WMS) nécessite 6 à 12 semaines. Ces délais incluent le design, le développement, la migration du catalogue, les tests de paiement et la formation. Nous vous donnons un rétroplanning précis dès la signature.",
  },
  {
    q: "Quel système de paiement intégrez-vous ?",
    a: "Nous intégrons Stripe (le plus performant), PayPal, Alma (paiement en 3x ou 4x sans frais, très efficace pour augmenter le panier moyen), Mollie et les virements bancaires pour le B2B. Chaque solution est testée en environnement sandbox avant la mise en ligne. La conformité PCI-DSS est garantie via les providers de paiement certifiés.",
  },
  {
    q: "Le SEO produit est-il inclus dans la prestation ?",
    a: "Oui. Nous configurons les balises meta produit et catégorie, les données structurées Schema.org Product/Offer (pour les rich snippets dans Google Shopping), les URLs canoniques, les breadcrumbs, les images ALT et le sitemap produit dynamique. Pour les catalogues importants (+500 produits), nous proposons aussi une prestation de rédaction de fiches produit optimisées par nos rédacteurs SEO.",
  },
  {
    q: "Comment gérez-vous les migrations depuis Shopify, WooCommerce ou PrestaShop ?",
    a: "Nous gérons l'intégralité de la migration : export du catalogue (produits, catégories, variantes, images), migration des comptes clients et de l'historique des commandes, mise en place des redirections 301 pour préserver le SEO existant, et validation de chaque donnée avant mise en ligne. Zéro perte de données, zéro interruption de service.",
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
  name: 'Création de site e-commerce',
  description: 'Création de boutiques en ligne sur mesure B2C, B2B et marketplace avec paiement sécurisé, SEO produit et optimisation du taux de conversion.',
  provider: {
    '@type': 'Organization',
    name: 'Trinity Studio',
    url: ORIGIN,
    '@id': `${ORIGIN}/#organization`,
  },
  areaServed: 'FR',
  serviceType: 'E-commerce Development',
  url: canonicalUrl,
  offers: {
    '@type': 'AggregateOffer',
    lowPrice: '3000',
    highPrice: '20000',
    priceCurrency: 'EUR',
    description: 'Création boutique e-commerce B2C, B2B ou marketplace',
  },
};

const features = [
  { icon: CreditCard, title: 'Paiement sécurisé', desc: 'Stripe, PayPal, Alma (3x/4x sans frais), virement B2B. Conformité PCI-DSS garantie via providers certifiés.' },
  { icon: Search, title: 'SEO produit natif', desc: 'Schema Product/Offer pour Google Shopping, meta optimisés par catégorie, URLs propres, sitemap dynamique.' },
  { icon: BarChart2, title: 'Analytics & conversion', desc: 'Google Analytics 4, heatmaps Hotjar, événements de conversion, entonnoirs d\'achat et A/B tests configurés.' },
  { icon: Package, title: 'Gestion des stocks', desc: 'Inventaire en temps réel, alertes rupture de stock, gestion des variantes (taille, couleur) et des bundles produits.' },
  { icon: Zap, title: 'Performance maximale', desc: 'FCP < 1,5s, Core Web Vitals dans le vert. CDN global, lazy loading, compression images Next.js.' },
  { icon: Shield, title: 'Sécurité e-commerce', desc: 'HTTPS obligatoire, sauvegardes quotidiennes automatisées, protection anti-fraude et anti-scraping.' },
  { icon: Users, title: 'Espace client complet', desc: 'Suivi des commandes en temps réel, historique des achats, liste de souhaits, retours & remboursements simplifiés.' },
  { icon: ShoppingCart, title: 'Tunnel optimisé', desc: 'Checkout en 1 page, upsell & cross-sell contextuel, récupération de paniers abandonnés par email.' },
];

const types = [
  {
    title: 'E-commerce B2C',
    gradient: 'from-blue-400 to-cyan-400',
    desc: 'Boutique grand public avec catalogue produits, promotions automatisées, reviews clients vérifiées et paiement multi-méthodes. Optimisée pour les conversions mobiles et le SEO Google Shopping.',
    examples: ['Mode & textile', 'Cosmétiques & beauté', 'Alimentation & épicerie fine', 'Mobilier & déco', 'Produits culturels'],
    price: 'À partir de 3 000 €',
    delay: '3–5 semaines',
  },
  {
    title: 'Commerce B2B',
    gradient: 'from-blue-500 to-violet-500',
    desc: 'Plateforme de vente professionnelle avec gestion de comptes clients, tarifs personnalisés par compte, devis en ligne, bons de commande et paiement différé. Connectée à votre ERP.',
    examples: ['Fournitures industrielles', 'Matériaux & négoce BTP', 'Produits pharmaceutiques', 'Pièces détachées', 'Équipements pro'],
    price: 'À partir de 6 000 €',
    delay: '5–10 semaines',
  },
  {
    title: 'Marketplace',
    gradient: 'from-cyan-400 to-teal-400',
    desc: 'Place de marché multi-vendeurs avec commissions automatiques, espaces vendeurs dédiés, onboarding simplifié et gestion centralisée des transactions et litiges.',
    examples: ['Artisanat & créateurs', 'Services à la personne', 'Produits de niche', 'Occasion & seconde main'],
    price: 'À partir de 12 000 €',
    delay: '8–14 semaines',
  },
];

const caseStudies = [
  {
    name: 'Maison Épicurienne',
    city: 'Lyon',
    sector: 'Alimentation',
    before: 'Ventes uniquement physiques en boutique, aucune présence en ligne',
    after: '180 000 € de CA e-commerce en 6 mois · 3,2% de taux de conversion · Position 1 sur "épicerie fine Lyon en ligne"',
    duration: '4 semaines',
    quote: "Trinity Studio a compris notre univers de marque et l'a retranscrit fidèlement en ligne. Les clients qui commandent en ligne dépensent 40% de plus qu'en boutique.",
    author: 'Marie L., fondatrice',
  },
  {
    name: 'Équipements Pro BTP',
    city: 'Nantes',
    sector: 'B2B Industrie',
    before: 'Catalogue PDF envoyé par email, commandes uniquement par téléphone',
    after: 'Plateforme B2B avec 120 comptes clients actifs · 40% du CA migré en ligne · 8h de travail administratif économisées/semaine',
    duration: '8 semaines',
    quote: "La gestion des comptes clients avec tarifs personnalisés a été un game changer. Nos commerciaux passent moins de temps à faire des devis et plus à prospecter.",
    author: 'Jacques F., DG',
  },
  {
    name: 'Boutique Lunetier Créatif',
    city: 'Bordeaux',
    sector: 'Mode & Optique',
    before: 'Site PrestaShop lent (8s), taux de conversion 0,6%, mobile catastrophique',
    after: 'Stack moderne : 2,8% de taux de conversion (+367%) · CA x4 en 3 mois · Panier moyen +25% grâce aux bundles',
    duration: '5 semaines',
    quote: "Le checkout en une seule page et les suggestions de produits complémentaires ont transformé notre boutique. On fait 4 fois plus de CA avec le même trafic.",
    author: 'Sophie M., gérante',
  },
];

const CreationSiteEcommerce = () => (
  <div className="min-h-screen">
    <SEOHead
      title="Création Site E-commerce | Boutique en Ligne Pro | Trinity Studio"
      description="Création de boutique e-commerce sur mesure par Trinity Studio. Design convertissant, paiement sécurisé, SEO produit. De 0 à vos premières ventes en 3 semaines."
      keywords="création site e-commerce, boutique en ligne, site ecommerce sur mesure, créer boutique en ligne, e-commerce B2B, marketplace, création boutique shopify alternative"
      canonicalUrl={canonicalUrl}
      breadcrumbs={[
        { name: 'Accueil', url: `${ORIGIN}/` },
        { name: 'Création Site E-commerce', url: canonicalUrl },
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
                  <BreadcrumbPage className="text-sm">Création Site E-commerce</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          <div className="max-w-4xl">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5 border border-primary/20">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              E-commerce sur mesure · B2C, B2B, Marketplace
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6" style={{ letterSpacing: '-0.02em', lineHeight: 1.05 }}>
              Création de Site E-commerce —{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 ts-serif italic">
                Vendez Plus en Ligne
              </span>
            </h1>
            <p className="text-xl text-muted-foreground mb-4 leading-relaxed max-w-3xl">
              Une boutique en ligne conçue pour convertir, pas juste pour exister. Design orienté vente,
              paiement sécurisé, SEO produit natif. De votre catalogue à votre première vente en 3 semaines.
            </p>
            <p className="text-base text-muted-foreground mb-8 leading-relaxed max-w-3xl">
              La différence entre un site e-commerce qui plafonne à 0,5% de conversion et un qui dépasse 3%
              tient à quelques décisions fondamentales : la vitesse de chargement (chaque seconde perdue coûte
              7% de conversions), la qualité du tunnel d'achat mobile, et la pertinence des recommandations
              produits. Nous les maîtrisons toutes. Nos clients e-commerce voient en moyenne un ROI de la
              prestation en 3 à 5 mois.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground mb-8">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                <span>Boutique livrée en <strong className="text-primary">3 semaines</strong></span>
              </div>
              <span className="hidden sm:block w-1 h-1 rounded-full bg-muted-foreground/40" />
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-primary" />
                <span>Taux de conversion moyen <strong className="text-primary">2,8%</strong></span>
              </div>
              <span className="hidden sm:block w-1 h-1 rounded-full bg-muted-foreground/40" />
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-primary" />
                <span>Chargement <strong className="text-primary">&lt; 1,5 seconde</strong></span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="btn-trinity-hero">
                <Link to="/contact">Devis e-commerce gratuit <ArrowRight className="ml-2 h-4 w-4" /></Link>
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
              { v: '3 semaines', l: 'Délai moyen de livraison' },
              { v: '2,8%', l: 'Taux de conversion moyen' },
              { v: '< 1,5s', l: 'Chargement FCP garanti' },
              { v: 'x3,4', l: 'CA moyen à M+6' },
            ].map((s) => (
              <div key={s.v} className="text-center">
                <p className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 mb-1">{s.v}</p>
                <p className="text-sm text-muted-foreground">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Édito : sur mesure vs Shopify */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            <div>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5">
                Sur mesure vs Shopify/WooCommerce
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6" style={{ letterSpacing: '-0.02em' }}>
                Pourquoi choisir une boutique sur mesure ?
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed text-sm">
                <p>
                  Shopify et WooCommerce sont d'excellents points de départ. Mais ils ont des limites
                  structurelles que beaucoup de marchands découvrent trop tard : les frais de transaction
                  Shopify (jusqu'à 2% du CA) peuvent représenter des milliers d'euros par an à mesure que
                  vous grandissez. Les plugins WooCommerce s'accumulent et dégradent les performances.
                  Et le tunnel de paiement reste celui de Shopify, pas le vôtre.
                </p>
                <p>
                  Un site e-commerce sur mesure est un investissement unique qui vous appartient entièrement.
                  Pas d'abonnement mensuel, pas de commission sur les ventes, pas de limite technique. Vous
                  pouvez personnaliser chaque étape du parcours d'achat, intégrer vos outils métier (ERP, WMS,
                  CRM) et construire des fonctionnalités que Shopify ne proposera jamais.
                </p>
                <p>
                  Notre stack e-commerce — Next.js, API Routes, Stripe, base de données PostgreSQL — offre des
                  performances que les SaaS ne peuvent pas atteindre. FCP sous 1,5 seconde, Lighthouse &gt; 95,
                  Core Web Vitals dans le vert. Et parce que les performances impactent directement le
                  classement Google Shopping, votre SEO produit en bénéficie directement.
                </p>
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-4">Comparaison sur mesure vs SaaS :</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border/50">
                      <th className="text-left py-3 pr-4 text-muted-foreground font-medium">Critère</th>
                      <th className="text-center py-3 px-2 text-primary font-medium">Sur mesure</th>
                      <th className="text-center py-3 px-2 text-muted-foreground font-medium">Shopify/WooCommerce</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/30">
                    {[
                      ['Frais mensuels', 'Aucun', '29–299 €/mois'],
                      ['Commission ventes', '0%', '0,5–2%'],
                      ['Performances', 'FCP < 1,5s', '3–6s typique'],
                      ['Personnalisation', 'Illimitée', 'Limitée aux thèmes'],
                      ['Intégrations ERP', 'Sur mesure', 'Via plugins coûteux'],
                      ['Propriété du code', '100% à vous', 'Loué au SaaS'],
                      ['SEO technique', 'Optimal', 'Moyen à bon'],
                      ['Scalabilité', 'Illimitée', 'Contrainte SaaS'],
                    ].map(([criterion, custom, saas]) => (
                      <tr key={criterion}>
                        <td className="py-2.5 pr-4 text-muted-foreground">{criterion}</td>
                        <td className="py-2.5 px-2 text-center text-green-400 font-medium">{custom}</td>
                        <td className="py-2.5 px-2 text-center text-orange-400/80">{saas}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gray-950/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Tout ce qu'il faut pour vendre en ligne</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Chaque fonctionnalité est pensée pour maximiser vos ventes et simplifier votre gestion au quotidien.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="rounded-xl border border-border/50 bg-gray-900/40 p-5 hover:border-primary/30 transition-colors">
                  <Icon className="h-7 w-7 text-primary mb-3" />
                  <h3 className="font-semibold mb-2">{f.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Types de projets */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">3 types de projets e-commerce</h2>
            <p className="text-lg text-muted-foreground">
              Chaque modèle de vente est différent. Nous adaptons l'architecture et les fonctionnalités à votre marché.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {types.map((type) => (
              <div key={type.title} className="rounded-xl border border-border/50 bg-gray-900/40 p-6">
                <h3 className={`text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r ${type.gradient} mb-3`}>
                  {type.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{type.desc}</p>
                <div className="flex items-center gap-2 text-sm mb-4">
                  <span className="text-primary font-semibold">{type.price}</span>
                  <span className="text-muted-foreground">·</span>
                  <span className="text-muted-foreground">{type.delay}</span>
                </div>
                <ul className="space-y-2">
                  {type.examples.map((ex) => (
                    <li key={ex} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0" />
                      <span>{ex}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Études de cas */}
      <section className="py-20 bg-gray-950/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5">
              <Star className="w-4 h-4" />
              Boutiques livrées, résultats réels
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Des e-commerces qui performent</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {caseStudies.map((c) => (
              <div key={c.name} className="rounded-xl border border-border/50 bg-gray-900/40 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full border border-primary/20">{c.sector}</span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1"><MapPin className="w-3 h-3" />{c.city}</span>
                  <span className="text-xs text-primary ml-auto">Livré en {c.duration}</span>
                </div>
                <p className="font-semibold mb-4">{c.name}</p>
                <div className="space-y-3 mb-4">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Avant</p>
                    <p className="text-sm text-orange-400/90">{c.before}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Après</p>
                    <p className="text-sm text-green-400">{c.after}</p>
                  </div>
                </div>
                <blockquote className="text-sm text-muted-foreground italic border-l-2 border-primary/40 pl-3 mb-2">
                  "{c.quote}"
                </blockquote>
                <p className="text-xs text-muted-foreground">— {c.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Questions fréquentes sur la création e-commerce</h2>
            <p className="text-muted-foreground">Tout ce que vous devez savoir avant de lancer votre boutique.</p>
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
      <section className="py-12 bg-gray-950/60 border-t border-border/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">Secteurs e-commerce</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: 'E-commerce mode & textile', href: '/blog' },
                  { label: 'E-commerce alimentaire', href: '/blog' },
                  { label: 'E-commerce B2B', href: '/blog' },
                  { label: 'Marketplace artisans', href: '/blog' },
                ].map((link) => (
                  <Link key={link.label} to={link.href} className="text-sm px-3 py-1.5 rounded-lg border border-border/50 text-muted-foreground hover:border-primary/40 hover:text-primary transition-colors">{link.label}</Link>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">Pages associées</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: 'Agence web France', href: '/agence-web-france' },
                  { label: 'Refonte site web', href: '/refonte-site-web' },
                  { label: 'Site web entreprise', href: '/site-web-entreprise' },
                  { label: 'Services Trinity Studio', href: '/services' },
                ].map((link) => (
                  <Link key={link.label} to={link.href} className="text-sm px-3 py-1.5 rounded-lg border border-border/50 text-muted-foreground hover:border-primary/40 hover:text-primary transition-colors">{link.label}</Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-primary/10 via-background to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Lancez votre boutique en ligne</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Devis gratuit sous 24h. Nous vous conseillons honnêtement sur la solution la plus adaptée
            à votre marché et votre budget — même si ce n'est pas une boutique sur mesure.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="btn-trinity-hero">
              <Link to="/contact">Obtenir un devis e-commerce <ArrowRight className="ml-2 h-4 w-4" /></Link>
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

export default CreationSiteEcommerce;
