// Centralised Formspree submission helper.
// Every email-capture form on the site posts here so leads land in a single
// Formspree inbox (and are forwarded to the team by email).
// Form: https://formspree.io/f/xbglwajn
// (remplace l'ancien formulaire xaqgojlq — les leads historiques y restent.)
import { getAttribution } from '@/lib/attribution';

export const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xbglwajn';

interface FormspreeError {
  field?: string;
  message: string;
  code?: string;
}

/**
 * Submit data to Formspree via its AJAX (JSON) endpoint.
 * Resolves on success, throws with a readable message on failure.
 *
 * Special fields understood by Formspree: `email` (used as reply-to),
 * `_subject` (email subject), `_gotcha` (spam honeypot).
 *
 * L'attribution (page d'origine, UTM, referrer…) est jointe automatiquement :
 * les champs passés explicitement par l'appelant restent prioritaires.
 */
export async function submitToFormspree(data: Record<string, string>): Promise<void> {
  const res = await fetch(FORMSPREE_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({ ...getAttribution(), ...data }),
  });

  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { errors?: FormspreeError[] } | null;
    const message = body?.errors?.map((e) => e.message).join(', ');
    throw new Error(message || `Formspree request failed (${res.status})`);
  }
}
