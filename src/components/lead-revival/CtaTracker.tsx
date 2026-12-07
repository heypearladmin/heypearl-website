'use client';

import { useEffect } from 'react';
import { trackEvent } from '@/lib/track';
import { site } from '@/lib/site';

/**
 * Delegated click tracking for the page's main calls to action. Identifies a
 * CTA by its destination (not its text) so no markup changes are needed.
 * Sends only a generic label and page section, never personal data.
 */
const TARGETS: Record<string, string> = {
  '#strategy-call': 'form_anchor',
  '#how-it-works': 'see_how_it_works',
  [site.strategyCallUrl]: 'calendar_booking',
};

export function CtaTracker() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const a = (e.target as Element | null)?.closest?.('a[href]');
      if (!a) return;
      const label = TARGETS[a.getAttribute('href') ?? ''];
      if (!label) return;
      const section = a.closest('section')?.id || (a.closest('[class*="sticky"]') ? 'subnav' : 'page');
      trackEvent('lead_revival_cta_click', { cta: label, section });
    }
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
  return null;
}
