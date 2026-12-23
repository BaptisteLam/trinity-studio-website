import { Link } from 'react-router-dom';
import { ArrowRight, CalendarClock, FileCheck2, Link2, Archive, ShieldCheck } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SEOHead from '@/components/SEOHead';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const ORIGIN = 'https://trinitystudio.fr';
const canonicalUrl = `${ORIGIN}/facture-electronique-pme-2027`;

const dates = [
  { who: 'Toutes les entreprises', what: 'Réception des factures électroniques', when: '1er septembre 2026' },
  { who: 'Grandes entreprises et ETI', what: 'Émission des factures électroniques', when: '1er septembre 2026 (une source donne 2027 pour les ETI : vérifiez votre catégorie)' },
  { who: 'PME et microentreprises', what: 'Émission des factures électroniques', when: '1er septembre 2027' },
];

const needs = [
  { icon: FileCheck2, title: 'Émettre et recevoir', desc: 'Votre outil de gestion ou votre application métier produit des factures dans un format conforme et reçoit celles de vos fournisseurs, sans ressaisie.' },
  { icon: Link2, title: 'Se brancher à une plateforme agréée', desc: 'Les factures transitent par une plateforme agréée par l’administration. Nous connectons votre application à la plateforme que vous choisissez.' },
  { icon: CalendarClock, title: 'Suivre les statuts', desc: 'Facture déposée, reçue, acceptée, payée : les statuts remontent dans votre outil, avec des relances et des alertes.' },
  { icon: Archive, title: 'Archiver et retrouver', desc: 'Conservation des factures et de leur historique, avec une recherche simple pour le comptable et le contrôle.' },
];

const faqItems = [
  {
    q: 'Ma PME doit-elle émettre des factures électroniques dès maintenant ?',
    a: 'Pas encore pour l’émission : la date est le 1er septembre 2027 pour les PME. En revanche, toutes les entreprises doivent pouvoir recevoir des factures électroniques depuis le 1er septembre 2026. Vérifiez votre catégorie auprès de votre expert-comptable ou sur le site de l’administration fiscale.',
  },
  {
    q: 'Êtes-vous une plateforme agréée de facturation ?',
    a: 'Non. Trinity Studio n’est pas une plateforme agréée : nous construisons ou adaptons votre application de gestion pour qu’elle émette, reçoive et archive vos factures en se connectant à la plateforme agréée de votre choix.',
  },
  {
    q: 'Faut-il un développement sur-mesure ou un outil du marché suffit-il ?',
    a: 'Si votre facturation est standard, un outil du marché déjà conforme est souvent le plus simple, et nous vous le dirons au cadrage. Le sur-mesure devient pertinent quand la facturation est liée à votre process : devis, suivi de chantier ou de production, abonnements, règles de prix propres à votre métier.',
  },
  {
    q: 'Combien coûte l’adaptation de ma facturation ?',
    a: 'Nos projets vont de 5 000 à 20 000 €, jamais au-delà. Le montant exact dépend de l’existant à connecter et du périmètre : il est chiffré au cadrage gratuit, avec une réponse sous 24 h ouvrées.',
  },
  {
    q: 'Quand faut-il s’y prendre ?',
    a: 'Un projet de ce type demande un cadrage, un développement par sprints, des tests avec la plateforme choisie et une période de montée en charge. Démarrer plusieurs mois avant la date limite évite la course de dernière minute.',
  },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqItems.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

const FactureElectronique = () => (
  <div className="min-h-screen">
    <SEOHead
      title="Facture électronique PME 2027 : préparer l’émission"
      description="Facture électronique obligatoire : réception dès le 1er septembre 2026, émission pour les PME au 1er septembre 2027. Adaptez votre application de gestion, cadrage gratuit, de 5 000 à 20 000 €."
      keywords="facture électronique obligatoire PME 2027, facturation électronique 1er septembre 2027, application de facturation sur-mesure, plateforme agréée facture électronique"
      canonicalUrl={canonicalUrl}
      breadcrumbs={[
        { name: 'Accueil', url: `${ORIGIN}/` },
        { name: 'Facture électronique PME 2027', url: canonicalUrl },
      ]}
      structuredData={[faqSchema]}
    />
    <Header />
    <main>
      <section className="py-20 lg:py-28 bg-gradient-to-br from-background via-background to-primary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-6">
            <CalendarClock className="w-4 h-4" /> PME : émission obligatoire au 1er septembre 2027
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6" style={{ letterSpacing: '-0.02em', lineHeight: 1.1 }}>
            Facture électronique : préparez votre PME avant septembre 2027
          </h1>
          <p className="text-xl text-muted-foreground mb-4 leading-relaxed">
            La réception des factures électroniques est obligatoire pour toutes les entreprises depuis le 1er septembre 2026. L’émission le sera pour les PME au 1er septembre 2027. Si votre facturation passe par des fichiers Excel ou un outil qui ne suit pas, c’est le moment de la rendre conforme.
          </p>
          <p className="text-base text-muted-foreground mb-8 leading-relaxed">
            Nous adaptons ou construisons votre application de gestion pour émettre, recevoir et archiver vos factures, reliée à la plateforme agréée de votre choix.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" className="btn-trinity-hero">
              <Link to="/offres/diagnostic">Faire le diagnostic gratuit <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/contact">Cadrage gratuit, réponse sous 24 h ouvrées</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 className="text-3xl font-bold mb-3" style={{ letterSpacing: '-0.02em' }}>Le calendrier en bref</h2>
          <p className="text-muted-foreground mb-8">Dates publiées par les éditeurs de gestion et la presse spécialisée au 8 octobre 2026. Confirmez votre cas auprès de votre expert-comptable.</p>
          <div className="space-y-3">
            {dates.map((d) => (
              <div key={d.who + d.what} className="border border-border/60 rounded-xl p-5 bg-card/40 sm:flex sm:items-center sm:justify-between gap-4">
                <div>
                  <p className="font-semibold">{d.who}</p>
                  <p className="text-sm text-muted-foreground">{d.what}</p>
                </div>
                <p className="text-sm font-semibold text-primary mt-2 sm:mt-0 sm:text-right sm:max-w-xs">{d.when}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-950/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <h2 className="text-3xl font-bold mb-3 text-center" style={{ letterSpacing: '-0.02em' }}>Ce que votre application doit savoir faire</h2>
          <p className="text-muted-foreground mb-10 text-center max-w-2xl mx-auto">Quatre briques à prévoir, que vous partiez d’un fichier Excel ou d’un outil existant.</p>
          <div className="grid sm:grid-cols-2 gap-6">
            {needs.map((n) => (
              <div key={n.title} className="border border-border/60 rounded-2xl p-6 bg-card/60">
                <n.icon className="w-8 h-8 text-primary mb-4" />
                <h3 className="font-semibold text-lg mb-2">{n.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{n.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 className="text-3xl font-bold mb-6" style={{ letterSpacing: '-0.02em' }}>Sur-mesure ou outil du marché ?</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Un outil de facturation du marché déjà conforme suffit quand vos règles sont simples. Le sur-mesure devient utile quand la facture découle de votre métier : devis et acomptes, suivi de chantier, production, abonnements, remises propres à vos clients. Dans ce cas, la facturation électronique s’ajoute à un outil que vous maîtrisez, avec le code source livré et un hébergement en France.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <Link to="/offres/application-facturation" className="px-5 py-3 rounded-xl border border-border/60 hover:border-primary/40 text-sm font-medium bg-card/40">Application de facturation sur-mesure</Link>
            <Link to="/blog/facture-electronique-2026-application-web-facturation-sur-mesure" className="px-5 py-3 rounded-xl border border-border/60 hover:border-primary/40 text-sm font-medium bg-card/40">Notre guide sur la facture électronique</Link>
            <Link to="/offres/estimateur" className="px-5 py-3 rounded-xl border border-border/60 hover:border-primary/40 text-sm font-medium bg-card/40">Estimer le budget en 2 min</Link>
          </div>
          <p className="flex items-start gap-2 text-sm text-muted-foreground mt-8"><ShieldCheck className="w-4 h-4 mt-0.5 text-primary shrink-0" /> Projets de 5 000 à 20 000 €, jamais au-delà. Données hébergées en France.</p>
        </div>
      </section>

      <section className="py-16 bg-gray-950/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 className="text-3xl font-bold mb-8 text-center" style={{ letterSpacing: '-0.02em' }}>Questions fréquentes</h2>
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

      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl text-center">
          <h2 className="text-3xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>Votre facturation est-elle prête ?</h2>
          <p className="text-muted-foreground mb-8">Décrivez votre outil actuel : nous vous disons s’il faut l’adapter, le remplacer ou garder un outil du marché.</p>
          <Button asChild size="lg" className="btn-trinity-hero">
            <Link to="/contact">Décrire mon besoin <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default FactureElectronique;
