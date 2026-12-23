import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import QuickLeadForm, { LEAD_SENT_KEY } from '@/components/lead/QuickLeadForm';
import { trackEvent } from '@/lib/analytics';

/**
 * Fenêtre de sortie : sur ordinateur uniquement (souris qui quitte la page par le haut), une seule fois
 * par visiteur et par quinzaine, jamais sur mobile (les interstitiels mobiles sont pénalisés par Google),
 * jamais après un lead déjà envoyé, jamais sur les pages de contact, de réservation ou d'administration.
 * Elle propose l'estimateur (le plus utile) et une capture e-mail rapide.
 */
const SEEN_KEY = 'ts_exit_seen';
const QUIET_DAYS = 14;
const MIN_TIME_ON_PAGE_MS = 15000;
const EXCLUDED = /^\/(contact|merci|booking|admin|unsubscribe|offres\/estimateur)(\/|$)/;

const recent = (key: string, days: number): boolean => {
  try {
    const t = Number(window.localStorage.getItem(key));
    return !!t && Date.now() - t < days * 86400000;
  } catch {
    return false;
  }
};

export default function ExitIntentPopup() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (EXCLUDED.test(pathname)) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (recent(SEEN_KEY, QUIET_DAYS) || recent(LEAD_SENT_KEY, 365)) return;
    const armedAt = Date.now() + MIN_TIME_ON_PAGE_MS;
    const onLeave = (e: MouseEvent) => {
      if (e.clientY > 0 || e.relatedTarget || Date.now() < armedAt) return;
      try {
        window.localStorage.setItem(SEEN_KEY, String(Date.now()));
      } catch {
        /* sans conséquence */
      }
      trackEvent('exit_intent_open', { path: pathname });
      setOpen(true);
      document.removeEventListener('mouseout', onLeave);
    };
    document.addEventListener('mouseout', onLeave);
    return () => document.removeEventListener('mouseout', onLeave);
  }, [pathname]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-h-[92vh] max-w-xl overflow-y-auto border-0 bg-transparent p-0 shadow-none [&>button]:hidden">
        <div className="relative" style={{ borderRadius: 28, padding: '30px 28px 26px', background: 'linear-gradient(135deg, #0B5FFF 0%, #1E7BFF 55%, #22D3EE 100%)' }}>
          <button type="button" onClick={() => setOpen(false)} aria-label="Fermer" className="absolute right-4 top-4 rounded-full bg-white/20 p-2 text-white hover:bg-white/30">
            <X className="h-4 w-4" />
          </button>
          <DialogTitle style={{ color: '#fff', fontSize: 24, fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.2, paddingRight: 36, marginBottom: 8 }}>
            Avant de partir : combien coûterait votre outil ?
          </DialogTitle>
          <DialogDescription style={{ color: 'rgba(255,255,255,0.9)', fontSize: 15, marginBottom: 16 }}>
            Laissez votre e-mail : le fondateur vous envoie un ordre de grandeur de budget et de délai sous 24 h ouvrées. Sans engagement.
          </DialogDescription>
          <QuickLeadForm tone="dark" placement="exit_intent" context={{ fam: 'exit-intent', fam_path: pathname }} messageLabel="Votre projet en une phrase (facultatif)" />
          <p style={{ textAlign: 'center', marginTop: 14, fontSize: 14 }}>
            <Link to="/offres/estimateur" onClick={() => { trackEvent('exit_intent_estimator_click'); setOpen(false); }} style={{ color: '#fff', fontWeight: 600, textDecoration: 'underline' }}>
              Ou estimez vous-même votre budget en 2 minutes
            </Link>
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
