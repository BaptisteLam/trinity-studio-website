/**
 * Trinity Studio — Hub du silo /solutions/ (B2B high-ticket).
 *
 * Page pilier qui liste toutes les solutions d’application web entreprise groupées
 * par catégorie. Distribue le PageRank vers les 12 piliers et structure le
 * maillage interne du silo. Enrichie (audit juin 2026) : intro, bloc sur-mesure
 * vs SaaS, FAQ + schema FAQPage, CTA — pour sortir le hub du thin content.
 */
import { Link } from 'react-router-dom';
import { ArrowRight, Boxes, CheckCircle2, Scale } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SEOHead from '@/components/SEOHead';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  ENTERPRISE_SOLUTIONS,
  SOLUTION_CATEGORIES,
} from '@/data/seoEnterpriseSolutions';

const ORIGIN = 'https://trinitystudio.fr';

const INTRO: string[] = [
  "Un outil d'entreprise sur-mesure est une application développée spécifiquement pour vos process, par opposition à un outil SaaS standard que vous louez et auquel vous adaptez votre organisation. Trinity Studio conçoit plus de 20 familles de solutions pour les PME, ETI et grands comptes français : intranet et GED, portail client B2B et extranet partenaires, CRM, automatisation métier, business intelligence, applications métier et mobiles, logistique, plateformes RH et e-learning, SaaS et MVP pour startups, marketplace, plateforme de réservation, outil SAV, configurateur de devis (CPQ), portail patient et agents IA.",
  "L'intérêt du sur-mesure devient évident quand vos process sont spécifiques, quand le coût de licence par utilisateur d'un SaaS explose avec vos effectifs, ou quand vous voulez posséder votre outil et vos données plutôt que d'en dépendre. Vous obtenez exactement ce dont vous avez besoin — ni plus, ni moins — intégré à votre système d'information existant (ERP, CRM, SSO).",
  "Chaque projet démarre par un cadrage qui transforme votre besoin en périmètre précis, budgété et planifié. Stack moderne (React/Next.js, PostgreSQL), code source livré, hébergement souverain en France et conformité RGPD. Budget indicatif de 5 000 € à 20 000 € selon la solution, livraison en 8 à 18 semaines.",
];

const WHY_CUSTOM: { title: string; desc: string }[] = [
  { title: 'Vous possédez votre outil', desc: "Code source et données vous appartiennent. Pas de licence par utilisateur qui s'envole avec la croissance, pas de dépendance à un éditeur." },
  { title: '100 % de vos process', desc: 'On développe ce que vous utilisez vraiment, sans modules superflus ni contournements. L\'outil épouse votre métier.' },
  { title: 'Intégré à votre SI', desc: 'Connexions natives ERP, CRM, SSO et API métier — l\'inverse des connecteurs génériques limités des solutions standard.' },
  { title: 'Souveraineté & RGPD', desc: 'Hébergement en France (OVH, Scaleway), conformité RGPD maîtrisée de bout en bout, idéal pour les données sensibles.' },
];

const FAQ: { question: string; answer: string }[] = [
  { question: "Qu'est-ce qu'un outil d'entreprise sur-mesure ?", answer: "C'est une application développée spécifiquement pour vos process et votre organisation, plutôt qu'un outil SaaS standard auquel vous devez vous adapter. Vous en possédez le code source et les données." },
  { question: 'Combien coûte un projet d’outil sur-mesure ?', answer: "Selon la solution et le périmètre, comptez de 5 000 € à 20 000 €. Le budget exact est défini lors d'un cadrage gratuit qui transforme votre besoin en périmètre précis. Devis détaillé sous 24h." },
  { question: 'Sur-mesure ou SaaS : comment choisir ?', answer: "Le SaaS convient aux besoins standards. Le sur-mesure s'impose quand vos process sont spécifiques, quand le coût de licence par utilisateur devient prohibitif, ou quand vous voulez posséder votre outil et vos données." },
  { question: 'Combien de temps pour développer une solution sur-mesure ?', answer: 'De 8 à 18 semaines selon la complexité. Nous travaillons en sprints avec des livrables réguliers : vous voyez le produit avancer en continu, avec un point de pilotage hebdomadaire.' },
  { question: 'À qui appartient le code source ?', answer: "À vous. Le code vous est livré, sans dépendance à un éditeur. Vous pouvez le faire évoluer en interne ou nous confier la maintenance (TMA). La solution vous appartient." },
  { question: 'Vos solutions sont-elles hébergées en France ?', answer: 'Oui. Nous privilégions un hébergement souverain (OVH, Scaleway) et une conformité RGPD complète — essentiel pour les données d\'entreprise sensibles.' },
];

const SolutionsIndex = () => {
  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${ORIGIN}/solutions#list`,
    name: 'Solutions d’application web B2B — Trinity Studio',
    itemListElement: ENTERPRISE_SOLUTIONS.map((s, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: s.name,
      url: `${ORIGIN}/solutions/${s.slug}`,
    })),
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${ORIGIN}/solutions#faq`,
    mainEntity: FAQ.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return (
    <div className="min-h-screen">
      <SEOHead
        title="Solutions d’application web B2B sur-mesure | Trinity Studio"
        description="Intranet, CRM, portail client B2B, dashboard BI, application métier, logistique, plateforme RH, SaaS et agent IA : Trinity Studio développe des outils d'entreprise sur-mesure. Hébergement France, conformité RGPD."
        keywords="solutions d’application web entreprise, outil b2b sur mesure, application métier, intranet entreprise, crm sur mesure, portail client b2b, dashboard bi, plateforme rh, chatbot ia entreprise"
        canonicalUrl={`${ORIGIN}/solutions`}
        structuredData={[itemListSchema, faqSchema]}
        breadcrumbs={[
          { name: 'Accueil', url: `${ORIGIN}/` },
          { name: 'Solutions', url: `${ORIGIN}/solutions` },
        ]}
      />
      <Header />
      <main>
        {/* HERO */}
        <section className="ts-content pt-12 lg:pt-20 pb-12 lg:pb-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <div className="ts-eyebrow" style={{ marginBottom: 24 }}>
                <span className="ts-dot" /><Boxes className="w-3.5 h-3.5" />Solutions entreprise
              </div>
              <h1 style={{ fontSize: 'clamp(34px, 5vw, 64px)', fontWeight: 600, lineHeight: 1.05, letterSpacing: '-0.03em', color: 'var(--ts-ink)', marginBottom: 24 }}>
                Outils d'entreprise sur-mesure
                <br />
                <span className="ts-serif ts-gradient-text">Trinity Studio</span>
              </h1>
              <p style={{ fontSize: 18, color: 'var(--ts-ink-2)', lineHeight: 1.6, maxWidth: 760, marginBottom: 28 }}>
                Intranet, CRM, portail client B2B, business intelligence, applications métier, logistique,
                plateformes RH, SaaS et agents IA. Des projets high-ticket conçus pour vos process — hébergement
                souverain, conformité RGPD et transfert de compétences inclus.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/contact" className="ts-btn ts-btn-primary">
                  Cadrer mon projet <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link to="/portfolio" className="ts-btn ts-btn-ghost">Voir nos réalisations</Link>
              </div>
            </div>
          </div>
        </section>

        {/* INTRO */}
        <section className="pb-4 lg:pb-8">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl space-y-5">
              {INTRO.map((p, i) => (
                <p key={i} style={{ fontSize: 16, color: 'var(--ts-ink-2)', lineHeight: 1.75 }}>{p}</p>
              ))}
            </div>
          </div>
        </section>

        {/* CATÉGORIES */}
        {SOLUTION_CATEGORIES.map((cat) => {
          const items = ENTERPRISE_SOLUTIONS.filter((s) => s.category === cat);
          if (!items.length) return null;
          return (
            <section key={cat} className="py-10 lg:py-14">
              <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="ts-eyebrow" style={{ marginBottom: 20 }}><span className="ts-dot" />{cat}</div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
                  {items.map((s) => (
                    <Link
                      key={s.slug}
                      to={`/solutions/${s.slug}`}
                      className="ts-glass-soft block"
                      style={{ borderRadius: 20, padding: 26 }}
                    >
                      <h2 style={{ fontSize: 19, fontWeight: 600, color: 'var(--ts-ink)', marginBottom: 8, letterSpacing: '-0.01em' }}>{s.name}</h2>
                      <p style={{ fontSize: 14, color: 'var(--ts-ink-2)', lineHeight: 1.6, marginBottom: 14 }}>{s.tagline}</p>
                      <div className="flex items-center gap-2" style={{ fontSize: 13, color: 'var(--ts-blue)', fontWeight: 600 }}>
                        {s.priceRange} · {s.duration} <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          );
        })}

        {/* POURQUOI SUR-MESURE */}
        <section className="py-16 lg:py-20" style={{ background: 'linear-gradient(180deg, transparent, var(--ts-bg-2))' }}>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mb-10">
              <div className="ts-eyebrow" style={{ marginBottom: 20 }}><span className="ts-dot" /><Scale className="w-3.5 h-3.5" />Sur-mesure vs SaaS</div>
              <h2 style={{ fontSize: 'clamp(28px, 3.8vw, 44px)', fontWeight: 600, letterSpacing: '-0.025em', color: 'var(--ts-ink)', lineHeight: 1.1 }}>
                Pourquoi développer sur-mesure plutôt que louer un SaaS
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
              {WHY_CUSTOM.map((w, i) => (
                <div key={i} className="ts-glass" style={{ borderRadius: 20, padding: 26 }}>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: 'var(--ts-blue)' }} />
                    <div>
                      <h3 style={{ fontSize: 17, fontWeight: 600, color: 'var(--ts-ink)', marginBottom: 6 }}>{w.title}</h3>
                      <p style={{ fontSize: 14, color: 'var(--ts-ink-2)', lineHeight: 1.6 }}>{w.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-16 lg:py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-10">
                <div className="ts-eyebrow inline-flex" style={{ marginBottom: 20 }}><span className="ts-dot" />Questions fréquentes</div>
                <h2 style={{ fontSize: 'clamp(28px, 3.8vw, 44px)', fontWeight: 600, letterSpacing: '-0.025em', color: 'var(--ts-ink)', lineHeight: 1.1 }}>
                  Outil d'entreprise sur-mesure : vos questions
                </h2>
              </div>
              <Accordion type="single" collapsible className="space-y-3">
                {FAQ.map((item, index) => (
                  <AccordionItem key={index} value={`faq-${index}`} className="ts-glass-soft border-none" style={{ borderRadius: 16, paddingLeft: 20, paddingRight: 20 }}>
                    <AccordionTrigger className="text-left hover:no-underline" style={{ color: 'var(--ts-ink)', fontWeight: 600 }}>{item.question}</AccordionTrigger>
                    <AccordionContent forceMount style={{ color: 'var(--ts-ink-2)', lineHeight: 1.7, fontSize: 15 }}>{item.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden" style={{ borderRadius: 32, padding: '64px 40px', background: 'linear-gradient(135deg, #0B5FFF 0%, #1E7BFF 50%, #22D3EE 100%)', boxShadow: '0 30px 80px -20px rgba(11,95,255,0.4)' }}>
              <div className="relative flex flex-wrap items-center justify-between gap-8">
                <div style={{ maxWidth: 640 }}>
                  <h2 className="text-white mb-4" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.75rem)', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.1 }}>
                    Un projet d’application web en tête ?
                  </h2>
                  <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 17, maxWidth: 540 }}>Cadrage gratuit puis devis détaillé sous 24h. Pas d'engagement, pas de surprise.</p>
                </div>
                <div className="flex flex-col gap-2.5" style={{ minWidth: 280 }}>
                  <Link to="/contact" className="ts-btn" style={{ background: 'white', color: '#0B5FFF', fontWeight: 600, justifyContent: 'center' }}>Demander un devis <ArrowRight className="w-3.5 h-3.5" /></Link>
                  <Link to="/booking" className="ts-btn" style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '1px solid rgba(255,255,255,0.3)', justifyContent: 'center' }}>Réserver un appel</Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default SolutionsIndex;
