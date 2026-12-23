/**
 * Bandeau de conversion inséré au milieu des pages programmatiques : la personne qui a lu jusque-là
 * a un vrai besoin, on lui évite de remonter chercher le formulaire. Même capture rapide que partout
 * ailleurs, avec le contexte de la page (solution, métier, secteur, ville, estimation).
 */
import { Link } from 'react-router-dom';
import { CalendarClock, Check } from 'lucide-react';
import QuickLeadForm from '@/components/lead/QuickLeadForm';
import { trackEvent } from '@/lib/analytics';

export default function MidCta({ context, value }: { context: Record<string, string>; value?: number }) {
  return (
    <section aria-label="Demander un chiffrage" className="py-6 lg:py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl relative overflow-hidden" style={{ borderRadius: 28, padding: '28px 28px 26px', background: 'linear-gradient(135deg, #0B5FFF 0%, #1E7BFF 55%, #22D3EE 100%)', boxShadow: '0 24px 60px -24px rgba(11,95,255,0.45)' }}>
          <div className="grid grid-cols-1 md:grid-cols-[1.1fr_1fr] gap-7 items-center">
            <div>
              <h2 style={{ fontSize: 'clamp(21px, 2.6vw, 28px)', fontWeight: 700, letterSpacing: '-0.02em', color: '#fff', lineHeight: 1.2, marginBottom: 12 }}>Un projet comme celui-ci ? Obtenez un ordre de grandeur sous 24 h</h2>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 14px' }} className="space-y-1.5">
                {['Réponse du fondateur, pas d’un commercial', 'Budget plafonné à 20 000 €, code source livré', 'Cadrage gratuit, sans engagement'].map((t) => (
                  <li key={t} className="flex gap-2" style={{ color: 'rgba(255,255,255,0.92)', fontSize: 14.5 }}><Check className="w-4 h-4 shrink-0 mt-0.5" aria-hidden />{t}</li>
                ))}
              </ul>
              <Link to="/booking" onClick={() => trackEvent('cta_booking_click', { placement: 'mid_page' })} className="inline-flex items-center gap-2" style={{ color: '#fff', fontWeight: 600, fontSize: 14.5, textDecoration: 'underline' }}>
                <CalendarClock className="w-4 h-4" aria-hidden /> ou réservez un appel de 30 minutes
              </Link>
            </div>
            <div>
              <QuickLeadForm tone="dark" placement="mid_page" context={context} value={value} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
