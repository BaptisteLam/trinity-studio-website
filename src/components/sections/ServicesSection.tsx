import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Clock,
  Globe,
  Laptop,
  Sparkles,
  Star,
  ShieldCheck,
  Compass,
  Users,
  Bot,
  MessageSquareText,
  Workflow,
  Cpu,
} from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import { useReveal } from '@/hooks/useReveal';

const ServicesSection = () => {
  const { t } = useTranslation();
  useReveal();

  const offers = [
    {
      icon: Laptop,
      badge: 'PME · ETI',
      title: 'Application métier & ERP léger',
      duration: '8 à 16 semaines',
      price: '5 000 € – 10 000 €',
      description: "L'outil qui remplace vos fichiers Excel, Access et ressaisies : il épouse vos process et se connecte à votre ERP.",
      features: [
        'Ordres de fabrication, interventions, stocks ou dossiers',
        'Connecteurs ERP, comptabilité, signature, paie',
        'Mobile terrain et mode hors ligne si besoin',
        'Droits par rôle, multi-sites, traçabilité',
        'Code source livré, hébergement en France',
      ],
      highlight: false,
      href: '/solutions/application-metier',
    },
    {
      icon: Users,
      badge: 'PME · ETI',
      title: 'CRM, portail client & intranet',
      duration: '6 à 18 semaines',
      price: '10 000 € – 18 000 €',
      description: 'Un CRM construit autour de votre cycle de vente, un espace client B2B ou un intranet pour vos équipes dispersées.',
      features: [
        'Pipeline et devis à votre logique métier',
        'Commandes, factures et encours côté client',
        'Annuaire, procédures et GED côté équipes',
        'SSO Microsoft 365 ou Google Workspace',
        'Sans licence par utilisateur',
      ],
      highlight: true,
      href: '/solutions/crm-b2b-sur-mesure',
    },
    {
      icon: Bot,
      badge: 'Éditeurs · ETI',
      title: 'SaaS & agents IA',
      duration: '6 à 16 semaines',
      price: '5 000 € – 15 000 €',
      description: 'Un MVP SaaS commercialisable ou un agent IA branché sur vos documents et vos outils, avec données hébergées en Europe.',
      features: [
        'Architecture multi-tenant et abonnements',
        'RAG sur vos documents internes',
        'Conformité RGPD et AI Act intégrée',
        'Back-office, analytics et facturation',
        'Mise en production et maintenance',
      ],
      highlight: false,
      href: '/solutions/plateforme-saas-abonnement',
    },
  ];

  const advantages = [
    {
      icon: Sparkles,
      title: 'Un premier lot utile vite',
      description: 'Une première version utilisable en 6 à 8 semaines, puis des lots courts priorisés avec vous.',
    },
    {
      icon: Compass,
      title: 'Spécialistes PME & ETI',
      description: 'Des budgets de 5 à 20 k€ cadrés au départ, et un conseil honnête quand un SaaS du marché suffit.',
    },
    {
      icon: ShieldCheck,
      title: 'Propriété et réversibilité',
      description: 'Code source livré, données hébergées en France, documentation et maintenance au forfait.',
    },
  ];

  const aiOfferings = [
    {
      icon: Bot,
      title: 'Chatbot IA pour vos collaborateurs',
      description:
        "Un assistant interne branché sur vos procédures et documents : vos équipes obtiennent une réponse fiable en quelques secondes.",
      href: '/solutions/chatbot-ia-entreprise',
    },
    {
      icon: MessageSquareText,
      title: 'Agent IA pour votre support client',
      description:
        'Répond aux demandes courantes 24/7, qualifie les leads et escalade les cas complexes vers un humain — avec tout le contexte.',
      href: '/solutions/chatbot-ia-entreprise',
    },
    {
      icon: Workflow,
      title: 'Automatisation de vos process métier',
      description:
        "On élimine la double saisie et les tâches répétitives en orchestrant vos outils (CRM, ERP, email, comptabilité).",
      href: '/solutions/outil-automatisation-metier',
    },
    {
      icon: Cpu,
      title: 'IA intégrée à vos outils',
      description:
        'Génération de contenu, analyse de données et recommandations, directement dans vos applications métier existantes.',
      href: '/solutions/application-metier',
    },
  ];

  return (
    <section id="offres" className="ts-content py-20 lg:py-28">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col gap-3 mb-12 max-w-2xl">
          <div className="ts-eyebrow ts-reveal w-fit">
            <span className="ts-dot" /> Nos offres
          </div>
          <h2
            className="ts-reveal ts-reveal-d1"
            style={{
              fontSize: 'clamp(32px, 4.5vw, 56px)',
              fontWeight: 600,
              lineHeight: 1.04,
              letterSpacing: '-0.03em',
              color: 'var(--ts-ink)',
            }}
          >
            Nos 3 offres,
            <br />
            <span className="ts-serif ts-gradient-text">tarifs transparents.</span>
          </h2>
          <p
            className="ts-reveal ts-reveal-d2"
            style={{ fontSize: 18, color: 'var(--ts-ink-2)', lineHeight: 1.55, maxWidth: 580 }}
          >
            Des solutions claires, livrées rapidement, adaptées à votre stade de développement.
          </p>
        </div>

        {/* Offers grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-20">
          {offers.map((offer, index) => {
            const Icon = offer.icon;
            return (
              <div
                key={offer.title}
                className={`ts-reveal ts-reveal-d${index + 1} relative overflow-hidden`}
                style={{
                  padding: 32,
                  borderRadius: 24,
                  background: offer.highlight
                    ? 'linear-gradient(180deg, rgba(11,95,255,0.04), rgba(34,211,238,0.06))'
                    : 'rgba(255,255,255,0.55)',
                  border: offer.highlight
                    ? '1.5px solid rgba(11,95,255,0.3)'
                    : '1px solid rgba(255,255,255,0.7)',
                  backdropFilter: 'blur(20px) saturate(180%)',
                  WebkitBackdropFilter: 'blur(20px) saturate(180%)',
                  boxShadow: offer.highlight
                    ? '0 30px 60px -20px rgba(11,95,255,0.3)'
                    : 'var(--ts-shadow-md)',
                  transition: 'transform .4s ease, box-shadow .4s ease',
                }}
              >
                {offer.highlight && (
                  <div
                    style={{
                      position: 'absolute',
                      top: 18,
                      right: 18,
                      fontSize: 11,
                      padding: '4px 10px',
                      borderRadius: 999,
                      background: 'linear-gradient(135deg,#0B5FFF,#22D3EE)',
                      color: 'white',
                      fontWeight: 600,
                      letterSpacing: '0.04em',
                      textTransform: 'uppercase',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                    }}
                  >
                    <Star className="w-3 h-3 fill-current" />
                    Plus populaire
                  </div>
                )}

                <div
                  style={{
                    fontSize: 11,
                    color: 'var(--ts-blue)',
                    fontWeight: 500,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    marginBottom: 16,
                  }}
                >
                  {offer.badge}
                </div>

                <div
                  className="grid place-items-center"
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    background: offer.highlight
                      ? 'linear-gradient(135deg,#0B5FFF,#22D3EE)'
                      : 'linear-gradient(135deg, rgba(11,95,255,0.1), rgba(34,211,238,0.15))',
                    border: offer.highlight ? 'none' : '1px solid rgba(11,95,255,0.2)',
                    marginBottom: 18,
                  }}
                >
                  <Icon className={`w-5 h-5 ${offer.highlight ? 'text-white' : 'text-[color:var(--ts-blue)]'}`} />
                </div>

                <h3 style={{ fontSize: 26, fontWeight: 600, color: 'var(--ts-ink)', marginBottom: 6 }}>
                  {offer.title}
                </h3>
                <div
                  style={{
                    display: 'flex',
                    gap: 10,
                    alignItems: 'center',
                    marginBottom: 14,
                    fontSize: 13,
                    color: 'var(--ts-muted)',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    <Clock className="w-3 h-3" style={{ color: 'var(--ts-cyan)' }} />
                    {offer.duration}
                  </span>
                  <span className="ts-divider-dot" />
                  <span style={{ color: 'var(--ts-ink)', fontWeight: 500 }}>{offer.price}</span>
                </div>

                <p
                  style={{
                    fontSize: 14,
                    color: 'var(--ts-ink-2)',
                    lineHeight: 1.55,
                    marginBottom: 22,
                  }}
                >
                  {offer.description}
                </p>

                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 26 }}>
                  {offer.features.map((feature) => (
                    <li
                      key={feature}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        fontSize: 14,
                        color: 'var(--ts-ink-2)',
                      }}
                    >
                      <span
                        className="grid place-items-center"
                        style={{
                          width: 18,
                          height: 18,
                          borderRadius: '50%',
                          background: offer.highlight
                            ? 'linear-gradient(135deg,#0B5FFF,#22D3EE)'
                            : 'rgba(11,95,255,0.1)',
                          flexShrink: 0,
                        }}
                      >
                        <Check className={`w-2.5 h-2.5 ${offer.highlight ? 'text-white' : 'text-[color:var(--ts-blue)]'}`} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  to="/contact"
                  className={offer.highlight ? 'ts-btn ts-btn-primary' : 'ts-btn ts-btn-ghost'}
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  Demander un devis
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            );
          })}
        </div>

        {/* ── Offre IA : intégration de l'intelligence artificielle ── */}
        <div
          className="ts-reveal relative overflow-hidden mb-20"
          style={{
            borderRadius: 28,
            padding: 'clamp(28px, 4vw, 48px)',
            background:
              'linear-gradient(135deg, rgba(11,95,255,0.06), rgba(34,211,238,0.08) 55%, rgba(124,196,255,0.12))',
            border: '1px solid rgba(11,95,255,0.16)',
            boxShadow: '0 20px 60px -28px rgba(11,95,255,0.28)',
          }}
        >
          <div className="ts-eyebrow w-fit" style={{ marginBottom: 18 }}>
            <span className="ts-dot" />
            <Sparkles className="w-3.5 h-3.5" /> Nouveau · Intelligence artificielle
          </div>
          <h2
            style={{
              fontSize: 'clamp(28px, 4vw, 48px)',
              fontWeight: 600,
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
              color: 'var(--ts-ink)',
              marginBottom: 14,
              maxWidth: 760,
            }}
          >
            Intégrez l'IA au cœur de{' '}
            <span className="ts-serif ts-gradient-text">votre entreprise.</span>
          </h2>
          <p
            style={{
              fontSize: 17,
              color: 'var(--ts-ink-2)',
              lineHeight: 1.6,
              maxWidth: 700,
              marginBottom: 32,
            }}
          >
            Au-delà des sites et applications, nous connectons l'intelligence artificielle à vos
            process : chatbots pour vos collaborateurs, agents IA pour votre support client et
            automatisation de vos tâches métier.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-9">
            {aiOfferings.map((offer, index) => {
              const Icon = offer.icon;
              return (
                <Link
                  key={offer.title}
                  to={offer.href}
                  className={`ts-reveal ts-reveal-d${index + 1} group block`}
                  style={{
                    padding: 24,
                    borderRadius: 20,
                    background: 'rgba(255,255,255,0.65)',
                    border: '1px solid rgba(255,255,255,0.8)',
                    backdropFilter: 'blur(14px)',
                    transition: 'transform .3s ease, box-shadow .3s ease',
                  }}
                >
                  <div
                    className="grid place-items-center"
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      background: 'linear-gradient(135deg, #0B5FFF, #22D3EE)',
                      marginBottom: 16,
                    }}
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 style={{ fontSize: 16, fontWeight: 600, color: 'var(--ts-ink)', marginBottom: 8, letterSpacing: '-0.01em' }}>
                    {offer.title}
                  </h3>
                  <p style={{ fontSize: 13.5, color: 'var(--ts-ink-2)', lineHeight: 1.55, marginBottom: 14 }}>
                    {offer.description}
                  </p>
                  <span
                    className="inline-flex items-center gap-1.5"
                    style={{ fontSize: 13, fontWeight: 600, color: 'var(--ts-blue)' }}
                  >
                    En savoir plus
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>

          <Link to="/solutions" className="ts-btn ts-btn-primary">
            Découvrir toutes nos solutions IA & applicatives
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Pourquoi Trinity Studio – icons-only, no emojis */}
        <div className="flex flex-col gap-3 mb-12 max-w-2xl">
          <div className="ts-eyebrow ts-reveal w-fit">
            <span className="ts-dot" /> Pourquoi Trinity Studio ?
          </div>
          <h2
            className="ts-reveal ts-reveal-d1"
            style={{
              fontSize: 'clamp(32px, 4.5vw, 56px)',
              fontWeight: 600,
              lineHeight: 1.04,
              letterSpacing: '-0.03em',
              color: 'var(--ts-ink)',
            }}
          >
            Rapides, abordables,
            <br />
            <span className="ts-serif ts-gradient-text">de qualité.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {advantages.map((advantage, index) => {
            const Icon = advantage.icon;
            return (
              <div
                key={advantage.title}
                className={`ts-glass ts-reveal ts-reveal-d${index + 1}`}
                style={{ padding: 28, borderRadius: 22 }}
              >
                <div
                  className="grid place-items-center"
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 14,
                    background: 'linear-gradient(135deg, rgba(11,95,255,0.1), rgba(34,211,238,0.15))',
                    border: '1px solid rgba(11,95,255,0.2)',
                    marginBottom: 18,
                  }}
                >
                  <Icon className="w-5 h-5 text-[color:var(--ts-blue)]" />
                </div>
                <h3 style={{ fontSize: 19, fontWeight: 600, color: 'var(--ts-ink)', marginBottom: 8 }}>
                  {advantage.title}
                </h3>
                <p style={{ fontSize: 14, color: 'var(--ts-ink-2)', lineHeight: 1.55 }}>
                  {advantage.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
