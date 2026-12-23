import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Clock, Phone, User } from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SEOHead from '@/components/SEOHead';
import { Button } from '@/components/ui/button';
import { submitToFormspree } from '@/lib/formspree';
import { trackEvent, trackLeadConversion } from '@/lib/analytics';

/**
 * Demande d'appel découverte. Pas de faux agenda : le visiteur indique ses disponibilités,
 * la demande arrive dans Formspree (avec la page d'origine) et l'équipe rappelle pour fixer
 * le créneau.
 */
const WINDOWS = ['Matin (9 h – 12 h)', 'Midi (12 h – 14 h)', 'Après-midi (14 h – 18 h)'];
const DAYS = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'];

const Booking = () => {
  const [days, setDays] = useState<string[]>([]);
  const [slot, setSlot] = useState(WINDOWS[0]);
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', project: '' });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const toggleDay = (d: string) => setDays((x) => (x.includes(d) ? x.filter((y) => y !== d) : [...x, d]));
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.includes('@')) {
      setError('Indiquez au moins votre nom et une adresse e-mail valide.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      await submitToFormspree({
        type: 'demande_appel',
        nom: form.name.trim(),
        email: form.email.trim(),
        telephone: form.phone.trim() || '—',
        entreprise: form.company.trim() || '—',
        projet: form.project.trim() || '—',
        jours_preferes: days.length ? days.join(', ') : 'indifférent',
        creneau_prefere: slot,
        _subject: `Demande d'appel découverte — ${form.company.trim() || form.name.trim()}`,
      });
      trackEvent('generate_lead', { lead_type: 'appel_decouverte' });
      trackLeadConversion({ id: `appel-${Date.now()}` });
      setSent(true);
    } catch {
      setError("L'envoi n'a pas abouti. Réessayez ou écrivez-nous depuis la page contact.");
    } finally {
      setLoading(false);
    }
  };

  const input = 'w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500';

  return (
    <div className="min-h-screen">
      <SEOHead
        title="Réserver un appel découverte de 30 min | Trinity Studio"
        description="Demandez un appel découverte gratuit de 30 minutes avec Trinity Studio pour cadrer votre projet d’outil sur-mesure : besoins, budget, délais. Réponse sous 24 h ouvrées."
        keywords="appel découverte, cadrage projet d’application web, devis outil sur-mesure, consultation gratuite"
        canonicalUrl="https://trinitystudio.fr/booking"
        breadcrumbs={[
          { name: 'Accueil', url: 'https://trinitystudio.fr/' },
          { name: 'Réserver un appel', url: 'https://trinitystudio.fr/booking' },
        ]}
      />
      <Header />
      <main className="pt-24 pb-20 lg:pt-32 lg:pb-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-trinity-blue mb-5">Réserver un appel découverte</h1>
            <p className="text-lg text-muted-foreground">
              30 minutes pour comprendre votre besoin, vérifier si le sur-mesure est le bon choix et vous donner un ordre de grandeur de budget et de délai.
              Indiquez vos disponibilités : nous vous recontactons sous 24 h ouvrées pour fixer le créneau.
            </p>
          </div>

          {sent ? (
            <div className="max-w-2xl mx-auto bg-white rounded-3xl shadow-trinity p-10 text-center">
              <CheckCircle className="w-14 h-14 text-green-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-trinity-blue mb-3">Demande bien reçue</h2>
              <p className="text-muted-foreground mb-6">Nous revenons vers vous sous 24 h ouvrées pour confirmer un créneau ({slot.toLowerCase()}{days.length ? `, ${days.join(', ').toLowerCase()}` : ''}).</p>
              <Button asChild className="btn-trinity-hero"><Link to="/cas-client/application-metier-industrie-aeronautique">Voir une étude de cas en attendant</Link></Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
              <form onSubmit={submit} className="lg:col-span-3 bg-white rounded-3xl shadow-trinity p-6 lg:p-8 space-y-5" noValidate>
                <div className="grid sm:grid-cols-2 gap-4">
                  <label className="block text-sm font-medium">Nom et prénom *<input className={input} value={form.name} onChange={set('name')} autoComplete="name" required /></label>
                  <label className="block text-sm font-medium">E-mail professionnel *<input className={input} type="email" value={form.email} onChange={set('email')} autoComplete="email" required /></label>
                  <label className="block text-sm font-medium">Téléphone<input className={input} type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" /></label>
                  <label className="block text-sm font-medium">Entreprise<input className={input} value={form.company} onChange={set('company')} autoComplete="organization" /></label>
                </div>
                <fieldset>
                  <legend className="text-sm font-medium mb-2">Jours qui vous conviennent</legend>
                  <div className="flex flex-wrap gap-2">
                    {DAYS.map((d) => (
                      <button type="button" key={d} onClick={() => toggleDay(d)} aria-pressed={days.includes(d)} className={`px-3 py-2 rounded-xl text-sm border-2 transition ${days.includes(d) ? 'bg-trinity-blue text-white border-trinity-blue' : 'bg-white border-gray-200 text-trinity-blue'}`}>{d}</button>
                    ))}
                  </div>
                </fieldset>
                <fieldset>
                  <legend className="text-sm font-medium mb-2">Moment de la journée</legend>
                  <div className="flex flex-wrap gap-2">
                    {WINDOWS.map((w) => (
                      <button type="button" key={w} onClick={() => setSlot(w)} aria-pressed={slot === w} className={`px-3 py-2 rounded-xl text-sm border-2 transition ${slot === w ? 'bg-trinity-blue text-white border-trinity-blue' : 'bg-white border-gray-200 text-trinity-blue'}`}><Clock className="w-4 h-4 inline mr-1" />{w}</button>
                    ))}
                  </div>
                </fieldset>
                <label className="block text-sm font-medium">Votre projet en quelques lignes<textarea className={`${input} min-h-[110px]`} value={form.project} onChange={set('project')} placeholder="Ex. remplacer nos fichiers Excel de suivi de chantier par une application connectée à notre ERP." /></label>
                {error && <p className="text-sm text-red-600" role="alert">{error}</p>}
                <Button type="submit" disabled={loading} className="btn-trinity-hero w-full">{loading ? 'Envoi…' : 'Demander mon appel découverte'}</Button>
                <p className="text-xs text-muted-foreground">Vos informations servent uniquement à vous recontacter (voir la politique de confidentialité).</p>
              </form>

              <aside className="lg:col-span-2 space-y-4">
                <div className="bg-trinity-blue-soft rounded-2xl p-5">
                  <div className="flex items-start gap-3">
                    <User className="w-5 h-5 text-trinity-blue mt-0.5" />
                    <div>
                      <p className="font-semibold text-trinity-blue">Baptiste Lamidey</p>
                      <p className="text-sm text-muted-foreground">Fondateur de Trinity Studio — c'est lui qui mène l'appel.</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white rounded-2xl shadow-sm p-5">
                  <h2 className="font-semibold text-trinity-blue mb-2">Ce que nous verrons ensemble</h2>
                  <ul className="text-sm text-muted-foreground space-y-1.5">
                    <li>• Votre besoin, vos outils actuels et ce qui bloque</li>
                    <li>• Sur-mesure, SaaS ou paramétrage : l'option la plus adaptée</li>
                    <li>• Un ordre de grandeur de budget et de délai</li>
                    <li>• Les prochaines étapes si vous souhaitez un chiffrage détaillé</li>
                  </ul>
                </div>
                <div className="bg-white rounded-2xl shadow-sm p-5 text-sm text-muted-foreground flex items-center gap-2">
                  <Phone className="w-4 h-4 text-trinity-blue" /> Appel gratuit · 30 minutes · sans engagement
                </div>
              </aside>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Booking;
