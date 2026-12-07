import { NextResponse, type NextRequest } from 'next/server';
import { Resend } from 'resend';
import { site } from '@/lib/site';
import { isHoneypotTripped, checkSubmissionTiming } from '@/lib/antiSpam';

/**
 * POST /api/lead-revival
 *
 * Strategy-call request from the /lead-revival landing page. This captures
 * HeyPearl's OWN sales lead. It is not the Lead Revival delivery system and
 * touches no customer database.
 *
 * Delivery (both are attempted; the request succeeds if at least one works):
 *   1. GoHighLevel — upsert contact (source + tags), add a note with the form
 *      details, optionally trigger a workflow. Same pattern as /api/lead-magnet.
 *   2. Email via Resend — internal notification.
 *
 * Env (Vercel → Project → Settings → Environment Variables):
 *   - GHL_API_KEY, GHL_LOCATION_ID    enable the GHL capture
 *   - GHL_LEAD_REVIVAL_WORKFLOW_ID    optional; workflow to trigger on submit
 *   - RESEND_API_KEY                  enables the email notification
 *   - CONTACT_TO_EMAIL / CONTACT_FROM_EMAIL   optional overrides
 *
 * If neither GHL nor Resend is configured: dev mode logs and returns success so
 * the UI can be tested; production returns 503 so a lead is never silently lost.
 */

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const GHL_API_BASE = 'https://services.leadconnectorhq.com';
const GHL_API_VERSION = '2021-07-28';

const FIELDS = ['fullName', 'email', 'phone', 'company', 'databaseSize', 'crm', 'challenge'] as const;
type Field = (typeof FIELDS)[number];
type Lead = Record<Field, string> & { consentTransactional: boolean; consentMarketing: boolean; submittedAt: string };

const MAX_LEN = 2000;

function str(v: unknown): string {
  return typeof v === 'string' ? v.trim() : '';
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

/** Upserts the contact in GHL. Returns true only if the contact was created/updated. */
async function sendToGhl(lead: Lead, apiKey: string, locationId: string): Promise<boolean> {
  const headers = {
    Authorization: `Bearer ${apiKey}`,
    Version: GHL_API_VERSION,
    'Content-Type': 'application/json',
  };

  const [firstName, ...rest] = lead.fullName.split(/\s+/);
  const lastName = rest.join(' ');

  // Tags record only what the visitor actually checked — never inferred consent.
  const tags = ['heypearl', 'lead-revival', 'strategy-call-request'];
  if (lead.consentTransactional) tags.push('sms-consent-transactional');
  if (lead.consentMarketing) tags.push('sms-consent-marketing');

  try {
    const res = await fetch(`${GHL_API_BASE}/contacts/upsert`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        locationId,
        firstName,
        ...(lastName ? { lastName } : {}),
        email: lead.email,
        phone: lead.phone,
        companyName: lead.company,
        source: 'Website — Lead Revival strategy call',
        tags,
      }),
    });
    const data = (await res.json().catch(() => null)) as { contact?: { id?: string } } | null;
    const contactId = data?.contact?.id;
    if (!res.ok || !contactId) {
      // Status only — never log the payload (contains personal data).
      console.error('[lead-revival] GHL contact upsert failed:', res.status);
      return false;
    }

    // Best-effort enrichment: failures are logged (status only) and ignored.
    const note = [
      'Lead Revival strategy-call request',
      `Brokerage/company: ${lead.company}`,
      `Database size: ${lead.databaseSize}`,
      `Current CRM: ${lead.crm}`,
      `Biggest follow-up challenge: ${lead.challenge}`,
      `SMS consent (transactional): ${lead.consentTransactional ? 'checked' : 'not checked'}`,
      `SMS consent (marketing): ${lead.consentMarketing ? 'checked' : 'not checked'}`,
      `Submitted: ${lead.submittedAt}`,
    ].join('\n');

    fetch(`${GHL_API_BASE}/contacts/${contactId}/notes`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ body: note }),
    })
      .then((r) => { if (!r.ok) console.error('[lead-revival] GHL note failed:', r.status); })
      .catch(() => console.error('[lead-revival] GHL note request failed.'));

    const workflowId = process.env.GHL_LEAD_REVIVAL_WORKFLOW_ID;
    if (workflowId) {
      fetch(`${GHL_API_BASE}/contacts/${contactId}/workflow/${workflowId}`, { method: 'POST', headers })
        .then((r) => { if (!r.ok) console.error('[lead-revival] GHL workflow trigger failed:', r.status); })
        .catch(() => console.error('[lead-revival] GHL workflow request failed.'));
    }
    return true;
  } catch {
    console.error('[lead-revival] GHL request failed.');
    return false;
  }
}

/** Sends the internal notification email. Returns true if Resend accepted it. */
async function sendEmail(lead: Lead, meta: { ip: string; userAgent: string }, apiKey: string): Promise<boolean> {
  const to = process.env.CONTACT_TO_EMAIL ?? site.contact.email;
  const from = process.env.CONTACT_FROM_EMAIL ?? 'Hey Pearl Agency LLC <noreply@heypearl.io>';

  const rows: [string, string][] = [
    ['Name', lead.fullName],
    ['Email', lead.email],
    ['Phone', lead.phone],
    ['Brokerage / company', lead.company],
    ['Database size', lead.databaseSize],
    ['Current CRM', lead.crm],
  ];

  const text = [
    'New Lead Revival strategy-call request',
    '',
    ...rows.map(([k, val]) => `${k}: ${val}`),
    '',
    'Biggest follow-up challenge:',
    lead.challenge,
    '',
    '— meta —',
    `Consent (Transactional SMS): ${lead.consentTransactional ? 'YES' : 'NO'}`,
    `Consent (Marketing SMS): ${lead.consentMarketing ? 'YES' : 'NO'}`,
    `Submitted: ${lead.submittedAt}`,
    `IP: ${meta.ip}`,
    `User-Agent: ${meta.userAgent}`,
  ].join('\n');

  const html = `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;color:#0A1224;line-height:1.5;">
      <h2 style="margin:0 0 16px;">New Lead Revival strategy-call request</h2>
      <table cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
        ${rows.map(([k, val]) => `<tr><td style="padding:4px 14px 4px 0;color:#64748B;">${escapeHtml(k)}</td><td><strong>${escapeHtml(val)}</strong></td></tr>`).join('')}
      </table>
      <h3 style="margin:24px 0 8px;">Biggest follow-up challenge</h3>
      <p style="white-space:pre-wrap;margin:0;">${escapeHtml(lead.challenge)}</p>
      <hr style="margin:24px 0;border:none;border-top:1px solid #E7E3DD;" />
      <p style="font-size:12px;color:#64748B;margin:0;">
        Consent (Transactional SMS): <strong>${lead.consentTransactional ? 'YES' : 'NO'}</strong><br/>
        Consent (Marketing SMS): <strong>${lead.consentMarketing ? 'YES' : 'NO'}</strong><br/>
        Submitted: ${escapeHtml(lead.submittedAt)}<br/>IP: ${escapeHtml(meta.ip)}<br/>User-Agent: ${escapeHtml(meta.userAgent)}
      </p>
    </div>`;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: lead.email,
      subject: `Lead Revival request — ${lead.fullName} (${lead.company})`,
      text,
      html,
    });
    if (error) {
      console.error('[lead-revival] Resend error:', error);
      return false;
    }
    return true;
  } catch {
    console.error('[lead-revival] Resend request failed.');
    return false;
  }
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON payload.' }, { status: 400 });
  }

  // Spam gates — return the normal success shape so bots learn nothing.
  if (isHoneypotTripped(body.website)) {
    console.warn('[lead-revival] Blocked spam — honeypot filled.');
    return NextResponse.json({ ok: true });
  }
  const timing = checkSubmissionTiming(body.formLoadedAt);
  if (!timing.ok) {
    console.warn(`[lead-revival] Blocked spam — timing check failed (${timing.reason}).`);
    return NextResponse.json({ ok: true });
  }

  const d = {} as Record<Field, string>;
  for (const f of FIELDS) d[f] = str(body[f]).slice(0, MAX_LEN);

  if (FIELDS.some((f) => !d[f])) {
    return NextResponse.json({ ok: false, error: 'Please complete all required fields.' }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) {
    return NextResponse.json({ ok: false, error: 'Please provide a valid email address.' }, { status: 400 });
  }

  const lead: Lead = {
    ...d,
    consentTransactional: body.consentTransactional === true,
    consentMarketing: body.consentMarketing === true,
    submittedAt: new Date().toISOString(),
  };
  const meta = {
    ip: req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown',
    userAgent: req.headers.get('user-agent') ?? 'unknown',
  };

  const ghlKey = process.env.GHL_API_KEY;
  const ghlLocation = process.env.GHL_LOCATION_ID;
  const resendKey = process.env.RESEND_API_KEY;
  const ghlConfigured = Boolean(ghlKey && ghlLocation);

  if (!ghlConfigured && !resendKey) {
    if (process.env.NODE_ENV !== 'production') {
      console.warn('[lead-revival] Neither GHL nor Resend configured — dev mode, lead NOT delivered anywhere.');
      return NextResponse.json({ ok: true });
    }
    console.error('[lead-revival] Neither GHL nor Resend configured in production — submission could not be delivered.');
    return NextResponse.json(
      { ok: false, error: `We couldn’t submit the form right now. Please call ${site.contact.phoneDisplay} or email ${site.contact.email}.` },
      { status: 503 },
    );
  }

  const [ghlOk, emailOk] = await Promise.all([
    ghlConfigured ? sendToGhl(lead, ghlKey as string, ghlLocation as string) : Promise.resolve(false),
    resendKey ? sendEmail(lead, meta, resendKey) : Promise.resolve(false),
  ]);

  if (ghlOk || emailOk) {
    if (ghlConfigured && !ghlOk) console.error('[lead-revival] Delivered by email only — GHL capture failed; add the contact manually.');
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json(
    { ok: false, error: `We couldn’t submit your request right now. Please call ${site.contact.phoneDisplay} or email ${site.contact.email}.` },
    { status: 502 },
  );
}
