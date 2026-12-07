/**
 * Safe wrappers around the site-wide GA4 (gtag) and Meta Pixel (fbq) globals
 * loaded in the root layout. No-ops if the scripts are blocked or not loaded.
 * Never pass personal data (names, emails, phone numbers) as event params.
 */

type Gtag = (command: 'event', name: string, params?: Record<string, unknown>) => void;
type Fbq = (command: 'track' | 'trackCustom', name: string, params?: Record<string, unknown>) => void;

declare global {
  interface Window {
    gtag?: Gtag;
    fbq?: Fbq;
  }
}

export function trackEvent(name: string, params?: Record<string, unknown>) {
  if (typeof window === 'undefined') return;
  try {
    window.gtag?.('event', name, params);
  } catch {
    /* analytics must never break the page */
  }
}

export function trackLead(source: string) {
  trackEvent('generate_lead', { source });
  if (typeof window === 'undefined') return;
  try {
    window.fbq?.('track', 'Lead', { content_name: source });
  } catch {
    /* ignore */
  }
}
