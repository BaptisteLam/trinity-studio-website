import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { toast } from 'sonner';
import * as SliderPrimitive from '@radix-ui/react-slider';
import {
  ArrowRight, ArrowLeft, Loader2, CheckCircle2, PenLine,
  Building2, Users, BarChart3, Boxes, UserCog, Cloud, Rocket,
  GraduationCap, ShoppingBag, HeartPulse, Sparkles,
  Zap, CalendarClock, CalendarRange, Compass,
} from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import { submitToFormspree } from '@/lib/formspree';
import { getOriginPath } from '@/lib/attribution';
import { trackEvent, trackLeadConversion } from '@/lib/analytics';
import { contextToFormFields, readLeadPrefill, type LeadPrefill } from '@/lib/leadContext';
import { markLeadSent } from '@/components/lead/QuickLeadForm';
import { Link } from 'react-router-dom';

type LucideIcon = typeof Building2;

interface Option {
  id: string;
  fr: string;
  en: string;
  icon: LucideIcon;
}

const SOLUTIONS: Option[] = [
  { id: 'intranet', fr: 'Intranet & portails', en: 'Intranet & portals', icon: Building2 },
  { id: 'crm', fr: 'CRM & automatisation commerciale', en: 'CRM & sales automation', icon: Users },
  { id: 'bi', fr: 'Dashboard & Business Intelligence', en: 'Dashboard & BI', icon: BarChart3 },
  { id: 'metier', fr: 'Outil & application métier', en: 'Custom business software', icon: Boxes },
  { id: 'rh', fr: 'Plateforme RH & talent', en: 'HR & talent platform', icon: UserCog },
  { id: 'saas', fr: 'Plateforme SaaS & IA', en: 'SaaS & AI platform', icon: Cloud },
  { id: 'startup', fr: 'MVP / SaaS startup', en: 'MVP / startup SaaS', icon: Rocket },
  { id: 'elearning', fr: 'Plateforme e-learning (LMS)', en: 'E-learning platform (LMS)', icon: GraduationCap },
  { id: 'ecommerce', fr: 'E-commerce & marketplace', en: 'E-commerce & marketplace', icon: ShoppingBag },
  { id: 'sante', fr: 'Santé & e-santé', en: 'Health & e-health', icon: HeartPulse },
  { id: 'autre', fr: 'Autre', en: 'Other', icon: Sparkles },
];

const TIMELINES: Option[] = [
  { id: 'asap', fr: 'ASAP (< 1 mois)', en: 'ASAP (< 1 month)', icon: Zap },
  { id: 'q4', fr: 'Q4 2026', en: 'Q4 2026', icon: CalendarClock },
  { id: 'q1', fr: 'Q1 2027', en: 'Q1 2027', icon: CalendarRange },
  { id: 'explore', fr: 'Exploratoire (pas urgent)', en: 'Exploratory (no rush)', icon: Compass },
];

const BUDGET_MIN = 5000;
const BUDGET_MAX = 20000;
const TOTAL_STEPS = 5;
const DEFI_MAX = 200;

const formatBudget = (v: number) =>
  v >= BUDGET_MAX ? '20 000 €' : `${new Intl.NumberFormat('fr-FR').format(v)} €`;

interface LeadFormProps {
  /** Contexte de la page qui affiche le formulaire (solution, budget, ville…). */
  prefill?: LeadPrefill;
  /** Pages éditoriales en français : ne pas basculer en anglais selon le navigateur. */
  forceFr?: boolean;
}

const LeadForm = ({ prefill, forceFr }: LeadFormProps = {}) => {
  const { language } = useTranslation();
  const isFr = forceFr || language === 'fr';
  const tr = (fr: string, en: string) => (isFr ? fr : en);
  const location = useLocation();
  // Contexte = props de la page + paramètres d'URL (?sol=…&budget=…&ind=…).
  // Appliqué après le montage (useEffect) pour rester identique au HTML rendu côté serveur.
  const [pageContext, setPageContext] = useState<Record<string, string>>({});

  const [step, setStep] = useState(0);
  const [dir, setDir] = useState<'fwd' | 'back'>('fwd');

  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState<string | undefined>();
  const [solution, setSolution] = useState('');
  const [solutionAutre, setSolutionAutre] = useState('');
  const [budget, setBudget] = useState(10000);
  const [timeline, setTimeline] = useState('');
  const [defi, setDefi] = useState('');
  const [connuPar, setConnuPar] = useState('');

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const fromUrl = readLeadPrefill(location.search);
    const solutionOption = prefill?.solutionOption ?? fromUrl.solutionOption;
    const budgetPre = prefill?.budget ?? fromUrl.budget;
    if (solutionOption && SOLUTIONS.some((s) => s.id === solutionOption)) setSolution(solutionOption);
    if (budgetPre) setBudget(budgetPre);
    setPageContext({ ...(fromUrl.context ?? {}), ...(prefill?.context ?? {}) });
    // Préremplissage à l'arrivée uniquement.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const partialSentFor = useRef('');
  const goNext = () => { setDir('fwd'); setStep((s) => Math.min(s + 1, TOTAL_STEPS - 1)); };
  const goBack = () => { setDir('back'); setStep((s) => Math.max(s - 1, 0)); };

  const validateEmail = () => {
    const trimmed = email.trim();
    if (!trimmed || !/\S+@\S+\.\S+/.test(trimmed)) {
      setEmailError(tr('Adresse email invalide.', 'Invalid email address.'));
      return false;
    }
    setEmailError(undefined);
    return true;
  };

  // E-mail enregistré dès l'étape 1 (mention RGPD affichée sous le champ) :
  // un visiteur qui abandonne ensuite reste joignable. Envoi unique par adresse.
  const handleEmailNext = () => {
    if (!validateEmail()) return;
    const clean = email.trim();
    if (partialSentFor.current !== clean) {
      partialSentFor.current = clean;
      const originPath = getOriginPath() || location.pathname;
      submitToFormspree({
        email: clean,
        etape: 'e-mail seul (étape 1)',
        source: originPath,
        ...contextToFormFields(pageContext),
        _subject: `Contact partiel (e-mail seul) — ${originPath}`,
      }).catch((err) => console.error('Partial lead capture error:', err));
    }
    goNext();
  };

  const selectSolution = (id: string) => {
    setSolution(id);
    if (id !== 'autre') window.setTimeout(goNext, 220);
  };

  const selectTimeline = (id: string) => {
    setTimeline(id);
    window.setTimeout(goNext, 220);
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const sol = SOLUTIONS.find((s) => s.id === solution);
      const tl = TIMELINES.find((t) => t.id === timeline);
      const solutionLabel = solution === 'autre'
        ? `${tr('Autre', 'Other')} : ${solutionAutre.trim() || '—'}`
        : (sol ? tr(sol.fr, sol.en) : '—');

      // `source` = page d'origine réelle (dernière page de contenu vue), pas /contact.
      const originPath = getOriginPath() || location.pathname;
      await submitToFormspree({
        email: email.trim(),
        solution: solutionLabel,
        budget: formatBudget(budget),
        timeline: tl ? tr(tl.fr, tl.en) : '—',
        defi: defi.trim() || '—',
        connu_par: connuPar || '—',
        source: originPath,
        ...contextToFormFields(pageContext),
        _subject: `Nouveau lead qualifié — ${solutionLabel} — ${formatBudget(budget)} — ${originPath}`,
      });
      // Conversion réelle (avant : aucune conversion n'était mesurée à l'envoi).
      trackEvent('generate_lead', {
        value: budget,
        currency: 'EUR',
        solution: solutionLabel,
        origin_path: originPath,
        page_family: pageContext.fam ?? '',
      });
      trackLeadConversion({ value: budget, id: `lead-${Date.now()}` });
      markLeadSent();
      setSubmitted(true);
    } catch (err) {
      console.error('Formspree submission error:', err);
      toast.error(tr('Une erreur est survenue, réessayez.', 'Something went wrong, please try again.'));
    } finally {
      setLoading(false);
    }
  };

  const progress = ((step + 1) / TOTAL_STEPS) * 100;

  return (
    <div
      className="relative overflow-hidden px-6 py-8 sm:px-10 sm:py-12"
      style={{
        borderRadius: 32,
        background: 'linear-gradient(135deg, #0B5FFF 0%, #1E7BFF 50%, #22D3EE 100%)',
        boxShadow: '0 30px 80px -20px rgba(11,95,255,0.4)',
      }}
    >
      {/* Grid pattern */}
      <div className="absolute inset-0" style={{ opacity: 0.15 }}>
        <svg width="100%" height="100%">
          <defs>
            <pattern id="lead-grid" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M0 25h50M25 0v50" stroke="white" strokeWidth="0.6" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#lead-grid)" />
        </svg>
      </div>
      <div
        style={{
          position: 'absolute', top: -80, right: -60, width: 300, height: 300,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,255,255,0.25), transparent 60%)',
          filter: 'blur(40px)',
        }}
      />

      <div className="relative">
        {submitted ? (
          <div className="text-center py-6 animate-in fade-in zoom-in-95 duration-300">
            <div
              className="inline-flex items-center justify-center mb-5"
              style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(255,255,255,0.18)', border: '1px solid rgba(255,255,255,0.35)' }}
            >
              <CheckCircle2 className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-white mb-2" style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', fontWeight: 700, letterSpacing: '-0.02em' }}>
              {tr('Merci !', 'Thank you!')}
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 15, marginBottom: 24, maxWidth: 420, marginInline: 'auto' }}>
              {tr(
                'Votre demande est bien reçue. On revient vers vous sous 24h avec une première piste.',
                "Your request is in. We'll get back to you within 24h with a first direction.",
              )}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/booking" onClick={() => trackEvent('cta_booking_after_lead', { placement: 'lead_form' })} className="ts-btn" style={{ background: '#fff', color: '#0B5FFF', fontWeight: 600 }}>
                {tr('Réserver un appel de 30 min', 'Book a 30-min call')}
              </Link>
              <Link to="/cas-client/application-metier-industrie-aeronautique" className="ts-btn" style={{ background: 'rgba(255,255,255,0.15)', color: '#fff', border: '1px solid rgba(255,255,255,0.4)' }}>
                {tr('Voir une étude de cas', 'See a case study')}
              </Link>
            </div>
          </div>
        ) : (
          <>
            {/* Header: badge + progress */}
            <div className="flex items-center justify-between gap-3 mb-3">
              <div
                className="inline-flex items-center gap-2"
                style={{
                  padding: '5px 12px', borderRadius: 999,
                  background: 'rgba(255,255,255,0.18)', border: '1px solid rgba(255,255,255,0.3)',
                  color: 'white', fontSize: 11, fontWeight: 500, letterSpacing: '0.06em', textTransform: 'uppercase',
                }}
              >
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#fff' }} />
                {tr('Sans engagement · 24h', 'No commitment · 24h')}
              </div>
              <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: 12, fontWeight: 600 }}>
                {tr('Étape', 'Step')} {step + 1}/{TOTAL_STEPS}
              </span>
            </div>
            <div style={{ height: 6, borderRadius: 999, background: 'rgba(255,255,255,0.22)', marginBottom: 24 }}>
              <div
                style={{
                  height: '100%', width: `${progress}%`, borderRadius: 999, background: 'white',
                  transition: 'width 0.45s cubic-bezier(0.4,0,0.2,1)',
                }}
              />
            </div>

            {/* Animated step */}
            <div
              key={step}
              className={`animate-in fade-in duration-300 ${dir === 'fwd' ? 'slide-in-from-right-6' : 'slide-in-from-left-6'}`}
              style={{ minHeight: 232 }}
            >
              {/* STEP 0 — Email + Nom */}
              {step === 0 && (
                <div>
                  <h2 className="text-white mb-1.5" style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.15 }}>
                    {tr('Parlez-nous de votre projet idéal', 'Tell us about your ideal project')}
                  </h2>
                  <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 15, marginBottom: 22 }}>
                    {tr('2 minutes. Aucune prise de tête.', '2 minutes. No hassle.')}
                  </p>
                  <div className="flex flex-col gap-3">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => { setEmail(e.target.value); setEmailError(undefined); }}
                      onKeyDown={(e) => { if (e.key === 'Enter') handleEmailNext(); }}
                      placeholder={tr('votre@email.fr', 'your@email.com')}
                      autoFocus
                      style={glassInput(!!emailError)}
                      className="placeholder:text-white/50 focus:border-white/70 transition-colors"
                    />
                    {emailError && <p style={{ color: '#ffd6d6', fontSize: 12 }}>{emailError}</p>}
                    <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 12, lineHeight: 1.5 }}>
                      {tr(
                        'Votre e-mail est enregistré dès cette étape pour que nous puissions vous répondre, même si vous ne terminez pas le formulaire. Il sert uniquement à traiter votre demande. ',
                        'Your email is saved from this step so we can reply even if you do not finish the form. It is used only to handle your request. ',
                      )}
                      <Link to="/politique-de-confidentialite" className="underline">{tr('Politique de confidentialité', 'Privacy policy')}</Link>
                    </p>
                  </div>
                </div>
              )}

              {/* STEP 1 — Solution type */}
              {step === 1 && (
                <div>
                  <StepHeading
                    title={tr('Quel type de solution vous intéresse ?', 'What kind of solution are you after?')}
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {SOLUTIONS.map((opt) => (
                      <OptionCard
                        key={opt.id}
                        icon={opt.icon}
                        label={tr(opt.fr, opt.en)}
                        selected={solution === opt.id}
                        onClick={() => selectSolution(opt.id)}
                      />
                    ))}
                  </div>
                  {solution === 'autre' && (
                    <input
                      type="text"
                      value={solutionAutre}
                      onChange={(e) => setSolutionAutre(e.target.value)}
                      onKeyDown={(e) => { if (e.key === 'Enter') goNext(); }}
                      placeholder={tr('Décrivez en quelques mots…', 'Describe in a few words…')}
                      autoFocus
                      style={{ ...glassInput(false), marginTop: 10 }}
                      className="placeholder:text-white/50 focus:border-white/70 transition-colors animate-in fade-in slide-in-from-top-2 duration-200"
                    />
                  )}
                </div>
              )}

              {/* STEP 2 — Budget */}
              {step === 2 && (
                <div>
                  <StepHeading
                    title={tr('Quel budget envisagez-vous ?', 'What budget are you considering?')}
                    subtitle={tr('Une estimation suffit — on ajuste ensemble.', 'A ballpark is fine — we refine together.')}
                  />
                  <div className="text-center mb-5">
                    <span className="ts-serif" style={{ color: 'white', fontSize: 'clamp(2.2rem, 7vw, 3.2rem)', fontWeight: 400, lineHeight: 1 }}>
                      {formatBudget(budget)}
                    </span>
                  </div>
                  <SliderPrimitive.Root
                    className="relative flex w-full touch-none select-none items-center py-3"
                    min={BUDGET_MIN}
                    max={BUDGET_MAX}
                    step={500}
                    value={[budget]}
                    onValueChange={([v]) => setBudget(v)}
                    aria-label={tr('Budget approximatif', 'Approximate budget')}
                  >
                    <SliderPrimitive.Track
                      className="relative h-2.5 w-full grow overflow-hidden rounded-full"
                      style={{ background: 'rgba(255,255,255,0.25)' }}
                    >
                      <SliderPrimitive.Range className="absolute h-full rounded-full" style={{ background: 'white' }} />
                    </SliderPrimitive.Track>
                    <SliderPrimitive.Thumb
                      className="block h-6 w-6 rounded-full bg-white cursor-grab active:cursor-grabbing transition-transform hover:scale-110 focus-visible:outline-none"
                      style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.28)' }}
                    />
                  </SliderPrimitive.Root>
                  <div className="flex justify-between" style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12, fontWeight: 600 }}>
                    <span>5 000 €</span>
                    <span>20 000 €</span>
                  </div>
                </div>
              )}

              {/* STEP 3 — Timeline */}
              {step === 3 && (
                <div>
                  <StepHeading title={tr('Pour quand ?', "What's your timeline?")} />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {TIMELINES.map((opt) => (
                      <OptionCard
                        key={opt.id}
                        icon={opt.icon}
                        label={tr(opt.fr, opt.en)}
                        selected={timeline === opt.id}
                        onClick={() => selectTimeline(opt.id)}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 4 — Défi principal */}
              {step === 4 && (
                <div>
                  <StepHeading
                    title={tr('Quel est votre défi principal ?', "What's your main challenge?")}
                    subtitle={tr('Optionnel, mais ça nous aide à mieux préparer notre réponse.', 'Optional, but it helps us prepare a better answer.')}
                  />
                  <div className="relative">
                    <textarea
                      value={defi}
                      onChange={(e) => setDefi(e.target.value.slice(0, DEFI_MAX))}
                      placeholder={tr(
                        "Ex : « notre intranet actuel fait perdre 1h par employé/jour, besoin d'une UX moderne »",
                        'Ex: "our current intranet wastes 1h per employee/day, we need a modern UX"',
                      )}
                      rows={4}
                      autoFocus
                      style={{ ...glassInput(false), resize: 'none', lineHeight: 1.5 }}
                      className="placeholder:text-white/50 focus:border-white/70 transition-colors"
                    />
                    <span style={{ position: 'absolute', bottom: 10, right: 12, color: 'rgba(255,255,255,0.6)', fontSize: 11 }}>
                      {defi.length}/{DEFI_MAX}
                    </span>
                  </div>
                  <label className="block mt-4 text-sm" style={{ color: 'rgba(255,255,255,0.85)' }}>
                    {tr('Comment nous avez-vous connus ? (optionnel)', 'How did you hear about us? (optional)')}
                    <select
                      value={connuPar}
                      onChange={(e) => setConnuPar(e.target.value)}
                      style={{ ...glassInput(false), marginTop: 6 }}
                    >
                      <option value="">{tr('Choisir…', 'Choose…')}</option>
                      <option value="Google">Google</option>
                      <option value="ChatGPT / IA">{tr('ChatGPT / une IA', 'ChatGPT / an AI')}</option>
                      <option value="Recommandation">{tr('Recommandation', 'Referral')}</option>
                      <option value="LinkedIn">LinkedIn</option>
                      <option value="Autre">{tr('Autre', 'Other')}</option>
                    </select>
                  </label>
                </div>
              )}
            </div>

            {/* Footer nav */}
            <div className="flex items-center gap-3 mt-6">
              {step > 0 && (
                <button
                  type="button"
                  onClick={goBack}
                  disabled={loading}
                  className="flex items-center justify-center transition-colors hover:bg-white/10"
                  style={{ width: 44, height: 44, borderRadius: 14, border: '1.5px solid rgba(255,255,255,0.35)', color: 'white', flexShrink: 0 }}
                  aria-label={tr('Précédent', 'Back')}
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
              )}

              {step === 0 && (
                <PrimaryButton onClick={handleEmailNext} label={tr('Continuer', 'Continue')} icon={ArrowRight} />
              )}
              {step === 1 && (
                <PrimaryButton
                  onClick={goNext}
                  disabled={!solution}
                  label={tr('Continuer', 'Continue')}
                  icon={ArrowRight}
                />
              )}
              {step === 2 && (
                <PrimaryButton onClick={goNext} label={tr('Continuer', 'Continue')} icon={ArrowRight} />
              )}
              {step === 3 && (
                <PrimaryButton
                  onClick={goNext}
                  disabled={!timeline}
                  label={tr('Continuer', 'Continue')}
                  icon={ArrowRight}
                />
              )}
              {step === 4 && (
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={loading}
                  className="ts-btn flex-1 justify-center"
                  style={{
                    background: 'linear-gradient(135deg, #16A34A 0%, #22C55E 100%)',
                    color: 'white', fontWeight: 700, boxShadow: '0 10px 24px -8px rgba(22,163,74,0.6)',
                  }}
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : (
                    <>
                      <PenLine className="w-4 h-4" />
                      {tr('Soumettre pour consultation', 'Submit for consultation')}
                    </>
                  )}
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

/* ---------- helpers & sub-components ---------- */

const glassInput = (hasError: boolean): React.CSSProperties => ({
  width: '100%',
  padding: '14px 16px',
  borderRadius: 14,
  border: hasError ? '1.5px solid #ff8a8a' : '1.5px solid rgba(255,255,255,0.35)',
  background: 'rgba(255,255,255,0.12)',
  color: 'white',
  fontSize: 15,
  outline: 'none',
  backdropFilter: 'blur(8px)',
});

const StepHeading = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div className="mb-4">
    <h2 className="text-white" style={{ fontSize: 'clamp(1.3rem, 2.6vw, 1.7rem)', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.2 }}>
      {title}
    </h2>
    {subtitle && <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: 14, marginTop: 6 }}>{subtitle}</p>}
  </div>
);

const OptionCard = ({
  icon: Icon, label, selected, onClick,
}: { icon: LucideIcon; label: string; selected: boolean; onClick: () => void }) => (
  <button
    type="button"
    onClick={onClick}
    className="group flex items-center gap-3 w-full text-left transition-all duration-150"
    style={{
      padding: '13px 14px',
      borderRadius: 16,
      background: selected ? 'rgba(255,255,255,0.96)' : 'rgba(255,255,255,0.12)',
      border: selected ? '1.5px solid #ffffff' : '1.5px solid rgba(255,255,255,0.3)',
      color: selected ? '#0B5FFF' : '#ffffff',
      backdropFilter: 'blur(8px)',
      transform: selected ? 'translateY(-1px)' : 'none',
      boxShadow: selected ? '0 12px 26px -10px rgba(0,0,0,0.35)' : 'none',
    }}
  >
    <span
      className="flex items-center justify-center flex-shrink-0"
      style={{ width: 38, height: 38, borderRadius: 12, background: selected ? 'rgba(11,95,255,0.1)' : 'rgba(255,255,255,0.16)' }}
    >
      <Icon className="w-5 h-5" />
    </span>
    <span style={{ fontSize: 14.5, fontWeight: 600, lineHeight: 1.2 }}>{label}</span>
    <ArrowRight className="w-4 h-4 ml-auto flex-shrink-0 opacity-0 group-hover:opacity-50 transition-opacity" />
  </button>
);

const PrimaryButton = ({
  onClick, label, icon: Icon, disabled,
}: { onClick: () => void; label: string; icon: LucideIcon; disabled?: boolean }) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    className="ts-btn flex-1 justify-center disabled:opacity-50 disabled:cursor-not-allowed"
    style={{ background: 'white', color: '#0B5FFF', fontWeight: 600 }}
  >
    {label}
    <Icon className="w-3.5 h-3.5" />
  </button>
);

export default LeadForm;
