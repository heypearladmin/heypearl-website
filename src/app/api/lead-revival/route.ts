import { NextResponse, type NextRequest } from 'next/server';
import { Resend } from 'resend';
import { site } from '@/lib/site';
import { isHoneypotTripped, checkSubmissionTiming } from '@/lib/antiSpam';

/**
 * POST /api/lead-revival
 *
 * Strategy-call request from the /lead-revival landing page. Same delivery
 * mechanism as /api/contact (Resend email).
 *
 * Required env (Vercel → Project → Settings → Environment Variables):
 *   - RESEND_API_KEY      required for delivery
 *   - CONTACT_TO_EMAIL    optional; defaults to site.contact.email
 *   - CONTACT_FROM_EMAIL  optional; defaults to "Hey Pearl Agency LLC <noreply@heypearl.io>"
 *
 * Without RESEND_API_KEY: in development the payload is logged and success is
 * returned so the UI can be tested; in production the route returns 503 so a
 * lead is never silently dropped.
 */

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const FIELDS = ['fullName', 'email', 'phone', 'company', 'databaseSize', 'crm', 'challenge'] as const;
type Field = (typeof FIELDS)[number];

const MAX_LEN = 2000;

function str(v: unknown): string {
  return typeof v === 'string' ? v.trim() : '';
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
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

  const consentTransactional = body.consentTransactional === true;
  const consentMarketing = body.consentMarketing === true;
  const submittedAt = new Date().toISOString();
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown';
  const userAgent = req.headers.get('user-agent') ?? 'unknown';

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    if (process.env.NODE_ENV !== 'production') {
      console.warn('[lead-revival] RESEND_API_KEY not set — dev mode, payload NOT emailed.', { company: d.company, databaseSize: d.databaseSize });
      return NextResponse.json({ ok: true });
    }
    console.error('[lead-revival] RESEND_API_KEY not set in production — submission could not be delivered.');
    return NextResponse.json(
      { ok: false, error: `We couldn’t submit the form right now. Please call ${site.contact.phoneDisplay} or email ${site.contact.email}.` },
      { status: 503 },
    );
  }

  const to = process.env.CONTACT_TO_EMAIL ?? site.contact.email;
  const from = process.env.CONTACT_FROM_EMAIL ?? 'Hey Pearl Agency LLC <noreply@heypearl.io>';

  const rows: [string, string][] = [
    ['Name', d.fullName],
    ['Email', d.email],
    ['Phone', d.phone],
    ['Brokerage / company', d.company],
    ['Database size', d.databaseSize],
    ['Current CRM', d.crm],
  ];

  const text = [
    'New Lead Revival strategy-call request',
    '',
    ...rows.map(([k, val]) => `${k}: ${val}`),
    '',
    'Biggest follow-up challenge:',
    d.challenge,
    '',
    '— meta —',
    `Consent (Transactional SMS): ${consentTransactional ? 'YES' : 'NO'}`,
    `Consent (Marketing SMS): ${consentMarketing ? 'YES' : 'NO'}`,
    `Submitted: ${submittedAt}`,
    `IP: ${ip}`,
    `User-Agent: ${userAgent}`,
  ].join('\n');

  const html = `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;color:#0A1224;line-height:1.5;">
      <h2 style="margin:0 0 16px;">New Lead Revival strategy-call request</h2>
      <table cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
        ${rows.map(([k, val]) => `<tr><td style="padding:4px 14px 4px 0;color:#64748B;">${escapeHtml(k)}</td><td><strong>${escapeHtml(val)}</strong></td></tr>`).join('')}
      </table>
      <h3 style="margin:24px 0 8px;">Biggest follow-up challenge</h3>
      <p style="white-space:pre-wrap;margin:0;">${escapeHtml(d.challenge)}</p>
      <hr style="margin:24px 0;border:none;border-top:1px solid #E7E3DD;" />
      <p style="font-size:12px;color:#64748B;margin:0;">
        Consent (Transactional SMS): <strong>${consentTransactional ? 'YES' : 'NO'}</strong><br/>
        Consent (Marketing SMS): <strong>${consentMarketing ? 'YES' : 'NO'}</strong><br/>
        Submitted: ${escapeHtml(submittedAt)}<br/>IP: ${escapeHtml(ip)}<br/>User-Agent: ${escapeHtml(userAgent)}
      </p>
    </div>`;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: d.email,
      subject: `Lead Revival request — ${d.fullName} (${d.company})`,
      text,
      html,
    });
    if (error) {
      console.error('[lead-revival] Resend error:', error);
      return NextResponse.json({ ok: false, error: 'We could not deliver your request right now. Please email us directly.' }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[lead-revival] Unexpected error:', err);
    return NextResponse.json({ ok: false, error: 'We could not deliver your request right now. Please email us directly.' }, { status: 502 });
  }
}
