import { useEffect, useState, FormEvent } from 'react';
import { Loader2, RefreshCw, Lock } from 'lucide-react';

interface Lead {
  id: string;
  nom: string;
  entreprise: string;
  email: string;
  telephone: string | null;
  source: string | null;
  created_at: string;
}

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string;
const ANON_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string;
const STORAGE_KEY = 'trinity-admin-pwd';

const Admin = () => {
  const [password, setPassword] = useState('');
  const [authed, setAuthed] = useState(false);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchLeads = async (pwd: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${SUPABASE_URL}/functions/v1/admin-leads`, {
        headers: {
          'x-admin-password': pwd,
          'Authorization': `Bearer ${ANON_KEY}`,
          'apikey': ANON_KEY,
        },
      });
      if (res.status === 401) {
        setError('Mot de passe incorrect');
        sessionStorage.removeItem(STORAGE_KEY);
        setAuthed(false);
        return;
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setLeads(data.leads ?? []);
      setAuthed(true);
      sessionStorage.setItem(STORAGE_KEY, pwd);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (saved) {
      setPassword(saved);
      fetchLeads(saved);
    }
    document.title = 'Admin · Trinity Studio';
    const meta = document.querySelector('meta[name="robots"]');
    if (meta) meta.setAttribute('content', 'noindex, nofollow');
    else {
      const m = document.createElement('meta');
      m.name = 'robots';
      m.content = 'noindex, nofollow';
      document.head.appendChild(m);
    }
  }, []);

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    fetchLeads(password);
  };

  if (!authed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
        <form onSubmit={handleLogin} className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
          <div className="flex items-center gap-3 mb-6">
            <Lock className="w-6 h-6 text-trinity-blue" />
            <h1 className="text-2xl font-bold text-slate-900">Admin Trinity Studio</h1>
          </div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Mot de passe</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoFocus
            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:border-trinity-blue mb-4"
          />
          {error && <p className="text-red-600 text-sm mb-4">{error}</p>}
          <button
            type="submit"
            disabled={loading || !password}
            className="w-full bg-trinity-blue text-white font-semibold py-3 rounded-xl hover:bg-trinity-blue/90 disabled:opacity-60 inline-flex items-center justify-center gap-2"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            Se connecter
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Leads</h1>
            <p className="text-slate-600 text-sm mt-1">{leads.length} lead{leads.length > 1 ? 's' : ''} (500 derniers max)</p>
          </div>
          <button
            onClick={() => fetchLeads(password)}
            disabled={loading}
            className="inline-flex items-center gap-2 bg-white border border-slate-300 px-4 py-2 rounded-xl hover:bg-slate-100 disabled:opacity-60"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
            Actualiser
          </button>
        </div>

        {error && <p className="text-red-600 mb-4">{error}</p>}

        <div className="bg-white rounded-2xl shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-100 text-slate-700">
                <tr>
                  <th className="text-left px-4 py-3 font-semibold">Date</th>
                  <th className="text-left px-4 py-3 font-semibold">Email</th>
                  <th className="text-left px-4 py-3 font-semibold">Nom</th>
                  <th className="text-left px-4 py-3 font-semibold">Entreprise</th>
                  <th className="text-left px-4 py-3 font-semibold">Téléphone</th>
                  <th className="text-left px-4 py-3 font-semibold">Source</th>
                </tr>
              </thead>
              <tbody>
                {leads.length === 0 && !loading && (
                  <tr><td colSpan={6} className="text-center text-slate-500 py-8">Aucun lead pour le moment</td></tr>
                )}
                {leads.map((l) => (
                  <tr key={l.id} className="border-t border-slate-100 hover:bg-slate-50">
                    <td className="px-4 py-3 text-slate-600 whitespace-nowrap">
                      {new Date(l.created_at).toLocaleString('fr-FR')}
                    </td>
                    <td className="px-4 py-3">
                      <a href={`mailto:${l.email}`} className="text-trinity-blue hover:underline">{l.email}</a>
                    </td>
                    <td className="px-4 py-3">{l.nom}</td>
                    <td className="px-4 py-3">{l.entreprise}</td>
                    <td className="px-4 py-3">
                      {l.telephone ? (
                        <a href={`tel:${l.telephone}`} className="text-trinity-blue hover:underline">{l.telephone}</a>
                      ) : '—'}
                    </td>
                    <td className="px-4 py-3 text-slate-600 text-xs">{l.source ?? '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
