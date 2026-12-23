import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Code,
  Database,
  Shield,
  Zap,
  Layers,
  Users,
  Star,
  Clock,
  TrendingUp,
  GitBranch,
  Cpu,
  Lock,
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
const canonicalUrl = `${ORIGIN}/creation-application-web`;

const faqItems = [
  {
    q: "Combien coûte le développement d'une application web sur-mesure ?",
    a: "Une application web métier (PME, outil interne, espace client) coûte entre 5 000 € et 10 000 € (ERP léger compris) selon la complexité. Un MVP SaaS commercialisable se situe entre 5 000 € et 15 000 €. Un CRM, un portail client ou un intranet : 10 000 € à 18 000 €. Aucun projet ne dépasse 20 000 €. Devis détaillé gratuit sous 24h, ligne par ligne, sans surprise.",
  },
  {
    q: "En combien de temps livrez-vous une application web ?",
    a: "Un MVP fonctionnel testable par vos utilisateurs est livré en 4 à 8 semaines. Une application métier complète (PME) prend 5 à 10 semaines. Un SaaS prêt à commercialiser : 6 à 12 semaines. Nous travaillons par sprints de 2 semaines avec démo systématique — vous voyez votre application avancer chaque quinzaine.",
  },
  {
    q: "Quelles technologies utilisez-vous ?",
    a: "Notre stack par défaut : React + Next.js (frontend), Node.js (backend), PostgreSQL (base de données), Supabase ou AWS (infrastructure), Stripe (paiements), Sentry (monitoring). Ces technologies sont utilisées par Vercel, OpenAI, Stripe, Notion — elles tiennent à l'échelle et restent maintenables. Pas de WordPress, pas de no-code propriétaire qui vous enferme.",
  },
  {
    q: "Mon application sera-t-elle sécurisée ?",
    a: "Oui. Nous appliquons les standards OWASP Top 10 dès le développement : authentification sécurisée (bcrypt + JWT), protection CSRF/XSS/SQL injection, rate limiting, chiffrement TLS, secrets en variables d'environnement (jamais en clair). Pour les projets sensibles, nous proposons un audit de sécurité externe avant la mise en production.",
  },
  {
    q: "Qui détient le code source ?",
    a: "Vous. 100% du code source vous appartient et est livré sur votre dépôt GitHub / GitLab à la fin du projet. Pas de licence, pas de redevance, pas de verrouillage. Vous pouvez le reprendre en interne, le confier à un autre prestataire ou continuer avec nous — c'est votre choix à tout moment.",
  },
  {
    q: "Pouvez-vous reprendre une application existante ?",
    a: "Oui, nous reprenons régulièrement des projets démarrés par d'autres prestataires ou des équipes internes. Nous commençons par un audit technique gratuit (code quality, dette technique, sécurité, performance) avec recommandations chiffrées. Vous décidez ensuite si vous nous confiez la reprise complète, une refonte ciblée ou une simple maintenance.",
  },
  {
    q: "Assurez-vous la maintenance après la livraison ?",
    a: "Oui. Nous proposons des forfaits de maintenance mensuels (de 300 € à 2 500 €/mois selon la criticité) incluant : mises à jour de sécurité, monitoring 24/7, corrections de bugs, évolutions fonctionnelles mineures et support utilisateur. Vous pouvez aussi reprendre la maintenance en interne — nous formons votre équipe.",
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
  name: 'Création application web sur-mesure',
  description: "Développement d'applications web sur-mesure : MVP, SaaS, outils métier, espaces clients et marketplaces. Stack moderne (React, Next.js, Node, PostgreSQL), livraison en 4 à 12 semaines.",
  provider: { '@type': 'Organization', name: 'Trinity Studio', url: ORIGIN, '@id': `${ORIGIN}/#organization` },
  areaServed: 'FR',
  serviceType: 'Custom web application development',
  url: canonicalUrl,
  offers: {
    '@type': 'AggregateOffer',
    lowPrice: '6000',
    highPrice: '50000',
    priceCurrency: 'EUR',
  },
};

const modules = [
  { icon: Cpu, title: 'MVP SaaS commercialisable', desc: "Un MVP n'est pas un prototype : c'est une V1 que vos premiers clients peuvent payer. Architecture multi-tenant, abonnements Stripe, onboarding interactif — prêt à vendre en 6 à 10 semaines." },
  { icon: Layers, title: 'Application métier sur-mesure', desc: 'Remplacez vos Excel partagés et vos process papier par un outil web fait pour votre métier. Workflows automatisés, validations, exports PDF, accessible depuis tout poste.' },
  { icon: Users, title: 'Espace client B2B sécurisé', desc: 'Donnez à vos clients pro un portail pour leurs factures, devis, contrats et tickets support. Effet : –60% de sollicitations email et +30% de satisfaction.' },
  { icon: Database, title: 'Dashboard analytics interne', desc: 'Agrégez CRM, ERP, Stripe et GA4 dans une interface unique. Vos KPI métier en temps réel. Plus de rapports Excel hebdo qui personne ne lit.' },
  { icon: GitBranch, title: 'CRM sur-mesure', desc: "Quand HubSpot ou Salesforce ne s'adaptent pas à votre cycle de vente (immobilier, BTP, B2B niché), nous construisons un CRM cousu main à votre process réel." },
  { icon: Shield, title: 'Reprise & refonte d\'application', desc: "Reprise de projets démarrés ailleurs : audit gratuit, remise à niveau de la dette technique, refonte UX ou migration vers une stack moderne. Sans casser l'existant en production." },
];

const stack = [
  { name: 'Next.js + React', desc: 'Le framework utilisé par OpenAI, Notion, Stripe. Performance, SEO et DX exceptionnels.' },
  { name: 'TypeScript', desc: 'Typage strict pour zéro bug bête en production et un code maintenable à long terme.' },
  { name: 'PostgreSQL + Supabase', desc: 'Base de données relationnelle robuste avec auth, storage et realtime intégrés.' },
  { name: 'Stripe', desc: "Paiements unitaires, abonnements, marketplaces. L'état de l'art en France et à l'international." },
  { name: 'Sentry + Logflare', desc: 'Monitoring d\'erreurs et logs centralisés. On voit les problèmes avant vos utilisateurs.' },
  { name: 'Vercel / AWS', desc: 'Hébergement scalable, CDN mondial, auto-scaling. Stack qui tient à 10 000 utilisateurs simultanés.' },
];

const pricing = [
  {
    name: 'MVP / Outil métier',
    price: 'À partir de 5 000 €',
    delay: '4–6 semaines',
    target: 'Startup, PME, projet pilote',
    features: [
      'Authentification multi-rôles',
      'Base de données PostgreSQL',
      'Dashboard utilisateur',
      'Back-office admin',
      'Emails transactionnels',
      'Hébergement 1 an inclus',
      'Code source livré',
    ],
    highlight: false,
  },
  {
    name: 'SaaS commercialisable',
    price: 'À partir de 10 000 €',
    delay: '6–10 semaines',
    target: 'Startup B2B, éditeur d’application',
    features: [
      'Multi-tenant (espaces clients isolés)',
      'Abonnements Stripe + factures auto',
      'SSO (Google, Microsoft)',
      'Onboarding interactif',
      'API publique + webhooks',
      'Analytics produit (MRR, churn)',
      'Support 60 jours',
    ],
    highlight: true,
  },
  {
    name: 'Application sur-mesure',
    price: 'Sur devis',
    delay: 'Selon scope',
    target: 'PME / ETI, projet ambitieux',
    features: [
      'Cadrage produit complet',
      'Architecture scalable',
      'Intégrations métier (CRM, ERP)',
      'Audit de sécurité externe',
      'Tests automatisés Playwright',
      'Maintenance évolutive',
      'Reprise de projet possible',
    ],
    highlight: false,
  },
];

const caseStudies = [
  {
    name: 'Startup SaaS Analytics B2B',
    sector: 'SaaS B2B',
    size: 'Seed · 4 fondateurs',
    result: 'MVP en 8 semaines, 18 clients payants à M+3',
    desc: 'MVP SaaS analytics livré en 8 semaines (Next.js + Supabase + Stripe + PostHog). Abonnements mensuels/annuels, onboarding interactif testé en 3 itérations, webhooks API pour les intégrations clients. ARR de 32k € atteint en 12 semaines post-lancement.',
    quote: "Trinity Studio a livré un MVP qu'on peut vraiment vendre. Pas un prototype, pas une démo : un vrai produit avec onboarding, paiement, factures. On a signé notre premier client 2 semaines après le lancement.",
    author: 'Camille R., CEO',
  },
  {
    name: 'Promoteur Immobilier Régional',
    sector: 'CRM Immobilier',
    size: 'ETI · 40 commerciaux',
    result: '7h gagnées/commercial/semaine, adoption 96%',
    desc: 'Remplacement de HubSpot par un CRM sur-mesure adapté aux cycles de vente longs de l\'immobilier neuf (12–18 mois). Scoring prospects automatique, signature électronique Yousign intégrée, reporting hebdomadaire envoyé en automatique au COMEX. Hébergement OVH France, conformité RGPD validée par audit externe.',
    quote: "HubSpot, c'était 8 heures par semaine de saisie en pure perte pour mes commerciaux. Le CRM Trinity Studio, c'est 2 heures et tout l'historique est conservé. ROI atteint en 4 mois.",
    author: 'Marc D., DG',
  },
  {
    name: 'Cabinet conseil RH (ETI)',
    sector: 'Espace client B2B',
    size: 'ETI · 80 collaborateurs',
    result: '–62% de sollicitations email support',
    desc: 'Portail client sécurisé pour les 220 entreprises clientes du cabinet : factures, contrats, livrables RH, tickets support et signatures électroniques. Authentification 2FA, multi-utilisateurs par compte client, notifications email automatiques.',
    quote: "Avant, on passait 3h/jour à renvoyer des factures par email. Maintenant les clients se servent eux-mêmes et nos consultants se concentrent sur la prestation.",
    author: 'Sophie L., associée',
  },
];

const useCases = [
  { label: 'CRM Immobilier sur-mesure', href: '/use-case/site-web-crm-immobilier' },
  { label: 'CRM BTP & Construction', href: '/use-case/site-web-crm-btp' },
  { label: 'SaaS B2B (MVP)', href: '/use-case/site-web-saas-b2b' },
  { label: 'Application métier PME', href: '/use-case/site-web-application-metier-pme' },
  { label: 'Espace client B2B', href: '/use-case/site-web-espace-client-b2b' },
  { label: 'Dashboard analytics', href: '/use-case/site-web-dashboard-analytics' },
  { label: 'Marketplace B2B', href: '/use-case/site-web-marketplace-b2b' },
  { label: 'Plateforme de réservation', href: '/use-case/site-web-startup-mvp' },
];

const CreationApplicationWeb = () => (
  <div className="min-h-screen">
    <SEOHead
      title="Création Application Web Sur-Mesure PME/ETI | MVP, SaaS, CRM | dès 5 000 € | Trinity Studio"
      description="Création d'application web sur-mesure : application métier, SaaS B2B, CRM, portail client. Stack React/Next.js/PostgreSQL, livraison 6–12 semaines, code source livré, hébergement France."
      keywords="création application web sur mesure, développement application web pme, application métier sur mesure, développement saas b2b, créer application web entreprise, prestataire application web france, application web personnalisée"
      canonicalUrl={canonicalUrl}
      breadcrumbs={[
        { name: 'Accueil', url: `${ORIGIN}/` },
        { name: 'Création Application Web', url: canonicalUrl },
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
                  <BreadcrumbPage className="text-sm">Création Application Web</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          <div className="max-w-4xl">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5 border border-primary/20">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              Web app · MVP · SaaS · CRM · Outils métier
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6" style={{ letterSpacing: '-0.02em', lineHeight: 1.05 }}>
              Création d'application web —{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 ts-serif italic">
                Sur-mesure, livrée en 4 à 12 semaines
              </span>
            </h1>
            <p className="text-xl text-muted-foreground mb-4 leading-relaxed max-w-3xl">
              Trinity Studio développe des applications web sur-mesure pour les startups, PME et ETI françaises :
              MVP SaaS commercialisables, outils métier, espaces clients B2B, CRM personnalisés et marketplaces.
              Stack moderne (Next.js, Node.js, PostgreSQL), code source livré, zéro verrouillage.
            </p>
            <p className="text-base text-muted-foreground mb-8 leading-relaxed max-w-3xl">
              90% des projets d'application web échouent parce qu'ils essaient de tout faire à la V1. Nous prenons
              l'approche inverse : on tranche le scope au minimum viable, on livre un MVP que vos utilisateurs
              peuvent vraiment utiliser en 4 à 8 semaines, puis on itère sur les retours réels. Résultat : nos
              clients SaaS signent leurs premiers utilisateurs payants 2 semaines après le lancement, et nos
              PME remplacent leurs Excel en moins de 2 mois.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground mb-8">
              <div className="flex items-center gap-2"><Clock className="w-4 h-4 text-primary" /><span>MVP en <strong className="text-primary">4 à 8 semaines</strong></span></div>
              <span className="hidden sm:block w-1 h-1 rounded-full bg-muted-foreground/40" />
              <div className="flex items-center gap-2"><Code className="w-4 h-4 text-primary" /><span>Code source <strong className="text-primary">livré</strong></span></div>
              <span className="hidden sm:block w-1 h-1 rounded-full bg-muted-foreground/40" />
              <div className="flex items-center gap-2"><Lock className="w-4 h-4 text-primary" /><span>Hébergement <strong className="text-primary">France OVH/Scaleway</strong></span></div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="btn-trinity-hero">
                <Link to="/contact">Devis gratuit sous 24h <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/offres/estimateur">Estimer mon MVP gratuitement</Link>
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
              { v: '4–8 sem.', l: 'Délai MVP commercialisable' },
              { v: '100%', l: 'Code source livré' },
              { v: 'RGPD', l: 'Conformité intégrée dès la conception' },
              { v: '24 h', l: 'Réponse à votre demande (jours ouvrés)' },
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
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5">Notre méthode</span>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6" style={{ letterSpacing: '-0.02em' }}>Application web sur-mesure ou no-code : que choisir ?</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed text-sm">
                <p>Le no-code (Bubble, Webflow, Glide) est excellent pour <strong className="text-foreground">valider une idée en 2 semaines</strong> avec un budget de 2 000 à 5 000 €. C'est notre recommandation si vous n'avez pas encore de clients et que vous testez un concept.</p>
                <p>Le développement sur-mesure devient pertinent dès que vous avez <strong className="text-foreground">des utilisateurs payants ou un besoin métier précis</strong> : performance critique, intégrations complexes (CRM, ERP, API tierces), volumes (≥ 1000 utilisateurs simultanés), sécurité avancée (RGPD, OWASP) ou logique métier qu'aucun outil no-code ne reproduit correctement.</p>
                <p>Les <strong className="text-foreground">limites du no-code</strong> apparaissent généralement à 6–12 mois : performance qui chute, coûts qui explosent avec le volume, impossibilité de personnaliser un workflow, dépendance totale à un éditeur (Bubble vous facture désormais à l'usage, et la facture grimpe vite). À ce moment-là, il faut migrer vers du sur-mesure — et c'est plus coûteux que de partir directement en sur-mesure.</p>
                <p>Notre conseil : <strong className="text-foreground">démarrez en no-code uniquement si l'idée n'est pas validée</strong>. Si vous avez déjà des clients qui paient ou un besoin métier clair, partez directement en développement sur-mesure avec un MVP scope strict.</p>
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="font-semibold text-lg mb-4">Notre stack technique :</h3>
              {stack.map((s) => (
                <div key={s.name} className="border border-border/60 rounded-xl p-5 bg-card/40">
                  <p className="font-semibold text-foreground mb-1">{s.name}</p>
                  <p className="text-sm text-muted-foreground">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="py-20 bg-gradient-to-br from-background via-background to-primary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5">Types d'applications</span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>6 types d'applications web que nous développons</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Chaque projet démarre par un cadrage de scope strict : qu'est-ce qui doit absolument être dans la V1 ? Le reste attend la V2.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {modules.map((m) => (
              <div key={m.title} className="border border-border/60 rounded-2xl p-6 bg-card/60 hover:border-primary/40 transition-colors">
                <m.icon className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-semibold text-lg mb-2">{m.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5">Tarifs transparents</span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>Combien coûte une application web sur-mesure ?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">3 fourchettes selon votre projet. Tous nos devis sont détaillés ligne par ligne, sans surprise.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {pricing.map((p) => (
              <div key={p.name} className={`rounded-2xl p-7 border ${p.highlight ? 'border-primary bg-primary/5 shadow-lg shadow-primary/10' : 'border-border/60 bg-card/40'}`}>
                {p.highlight && <span className="inline-block text-xs font-bold uppercase tracking-wider text-primary mb-3">Le plus demandé</span>}
                <h3 className="font-bold text-xl mb-1">{p.name}</h3>
                <p className="text-2xl font-bold mb-1 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400">{p.price}</p>
                <p className="text-sm text-muted-foreground mb-1">{p.delay}</p>
                <p className="text-xs text-muted-foreground mb-5">{p.target}</p>
                <ul className="space-y-2 mb-6">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild className="w-full" variant={p.highlight ? 'default' : 'outline'}>
                  <Link to="/contact">Demander un devis</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cas clients */}
      <section className="py-20 bg-gray-950/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5">Cas clients</span>
            <h2 className="text-3xl sm:text-4xl font-bold" style={{ letterSpacing: '-0.02em' }}>3 applications livrées en 2026</h2>
          </div>
          <div className="grid lg:grid-cols-3 gap-6">
            {caseStudies.map((c) => (
              <div key={c.name} className="border border-border/60 rounded-2xl p-6 bg-card/60">
                <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">{c.sector} · {c.size}</p>
                <h3 className="font-bold text-lg mb-2">{c.name}</h3>
                <p className="text-primary font-semibold text-sm mb-4 flex items-center gap-2"><TrendingUp className="w-4 h-4" />{c.result}</p>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{c.desc}</p>
                <blockquote className="border-l-2 border-primary/40 pl-4 text-sm italic text-muted-foreground">
                  « {c.quote} »
                  <footer className="text-xs mt-2 not-italic font-semibold text-foreground">— {c.author}</footer>
                </blockquote>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use cases liens */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>Cas d'usage applications web</h2>
            <p className="text-muted-foreground">Explorez les types de projets que nous développons par usage métier.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {useCases.map((u) => (
              <Link key={u.href} to={u.href} className="border border-border/60 rounded-xl p-4 bg-card/40 hover:border-primary/40 hover:bg-card/80 transition-all text-sm font-medium flex items-center justify-between group">
                <span>{u.label}</span>
                <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center">
            <p className="text-sm text-muted-foreground mb-4">Voir aussi nos pages dédiées :</p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/creation-saas" className="text-sm text-primary hover:underline">Création SaaS</Link>
              <span className="text-muted-foreground">·</span>
              <Link to="/creation-crm-sur-mesure" className="text-sm text-primary hover:underline">CRM sur-mesure</Link>
              <span className="text-muted-foreground">·</span>
              <Link to="/developpement-sur-mesure" className="text-sm text-primary hover:underline">Développement sur-mesure</Link>
              <span className="text-muted-foreground">·</span>
              <Link to="/solutions" className="text-sm text-primary hover:underline">Solutions entreprise</Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gray-950/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>Questions fréquentes</h2>
            <p className="text-muted-foreground">Tout ce qu'on nous demande avant de signer.</p>
          </div>
          <Accordion type="single" collapsible className="space-y-3">
            {faqItems.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border border-border/60 rounded-xl px-5 bg-card/40">
                <AccordionTrigger className="text-left font-semibold hover:no-underline">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed text-sm">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6" style={{ letterSpacing: '-0.02em' }}>Un projet d'application web ?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">Cadrage gratuit sous 24h. On vous dit honnêtement si c'est faisable, dans quel délai et combien ça coûte. Sans engagement.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="btn-trinity-hero">
              <Link to="/contact">Devis gratuit sous 24h <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>
    </main>

    <Footer />
  </div>
);

export default CreationApplicationWeb;
