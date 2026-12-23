import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  BarChart2,
  Search,
  Smartphone,
  Clock,
  Shield,
  Zap,
  TrendingUp,
  Star,
  MapPin,
  FileText,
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
const canonicalUrl = `${ORIGIN}/refonte-site-web`;

const faqItems = [
  {
    q: "Comment savoir si mon site web a besoin d'une refonte ?",
    a: "Si votre site affiche plus de 3 secondes de chargement, n'est pas adapté au mobile, a un design de plus de 4 ans, génère peu ou pas de contacts, ou utilise une technologie obsolète (WordPress non mis à jour, plugins abandonnés, PHP < 7), il est temps de refondre. Notre audit gratuit identifie précisément les points bloquants et leur impact sur vos ventes.",
  },
  {
    q: "La refonte va-t-elle impacter mon référencement Google ?",
    a: "Avec notre processus de migration SEO-safe, non. Avant de toucher au site, nous faisons un audit SEO complet : inventaire de toutes les URLs qui reçoivent du trafic, analyse des backlinks, audit des positions. Nous mettons en place toutes les redirections 301 nécessaires, conservons les balises meta performantes et surveillons les positions pendant 30 jours post-lancement. Nos clients ne perdent pas leurs acquis SEO.",
  },
  {
    q: "Combien coûte une refonte de site web ?",
    a: "Le coût dépend de la taille et de la complexité du site existant. Une refonte de site vitrine (5 à 10 pages) coûte entre 1 500 et 4 000 €. Une refonte e-commerce ou corporate va de 4 000 à 12 000 €. La refonte d'une application web est devisée sur mesure. Le diagnostic initial est toujours gratuit, et vous recevez un devis détaillé avant tout engagement.",
  },
  {
    q: "Combien de temps dure une refonte de site web ?",
    a: "Un site vitrine se refond en 2 à 4 semaines. Un site e-commerce ou un site corporate avec beaucoup de contenu nécessite 4 à 8 semaines. Le calendrier dépend aussi de votre disponibilité pour les validations de design et de contenu. Nous vous proposons toujours un rétroplanning précis dès la signature.",
  },
  {
    q: "Peut-on refondre uniquement le design sans toucher au contenu existant ?",
    a: "Oui, c'est une refonte graphique et technique. Nous migrons votre contenu existant dans la nouvelle structure, améliorons les performances et modernisons le design sans réécrire les textes. Nous proposons aussi la refonte complète avec réécriture SEO par nos rédacteurs si vous souhaitez améliorer votre positionnement Google en même temps.",
  },
  {
    q: "Vous occupez-vous du transfert d'hébergement et du nom de domaine ?",
    a: "Oui, nous gérons l'intégralité du transfert technique : migration de l'hébergement vers notre infrastructure cloud ou la vôtre, configuration du SSL, des emails et des DNS. La bascule se fait avec zéro interruption de service. Vous n'avez rien à faire techniquement — nous nous occupons de tout.",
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
  name: 'Refonte de site web',
  description: 'Modernisation et refonte de sites web avec diagnostic gratuit, migration SEO-safe, design moderne et amélioration des performances. ROI mesuré en 90 jours.',
  provider: {
    '@type': 'Organization',
    name: 'Trinity Studio',
    url: ORIGIN,
    '@id': `${ORIGIN}/#organization`,
  },
  areaServed: 'FR',
  serviceType: 'Web Redesign & Development',
  url: canonicalUrl,
  offers: {
    '@type': 'Offer',
    priceCurrency: 'EUR',
    priceRange: '1500-12000',
    description: 'Refonte site web vitrine, corporate ou e-commerce avec migration SEO incluse',
  },
};

const warningSigns = [
  { icon: Clock, text: 'Chargement en plus de 3 secondes', detail: 'Google pénalise les sites lents. 53% des visiteurs quittent un site mobile qui prend plus de 3s.' },
  { icon: Smartphone, text: 'Site non adapté au mobile', detail: '60% des recherches se font sur mobile. Un site non responsive perd la majorité de son trafic.' },
  { icon: Search, text: 'Trafic organique en baisse', detail: 'Si vos positions Google chutent depuis 6 mois, votre site perd face à des concurrents plus modernes.' },
  { icon: AlertTriangle, text: 'Design vieillissant (+4 ans)', detail: 'Un design daté réduit la confiance. Les visiteurs jugent votre crédibilité en 50 millisecondes.' },
  { icon: BarChart2, text: 'Taux de rebond supérieur à 70%', detail: '7 visiteurs sur 10 repartent sans agir. Votre site ne convainc pas — c\'est un problème UX ou de message.' },
  { icon: Shield, text: 'CMS ou plugins obsolètes', detail: 'WordPress non mis à jour = faille de sécurité. 30% des sites WordPress sont vulnérables à des attaques connues.' },
];

const processSteps = [
  {
    n: '01',
    icon: Search,
    title: 'Audit complet',
    desc: 'Analyse SEO (positions, URLs, backlinks), performances (Core Web Vitals, GTmetrix), UX et taux de conversion. Rapport détaillé avec priorités chiffrées selon l\'impact business.',
    duration: '2–3 jours',
  },
  {
    n: '02',
    icon: Shield,
    title: 'Migration SEO-safe',
    desc: 'Inventaire de toutes les URLs avec trafic, mapping des nouvelles URLs, plan de redirections 301, conservation des balises meta performantes. Votre référencement est protégé.',
    duration: '1–2 jours',
  },
  {
    n: '03',
    icon: Zap,
    title: 'Nouveau design',
    desc: 'Maquettes Figma orientées conversion : architecture de l\'information repensée, hiérarchie visuelle claire, mobile-first, alignement avec votre charte graphique et vos objectifs de conversion.',
    duration: '3–5 jours',
  },
  {
    n: '04',
    icon: BarChart2,
    title: 'Développement',
    desc: 'Code React/Next.js propre et performant. FCP < 1,5s, Lighthouse > 90, Core Web Vitals dans le vert. Intégration du contenu, SEO on-page et tests cross-device.',
    duration: '1–4 semaines',
  },
  {
    n: '05',
    icon: TrendingUp,
    title: 'Mise en ligne & suivi',
    desc: 'Déploiement avec zéro interruption de service. Monitoring des positions Google pendant 30 jours. Alertes automatiques si chute de trafic. Rapport de performance J+30.',
    duration: '1 jour + 30j suivi',
  },
];

const caseStudies = [
  {
    name: "Cabinet d'avocats Mercier",
    city: 'Bordeaux',
    sector: 'Juridique',
    before: 'Site WordPress 2018, 6s de chargement, 0 lead/mois issu du web',
    after: '+180% de leads en 3 mois, FCP 1,2s, position 3 sur "avocat droit des affaires Bordeaux"',
    quote: "Trinity Studio a conservé toutes nos positions SEO pendant la refonte et en a conquis de nouvelles. Le nouveau site génère enfin des leads qualifiés.",
    author: 'Me Mercier',
  },
  {
    name: 'PME Industrielle Bertrand',
    city: 'Nantes',
    sector: 'Industrie',
    before: 'Site corporate vieillissant, taux de rebond 78%, aucun tracking de leads',
    after: 'Refonte complète en 5 semaines, taux de rebond à 42%, 15 demandes de devis/mois depuis le site',
    quote: "Le diagnostic de Trinity Studio a mis le doigt sur des problèmes qu'on n'avait pas vus. La refonte a tout changé.",
    author: 'Pierre Bertrand, DG',
  },
  {
    name: 'Boutique Mode en Ligne',
    city: 'Paris',
    sector: 'E-commerce',
    before: 'WooCommerce lent (8s de chargement), taux de conversion 0,8%, mobile catastrophique',
    after: 'Stack moderne, 2,4% de taux de conversion (+200%), CA x3 en 4 mois',
    quote: "On perdait des ventes à cause d'un tunnel de commande cassé sur mobile. Trinity Studio a tout refondu en 6 semaines. Le CA a triplé.",
    author: 'Camille D., fondatrice',
  },
];

const relatedArticles = [
  { label: 'Refonte site web 2026 : comment la rendre rentable', href: '/blog/refonte-site-web-2026-rentable' },
  { label: 'Cahier des charges refonte site web ETI', href: '/blog/cahier-des-charges-refonte-site-web-eti' },
  { label: 'NIS2 et refonte site corporate', href: '/blog/nis2-refonte-site-corporate-dsi' },
  { label: 'Refonte site carrière ETI & talents', href: '/blog/refonte-site-carriere-eti-talents' },
  { label: 'Refonte site web industrie manufacturing', href: '/blog/refonte-site-web-industrie-manufacturing-eti-2026' },
];

const RefonteSiteWeb = () => (
  <div className="min-h-screen">
    <SEOHead
      title="Refonte Site Web | Modernisation & Performances | Trinity Studio"
      description="Refonte site web professionnelle par Trinity Studio. Diagnostic gratuit, migration SEO, design moderne. ROI mesuré en 90 jours. Devis offert."
      keywords="refonte site web, refonte site internet, modernisation site web, migration site web seo, refonte site e-commerce, refonte site wordpress"
      canonicalUrl={canonicalUrl}
      breadcrumbs={[
        { name: 'Accueil', url: `${ORIGIN}/` },
        { name: 'Refonte Site Web', url: canonicalUrl },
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
                  <BreadcrumbPage className="text-sm">Refonte Site Web</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          <div className="max-w-4xl">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5 border border-primary/20">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              Refonte &amp; Modernisation · Diagnostic gratuit
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6" style={{ letterSpacing: '-0.02em', lineHeight: 1.05 }}>
              Refonte de Site Web —{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 ts-serif italic">
                Modernisez Votre Présence en Ligne
              </span>
            </h1>
            <p className="text-xl text-muted-foreground mb-4 leading-relaxed max-w-3xl">
              Votre site actuel vous fait perdre des clients ? Trop lent, mal référencé, pas adapté au mobile,
              taux de rebond catastrophique ? Nous diagnostiquons, refondons et relançons — sans perdre votre
              référencement Google. Diagnostic gratuit sous 48h.
            </p>
            <p className="text-base text-muted-foreground mb-8 leading-relaxed max-w-3xl">
              Une refonte de site web n'est pas une dépense, c'est un investissement avec un ROI mesurable.
              Nos clients voient en moyenne +150% de leads en 90 jours après la refonte. Notre processus
              en 5 étapes garantit une migration SEO-safe, un design moderne orienté conversion et des
              performances techniques dans le top 10% de votre secteur.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground mb-8">
              <div className="flex items-center gap-2">
                <Search className="w-4 h-4 text-primary" />
                <span>Diagnostic <strong className="text-primary">gratuit</strong></span>
              </div>
              <span className="hidden sm:block w-1 h-1 rounded-full bg-muted-foreground/40" />
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-primary" />
                <span>Migration <strong className="text-primary">SEO-safe</strong></span>
              </div>
              <span className="hidden sm:block w-1 h-1 rounded-full bg-muted-foreground/40" />
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-primary" />
                <span>ROI mesuré en <strong className="text-primary">90 jours</strong></span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="btn-trinity-hero">
                <Link to="/contact">Diagnostic gratuit sous 48h <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Édito : pourquoi refondre */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            <div>
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5">
                Pourquoi refondre ?
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6" style={{ letterSpacing: '-0.02em' }}>
                Un site obsolète vous coûte des clients chaque jour
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed text-sm">
                <p>
                  En 2026, Google est impitoyable avec les sites lents, non mobiles et mal structurés.
                  L'algorithme de recherche intègre les Core Web Vitals comme signal de classement direct.
                  Un site qui charge en 6 secondes ne peut pas rivaliser avec un concurrent qui charge en 1,5
                  seconde — même si vos services sont meilleurs.
                </p>
                <p>
                  Au-delà du SEO, un site vieillissant nuit à votre crédibilité. Les études UX montrent que
                  les visiteurs évaluent la confiance accordée à une entreprise en moins de 50 millisecondes
                  après l'ouverture du site. Un design daté, des images floues et une navigation confuse
                  signalent une entreprise peu sérieuse — même si ce n'est pas le cas.
                </p>
                <p>
                  La refonte de site web n'est pas un luxe réservé aux grandes entreprises. C'est un outil
                  de croissance accessible qui génère un ROI mesurable en quelques mois. Nos clients PME qui
                  ont refait leur site ont en moyenne multiplié par 3 leurs demandes de contact depuis le web
                  dans les 90 premiers jours.
                </p>
                <p>
                  Notre approche est différente des agences traditionnelles : nous commençons toujours par
                  un diagnostic gratuit qui chiffre précisément l'impact de chaque problème sur votre
                  chiffre d'affaires. Vous savez exactement pourquoi vous refondez et ce que vous allez y
                  gagner — avant de signer quoi que ce soit.
                </p>
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="font-semibold text-lg mb-4">Ce que nous améliorons systématiquement :</h3>
              {[
                { icon: Zap, label: 'Vitesse de chargement', detail: 'FCP < 1,5s, LCP < 2,5s, CLS < 0,1. Core Web Vitals dans le vert.' },
                { icon: Smartphone, label: 'Expérience mobile', detail: 'Refonte mobile-first. Vos prospects sur smartphone convertissent enfin.' },
                { icon: Search, label: 'Référencement naturel', detail: 'Architecture SEO repensée, maillage interne optimisé, contenu enrichi.' },
                { icon: BarChart2, label: 'Taux de conversion', detail: 'CTA clairs, formulaires optimisés, tunnel de conversion sans friction.' },
                { icon: Shield, label: 'Sécurité', detail: 'Stack moderne sans plugins obsolètes. SSL, headers de sécurité, pas de WordPress vulnérable.' },
                { icon: TrendingUp, label: 'Mesure des résultats', detail: 'GA4, Search Console, événements de conversion. Vous voyez exactement ce que le site rapporte.' },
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

      {/* Signaux d'alarme */}
      <section className="py-20 bg-gray-950/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">6 signaux qui indiquent qu'il faut refondre</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Si vous cochez 2 de ces cases ou plus, votre site vous coûte des clients chaque jour qui passe.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {warningSigns.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.text} className="p-5 rounded-xl border border-orange-900/30 bg-orange-950/10">
                  <div className="flex items-start gap-3 mb-3">
                    <Icon className="h-6 w-6 text-orange-400 mt-0.5 flex-shrink-0" />
                    <p className="font-medium">{s.text}</p>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{s.detail}</p>
                </div>
              );
            })}
          </div>
          <div className="text-center mt-10">
            <Button asChild size="lg" className="btn-trinity-hero">
              <Link to="/contact">Faire auditer mon site gratuitement <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5">
              Notre méthode
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Notre processus de refonte en 5 étapes</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Une méthode rigoureuse qui protège votre SEO, modernise votre design et améliore vos conversions.
            </p>
          </div>
          <div className="grid md:grid-cols-5 gap-6">
            {processSteps.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.n} className="text-center">
                  <div className="w-14 h-14 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <p className="text-xs text-primary font-mono font-semibold mb-1">{step.n}</p>
                  <h3 className="font-semibold mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground mb-2 leading-relaxed">{step.desc}</p>
                  <p className="text-xs text-primary/60 font-medium">{step.duration}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Études de cas */}
      <section className="py-20 bg-gray-950/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5">
              <Star className="w-4 h-4" />
              Refontes réussies
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Des refontes qui génèrent du ROI</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {caseStudies.map((c) => (
              <div key={c.name} className="rounded-xl border border-border/50 bg-gray-900/40 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full border border-primary/20">{c.sector}</span>
                  <span className="text-xs text-muted-foreground flex items-center gap-1"><MapPin className="w-3 h-3" />{c.city}</span>
                </div>
                <p className="font-semibold mb-4">{c.name}</p>
                <div className="space-y-3 mb-4">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Avant la refonte</p>
                    <p className="text-sm text-orange-400/90">{c.before}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">Après la refonte</p>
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

      {/* Tarifs */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Tarifs de refonte indicatifs</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Chaque projet est unique. Diagnostic gratuit + devis personnalisé sous 24h.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                name: 'Refonte Site Vitrine',
                price: '1 500 – 4 000 €',
                delay: '2–4 semaines',
                features: ['Audit SEO initial', 'Redirections 301 incluses', 'Design moderne mobile-first', 'Jusqu\'à 10 pages migrées', 'SEO on-page optimisé', 'Suivi 30 jours post-launch'],
              },
              {
                name: 'Refonte Site Corporate',
                price: '4 000 – 8 000 €',
                delay: '4–6 semaines',
                features: ['Audit SEO complet', 'Architecture IA repensée', 'Design premium validé Figma', 'Contenu réécrit SEO', 'Blog & espace presse', 'Suivi de positions 60 jours'],
                highlight: true,
              },
              {
                name: 'Refonte E-commerce',
                price: '5 000 – 12 000 €',
                delay: '5–8 semaines',
                features: ['Migration produits & données', 'Tunnel de conversion optimisé', 'SEO fiche produit et catégories', 'Paiement & sécurité', 'Mobile checkout repensé', 'Tests A/B inclus'],
              },
            ].map((plan) => (
              <div key={plan.name} className={`p-7 rounded-2xl border ${plan.highlight ? 'border-primary bg-primary/5 shadow-lg shadow-primary/10' : 'border-border/50 bg-gray-900/40'}`}>
                {plan.highlight && (
                  <div className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full mb-4 inline-block border border-primary/20">
                    Le plus demandé
                  </div>
                )}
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
                <Button asChild className="w-full" variant={plan.highlight ? 'default' : 'outline'}>
                  <Link to="/contact">Obtenir un devis <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Articles liés */}
      <section className="py-20 bg-gray-950/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="flex items-center gap-3 mb-8">
            <FileText className="h-5 w-5 text-primary" />
            <h2 className="text-2xl font-bold">Articles pour aller plus loin</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {relatedArticles.map((a) => (
              <Link
                key={a.href}
                to={a.href}
                className="flex items-center gap-3 p-4 rounded-lg border border-border/50 bg-gray-900/30 hover:border-primary/30 hover:bg-gray-900/60 transition-colors group"
              >
                <ArrowRight className="h-4 w-4 text-primary flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
                <span className="text-sm group-hover:text-primary transition-colors">{a.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Questions fréquentes sur la refonte</h2>
            <p className="text-muted-foreground">Tout ce que vous devez savoir avant de vous lancer.</p>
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
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">Pages associées</h3>
          <div className="flex flex-wrap gap-3">
            {[
              { label: 'Agence web France', href: '/agence-web-france' },
              { label: 'Site web entreprise', href: '/site-web-entreprise' },
              { label: 'Création site e-commerce', href: '/creation-site-ecommerce' },
              { label: 'Site web BTP', href: '/btp/creation-site-web' },
              { label: 'Site web immobilier', href: '/immobilier/creation-site-web' },
              { label: 'Agence web Paris', href: '/creation-site-web-paris' },
              { label: 'Agence web Lyon', href: '/creation-site-web-lyon' },
            ].map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="text-sm px-4 py-2 rounded-lg border border-border/50 bg-gray-900/40 text-muted-foreground hover:border-primary/40 hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-primary/10 via-background to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Votre site mérite mieux</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Diagnostic gratuit, devis sous 24h. Nous vous disons exactement ce qui bloque et combien ça vous coûte.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="btn-trinity-hero">
              <Link to="/contact">Demander mon diagnostic gratuit <ArrowRight className="ml-2 h-4 w-4" /></Link>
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

export default RefonteSiteWeb;
