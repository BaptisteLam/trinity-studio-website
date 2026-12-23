import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { MessageSquare, X } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import LeadForm from '@/components/lead/LeadForm';
import { useTranslation } from '@/hooks/useTranslation';

/**
 * Module de contact flottant : même formulaire (LeadForm) que la page /contact.
 * Il apparaît dès que le visiteur atteint la 3e section de la page.
 * Rendu uniquement côté client après montage (hydratation sûre).
 */
const ContactWidget = () => {
  const { language } = useTranslation();
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const isFr = language === 'fr';

  useEffect(() => {
    const onScroll = () => {
      // Visible dès que la 3e section de la page entre dans l'écran (repli : 1,5 écran de scroll).
      const third = document.querySelectorAll('main section, section')[2];
      setVisible(third ? third.getBoundingClientRect().top <= window.innerHeight * 0.6 : window.scrollY > window.innerHeight * 1.5);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  if (pathname === '/contact' || pathname === '/merci' || pathname.startsWith('/admin')) return null;

  const label = isFr ? 'Demander un devis' : 'Request a quote';
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={label}
        className={`ts-contact-widget fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#0B5FFF] px-5 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl ${
          visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <MessageSquare className="h-4 w-4" aria-hidden="true" />
        {label}
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[92vh] max-w-2xl overflow-y-auto border-0 bg-transparent p-0 shadow-none [&>button]:hidden">
          <DialogTitle className="sr-only">{label}</DialogTitle>
          <DialogDescription className="sr-only">
            {isFr ? 'Décrivez votre projet, réponse sous 24h.' : 'Describe your project, reply within 24h.'}
          </DialogDescription>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={isFr ? 'Fermer' : 'Close'}
            className="absolute right-4 top-4 z-10 rounded-full bg-white/20 p-2 text-white hover:bg-white/30"
          >
            <X className="h-4 w-4" />
          </button>
          <LeadForm />
        </DialogContent>
      </Dialog>
    </>
  );
};

export default ContactWidget;
