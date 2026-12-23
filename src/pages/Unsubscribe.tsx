import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Loader2, CheckCircle, XCircle } from 'lucide-react';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string;

type State = 'validating' | 'ready' | 'submitting' | 'success' | 'already' | 'error';

const Unsubscribe = () => {
  const [params] = useSearchParams();
  const token = params.get('token') || '';
  const [state, setState] = useState<State>('validating');
  const [email, setEmail] = useState<string | null>(null);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (!token) {
      setState('error');
      setError('Token manquant.');
      return;
    }
    (async () => {
      try {
        const r = await fetch(
          `${SUPABASE_URL}/functions/v1/handle-email-unsubscribe?token=${encodeURIComponent(token)}`,
          { headers: { apikey: SUPABASE_ANON_KEY } }
        );
        const data = await r.json();
        if (!r.ok) {
          setState('error');
          setError(data?.error || 'Token invalide.');
          return;
        }
        if (data?.alreadyUnsubscribed) {
          setEmail(data?.email ?? null);
          setState('already');
        } else {
          setEmail(data?.email ?? null);
          setState('ready');
        }
      } catch (e) {
        setState('error');
        setError((e as Error).message);
      }
    })();
  }, [token]);

  const handleConfirm = async () => {
    setState('submitting');
    try {
      const r = await fetch(`${SUPABASE_URL}/functions/v1/handle-email-unsubscribe`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: SUPABASE_ANON_KEY },
        body: JSON.stringify({ token }),
      });
      const data = await r.json();
      if (!r.ok) {
        setState('error');
        setError(data?.error || 'Erreur.');
        return;
      }
      setState('success');
    } catch (e) {
      setState('error');
      setError((e as Error).message);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center px-4 py-24">
        <div className="bg-card border border-border rounded-3xl shadow-lg p-8 sm:p-12 max-w-md w-full text-center">
          {state === 'validating' && (
            <>
              <Loader2 className="w-10 h-10 animate-spin text-primary mx-auto mb-4" />
              <p className="text-muted-foreground">Validation du lien…</p>
            </>
          )}
          {state === 'ready' && (
            <>
              <h1 className="text-2xl font-bold text-foreground mb-3">Se désabonner</h1>
              <p className="text-muted-foreground mb-6">
                Confirmez le désabonnement{email ? ` de ${email}` : ''} des emails Trinity Studio.
              </p>
              <Button onClick={handleConfirm} size="lg" className="w-full">
                Confirmer le désabonnement
              </Button>
            </>
          )}
          {state === 'submitting' && (
            <>
              <Loader2 className="w-10 h-10 animate-spin text-primary mx-auto mb-4" />
              <p className="text-muted-foreground">Désabonnement…</p>
            </>
          )}
          {state === 'success' && (
            <>
              <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <h1 className="text-2xl font-bold text-foreground mb-2">Désabonnement confirmé</h1>
              <p className="text-muted-foreground">
                {email ? `${email} ne recevra plus d'emails de notre part.` : 'Vous ne recevrez plus d\'emails de notre part.'}
              </p>
            </>
          )}
          {state === 'already' && (
            <>
              <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <h1 className="text-2xl font-bold text-foreground mb-2">Déjà désabonné</h1>
              <p className="text-muted-foreground">
                {email ? `${email} est déjà désabonné.` : 'Vous êtes déjà désabonné.'}
              </p>
            </>
          )}
          {state === 'error' && (
            <>
              <XCircle className="w-12 h-12 text-destructive mx-auto mb-4" />
              <h1 className="text-2xl font-bold text-foreground mb-2">Lien invalide</h1>
              <p className="text-muted-foreground">{error}</p>
            </>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Unsubscribe;
