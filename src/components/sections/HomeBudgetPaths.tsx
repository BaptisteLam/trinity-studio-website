import { Link } from 'react-router-dom';
import { ArrowRight, Calculator } from 'lucide-react';
import { METIERS_LIST } from '@/lib/programmatic/metiers.mjs';
import { trackEvent } from '@/lib/analytics';

/**
 * Trois chemins vers un chiffrage, juste sous le hero : par budget, par estimateur, par métier.
 * Ce sont aussi les liens internes qui amènent le plus de poids vers /offres et /metiers.
 */
const TIERS = [
  { to: '/offres/moins-de-10000-euros', amount: 'Jusqu’à 10 000 €', text: 'Application métier, outil de facturation, micro-CRM.' },
  { to: '/offres/de-10000-a-15000-euros', amount: '10 000 à 15 000 €', text: 'Automatisation, tableaux de bord, gestion commerciale, SAV, réservation, agent IA, SaaS.' },
  { to: '/offres/de-15000-a-20000-euros', amount: '15 000 à 20 000 €', text: 'CRM B2B, portail client, intranet, ERP léger, logistique, chantier BTP, marketplace.' },
];

const FEATURED = ['plombier-chauffagiste', 'cabinet-d-avocats', 'transporteur-routier', 'agence-immobiliere', 'cabinet-d-expertise-comptable', 'organisme-de-formation', 'entreprise-generale-du-batiment', 'grossiste-distributeur', 'garage-automobile', 'agence-de-communication'];

const REPLACE_CHIPS: [string, string][] = [['excel', 'Excel'], ['access', 'Access'], ['e-mails-et-outlook', 'Des e-mails'], ['papier-et-cahiers', 'Du papier'], ['airtable', 'Airtable'], ['zapier-et-make', 'Zapier ou Make']];

const HomeBudgetPaths = () => {
  const metiers = FEATURED.map((slug) => METIERS_LIST.find((m: { slug: string }) => m.slug === slug)).filter(Boolean) as { slug: string; name: string }[];
  return (
    <section aria-labelledby="home-budget-title" className="py-12 lg:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-8">
          <div className="ts-eyebrow" style={{ marginBottom: 16 }}><span className="ts-dot" />Budget maîtrisé</div>
          <h2 id="home-budget-title" style={{ fontSize: 'clamp(26px, 3.4vw, 40px)', fontWeight: 600, letterSpacing: '-0.025em', color: 'var(--ts-ink)', lineHeight: 1.12, marginBottom: 12 }}>
            Combien coûte votre outil ? <span className="ts-serif ts-gradient-text">Réponse en deux minutes.</span>
          </h2>
          <p style={{ fontSize: 17, color: 'var(--ts-ink-2)', lineHeight: 1.6 }}>Aucun projet ne dépasse 20 000 €, code source livré. Choisissez par budget, calculez votre estimation, ou partez de votre métier.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr_1fr_1.15fr] gap-4">
          {TIERS.map((t) => (
            <Link key={t.to} to={t.to} onClick={() => trackEvent('home_budget_tier_click', { tier: t.to })} className="ts-glass-soft block" style={{ borderRadius: 20, padding: '22px 22px 20px', background: 'rgba(255,255,255,0.85)', border: '1px solid var(--ts-line)', boxShadow: '0 10px 30px -18px rgba(11,95,255,0.25)' }}>
              <p style={{ fontSize: 24, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--ts-ink)', margin: '0 0 8px' }}>{t.amount}</p>
              <p style={{ fontSize: 14.5, color: 'var(--ts-ink-2)', lineHeight: 1.55, margin: '0 0 12px' }}>{t.text}</p>
              <span className="inline-flex items-center gap-1.5" style={{ fontSize: 14, fontWeight: 600, color: 'var(--ts-blue)' }}>Voir les offres <ArrowRight className="w-3.5 h-3.5" aria-hidden /></span>
            </Link>
          ))}
          <Link to="/offres/estimateur" onClick={() => trackEvent('home_estimator_click')} className="block" style={{ borderRadius: 20, padding: '22px 22px 20px', background: 'linear-gradient(135deg, #0B5FFF 0%, #1E7BFF 55%, #22D3EE 100%)', color: '#fff', boxShadow: '0 20px 50px -20px rgba(11,95,255,0.5)' }}>
            <Calculator className="w-7 h-7 mb-3" aria-hidden />
            <p style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.2, margin: '0 0 8px' }}>Estimer mon budget en 2 minutes</p>
            <p style={{ fontSize: 14.5, color: 'rgba(255,255,255,0.9)', lineHeight: 1.55, margin: '0 0 12px' }}>Besoin, taille de l’entreprise, outils à relier : budget, délai et comparaison avec un outil du marché.</p>
            <span className="inline-flex items-center gap-1.5" style={{ fontSize: 14, fontWeight: 600 }}>Lancer l’estimateur <ArrowRight className="w-3.5 h-3.5" aria-hidden /></span>
          </Link>
        </div>

        <div className="mt-8">
          <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--ts-ink)', marginBottom: 10 }}>Votre métier ?</p>
          <ul className="flex flex-wrap gap-2" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {metiers.map((m) => (
              <li key={m.slug}>
                <Link to={`/metiers/${m.slug}`} onClick={() => trackEvent('home_metier_click', { metier: m.slug })} className="ts-btn ts-btn-ghost" style={{ padding: '8px 14px', fontSize: 13.5 }}>{m.name}</Link>
              </li>
            ))}
            <li><Link to="/metiers" className="ts-btn ts-btn-ghost" style={{ padding: '8px 14px', fontSize: 13.5 }}>Tous les métiers <ArrowRight className="w-3 h-3" aria-hidden /></Link></li>
          </ul>
        </div>
        <div className="mt-6">
          <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--ts-ink)', marginBottom: 10 }}>Vous gérez encore tout avec…</p>
          <ul className="flex flex-wrap gap-2" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {REPLACE_CHIPS.map(([slug, label]) => (
              <li key={slug}>
                <Link to={`/remplacer/${slug}`} onClick={() => trackEvent('home_remplacer_click', { tool: slug })} className="ts-btn ts-btn-ghost" style={{ padding: '8px 14px', fontSize: 13.5 }}>{label}</Link>
              </li>
            ))}
            <li><Link to="/offres/diagnostic" className="ts-btn ts-btn-ghost" style={{ padding: '8px 14px', fontSize: 13.5 }}>Diagnostic en 6 questions <ArrowRight className="w-3 h-3" aria-hidden /></Link></li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default HomeBudgetPaths;
