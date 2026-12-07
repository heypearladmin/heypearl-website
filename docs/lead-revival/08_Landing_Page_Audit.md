# 08 — Landing Page Audit: `/lead-revival`

*Status: DRAFT. Reviewed the implementation as built (branch `feat/lead-revival-landing`, merged to `main` as `a1989bd`). **No code was changed as part of this audit.***
Integration status codes: **A** implemented+verified · **B** needs configuration · **C** needs new development · **D** needs separate account/subscription/credential/approval.

**State note [VERIFIED]:** the page is **live in production** (`heypearl.io/lead-revival`), deployed 2026-12-08 at the owner's explicit request, before this strategy work. Fixes below should ship as a reviewed PR with Misti's approval — not directly to `main`.

Files reviewed: `src/app/lead-revival/page.tsx`, `src/lib/lead-revival.ts` (all copy), `src/components/lead-revival/*`, `src/app/api/lead-revival/route.ts`, `src/app/sitemap.ts`.

---

## 1. Does the page communicate the product we're now defining?

**Mostly yes on the problem and promise; partially on the product and offer.**

| Strategy element (`01`–`04`) | On the page today? |
|---|---|
| "Your next client might already be in your database" | ✅ Hero, final CTA |
| Honest, no-guarantee tone; consent/suppression/human oversight | ✅ Responsible-outreach section, FAQ, footnotes |
| Compliance-first **audit** as the first step | ⚠️ Only inside Step 1/2 bullets; not positioned as *the entry offer* |
| What you get (deliverables, reporting) | ❌ Reporting not shown; no "what's included" |
| What we need from you (data, a named responder) | ❌ Absent |
| Difference vs. an ISA / vs. CRM automation | ❌ Absent (generic traditional-vs-revival only) |
| Engagement shape (audit → campaign → reporting) | ❌ Absent (prices must stay out until approved; the *shape* can be shown) |
| Honest expectations (eligible volume may be smaller; no guarantees) | ⚠️ Partial |

## 2. Section-by-section

| Section | Assessment | Action |
|---|---|---|
| **Sub-nav** | Works. Site header also has a "Book a Strategy Call" (Calendly) button — two similar CTAs, different destinations. | Keep; differentiate labels (e.g., "Request a Database Audit" vs "Book a Call") |
| **Hero** | Strong headline; CTAs above fold; mobile-verified. Dashboard mock is labeled "Illustrative," but its funnel (4,200 → 2,950 → 380 → 64 → 19) implies ~9% reactivation and ~0.5% appointment rates that readers may take as expectations. | Keep headline. Replace the funnel with non-numeric bars, or show **audit output** (eligible vs. suppressed by channel) — which matches the real first deliverable |
| **Problem** | Relatable, on-brief. "9,847 unworked · illustrative" is minor. | Keep. Add: many dormant contacts *cannot* be contacted without consent — sets up the audit |
| **Solution** (4 capabilities) | Matches the brief; reads as features; doesn't say AI *suggests* and humans *approve*. | Keep; add an "AI does / people do" strip |
| **How it works** | Good UX. "Opt-outs honored immediately" is a **claim about behavior not yet built or tested**. | Keep; soften to "Opt-out requests are processed promptly" until proven in the pilot |
| **Why HeyPearl** | Hedged on integrations (good). Generic; no proof. | Swap 2–3 items for real differentiators (`03` §F–G). Add proof only when real |
| **Value comparison** | Clear. Doesn't name ISA or CRM automation. | Add strip "vs. an ISA / vs. drip campaigns" |
| **Who it's for** | On-brief. | Keep; avoid implying a brokerage-wide program exists yet |
| **Responsible outreach** | Strong and differentiating. | Keep; **counsel review** of wording |
| **FAQ** | Honest; emitted as FAQPage JSON-LD. | Add "How long until I see replies?", "What will I need to provide?", "What does it cost?" (only with approved answer) |
| **Final CTA + form** | Clear; all 7 requested fields; honeypot/timing; optional SMS-consent block; Calendly alternative. | See §3 |

## 3. Lead capture form & conversion path

**Verified by testing:** validation, spam gates, error handling, no data in URL, honest 503 when email isn't configured, mobile usability.

1. **Destination mismatch (high priority).** The form emails via Resend (**A in code; `RESEND_API_KEY` in production unverified — B/D**). A strategy-call lead that is only an email never enters the CRM, isn't tagged, and can't be reported on.
   **Recommendation:** add a GHL upsert to `/api/lead-revival` modeled on `/api/lead-magnet`. Reuse assessment: the request shape, headers, tags/source convention and fail-closed behavior are **reusable patterns (A)**; the new route itself is **C (small)**; it needs `GHL_API_KEY`/`GHL_LOCATION_ID` set for HeyPearl's marketing location (**B**, currently *unverified*) and a decision on whether it writes to that same location (**open decision**). Store database size/CRM/challenge as a note or custom fields (custom fields = **B** in GHL + **C**). Keep Resend as the internal notification. This is **not** the Lead Revival delivery system — it only captures *HeyPearl's own* sales leads.
2. **Consent language.** "By submitting you agree we may contact you about your request" + optional unchecked SMS boxes (same pattern as `ContactForm` — **A**). **[LEGAL]** review.
3. **Success copy promises "typically within one business day."** Confirm Misti's team can meet it, or soften.
4. **Friction:** 7 required fields + free text is heavy (the brief specified them). Plan an A/B test against a short form once there's traffic.
5. **Two booking paths** (form vs. Calendly link — Calendly URL is **A** as a link; scheduling behavior not verified by me). Track which converts.
6. **Analytics:** GA4 and Meta Pixel load site-wide (**A**, in `layout.tsx`), but the page fires **no conversion events**. Add form-submit and CTA-click events (**C**, small).
7. **Qualification:** consider optional "Do you have someone who will answer replies?" and "States you operate in" (ICP filters from `01`). Weigh against #4.

## 4. Claims review

| Claim on page | Risk | Recommendation |
|---|---|---|
| "Opt-outs honored" / "honored immediately" | Behavior not built | Soften until proven |
| "Human takeover for sensitive conversations" | Depends on staffing model | Keep only if Model C staffing is confirmed |
| "Consent-aware, suppression-aware and human-supervised" | A promise | Keep only if the audit/gate is actually delivered |
| Dashboard figures | Read as expectations | Replace per §2 |
| "Integrations … configurable and confirmed during implementation" | Appropriately hedged | Keep |
| "GoHighLevel" in the CRM input suggestions | Suggests familiarity, not integration | OK as an input hint; add no integration badges until verified per CRM |
| "we don't guarantee any number of appointments" | Good | Keep |
| (Absent) any mention of Grokbot | — | Keep it that way; no public reference to Grokbot |

## 5. SEO & metadata
- ✅ Unique title/description, canonical, OG/Twitter, Service + FAQPage JSON-LD, one H1, semantic sections, sitemap entry.
- ⚠️ **Orphan page:** nothing links to `/lead-revival`. Add contextual links from `/solutions/real-estate-agents`, `/teams`, `/brokerages` and a footer/solutions link — after Misti approves public positioning.
- ⚠️ OG image is the generic default; create a dedicated one.
- ⚠️ **Index decision:** if the page is for targeted/paid outreach only, add `noindex` and remove from sitemap.
- ℹ️ Site-wide CSP blocks the third-party `sa.searchatlas.com` call (console errors) — pre-existing, unrelated.

## 6. Mobile & accessibility (verified)
375px: no horizontal overflow, full-width CTAs, vertical timeline, usable form. Desktop (≥1024): horizontal process with keyboard tabs. Native `<details>` FAQ, labeled fields, `role=alert` errors, decorative visuals `aria-hidden`. **To check:** small orange text contrast on cream; screen-reader pass of the dashboard `figure`; sub-nav focus order at tablet widths.

## 7. Keep / Change / Add / Remove
**Keep:** headline and hero structure · five-scenario problem · interactive process · responsible-outreach · FAQ approach · design system usage · spam protection · mobile layout.
**Change:** form destination (GHL + email) · funnel mock → audit-focused or non-numeric · "honored immediately" wording · success-message SLA · CTA labels to feature the Database Audit · comparison strip naming ISA/CRM-automation differences.
**Add:** "what you get / what we need" · reporting preview (Illustrative) · engagement shape (prices only if approved) · ISA / CRM-automation differentiators · conversion events · internal links · dedicated OG image · expectation-setting line.
**Remove / avoid:** numeric funnels implying performance · unbuilt capability claims · SLA promises not yet staffed.

## 8. Suggested change order
1. Copy-only PR: soften claims; remove implied-performance numbers.
2. Analytics events.
3. GHL capture route (after env vars confirmed).
4. "What you get/need" + differentiator sections.
5. Internal links + OG image after approval.

---

## 9. Fix status (updated 2026-12-08, branch `fix/lead-revival-audit-fixes`, not merged or deployed)

| Audit item | Status |
|---|---|
| Soften "honored immediately" → "processed promptly" | ✅ Done |
| Remove implied-performance numbers (hero funnel, "9,847") | ✅ Done — hero now shows numberless pipeline stages + an audit view with arbitrary bars and a disclaimer |
| Remove "typically within one business day" | ✅ Done |
| "AI helps with / people still do" strip | ✅ Added |
| "What you get / what we need" + expectation-setting line | ✅ Added |
| ISA and drip-campaign differentiators | ✅ Added |
| FAQ: "What will I need to provide?", "How long until I see replies?" | ✅ Added (no timeline promised) |
| Consent caveat in Problem section | ✅ Added |
| Sub-nav CTA differentiated ("Request an Audit") | ✅ Done |
| Conversion events (GA4 `generate_lead` + CTA clicks, Meta `Lead`) | ✅ Added; verified firing in a browser test with stubbed globals |
| Form → GHL capture with email fallback | ✅ Code added; **success path unverified** (needs real `GHL_API_KEY` + `GHL_LOCATION_ID`; optional `GHL_LEAD_REVIVAL_WORKFLOW_ID`). Failure path verified with a fake token (GHL returned 401, route returned 502, no personal data logged) |
| FAQ "What does it cost?" | ⏸ Held — needs Misti-approved wording |
| Internal links, dedicated OG image, index/noindex decision | ⏸ Held — need Misti's approval of public positioning |
| Optional qualifying fields / short-form A/B test | ⏸ Held — weigh against form friction once there is traffic |
| Counsel review of consent wording | ⏸ Open **[LEGAL]** |
