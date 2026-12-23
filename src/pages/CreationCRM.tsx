import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Users,
  Workflow,
  FileSignature,
  Calendar,
  PieChart,
  Smartphone,
  Clock,
  TrendingUp,
  Shield,
  Database,
  Building2,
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
const canonicalUrl = `${ORIGIN}/creation-crm-sur-mesure`;

const faqItems = [
  {
    q: "Pourquoi un CRM sur-mesure plutôt que HubSpot ou Salesforce ?",
    a: "HubSpot, Salesforce et Pipedrive sont d'excellents outils pour les process commerciaux standards (SaaS B2B, e-commerce, services génériques). Mais dès que votre métier a une logique spécifique — immobilier (mandats, cycle 12-18 mois), BTP (appels d'offres, sous-traitance), franchise, négoce, ou pipeline multi-étapes complexe — vous payez 80% pour des fonctionnalités inutilisées et vous bricolez les 20% qui vous manquent. Un CRM sur-mesure coûte le prix de 12-18 mois d'abonnement HubSpot Pro et reste votre propriété sans coûts récurrents.",
  },
  {
    q: "Combien coûte un CRM sur-mesure ?",
    a: "Un CRM PME (5 à 15 utilisateurs, pipeline simple) coûte entre 10 000 € et 14 000 €, livré en 5 à 7 semaines. Un CRM ETI avec workflows avancés, intégrations multiples (téléphonie, signature, email transactionnel) et application mobile : 14 000 € à 18 000 € sur 7 à 10 semaines. Un micro-CRM pour une petite équipe démarre à 5 000 €. Aucun CRM ne dépasse 20 000 €.",
  },
  {
    q: "Comment migrer depuis mon CRM actuel sans perdre l'historique ?",
    a: "Nous gérons la migration depuis HubSpot, Salesforce, Pipedrive, Sellsy, monday.com ou Excel. Le process : extraction des données via API ou export CSV, mapping vers le nouveau modèle de données, import avec préservation des historiques (notes, emails, appels, deals), validation manuelle sur un échantillon, puis bascule en heures creuses. Pour les CRM historiques de 5+ ans, prévoyez 1 à 2 semaines supplémentaires pour la migration propre.",
  },
  {
    q: "Combien de temps pour adopter le nouveau CRM en interne ?",
    a: "L'adoption typique chez nos clients : 80% des commerciaux actifs en 7 jours, 95%+ en 30 jours. C'est très supérieur à HubSpot (38% à 60 jours selon Gartner) parce qu'un CRM sur-mesure ne montre que les champs et boutons utiles à votre métier. La saisie est divisée par 3 ou 4, les commerciaux gagnent du temps dès la première semaine. Une formation de 2h est incluse, et nous proposons un support utilisateur dédié pendant 60 jours.",
  },
  {
    q: "Y a-t-il une application mobile ?",
    a: "Oui. Tous nos CRM sont accessibles depuis mobile via une PWA (Progressive Web App) ou une application native React Native selon vos besoins. L'app mobile gère les fonctionnalités terrain : saisie de visite, prise de photo, appel direct depuis la fiche, géolocalisation des clients, signature électronique sur tablette. C'est indispensable pour les commerciaux qui sont 60% du temps hors bureau.",
  },
  {
    q: "Mon CRM sera-t-il hébergé en France ?",
    a: "Oui, par défaut. Nous hébergeons sur OVH (Roubaix), Scaleway (Paris) ou un cloud privé selon votre niveau de criticité. C'est important pour la conformité RGPD et pour les clients B2B sensibles qui exigent un hébergement souverain. Sauvegardes chiffrées quotidiennes en France, journalisation des accès, et audit RGPD inclus dans la prestation.",
  },
  {
    q: "Quelles intégrations sont possibles ?",
    a: "Toutes : email transactionnel (Sendgrid, Mailgun), téléphonie cloud (Aircall, Ringover, Twilio), signature électronique (DocuSign, Yousign, Universign), comptabilité (Pennylane, Cegid, Sage), facturation (Stripe, GoCardless), agenda (Google, Microsoft 365), portails métier (SeLoger, Boamp, Marchés Online), outils marketing (Brevo, Mailchimp), et toute API REST/SOAP exposée. Pour les intégrations propriétaires, on développe un connecteur dédié.",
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
  name: 'Création CRM sur-mesure',
  description: "Développement de CRM sur-mesure pour PME et ETI : pipeline cousu main, intégrations métier, application mobile, hébergement France. Alternative à HubSpot / Salesforce pour les métiers spécifiques.",
  provider: { '@type': 'Organization', name: 'Trinity Studio', url: ORIGIN, '@id': `${ORIGIN}/#organization` },
  areaServed: 'FR',
  serviceType: 'Custom CRM development',
  url: canonicalUrl,
  offers: {
    '@type': 'AggregateOffer',
    lowPrice: '6500',
    highPrice: '35000',
    priceCurrency: 'EUR',
  },
};

const modules = [
  { icon: Workflow, title: 'Pipeline visuel adapté', desc: 'Kanban + vue tableau + reporting. Les étapes correspondent EXACTEMENT à votre cycle de vente — pas un pipeline générique HubSpot mal nommé.' },
  { icon: Users, title: 'Fiches contacts métier', desc: 'Champs personnalisés selon votre activité : DPE pour l\'immobilier, attestations URSSAF pour le BTP, spécialités médicales pour la santé. Pas de champs inutiles.' },
  { icon: Calendar, title: 'Agenda + rappels intelligents', desc: 'Synchronisation Google / Microsoft 365. Rappels automatiques : prospect inactif depuis X jours, devis non relancé, anniversaire client, fin de contrat.' },
  { icon: FileSignature, title: 'Signature électronique', desc: 'Intégration DocuSign, Yousign, Universign. Mandats, contrats et devis signés en 1 clic, juridiquement opposables, archivés horodatés.' },
  { icon: Smartphone, title: 'App mobile terrain', desc: 'PWA ou native React Native. Saisie de visite, photos, signature tablette, appel direct depuis la fiche, géolocalisation des clients et prospects.' },
  { icon: PieChart, title: 'Reporting auto direction', desc: 'PDF hebdo/mensuel généré et envoyé en automatique au COMEX. KPI personnalisés, classement commerciaux, prévisions, alertes sur seuils.' },
];

const verticals = [
  { sector: 'CRM Immobilier', desc: 'Mandats, biens, matching auto bien/acheteur, intégration SeLoger / Le Bon Coin, signature électronique. Cycles de vente longs (12-18 mois).', href: '/use-case/site-web-crm-immobilier' },
  { sector: 'CRM BTP & Construction', desc: 'Appels d\'offres (Boamp), devis CCTP, suivi chantiers, sous-traitance (KBIS, URSSAF, décennale), factures situations + DGD.', href: '/use-case/site-web-crm-btp' },
  { sector: 'CRM Cabinet B2B', desc: 'Cabinets conseil, expertise comptable, avocat : gestion des missions, time-tracking, facturation honoraires, GED conforme.', href: '/contact' },
  { sector: 'CRM Négoce / Distribution', desc: 'Catalogues multi-fournisseurs, tarifs négociés client, stocks multi-dépôts, intégration ERP (Cegid, Sage).', href: '/contact' },
  { sector: 'CRM Santé / Médical', desc: 'Fiches patients (conforme RGPD-S), agenda multi-praticiens, rappels SMS automatiques, lien Doctolib.', href: '/contact' },
  { sector: 'CRM Franchise / Multi-points de vente', desc: 'Tableau de bord siège + tableau par point de vente, animation commerciale, suivi performance franchisés.', href: '/contact' },
];

const pricing = [
  {
    name: 'CRM PME',
    price: 'À partir de 10 000 €',
    delay: '5–7 semaines',
    target: '5 à 15 utilisateurs',
    features: [
      'Pipeline custom 1 cycle',
      'Fiches contacts personnalisées',
      'Import depuis Excel / CRM actuel',
      'Synchronisation email + agenda',
      'Reporting mensuel automatique',
      'Hébergement OVH France 1 an',
      'Formation équipe (2h)',
    ],
    highlight: false,
  },
  {
    name: 'CRM ETI',
    price: 'À partir de 14 000 €',
    delay: '7–10 semaines',
    target: '15 à 80 utilisateurs',
    features: [
      'Tout CRM PME +',
      'Pipelines multiples (cycles)',
      'Workflows automatisés avancés',
      'Application mobile (PWA)',
      'Signature électronique intégrée',
      'Intégrations téléphonie + facturation',
      'Support 60 jours',
    ],
    highlight: true,
  },
  {
    name: 'CRM Verticalisé',
    price: 'Sur devis',
    delay: 'Selon métier',
    target: 'Métier spécifique (immo, BTP…)',
    features: [
      'Tout CRM ETI +',
      'Logique métier complète',
      'App mobile native',
      'Intégrations portails sectoriels',
      'Conformité RGPD-S audit externe',
      'Cloud privé possible',
      'Maintenance évolutive',
    ],
    highlight: false,
  },
];

const caseStudies = [
  {
    name: 'Promoteur Immobilier Régional',
    sector: 'Immobilier neuf',
    size: 'ETI · 40 commerciaux',
    result: '7h/sem/commercial gagnées · adoption 96%',
    desc: 'Remplacement de HubSpot par un CRM sur-mesure adapté aux cycles de vente longs de l\'immobilier neuf. Scoring prospects automatique sur 12 critères, signature électronique Yousign, reporting hebdomadaire envoyé au COMEX. Hébergement OVH France.',
    quote: "HubSpot, c'était 8h/semaine de saisie en pure perte. Le CRM Trinity Studio, c'est 2h et tout l'historique conservé. ROI atteint en 4 mois.",
    author: 'Marc D., DG',
  },
  {
    name: 'Entreprise Générale du Bâtiment',
    sector: 'BTP · 80 chantiers/an',
    size: 'PME · 120 salariés',
    result: '+22% taux de conversion appels d\'offres',
    desc: 'CRM BTP avec veille Boamp / Marchés Online intégrée, génération automatique de devis CCTP, suivi chantiers avec planning équipes, gestion sous-traitance (KBIS / URSSAF / décennale auto-vérifiés), facturation par situations.',
    quote: "On répond à 30% d'appels d'offres en plus parce qu'on les voit plus vite. Et nos dossiers de candidature sont meilleurs grâce aux templates.",
    author: 'Karim B., directeur commercial',
  },
  {
    name: 'Cabinet Expertise Comptable',
    sector: 'Services B2B',
    size: 'PME · 25 collaborateurs',
    result: '+40% productivité, –60% saisie manuelle',
    desc: 'CRM cabinet avec gestion des missions par client, time-tracking en 1 clic, facturation honoraires par mission ou forfait annuel, GED conforme. Intégration Pennylane pour la compta interne.',
    quote: "Avant on faisait notre temps passé en fin de mois, c'était la galère. Maintenant c'est 30 secondes par jour et la facturation client se génère toute seule.",
    author: 'Stéphanie V., associée',
  },
];

const CreationCRM = () => (
  <div className="min-h-screen">
    <SEOHead
      title="CRM Sur-Mesure PME/ETI | Alternative HubSpot/Salesforce dès 5 000 € | Trinity Studio"
      description="CRM sur-mesure pour PME/ETI : pipeline adapté à votre métier, intégrations ERP, app mobile, hébergement France. À partir de 5 000 €, ROI atteint en 18 mois. Devis en 24h."
      keywords="crm sur mesure, créer un crm sur mesure, développement crm pme, alternative hubspot sur mesure, alternative salesforce pme, crm personnalisé france, coût crm sur mesure"
      canonicalUrl={canonicalUrl}
      breadcrumbs={[
        { name: 'Accueil', url: `${ORIGIN}/` },
        { name: 'CRM Sur-Mesure', url: canonicalUrl },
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
                <BreadcrumbItem><BreadcrumbPage className="text-sm">CRM Sur-Mesure</BreadcrumbPage></BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          <div className="max-w-4xl">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5 border border-primary/20">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              CRM cousu main · PME / ETI · Alt. HubSpot
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6" style={{ letterSpacing: '-0.02em', lineHeight: 1.05 }}>
              CRM sur-mesure —{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 ts-serif italic">
                Cousu main à votre métier
              </span>
            </h1>
            <p className="text-xl text-muted-foreground mb-4 leading-relaxed max-w-3xl">
              Trinity Studio développe des CRM sur-mesure pour les PME et ETI françaises qui ne rentrent pas
              dans le moule HubSpot ou Salesforce : immobilier, BTP, cabinets B2B, négoce, santé, franchise.
              Pipeline adapté à votre cycle de vente réel, intégrations métier natives, hébergement France.
            </p>
            <p className="text-base text-muted-foreground mb-8 leading-relaxed max-w-3xl">
              Un CRM générique demande à vos commerciaux de s'adapter à l'outil. Un CRM sur-mesure fait l'inverse :
              il colle à votre process exact, donc la saisie est 3 à 4 fois plus rapide, l'adoption monte à 95%+
              en 30 jours (vs 38% pour HubSpot selon Gartner), et le ROI est atteint en 4 à 8 mois. Le tout
              en restant votre propriété — pas d'abonnement par siège qui explose à 80 utilisateurs.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground mb-8">
              <div className="flex items-center gap-2"><Clock className="w-4 h-4 text-primary" /><span>Livraison <strong className="text-primary">5 à 10 semaines</strong></span></div>
              <span className="hidden sm:block w-1 h-1 rounded-full bg-muted-foreground/40" />
              <div className="flex items-center gap-2"><Shield className="w-4 h-4 text-primary" /><span>Hébergement <strong className="text-primary">OVH France</strong></span></div>
              <span className="hidden sm:block w-1 h-1 rounded-full bg-muted-foreground/40" />
              <div className="flex items-center gap-2"><Database className="w-4 h-4 text-primary" /><span>Migration <strong className="text-primary">historique préservé</strong></span></div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="btn-trinity-hero">
                <Link to="/contact">Audit gratuit de votre CRM actuel <ArrowRight className="ml-2 h-4 w-4" /></Link>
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
              { v: '96%', l: 'Adoption à 30 jours' },
              { v: '7h/sem', l: 'Gagnées /commercial' },
              { v: '4-8 mois', l: 'ROI moyen' },
              { v: 'OVH FR', l: 'Hébergement souverain' },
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
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5">CRM générique vs sur-mesure</span>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6" style={{ letterSpacing: '-0.02em' }}>Quand HubSpot ou Salesforce vous coûtent plus qu'ils ne rapportent</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed text-sm">
                <p>HubSpot Sales Pro, c'est 100 €/mois/utilisateur. Pour une PME de 40 commerciaux, ça fait <strong className="text-foreground">48 000 €/an</strong>. Salesforce Enterprise, c'est 150 €/mois/utilisateur — soit <strong className="text-foreground">72 000 €/an</strong>. Au bout de 3 ans, vous avez dépensé l'équivalent d'un CRM sur-mesure complet.</p>
                <p>Mais ce n'est pas le pire. Le vrai problème, c'est l'<strong className="text-foreground">adoption</strong>. Gartner mesure que 38% des utilisateurs HubSpot sont actifs à 60 jours. Pourquoi ? Parce que l'outil oblige les commerciaux à saisir 30 champs dont 25 ne servent jamais à leur métier. Les meilleurs commerciaux contournent et reviennent à Excel ou au papier.</p>
                <p>Un CRM sur-mesure résout ça à la racine : <strong className="text-foreground">il ne montre que les 5 à 8 champs utiles à votre métier</strong>. La saisie d'une visite immobilière prend 45 secondes au lieu de 4 minutes. Les commerciaux l'adoptent dès la première semaine — pas parce qu'on les force, mais parce qu'il leur fait gagner du temps.</p>
                <p>Notre conseil avant tout chiffrage : <strong className="text-foreground">faites un audit honnête de votre CRM actuel</strong>. Combien de champs sont vraiment utilisés ? Combien de commerciaux le tiennent à jour ? Combien d'heures par semaine de saisie inutile ? Si les réponses sont « pas beaucoup », « pas tous » et « trop », un CRM sur-mesure se rentabilise en moins de 8 mois.</p>
              </div>
            </div>
            <div className="space-y-3">
              <h3 className="font-semibold text-lg mb-4">Comparatif rapide :</h3>
              {[
                { label: 'Adoption à 30 jours', generic: '38–60%', custom: '95%+' },
                { label: 'Temps de saisie par lead', generic: '3–5 min', custom: '30–60 sec' },
                { label: 'Coût annuel (40 utilisateurs)', generic: '48–72 k€', custom: '0 € (CapEx)' },
                { label: 'Propriété des données', generic: 'Locataire', custom: '100% à vous' },
                { label: 'Hébergement', generic: 'US (CCPA)', custom: 'France (RGPD)' },
                { label: 'Logique métier', generic: 'Générique', custom: 'Cousue main' },
              ].map((row) => (
                <div key={row.label} className="grid grid-cols-3 gap-2 text-sm border-b border-border/40 py-3">
                  <span className="text-muted-foreground">{row.label}</span>
                  <span className="text-foreground">{row.generic}</span>
                  <span className="text-primary font-semibold">{row.custom}</span>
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
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5">Fonctionnalités cœur</span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>6 fonctionnalités qui changent le quotidien commercial</h2>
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

      {/* Verticals */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5">CRM verticalisés</span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>Des CRM cousus pour 6 métiers à logique spécifique</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {verticals.map((v) => (
              <Link key={v.sector} to={v.href} className="border border-border/60 rounded-2xl p-6 bg-card/60 hover:border-primary/40 hover:bg-card transition-all group">
                <Building2 className="w-6 h-6 text-primary mb-3" />
                <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">{v.sector}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{v.desc}</p>
                <span className="text-sm text-primary font-medium flex items-center gap-1">En savoir plus <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-gray-950/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5">Tarifs transparents</span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>Combien coûte un CRM sur-mesure ?</h2>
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
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="text-center mb-14">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5">Cas clients</span>
            <h2 className="text-3xl sm:text-4xl font-bold" style={{ letterSpacing: '-0.02em' }}>3 CRM en production</h2>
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

      {/* Cross-links + CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6" style={{ letterSpacing: '-0.02em' }}>Prêt à dompter votre commercial ?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">Audit gratuit de votre CRM actuel sous 24h. On vous dit honnêtement si un CRM sur-mesure est rentable pour vous.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
            <Button asChild size="lg" className="btn-trinity-hero">
              <Link to="/contact">Audit gratuit sous 24h <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
          <div className="flex flex-wrap justify-center gap-3 pt-8 border-t border-border/40">
            <Link to="/creation-application-web" className="text-sm text-primary hover:underline">Application web sur-mesure</Link>
            <span className="text-muted-foreground">·</span>
            <Link to="/creation-saas" className="text-sm text-primary hover:underline">Création SaaS</Link>
            <span className="text-muted-foreground">·</span>
            <Link to="/solutions" className="text-sm text-primary hover:underline">Solutions entreprise</Link>
            <span className="text-muted-foreground">·</span>
            <Link to="/blog/remplacer-excel-application-web-sur-mesure" className="text-sm text-primary hover:underline">Guide : remplacer Excel</Link>
          </div>
        </div>
      </section>
    </main>

    <Footer />
  </div>
);

export default CreationCRM;
