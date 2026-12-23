/**
 * Formulaire de capture rapide (e-mail + besoin en une phrase) : il sert partout où le formulaire
 * complet en 5 étapes serait trop lourd (milieu de page, résultat d'un estimateur, fenêtre de sortie).
 * La demande part dans la même boîte Formspree que le formulaire complet, avec la page d'origine,
 * la solution / le métier / l'estimation affichés et l'attribution (UTM, referrer).
 */
import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarClock, CheckCircle2, Loader2 } from 'lucide-react';
import { submitToFormspree } from '@/lib/formspree';
import { getOriginPath } from '@/lib/attribution';
import { trackEvent, trackLeadConversion } from '@/lib/analytics';
import { contextToFormFields } from '@/lib/leadContext';

/** Mémorise (navigateur uniquement) qu'un lead a été envoyé : la fenêtre de sortie ne se déclenche plus. */
export const LEAD_SENT_KEY = 'ts_lead_sent';
export function markLeadSent(): void {
  try {
    window.localStorage.setItem(LEAD_SENT_KEY, String(Date.now()));
  } catch {
    /* stockage indisponible : sans conséquence */
  }
}

export interface QuickLeadFormProps {
  /** Contexte de la page (fam, sol, ind, city, metier, est…), transmis tel quel avec la demande. */
  context?: Record<string, string>;
  /** Nom de l'emplacement, pour la mesure (ex. « mid_page », « exit_intent », « estimateur »). */
  placement: string;
  /** Libellé du bouton. */
  submitLabel?: string;
  /** Question posée dans le champ libre ; vide = champ masqué. */
  messageLabel?: string;
  messagePlaceholder?: string;
  /** Valeur indicative du lead (budget moyen estimé), envoyée à Google Ads. */
  value?: number;
  /** Fond sombre (bloc bleu) ou clair. */
  tone?: 'light' | 'dark';
  /** Texte rassurant sous le bouton. */
  reassurance?: string;
}

const field = (dark: boolean): React.CSSProperties => ({
  width: '100%',
  padding: '12px 14px',
  borderRadius: 12,
  fontSize: 15,
  border: dark ? '1px solid rgba(255,255,255,0.35)' : '1px solid var(--ts-line)',
  background: dark ? 'rgba(255,255,255,0.95)' : '#fff',
  color: '#0B1020',
});

export default function QuickLeadForm({
  context,
  placement,
  submitLabel = 'Recevoir une réponse sous 24 h',
  messageLabel = 'Votre besoin en une phrase (facultatif)',
  messagePlaceholder = 'Ex. remplacer nos fichiers Excel de suivi par une application',
  value,
  tone = 'light',
  reassurance = 'Sans engagement. Réponse du fondateur sous 24 h ouvrées.',
}: QuickLeadFormProps) {
  const uid = useId();
  const dark = tone === 'dark';
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [trap, setTrap] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (trap) return; // champ piège rempli : robot
    if (!/\S+@\S+\.\S+/.test(email.trim())) {
      setError('Indiquez une adresse e-mail valide.');
      return;
    }
    setError('');
    setState('sending');
    try {
      const origin = getOriginPath() || window.location.pathname;
      await submitToFormspree({
        type: 'lead_rapide',
        emplacement: placement,
        email: email.trim(),
        telephone: phone.trim() || '—',
        besoin: message.trim() || '—',
        source: origin,
        ...contextToFormFields(context),
        _subject: `Lead rapide (${placement}) — ${context?.metier ?? context?.sol ?? context?.fam ?? 'site'} — ${origin}`,
      });
      trackEvent('generate_lead', { lead_type: 'rapide', placement, origin_path: origin, page_family: context?.fam ?? '', ...(value ? { value, currency: 'EUR' } : {}) });
      trackLeadConversion({ value, id: `quick-${Date.now()}` });
      markLeadSent();
      setState('sent');
    } catch {
      setState('idle');
      setError('L’envoi n’a pas abouti. Réessayez, ou écrivez à contact@trinitystudio.fr.');
    }
  };

  const ink = dark ? '#fff' : 'var(--ts-ink)';
  const soft = dark ? 'rgba(255,255,255,0.85)' : 'var(--ts-ink-2)';

  if (state === 'sent') {
    return (
      <div role="status" style={{ textAlign: 'center', padding: '8px 0' }}>
        <CheckCircle2 className="w-10 h-10 mx-auto mb-3" style={{ color: dark ? '#fff' : 'var(--ts-blue)' }} aria-hidden />
        <p style={{ fontSize: 18, fontWeight: 600, color: ink, marginBottom: 6 }}>Merci, votre demande est bien reçue.</p>
        <p style={{ fontSize: 15, color: soft, marginBottom: 16 }}>Le fondateur vous répond sous 24 h ouvrées. Pour aller plus vite, réservez directement un appel.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/booking" className="ts-btn" style={dark ? { background: '#fff', color: '#0B5FFF', fontWeight: 600 } : undefined} onClick={() => trackEvent('cta_booking_after_lead', { placement })}>
            <CalendarClock className="w-4 h-4" aria-hidden /> Réserver un appel de 30 min
          </Link>
          <Link to="/cas-client/application-metier-industrie-aeronautique" className="ts-btn ts-btn-ghost" style={dark ? { color: '#fff', borderColor: 'rgba(255,255,255,0.5)' } : undefined}>Voir une étude de cas</Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-3">
      <div>
        <label htmlFor={`${uid}-email`} style={{ display: 'block', fontSize: 13.5, fontWeight: 600, color: ink, marginBottom: 6 }}>Votre e-mail professionnel</label>
        <input id={`${uid}-email`} type="email" inputMode="email" autoComplete="email" required placeholder="prenom@entreprise.fr" value={email} onChange={(e) => setEmail(e.target.value)} style={field(dark)} />
      </div>
      {messageLabel && (
        <div>
          <label htmlFor={`${uid}-msg`} style={{ display: 'block', fontSize: 13.5, fontWeight: 600, color: ink, marginBottom: 6 }}>{messageLabel}</label>
          <input id={`${uid}-msg`} type="text" maxLength={300} placeholder={messagePlaceholder} value={message} onChange={(e) => setMessage(e.target.value)} style={field(dark)} />
        </div>
      )}
      <div>
        <label htmlFor={`${uid}-tel`} style={{ display: 'block', fontSize: 13.5, fontWeight: 600, color: ink, marginBottom: 6 }}>Téléphone (facultatif, pour être rappelé)</label>
        <input id={`${uid}-tel`} type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} style={field(dark)} />
      </div>
      {/* Champ piège anti-robot : invisible pour les humains. */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" value={trap} onChange={(e) => setTrap(e.target.value)} style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
      {error && <p role="alert" style={{ fontSize: 13.5, color: dark ? '#FFE1E1' : '#B91C1C', margin: 0 }}>{error}</p>}
      <button type="submit" disabled={state === 'sending'} className="ts-btn" style={{ width: '100%', justifyContent: 'center', ...(dark ? { background: '#fff', color: '#0B5FFF', fontWeight: 600 } : { background: 'var(--ts-blue)', color: '#fff', fontWeight: 600 }) }}>
        {state === 'sending' ? <Loader2 className="w-4 h-4 animate-spin" aria-hidden /> : <>{submitLabel} <ArrowRight className="w-3.5 h-3.5" aria-hidden /></>}
      </button>
      <p style={{ fontSize: 12.5, color: soft, margin: 0, textAlign: 'center' }}>{reassurance} <Link to="/politique-de-confidentialite" style={{ color: 'inherit', textDecoration: 'underline' }}>Confidentialité</Link></p>
    </form>
  );
}
