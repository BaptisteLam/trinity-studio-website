/**
 * Envoi d'événements gtag (GA4). Sans effet si gtag n'est pas chargé (SSR,
 * bloqueur de pub…) : ne doit jamais casser l'interface.
 */
export function trackEvent(name: string, params: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined') return;
  try {
    if (typeof window.gtag === 'function') window.gtag('event', name, params);
    else if (Array.isArray(window.dataLayer)) window.dataLayer.push({ event: name, ...params });
  } catch {
    /* jamais bloquant */
  }
}

/** Action de conversion Google Ads « lead » (libellé créé dans le compte AW-17622509584). */
export const ADS_LEAD_CONVERSION = 'AW-17622509584/J4W4CKz19KcbEJDQiNNB';

/**
 * Conversion Google Ads d'un lead réellement envoyé (formulaire validé), avec valeur et
 * identifiant de transaction pour éviter les doublons. À appeler uniquement après succès.
 */
export function trackLeadConversion(o: { value?: number; id?: string } = {}): void {
  trackEvent('conversion', {
    send_to: ADS_LEAD_CONVERSION,
    ...(o.value ? { value: o.value, currency: 'EUR' } : {}),
    ...(o.id ? { transaction_id: o.id } : {}),
  });
}
