import { afterEach, beforeEach, describe, expect, test } from 'bun:test';

// Faux sessionStorage/window minimal pour tester attribution + envoi Formspree.
const store: Record<string, string> = {};
const g = globalThis as any;
g.window = {
  sessionStorage: {
    getItem: (k: string) => (k in store ? store[k] : null),
    setItem: (k: string, v: string) => { store[k] = v; },
  },
  location: { pathname: '/expertise/react-native/lyon', search: '?utm_source=linkedin&utm_campaign=t1' },
};
g.document = { referrer: 'https://www.google.com/' };

const { FORMSPREE_ENDPOINT, submitToFormspree } = await import('../src/lib/formspree');
const { trackPageView, getAttribution, getOriginPath } = await import('../src/lib/attribution');
const { readLeadPrefill, buildContactHref, contextToFormFields } = await import('../src/lib/leadContext');

let calls: { url: string; init: any }[] = [];
const realFetch = globalThis.fetch;
beforeEach(() => {
  for (const k of Object.keys(store)) delete store[k];
  calls = [];
  (globalThis as any).fetch = async (url: string, init: any) => {
    calls.push({ url, init });
    return { ok: true, json: async () => ({ ok: true }) };
  };
});
afterEach(() => { (globalThis as any).fetch = realFetch; });

describe('Formspree', () => {
  test("l'endpoint est bien le nouveau formulaire xbglwajn", () => {
    expect(FORMSPREE_ENDPOINT).toBe('https://formspree.io/f/xbglwajn');
  });

  test("l'ancien endpoint n'est plus utilisé", async () => {
    await submitToFormspree({ email: 'a@b.fr' });
    expect(calls).toHaveLength(1);
    expect(calls[0].url).toBe('https://formspree.io/f/xbglwajn');
    expect(calls[0].url).not.toContain('xaqgojlq');
    expect(calls[0].init.method).toBe('POST');
    expect(calls[0].init.headers.Accept).toBe('application/json');
  });

  test("le lead est attribué à la dernière page de contenu, pas à /contact", async () => {
    trackPageView('/expertise/react-native/lyon');
    trackPageView('/cout/crm-b2b-sur-mesure/logistique-transport/pme');
    trackPageView('/contact');
    expect(getOriginPath()).toBe('/cout/crm-b2b-sur-mesure/logistique-transport/pme');
    await submitToFormspree({ email: 'a@b.fr', source: getOriginPath() });
    const body = JSON.parse(calls[0].init.body);
    expect(body.page_url).toBe('https://trinitystudio.fr/cout/crm-b2b-sur-mesure/logistique-transport/pme');
    expect(body.source).toBe('/cout/crm-b2b-sur-mesure/logistique-transport/pme');
    expect(body.utm_source).toBe('linkedin');
    expect(body.referrer).toBe('https://www.google.com/');
    expect(body.pages_viewed).toBe('3');
  });

  test('les champs passés par le formulaire restent prioritaires', async () => {
    trackPageView('/solutions/intranet-entreprise');
    await submitToFormspree({ email: 'a@b.fr', page_url: 'forcé' });
    expect(JSON.parse(calls[0].init.body).page_url).toBe('forcé');
  });

  test("une erreur Formspree remonte avec un message lisible", async () => {
    (globalThis as any).fetch = async () => ({ ok: false, status: 422, json: async () => ({ errors: [{ message: 'email invalide' }] }) });
    await expect(submitToFormspree({ email: 'x' })).rejects.toThrow('email invalide');
  });
});

describe('Contexte de lead', () => {
  test('préremplissage depuis ?sol=&budget=', () => {
    const p = readLeadPrefill('?sol=crm-b2b-sur-mesure&budget=32000&ind=sante-cliniques&city=lyon&fam=cout');
    expect(p.solutionOption).toBe('crm');
    expect(p.budget).toBe(32000);
    expect(contextToFormFields(p.context)).toEqual({
      page_solution: 'crm-b2b-sur-mesure', page_secteur: 'sante-cliniques', page_ville: 'lyon', page_famille: 'cout',
    });
  });
  test('budget borné et lien de contact contextualisé', () => {
    expect(readLeadPrefill('?budget=999999').budget).toBe(50000);
    expect(buildContactHref({ solution: 'plateforme-rh', budget: 40000, city: 'nantes' })).toBe('/contact?sol=plateforme-rh&budget=40000&city=nantes');
    expect(buildContactHref({})).toBe('/contact');
  });
});
