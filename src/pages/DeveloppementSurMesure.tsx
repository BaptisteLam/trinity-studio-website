import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  TrendingUp,
  Code,
  Shield,
  ServerCog,
  GitBranch,
  Layers,
  Boxes,
  Database,
  LockKeyhole,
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
import { CASE_STUDIES } from '@/data/caseStudies';

const ORIGIN = 'https://trinitystudio.fr';
const canonicalUrl = `${ORIGIN}/developpement-sur-mesure`;

const faqItems = [
  {
    q: "Combien coûte un projet de développement sur-mesure ?",
    a: "La majorité de nos projets sur-mesure se situent entre 5 000 € et 18 000 €, sans jamais dépasser 20 000 €. Une application métier ou un ERP léger : 5 000 à 10 000 € (4 à 8 semaines). Un CRM, un portail client ou un intranet : 10 000 à 18 000 € (6 à 10 semaines). Un SaaS ou un agent IA : 5 000 à 15 000 € (4 à 10 semaines). Devis détaillé ligne par ligne sous 24h après l'appel de cadrage.",
  },
  {
    q: "Pourquoi du sur-mesure plutôt qu'un outil du marché (SaaS, ERP) ?",
    a: "Un outil du marché est rentable quand votre process est standard. Le sur-mesure devient pertinent dès que vous tordez un outil générique pour qu'il rentre dans votre métier, que vous cumulez plusieurs abonnements coûteux et sous-utilisés, ou que votre avantage concurrentiel EST votre process. On vous le dit honnêtement en cadrage : si un outil existant suffit, on vous le recommande plutôt que de vous vendre du développement.",
  },
  {
    q: "Quelle stack technique utilisez-vous ?",
    a: "Stack moderne et maintenable : Next.js / React en frontend, Node.js et PostgreSQL en backend, Stripe pour les paiements, hébergement souverain en France (Scaleway, OVH) ou Vercel EU. Pas de technologie exotique qui vous enferme : un développeur du marché peut reprendre le projet. Vous recevez 100 % du code source — aucun vendor lock-in.",
  },
  {
    q: "Comment se déroule un projet et en combien de temps ?",
    a: "On démarre par une semaine de cadrage (scope, architecture, priorisation), puis on développe par sprints de 2 semaines avec démo systématique — vous testez à chaque sprint sur un environnement de pré-production. Un MVP/application métier se livre en 8 à 10 semaines, un CRM ou une application métier complète en 9 à 12 semaines. Vous gardez la visibilité et la main du début à la fin.",
  },
  {
    q: "Mes données seront-elles hébergées en France et conformes RGPD ?",
    a: "Oui, par défaut. Bases de données et sauvegardes restent en France (Scaleway Paris, OVH Roubaix) ou en zone EU. C'est souvent une exigence de vos clients B2B et de vos engagements RGPD. Pour les projets internationaux, on peut configurer du multi-région (EU + US).",
  },
  {
    q: "Que se passe-t-il après la livraison ?",
    a: "Vous choisissez : reprise interne (vous avez tout le code source et la documentation) ou mensualité d'évolutions et de maintenance avec nous. Aucune dépendance forcée. Support inclus 60 jours après la mise en production.",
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
  name: 'Développement web sur-mesure',
  description:
    "Agence de développement sur-mesure : applications web métier, SaaS B2B, CRM et outils métier sur-mesure pour PME et ETI. Stack moderne (Next.js, PostgreSQL), code source livré, hébergement France. Budget 5–20 k€.",
  provider: { '@type': 'Organization', name: 'Trinity Studio', url: ORIGIN, '@id': `${ORIGIN}/#organization` },
  areaServed: 'FR',
  serviceType: 'Custom software development',
  url: canonicalUrl,
  offers: {
    '@type': 'AggregateOffer',
    lowPrice: '10000',
    highPrice: '30000',
    priceCurrency: 'EUR',
  },
};

const offers = [
  {
    icon: Boxes,
    title: 'Application web métier',
    desc: "Digitalisez un process spécifique : suivi de production, gestion d'opérations, portail client, dashboard métier. Un outil taillé pour VOTRE métier, pas l'inverse.",
    href: '/creation-application-web',
    price: '5 000 € – 10 000 €',
  },
  {
    icon: Layers,
    title: 'SaaS B2B / MVP',
    desc: "Lancez un produit commercialisable : MVP en 8 semaines, multi-tenant, abonnements Stripe, analytics produit. On tranche au scope minimum vendable.",
    href: '/creation-saas',
    price: '10 000 € – 18 000 €',
  },
  {
    icon: Database,
    title: 'CRM / intranet sur-mesure',
    desc: "Centralisez clients, équipes et process dans un outil calé sur votre cycle réel. Alternative aux CRM génériques sous-utilisés et coûteux.",
    href: '/creation-crm-sur-mesure',
    price: '5 000 € – 15 000 €',
  },
  {
    icon: ServerCog,
    title: 'Outil métier / refonte plateforme',
    desc: "Remplacez vos fichiers Excel, vos outils éclatés ou une plateforme vieillissante par un outil sur-mesure maintenable et évolutif.",
    href: '/site-web-entreprise',
    price: 'Sur cadrage',
  },
];

const guarantees = [
  { icon: Code, title: 'Code source livré à 100 %', desc: "Vous possédez tout le code et la documentation. Aucun vendor lock-in : un développeur du marché peut reprendre le projet." },
  { icon: LockKeyhole, title: 'Hébergement France / RGPD', desc: 'Données et sauvegardes en France (Scaleway, OVH) ou zone EU. Conforme aux exigences de vos clients B2B.' },
  { icon: GitBranch, title: 'Sprints de 2 semaines avec démo', desc: 'Vous testez à chaque sprint sur une pré-production. Visibilité et contrôle du début à la fin — pas d\'effet tunnel.' },
  { icon: Shield, title: 'Tests + audit sécurité', desc: 'Tests end-to-end automatisés et revue de sécurité avant chaque mise en production.' },
];

const phases = [
  { num: '1', title: 'Appel de cadrage (30 min)', desc: 'On évalue la faisabilité, on tranche le scope et on chiffre une fourchette honnête. Sans engagement.' },
  { num: '2', title: 'Cadrage produit (sem. 1)', desc: 'Architecture, priorisation des modules, wireframes. On définit la V1 minimale qui crée de la valeur.' },
  { num: '3', title: 'Design + développement (sprints)', desc: 'Design system puis sprints de 2 semaines avec démo. Vous testez chaque incrément en pré-production.' },
  { num: '4', title: 'Tests + lancement', desc: 'Tests end-to-end, audit sécurité, mise en production, formation des équipes.' },
  { num: '5', title: 'Itérations / reprise', desc: 'Mensualité d\'évolutions ou reprise interne. Vous gardez 100 % du code et de la roadmap.' },
];

const DeveloppementSurMesure = () => (
  <div className="min-h-screen">
    <SEOHead
      title="Agence Développement Outil Sur-Mesure | PME & ETI France | dès 5 000 € | Trinity Studio"
      description="Agence développement d’applications web sur-mesure pour PME et ETI françaises : applications métier, SaaS B2B, CRM, intranet. Code source livré, hébergement souverain France. Budget 5 000 €–20 000 €, devis gratuit sous 24h."
      keywords="agence développement d’applications web sur mesure, développement application web sur mesure, prestataire développement web pme, outil métier sur mesure, agence développement saas france, développement crm sur mesure, agence next.js postgresql"
      canonicalUrl={canonicalUrl}
      breadcrumbs={[
        { name: 'Accueil', url: `${ORIGIN}/` },
        { name: 'Développement sur-mesure', url: canonicalUrl },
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
                <BreadcrumbItem><BreadcrumbPage className="text-sm">Développement sur-mesure</BreadcrumbPage></BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          <div className="max-w-4xl">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5 border border-primary/20">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              Application métier · SaaS · CRM · Outil sur-mesure
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6" style={{ letterSpacing: '-0.02em', lineHeight: 1.05 }}>
              Agence de{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 ts-serif italic">
                développement sur-mesure
              </span>{' '}
              pour PME &amp; ETI
            </h1>
            <p className="text-xl text-muted-foreground mb-4 leading-relaxed max-w-3xl">
              On conçoit et développe des applications web métier, des SaaS B2B et des CRM
              sur-mesure pour les entreprises qui ont dépassé les limites des outils génériques.
              Stack moderne (Next.js, PostgreSQL), code source livré, hébergement France.
            </p>
            <p className="text-base text-muted-foreground mb-8 leading-relaxed max-w-3xl">
              La majorité de nos projets se situent entre <strong className="text-foreground">5 000 € et 18 000 €</strong>,
              livrés en 4 à 10 semaines par sprints — avec une démo à chaque étape, pas d'effet tunnel.
              On commence toujours par un appel de cadrage honnête : si un outil du marché suffit, on vous le dit.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="btn-trinity-hero">
                <Link to="/booking">Réserver un appel de cadrage <ArrowRight className="ml-2 h-4 w-4" /></Link>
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
              { v: '5–20k€', l: 'Budget type projet' },
              { v: '8–12 sem.', l: 'Délai de livraison' },
              { v: '100%', l: 'Code source livré' },
              { v: '24 h', l: 'Réponse à votre demande (jours ouvrés)' },
            ].map((s) => (
              <div key={s.l} className="text-center">
                <p className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 mb-1">{s.v}</p>
                <p className="text-sm text-muted-foreground">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Offres */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5">Ce qu'on développe</span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>4 familles de projets sur-mesure</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Un point d'entrée unique vers nos expertises de développement. Chaque famille a sa page dédiée.</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {offers.map((o) => (
              <Link key={o.title} to={o.href} className="group border border-border/60 rounded-2xl p-7 bg-card/60 hover:border-primary/40 transition-colors block">
                <o.icon className="w-8 h-8 text-primary mb-4" />
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-lg">{o.title}</h3>
                  <span className="text-sm font-semibold text-primary">{o.price}</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{o.desc}</p>
                <span className="text-sm font-medium text-primary inline-flex items-center gap-1 group-hover:gap-2 transition-all">En savoir plus <ArrowRight className="w-3.5 h-3.5" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Garanties / signaux de confiance */}
      <section className="py-20 bg-gradient-to-br from-background via-background to-primary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5">Nos engagements</span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>Pourquoi nous confier un projet à 5 chiffres</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Les garanties qui comptent quand vous engagez un budget conséquent.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {guarantees.map((g) => (
              <div key={g.title} className="border border-border/60 rounded-2xl p-6 bg-card/60">
                <g.icon className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-semibold text-base mb-2">{g.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{g.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5">Notre méthode</span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>Du premier appel à la mise en production</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {phases.map((p) => (
              <div key={p.num} className="border border-border/60 rounded-xl p-5 bg-card/40">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 text-primary font-bold flex items-center justify-center text-sm mb-3">{p.num}</span>
                <p className="font-semibold text-foreground mb-1 text-sm">{p.title}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Études de cas */}
      <section className="py-20 bg-gray-950/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5">Réalisations</span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>Des projets sur-mesure livrés, avec résultats</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Études de cas détaillées (anonymisées) : contexte, architecture, déroulé et chiffres réels.</p>
          </div>
          <div className="grid lg:grid-cols-3 gap-6">
            {CASE_STUDIES.map((c) => (
              <Link key={c.slug} to={`/cas-client/${c.slug}`} className="group border border-border/60 rounded-2xl p-6 bg-card/60 hover:border-primary/40 transition-colors block">
                <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">{c.typeLabel} · {c.sector}</p>
                <h3 className="font-bold text-lg mb-3 leading-snug">{c.title}</h3>
                <div className="flex flex-wrap gap-3 mb-4">
                  {c.results.slice(0, 2).map((r) => (
                    <span key={r.label} className="text-sm text-primary font-semibold flex items-center gap-1"><TrendingUp className="w-3.5 h-3.5" />{r.value} {r.label.toLowerCase()}</span>
                  ))}
                </div>
                <span className="text-sm font-medium text-primary inline-flex items-center gap-1 group-hover:gap-2 transition-all">Lire l'étude de cas <ArrowRight className="w-3.5 h-3.5" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Cross-links */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>Pages connexes</h2>
          <p className="text-muted-foreground mb-8">Explorez nos expertises et solutions par usage.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/creation-application-web" className="px-5 py-3 rounded-xl border border-border/60 hover:border-primary/40 text-sm font-medium bg-card/40">Application web sur-mesure</Link>
            <Link to="/creation-saas" className="px-5 py-3 rounded-xl border border-border/60 hover:border-primary/40 text-sm font-medium bg-card/40">Création de SaaS</Link>
            <Link to="/creation-crm-sur-mesure" className="px-5 py-3 rounded-xl border border-border/60 hover:border-primary/40 text-sm font-medium bg-card/40">CRM sur-mesure</Link>
            <Link to="/solutions" className="px-5 py-3 rounded-xl border border-border/60 hover:border-primary/40 text-sm font-medium bg-card/40">Solutions métier B2B</Link>
            <Link to="/offres/estimateur" className="px-5 py-3 rounded-xl border border-border/60 hover:border-primary/40 text-sm font-medium bg-card/40">Estimateur de budget</Link>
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
          <h2 className="text-3xl sm:text-4xl font-bold mb-6" style={{ letterSpacing: '-0.02em' }}>Un projet sur-mesure à concrétiser ?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">Réservez un appel de cadrage de 30 minutes. On évalue la faisabilité, le scope et le budget — honnêtement, sans engagement.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="btn-trinity-hero">
              <Link to="/booking">Réserver un appel de cadrage <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/contact">Décrire mon projet</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>

    <Footer />
  </div>
);

export default DeveloppementSurMesure;
