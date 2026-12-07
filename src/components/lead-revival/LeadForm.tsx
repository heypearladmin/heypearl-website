'use client';

import { useRef, useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ConsentBlock } from '@/components/forms/ConsentBlock';
import { databaseSizes, crmSuggestions } from '@/lib/lead-revival';
import { site } from '@/lib/site';
import { trackLead } from '@/lib/track';

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  databaseSize: string;
  crm: string;
  challenge: string;
  consentTransactional: boolean;
  consentMarketing: boolean;
  /** Honeypot — real visitors never see or fill this in. */
  website: string;
};

const initial: FormState = {
  fullName: '',
  email: '',
  phone: '',
  company: '',
  databaseSize: '',
  crm: '',
  challenge: '',
  consentTransactional: false,
  consentMarketing: false,
  website: '',
};

type Status = { type: 'idle' } | { type: 'submitting' } | { type: 'success' } | { type: 'error'; message: string };

const inputCls =
  'w-full rounded-xl border border-navy/20 bg-white px-4 py-3 text-navy placeholder:text-secondary focus:border-navy/50 focus:outline-none focus:ring-2 focus:ring-orange/40 transition-colors';
const labelCls = 'mb-2 block text-xs font-semibold uppercase tracking-wider text-body';

/**
 * Lead Revival strategy-call request form. Posts to /api/lead-revival, which
 * delivers by email via Resend (same mechanism as /api/contact). Delivery
 * requires RESEND_API_KEY to be configured in the deployment environment.
 */
export function LeadForm() {
  const [v, setV] = useState<FormState>(initial);
  const [status, setStatus] = useState<Status>({ type: 'idle' });
  const loadedAt = useRef(Date.now());
  const submitting = status.type === 'submitting';

  function set<K extends keyof FormState>(k: K, val: FormState[K]) {
    setV((p) => ({ ...p, [k]: val }));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus({ type: 'submitting' });
    try {
      const res = await fetch('/api/lead-revival', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...v, formLoadedAt: loadedAt.current }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
      trackLead('lead_revival_form');
      setStatus({ type: 'success' });
      setV(initial);
    } catch (err) {
      setStatus({ type: 'error', message: err instanceof Error ? err.message : 'Something went wrong. Please try again.' });
    }
  }

  if (status.type === 'success') {
    return (
      <div className="rounded-3xl bg-white p-8 text-center shadow-lift sm:p-10" role="status">
        <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-50 text-green-500">
          <Check aria-hidden="true" />
        </span>
        <h3 className="mt-5 font-display text-2xl text-navy">Request received.</h3>
        <p className="mx-auto mt-3 max-w-md leading-relaxed text-body">
          Thanks &mdash; the HeyPearl team will review your details and follow up to schedule your Lead Revival strategy call.
        </p>
      </div>
    );
  }

  return (
    <form method="post" onSubmit={onSubmit} aria-labelledby="lr-form-heading" className="rounded-3xl bg-white p-6 shadow-lift sm:p-9">
      <h3 id="lr-form-heading" className="font-display text-2xl text-navy">
        Request your strategy call
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-body">
        Tell us about your database. No obligation &mdash; we&rsquo;ll tell you honestly whether Lead Revival is a fit.
      </p>

      <div style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }} aria-hidden="true">
        <label htmlFor="lr-website">Website</label>
        <input id="lr-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={v.website} onChange={(e) => set('website', e.target.value)} />
      </div>

      <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="lr-name" className={labelCls}>Full name <span className="text-orange-600">*</span></label>
          <input id="lr-name" name="fullName" required autoComplete="name" className={inputCls} value={v.fullName} onChange={(e) => set('fullName', e.target.value)} />
        </div>
        <div>
          <label htmlFor="lr-email" className={labelCls}>Email address <span className="text-orange-600">*</span></label>
          <input id="lr-email" name="email" type="email" required autoComplete="email" inputMode="email" className={inputCls} value={v.email} onChange={(e) => set('email', e.target.value)} />
        </div>
        <div>
          <label htmlFor="lr-phone" className={labelCls}>Phone number <span className="text-orange-600">*</span></label>
          <input id="lr-phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" placeholder="(555) 123-4567" className={inputCls} value={v.phone} onChange={(e) => set('phone', e.target.value)} />
        </div>
        <div>
          <label htmlFor="lr-company" className={labelCls}>Brokerage or company <span className="text-orange-600">*</span></label>
          <input id="lr-company" name="company" required autoComplete="organization" className={inputCls} value={v.company} onChange={(e) => set('company', e.target.value)} />
        </div>
        <div>
          <label htmlFor="lr-size" className={labelCls}>Approximate database size <span className="text-orange-600">*</span></label>
          <select id="lr-size" name="databaseSize" required className={inputCls} value={v.databaseSize} onChange={(e) => set('databaseSize', e.target.value)}>
            <option value="" disabled>Select a range</option>
            {databaseSizes.map((s) => (<option key={s} value={s}>{s}</option>))}
          </select>
        </div>
        <div>
          <label htmlFor="lr-crm" className={labelCls}>Current CRM platform <span className="text-orange-600">*</span></label>
          <input id="lr-crm" name="crm" required list="lr-crm-list" autoComplete="off" placeholder="Type or choose" className={inputCls} value={v.crm} onChange={(e) => set('crm', e.target.value)} />
          <datalist id="lr-crm-list">
            {crmSuggestions.map((c) => (<option key={c} value={c} />))}
          </datalist>
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="lr-challenge" className={labelCls}>Biggest lead follow-up challenge <span className="text-orange-600">*</span></label>
        <textarea id="lr-challenge" name="challenge" required rows={4} className={inputCls} placeholder="e.g. We have thousands of old leads and no consistent way to follow up." value={v.challenge} onChange={(e) => set('challenge', e.target.value)} />
      </div>

      <div className="mt-6">
        <ConsentBlock
          idPrefix="lr-consent"
          consentTransactional={v.consentTransactional}
          consentMarketing={v.consentMarketing}
          onChangeTransactional={(x) => set('consentTransactional', x)}
          onChangeMarketing={(x) => set('consentMarketing', x)}
        />
      </div>

      {status.type === 'error' && (
        <div role="alert" className="mt-5 rounded-xl border border-orange/40 bg-orange-50 px-4 py-3 text-sm text-orange-600">
          {status.message}
        </div>
      )}

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button type="submit" size="lg" withArrow disabled={submitting} className="w-full sm:w-auto">
          {submitting ? 'Sending…' : 'Request My Strategy Call'}
        </Button>
        <a
          href={site.strategyCallUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-center text-sm font-medium text-blue underline-offset-4 hover:underline sm:text-left"
        >
          or pick a time on the calendar
        </a>
      </div>

      <p className="mt-5 text-xs leading-relaxed text-secondary">
        By submitting you agree we may contact you about your request. Text consent above is optional and not required.
        See our{' '}
        <a href="/privacy-policy" className="underline underline-offset-2 hover:text-navy">Privacy Policy</a>{' | '}
        <a href="/terms-of-service" className="underline underline-offset-2 hover:text-navy">Terms and Conditions</a>.
      </p>
    </form>
  );
}
