import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Rocket,
  CreditCard,
  Users,
  BarChart2,
  Webhook,
  Shield,
  Clock,
  TrendingUp,
  Database,
  Zap,
  Code,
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
const canonicalUrl = `${ORIGIN}/creation-saas`;

const faqItems = [
  {
    q: "Combien coûte la création d'un SaaS ?",
    a: "Un MVP SaaS commercialisable se développe entre 5 000 € et 10 000 € (4 à 8 semaines). Un SaaS complet avec multi-tenant, intégrations tierces et analytics produit : 10 000 € à 15 000 € (8 à 10 semaines). Un agent IA métier : 5 000 € à 15 000 €. Aucun projet ne dépasse 20 000 €, avec un cadrage produit serré pour tenir ce budget. Devis détaillé gratuit sous 24h.",
  },
  {
    q: "Quelle est la différence entre un MVP et un SaaS complet ?",
    a: "Le MVP (Minimum Viable Product) est la V1 minimale que vos premiers clients peuvent vraiment payer : authentification, fonctionnalité cœur, paiement Stripe, factures automatiques, onboarding basique. Il est commercialisable mais reste perfectible. Le SaaS complet ajoute : SSO entreprise, intégrations tierces (Salesforce, HubSpot), webhooks API, analytics avancés, équipes multi-utilisateurs, niveaux d'abonnement, support multi-langue. La règle : lancez en MVP, enrichissez avec l'argent et les feedbacks des premiers clients.",
  },
  {
    q: "Combien de temps pour livrer un MVP SaaS ?",
    a: "Un MVP SaaS commercialisable est livré en 6 à 10 semaines selon la complexité métier. Nous travaillons par sprints de 2 semaines avec démo systématique. Vous testez votre SaaS dès la semaine 4 sur un environnement de pré-production. Premier client payant possible 2 semaines après la mise en production.",
  },
  {
    q: "Quel modèle de facturation choisir (freemium, trial, seat-based) ?",
    a: "Le choix dépend de votre marché. Le freemium est puissant pour le B2C ou les outils virauux (Notion, Figma) mais demande un volume important. Le free trial (14-30 jours) fonctionne pour les SaaS B2B avec valeur perçue rapide. Le seat-based (par utilisateur) maximise l'ARR mais ralentit l'adoption dans les grandes équipes. Nous cadrons votre modèle avec vous avant le développement — c'est une décision business plus que technique.",
  },
  {
    q: "Utilisez-vous Stripe ?",
    a: "Oui. Stripe est notre choix par défaut : abonnements (mensuel / annuel), proration automatique, factures conformes France (TVA, mentions obligatoires), gestion des impayés et relances, support multi-devises. Pour les SaaS B2B avec gros panier moyen (> 1000 €/mois), nous proposons aussi Chargebee ou Recurly qui offrent des règles de tarification plus avancées (engagement, paliers, add-ons).",
  },
  {
    q: "Mon SaaS sera-t-il hébergé en France ?",
    a: "Oui, par défaut. Nous hébergeons sur Scaleway (Paris), OVH (Roubaix) ou Vercel EU. Les bases de données restent en France, les sauvegardes aussi. C'est important pour vos clients B2B français qui demandent souvent un hébergement souverain, et pour vos engagements RGPD. Pour les SaaS internationaux, nous pouvons configurer du multi-région (EU + US).",
  },
  {
    q: "Aiderez-vous mon SaaS à scaler à 10 000 utilisateurs ?",
    a: "Oui. Notre architecture par défaut (Next.js + PostgreSQL + Vercel) tient sans souci à 10 000 utilisateurs actifs et 100 000 inscrits. Au-delà, nous proposons un audit de scaling avec recommandations chiffrées : optimisation des requêtes SQL, mise en cache (Redis), file de tâches asynchrones (BullMQ), CDN, multi-région. Le tout en restant maintenable par 1–2 développeurs.",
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
  name: 'Création SaaS sur-mesure',
  description: "Création de SaaS B2B / B2C : MVP commercialisable en 6 à 10 semaines, multi-tenant, abonnements Stripe, onboarding interactif, analytics produit. Stack moderne (Next.js, PostgreSQL).",
  provider: { '@type': 'Organization', name: 'Trinity Studio', url: ORIGIN, '@id': `${ORIGIN}/#organization` },
  areaServed: 'FR',
  serviceType: 'SaaS development',
  url: canonicalUrl,
  offers: {
    '@type': 'AggregateOffer',
    lowPrice: '8000',
    highPrice: '35000',
    priceCurrency: 'EUR',
  },
};

const modules = [
  { icon: Users, title: 'Multi-tenant sécurisé', desc: "Chaque client a son espace isolé : impossible qu'un client voie les données d'un autre. Architecture stricte vérifiée à chaque requête." },
  { icon: CreditCard, title: 'Abonnements Stripe', desc: 'Mensuel / annuel, plans multiples, période d\'essai, proration automatique, factures conformes France, gestion impayés et relances.' },
  { icon: Rocket, title: 'Onboarding interactif', desc: "Product tour guidé, checklist d'activation, emails de bienvenue séquentiels. L'objectif : activation J+1 supérieure à 50%." },
  { icon: BarChart2, title: 'Analytics produit', desc: 'Dashboard MRR, churn, NRR, activation, rétention cohorts. PostHog ou Amplitude intégré dès J0 pour piloter votre produit.' },
  { icon: Webhook, title: 'API publique + webhooks', desc: 'API REST documentée (OpenAPI), webhooks sortants pour les intégrations clients (Zapier, Make, intégrations natives).' },
  { icon: Shield, title: 'SSO entreprise', desc: 'Google Workspace, Microsoft Entra ID, SAML 2.0. Indispensable dès que vous visez des comptes de plus de 50 utilisateurs.' },
];

const phases = [
  { num: '1', title: 'Cadrage produit (sem. 1)', desc: 'On définit le MVP scope : 3 à 5 fonctionnalités cœur maximum. On tranche ce qui rentre dans la V1 et ce qui attend. Persona, user stories, parcours, wireframes.' },
  { num: '2', title: 'Design UI (sem. 2)', desc: 'Design System sur-mesure dans Figma. UI moderne, claire, accessible. Validation client avant développement.' },
  { num: '3', title: 'Développement MVP (sem. 3–7)', desc: 'Sprints de 2 semaines avec démo. Frontend Next.js, backend Node, base PostgreSQL, paiements Stripe. Vous testez chaque sprint.' },
  { num: '4', title: 'Tests + lancement (sem. 8)', desc: 'Tests end-to-end Playwright, audit sécurité, mise en production. Premier client payant possible dès la semaine 9.' },
  { num: '5', title: 'Itérations (post-lancement)', desc: "Mensualité d'évolutions ou reprise interne. Vous gardez 100% du code source et de la roadmap." },
];

const pricing = [
  {
    name: 'MVP SaaS',
    price: 'À partir de 5 000 €',
    delay: '6–8 semaines',
    target: 'Startup, 1ère version',
    features: [
      'Authentification + comptes',
      '1 fonctionnalité cœur',
      'Abonnements Stripe (mensuel)',
      'Factures automatiques',
      'Onboarding basique',
      'Email transactionnels',
      'Hébergement 1 an inclus',
    ],
    highlight: false,
  },
  {
    name: 'SaaS Commercial',
    price: 'À partir de 10 000 €',
    delay: '8–12 semaines',
    target: 'Startup post-validation',
    features: [
      'Tout MVP +',
      'Multi-tenant complet',
      'Abonnements mensuel + annuel',
      'SSO Google / Microsoft',
      'Onboarding interactif',
      'Analytics produit (PostHog)',
      'API publique + webhooks',
      'Support 60 jours',
    ],
    highlight: true,
  },
  {
    name: 'SaaS Avancé',
    price: 'Sur devis',
    delay: 'Selon scope',
    target: 'Scale-up, ARR > 100k',
    features: [
      'Tout Commercial +',
      'SSO entreprise (SAML)',
      'Permissions granulaires',
      'Audit sécurité externe',
      'Multi-région (EU + US)',
      'SLA + monitoring 24/7',
      'Maintenance évolutive',
    ],
    highlight: false,
  },
];

const caseStudies = [
  {
    name: 'SaaS Analytics B2B Marketing',
    sector: 'MarTech',
    result: 'MVP 8 sem · 18 clients à M+3',
    desc: 'MVP livré en 8 semaines (Next.js + Supabase + Stripe + PostHog). Abonnements mensuels/annuels, webhooks API, analytics produit intégrés. 18 clients payants en 12 semaines post-lancement, ARR de 32k €.',
    quote: "Trinity Studio a livré un MVP qu'on peut vraiment vendre — pas un prototype. Premier client signé 2 semaines après le lancement.",
    author: 'Camille R., CEO',
  },
  {
    name: 'SaaS Gestion RH (PME)',
    sector: 'HRTech',
    result: '40k € ARR en 6 mois',
    desc: "Plateforme de gestion des entretiens annuels pour PME. SSO Microsoft Entra ID, abonnements seat-based, onboarding HR-friendly, intégration Slack pour les rappels d'entretiens.",
    quote: "Le SSO Microsoft a débloqué notre cycle de vente B2B. Sans ça, on aurait perdu 60% de nos prospects de plus de 50 salariés.",
    author: 'Antoine V., Co-fondateur',
  },
  {
    name: 'SaaS Verticale Immobilier',
    sector: 'PropTech',
    result: '6 promoteurs clients · 95% rétention',
    desc: 'Plateforme de gestion commerciale pour promoteurs immobiliers : pipeline mandataires, signatures électroniques, reporting hebdomadaire automatique. Multi-tenant strict, hébergement OVH France, conformité RGPD.',
    quote: "On ciblait un marché ultra-niché (12 promoteurs régionaux). Trinity Studio a livré un produit pile pour leur métier — pas un outil générique adapté.",
    author: 'Hélène M., CTO',
  },
];

const CreationSaaS = () => (
  <div className="min-h-screen">
    <SEOHead
      title="Agence Création SaaS B2B Sur-Mesure | MVP en 6–8 Semaines | Trinity Studio"
      description="Agence SaaS France : création de SaaS B2B sur-mesure, MVP commercialisable en 6 à 8 semaines, 5 000 €–15 000 €. Multi-tenant, Stripe, hébergement souverain France. Devis en 24h."
      keywords="agence saas france, création saas b2b, développement saas sur mesure, mvp saas commercialisable, prestataire mvp saas, agence next.js saas, créer un saas b2b france"
      canonicalUrl={canonicalUrl}
      breadcrumbs={[
        { name: 'Accueil', url: `${ORIGIN}/` },
        { name: 'Création SaaS', url: canonicalUrl },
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
                <BreadcrumbItem><BreadcrumbLink asChild><Link to="/" className="text-muted-foreground hover:text-primary transition-colors text-sm">Accueil</Link></BreadcrumbLink></BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem><BreadcrumbPage className="text-sm">Création SaaS</BreadcrumbPage></BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          <div className="max-w-4xl">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5 border border-primary/20">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              MVP SaaS · Multi-tenant · Abonnements Stripe
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6" style={{ letterSpacing: '-0.02em', lineHeight: 1.05 }}>
              Création de SaaS —{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 ts-serif italic">
                MVP commercialisable en 6 à 10 semaines
              </span>
            </h1>
            <p className="text-xl text-muted-foreground mb-4 leading-relaxed max-w-3xl">
              Trinity Studio développe votre SaaS B2B (ou B2C) avec une approche MVP stricte : on tranche le
              scope au minimum vendable, on livre une V1 que vos premiers clients peuvent payer, et on itère
              sur leurs retours. Stack moderne (Next.js, PostgreSQL, Stripe), code source livré, hébergement France.
            </p>
            <p className="text-base text-muted-foreground mb-8 leading-relaxed max-w-3xl">
              Le piège classique du SaaS : vouloir tout livrer dans la V1 — onboarding parfait, SSO, analytics,
              équipes, paliers tarifaires, API… Résultat : 9 mois de développement, budget explosé, et 0 client
              payant à la sortie. Nous prenons l'approche inverse. Authentification + 1 fonctionnalité cœur +
              paiement Stripe + factures : c'est la V1 qui se vend. Le reste vient avec l'ARR.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground mb-8">
              <div className="flex items-center gap-2"><Clock className="w-4 h-4 text-primary" /><span>MVP <strong className="text-primary">8 semaines</strong></span></div>
              <span className="hidden sm:block w-1 h-1 rounded-full bg-muted-foreground/40" />
              <div className="flex items-center gap-2"><CreditCard className="w-4 h-4 text-primary" /><span>Abonnements <strong className="text-primary">Stripe inclus</strong></span></div>
              <span className="hidden sm:block w-1 h-1 rounded-full bg-muted-foreground/40" />
              <div className="flex items-center gap-2"><Code className="w-4 h-4 text-primary" /><span>Code source <strong className="text-primary">livré</strong></span></div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="btn-trinity-hero">
                <Link to="/contact">Cadrer mon MVP gratuitement <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/offres/estimateur">Estimer le budget en 2 min</Link>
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
              { v: '6–10 sem.', l: 'Délai MVP' },
              { v: '100%', l: 'Multi-tenant strict' },
              { v: 'OVH FR', l: 'Hébergement souverain' },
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
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5">Notre conviction</span>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6" style={{ letterSpacing: '-0.02em' }}>Pourquoi 80% des SaaS échouent (et comment on évite le piège)</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed text-sm">
                <p>Étude SaaStr 2024 : 80% des SaaS lancés ne dépassent pas 10k € d'ARR. Et la raison numéro un n'est pas la concurrence — c'est l'<strong className="text-foreground">overbuild</strong>. Les fondateurs développent pendant 9 à 18 mois une V1 surdimensionnée qui n'a jamais été validée par un client payant.</p>
                <p>Le bon ordre, c'est : <strong className="text-foreground">scope minimal → MVP en 8 semaines → 1er client payant → itération</strong>. Pas l'inverse. Un SaaS B2B avec 5 clients payants à 200 €/mois (1 000 € MRR) vaut mille fois plus qu'un SaaS parfait avec 0 client.</p>
                <p>C'est pour ça qu'on commence chaque projet par une <strong className="text-foreground">semaine de cadrage produit</strong> où on tranche ensemble. 3 à 5 fonctionnalités cœur maximum. Tout le reste — SSO, intégrations, analytics avancées, paliers tarifaires multiples — attend la V2.</p>
                <p>Et si vous n'avez pas encore validé votre idée auprès d'utilisateurs réels, on vous le dit. On vous propose plutôt une <strong className="text-foreground">landing page de validation</strong> à 1 500 € sur 5 jours pour mesurer l'intent avant d'engager 10 000 € en développement.</p>
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="font-semibold text-lg mb-4">Notre process en 5 phases :</h3>
              {phases.map((p) => (
                <div key={p.num} className="flex gap-4 border border-border/60 rounded-xl p-4 bg-card/40">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 text-primary font-bold flex items-center justify-center text-sm">{p.num}</span>
                  <div>
                    <p className="font-semibold text-foreground mb-1 text-sm">{p.title}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                  </div>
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
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5">Briques essentielles</span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>6 briques techniques qui font la différence</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Tout ce qu'on inclut systématiquement dans nos SaaS commerciaux — et que beaucoup d'agences oublient.</p>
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
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>Combien coûte la création d'un SaaS ?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">3 niveaux selon votre stade. Devis détaillé ligne par ligne sous 24h.</p>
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
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5">SaaS livrés</span>
            <h2 className="text-3xl sm:text-4xl font-bold" style={{ letterSpacing: '-0.02em' }}>3 SaaS lancés en 2026</h2>
          </div>
          <div className="grid lg:grid-cols-3 gap-6">
            {caseStudies.map((c) => (
              <div key={c.name} className="border border-border/60 rounded-2xl p-6 bg-card/60">
                <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">{c.sector}</p>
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

      {/* Cross-links */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>Pages connexes</h2>
          <p className="text-muted-foreground mb-8">Explorez nos autres services de développement.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/developpement-sur-mesure" className="px-5 py-3 rounded-xl border border-primary/40 hover:border-primary text-sm font-medium bg-primary/5">Développement sur-mesure</Link>
            <Link to="/cas-client/saas-analytics-b2b-martech" className="px-5 py-3 rounded-xl border border-border/60 hover:border-primary/40 text-sm font-medium bg-card/40">Étude de cas : SaaS B2B livré en 8 sem.</Link>
            <Link to="/creation-application-web" className="px-5 py-3 rounded-xl border border-border/60 hover:border-primary/40 text-sm font-medium bg-card/40">Application web sur-mesure</Link>
            <Link to="/creation-crm-sur-mesure" className="px-5 py-3 rounded-xl border border-border/60 hover:border-primary/40 text-sm font-medium bg-card/40">CRM sur-mesure</Link>
            <Link to="/use-case/site-web-saas-b2b" className="px-5 py-3 rounded-xl border border-border/60 hover:border-primary/40 text-sm font-medium bg-card/40">Use case SaaS B2B</Link>
            <Link to="/offres/estimateur" className="px-5 py-3 rounded-xl border border-border/60 hover:border-primary/40 text-sm font-medium bg-card/40">Estimateur MVP SaaS</Link>
            <Link to="/blog/creer-saas-2026-cout-stack-mvp" className="px-5 py-3 rounded-xl border border-border/60 hover:border-primary/40 text-sm font-medium bg-card/40">Guide : créer un SaaS en 2026</Link>
            <Link to="/blog/no-code-vs-developpement-sur-mesure-quand-basculer" className="px-5 py-3 rounded-xl border border-border/60 hover:border-primary/40 text-sm font-medium bg-card/40">No-code vs sur-mesure</Link>
            <Link to="/blog/choisir-agence-developpement-web-sur-mesure" className="px-5 py-3 rounded-xl border border-border/60 hover:border-primary/40 text-sm font-medium bg-card/40">Choisir son agence dev</Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gray-950/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>Questions fréquentes</h2>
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
          <h2 className="text-3xl sm:text-4xl font-bold mb-6" style={{ letterSpacing: '-0.02em' }}>Une idée de SaaS à concrétiser ?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">Cadrage gratuit en 30 minutes. On vous dit honnêtement si l'idée tient et comment lancer un MVP en 8 semaines.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="btn-trinity-hero">
              <Link to="/contact">Cadrer mon projet <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>
    </main>

    <Footer />
  </div>
);

export default CreationSaaS;
