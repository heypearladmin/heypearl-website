# 05 — Technical Architecture (REVISED)

*Status: DRAFT design hypothesis. Revised 2026-12-08 after the owner's architecture correction. Nothing here invents an API, integration or credential.*

## 0. Independence principle (binding)

HeyPearl Lead Revival is a **HeyPearl-owned service with its own independent architecture**.

- **Todd's Grokbot is a separate, client-specific system** built for Todd's real estate business. It is **not** a HeyPearl-owned or shared platform. This design does **not** use, depend on, modify, connect to, or draw data/credentials/workflows from it, and does **not** use Todd's account, CRM, contacts or workflows as a foundation. (I have not inspected any of Todd's systems for this work.)
- **HeyPearl does not currently have a Grokbot deployment** that this product can assume. A dedicated HeyPearl Grokbot is, at most, a **future option requiring a separate development decision and Misti's approval** (listed in `10_Open_Decisions.md`). It is not part of the v1 design.
- **Each customer's data and sender identity live in a customer-specific, isolated workspace.** No customer's data mixes with another's, with HeyPearl's marketing contacts, or with any other client's system.

## 1. Status key (applied to every integration)

| Code | Meaning |
|---|---|
| **A** | Already implemented **and verified** |
| **B** | Available but **requires configuration** (no new code) |
| **C** | **Requires new development** |
| **D** | Requires a **separate account, subscription, credential, or approval** |

An item can carry several codes (e.g., **C + D**). "Verified" means *I confirmed it in code or documentation*; I have **not** run production integrations or seen production credentials, so no GHL call is verified as *working in production*.

## 2. What the existing GHL integration (`/api/lead-magnet`) actually is

Inspected line-by-line. It is a **single-purpose lead-capture endpoint** for a gated PDF download.

**What it does today [VERIFIED in code]:**
1. Validates one submission (first name, email, optional phone) with honeypot + timing checks.
2. `POST https://services.leadconnectorhq.com/contacts/upsert` — **one contact per request**, with fixed tags (`heypearl`, `pdf-lead-magnet`, `pdf-<slug>`) and a `source` string. Auth: `Authorization: Bearer <GHL_API_KEY>`, header `Version: 2021-07-28`, `locationId` from `GHL_LOCATION_ID`.
3. Fire-and-forget `POST /contacts/{id}/notes` (failure is logged and ignored).
4. Optional fire-and-forget `POST /contacts/{id}/workflow/{GHL_LEAD_MAGNET_WORKFLOW_ID}` (failure logged and ignored).
5. Fail-closed behavior: if env vars are missing → 503; if upsert fails → 502 and no download is revealed.

**Reusable [pattern, not capability]:** the auth/header convention, the upsert request shape (`source` + `tags`), the "GHL is source of truth, fail closed" design, the add-note and trigger-workflow calls for a *single known contact*, and the honeypot/timing helpers in `src/lib/antiSpam.ts`.

**What it does NOT do (all require new work — do not assume otherwise):**

| Capability needed for Lead Revival | In lead-magnet? | Status |
|---|---|---|
| Bulk contact import / batch processing / pagination / rate-limit handling / retries / queues | No — one contact per HTTP request | **C** (or **B** via GHL's own CSV import UI — *believed available; verify*) |
| Per-customer GHL workspaces (it uses one location via one env var, HeyPearl's own) | No | **B/C + D** (agency plan/sub-account rights — unverified) |
| Custom fields, consent evidence storage, DNC/suppression concepts | No (fixed tags only; no consent capture) | **C** |
| Sending SMS/email | No | **B + D** (GHL messaging config, phone/email setup, SMS registration) |
| Receiving inbound replies (webhooks) | No | **B + C** (configure GHL webhook, build receiver) — *event/signing details unverified* |
| Conversations API (read/write messages) | No | **C + scope verification** |
| AI/LLM calls (classification, drafting, summarizing) | No — no LLM code in any HeyPearl repo I searched | **C + D** |
| Opportunities/pipeline stage changes | No | **B** (pipeline config) + **C** (API automation) |
| Calendar/appointment booking | No (a Calendly link exists in `site.ts` — link only) | **B** (GHL calendar) / **C** (API) — *Calendly link itself: **A*** |
| Reporting | No | **B** (GHL reports) + **C** (custom dashboard) |
| Observability, idempotency, PII-safe logging | No (existing routes log some fields in fallbacks — don't copy) | **C** |

**Operational caveat:** I have not verified that `GHL_API_KEY`/`GHL_LOCATION_ID` are set in Vercel, that the token has the needed scopes, or that the endpoint works in production. **A** here means "code exists and is well-formed," not "proven live."

## 3. Master integration register

| # | Technology / integration | Role in Lead Revival | Status | What's needed |
|---|---|---|---|---|
| 1 | Vercel + Next.js site (hosting, API routes) | Landing page, form endpoints, possibly orchestration | **A** (hosting, site) · **C** (new routes) | New routes for audit/triage |
| 2 | `/lead-revival` page + form | Lead capture for strategy calls | **A** (built, tested) · **C** (route to GHL; currently emails only) | See `08` |
| 3 | Resend email | Internal notification of form submissions | **A** in code · **B/D** (`RESEND_API_KEY` set in prod — *unverified*) | Confirm key/domain |
| 4 | GHL contact upsert/tag/note/workflow-trigger (single contact) | Capture strategy-call leads into HeyPearl CRM | **A** (code in `lead-magnet`) · **B** (env vars — unverified) | Copy pattern into a new route |
| 5 | GHL — customer-specific sub-accounts | Isolated workspace per customer | **D** (agency plan rights, per-customer billing — *unverified*) + **B** | Confirm plan, sub-account/snapshot capabilities |
| 6 | GHL — workflow/snapshot templates | Reusable campaign build | **B** (built in GHL UI; whether snapshots cover our needs *unverified*) | Build and test in PoC |
| 7 | GHL — SMS/email sending | Outreach delivery | **B + D** | Phone number/sender, A2P 10DLC registration per sender, email domain auth (SPF/DKIM/DMARC) |
| 8 | GHL — inbound reply webhooks → orchestrator | Reply triage | **B + C** | Configure webhook, build/secure receiver; confirm payload & signature support |
| 9 | GHL — Conversations API | Read thread/context, send approved replies | **C** | Scope verification; build client |
| 10 | GHL — Opportunities/pipelines/tags/custom fields | Qualification stages, handoff | **B** (UI config) + **C** (automation) | Define pipeline; custom fields |
| 11 | GHL — Calendars / appointments | Scheduling | **B** (configure) · Calendly link **A** | Decide GHL calendar vs agent's own link; verify booking events |
| 12 | LLM provider API (vendor undecided) | Reply triage, drafting, summaries | **C + D** | Account, API key, data-use terms/retention, cost controls |
| 13 | Orchestration service | Webhook handling, STOP checks, LLM calls, writes back to GHL | **C** | Build; host on existing Vercel or separate |
| 14 | Suppression + consent ledger (database) | Never-contact source of truth | **C** (+ **D** if a new database/service) | Choose store (Supabase is used by the *portal* repo — reuse is a decision, not an assumption) |
| 15 | DNC scrubbing | Phone eligibility check | **D** (provider/subscription/registration) + **C** | Select a compliant provider; **[LEGAL]** |
| 16 | Human review queue | Sensitive/low-confidence replies | **B** (GHL tasks/pipeline stage) → **C** (custom UI later) | Define SLAs |
| 17 | Reporting/dashboard | Campaign visibility | **B** (GHL reporting) + **C** (custom, in portal later) | Define event schema |
| 18 | Anti-spam helpers (honeypot/timing) | Public forms | **A** | Reuse |
| 19 | **Todd's Grokbot** | **None. Out of bounds.** Separate client system. | **Not a dependency; not accessible; not used** | — |
| 20 | **HeyPearl-owned Grokbot (hypothetical)** | Possible future technology option | **C + D, and requires Misti's approval as a separate development decision** | Not in v1 |

## 4. Architecture diagram (independent HeyPearl build)

```mermaid
flowchart TD
    subgraph CUST["Customer (isolated workspace per customer)"]
        CRM[(Customer's CRM export / CSV)]
        AG[Customer's agent / ISA]
    end

    subgraph HP["HeyPearl-owned platform (hypothesis)"]
        IMP["Secure import + validation (C)"]
        AUD["Audit & eligibility engine — rules first (C)"]
        SUP[("Suppression + consent ledger (C, D?)")]
        DNC["DNC scrub provider (D)"]
        GHL["GoHighLevel — customer-specific sub-account (B + D)<br/>contacts · tags · pipeline · workflows · conversations · calendar"]
        ORCH["Orchestration service (C)<br/>Next.js API routes or separate service"]
        LLM["LLM provider API (C + D)"]
        REV["Human review queue (B → C)"]
        REP["Reporting (B + C)"]
    end

    SMS["SMS via GHL — A2P 10DLC registered sender (B + D)"]
    EML["Email via GHL — authenticated domain (B + D)"]

    CRM -- CSV or scoped access --> IMP --> AUD
    DNC --> AUD
    SUP <--> AUD
    AUD -- eligible contacts + tags + reason codes --> GHL
    GHL -- approved templates, ramped schedule --> SMS
    GHL -- approved templates, ramped schedule --> EML
    SMS -- inbound replies, delivery status --> GHL
    EML -- replies, bounces --> GHL
    GHL -- inbound-message webhook (B + C) --> ORCH
    ORCH -- 1. deterministic STOP check --> SUP
    ORCH -- 2. minimal context --> LLM
    LLM -- label, confidence, summary, suggested reply --> ORCH
    ORCH -- low confidence or sensitive --> REV
    REV -- approved action --> GHL
    ORCH -- qualified lead + summary --> GHL
    GHL -- notification + calendar link --> AG
    AG -- outcomes --> GHL
    GHL --> REP
    ORCH --> REP
```

*Not shown, by design: Todd's Grokbot (separate client system) and any HeyPearl Grokbot (future decision).*

## 5. Component specifications

Fail-safe principle everywhere: **when anything is uncertain or down, stop sending and alert a human. Never fail open.**

### 5.1 GoHighLevel (HeyPearl-owned account, one isolated sub-account per customer) — status **B + D**, partly **C**
- **Responsibility:** system of record for the customer's contacts, tags, pipeline, conversations, calendar; executes send workflows.
- **Receives:** eligible contacts + reason-code tags from the audit; approved templates; schedules; classification results.
- **Does:** upserts/tags/notes/workflow-trigger (**A pattern**, single contact); everything else per the register.
- **Returns:** delivery status, inbound messages (webhook), appointment events.
- **Communicates:** REST with a per-sub-account private-integration token; webhooks to orchestration. Third-party guides say tokens are location-scoped and v2 is current ([official scopes](https://marketplace.gohighlevel.com/docs/Authorization/Scopes/index.html) — *details unverified; confirm in PoC*).
- **On failure:** orchestrator queues, retries with backoff, pauses campaign after N failures, alerts Ops. Never blind-retry sends (duplicate risk).
- **Verify in PoC:** sub-account creation/rights, snapshot reuse, webhook payloads/signing, send APIs vs workflow-only sending, rate limits, whether workflows can be created via API (treat workflows as manually built templates).

### 5.2 Secure import + audit/eligibility engine — **C**
- **Responsibility:** validate, de-dupe, compute dormancy/segments, apply suppression + DNC results, assign channel eligibility with reason codes.
- **Receives:** customer export; customer opt-out/DNC lists; HeyPearl suppression ledger; DNC scrub results.
- **Does:** deterministic rules first; optional LLM only for fuzzy free-text with confidence.
- **Returns:** eligibility matrix, audit report, suppressed list.
- **On failure:** unknown consent → ineligible; bad file → rejected whole with error report.
- **Pilot shortcut [RECOMMENDATION]:** the first pilot may run the audit as a **supervised script/notebook plus GHL's CSV import**, not a built product, to avoid building before demand is proven.

### 5.3 Suppression + consent ledger — **C** (storage choice may add **D**)
- Single source of truth for "do not contact"; stores consent *evidence references*. Checked **at send time**. If unreachable → **all sends halt**.
- Must be per-customer isolated plus a HeyPearl-wide opt-out layer. Pilot interim: GHL's DND/tags + a controlled spreadsheet maintained under SOP — *weaker; acceptable only for a supervised pilot with small volumes*.

### 5.4 Orchestration service — **C**
- **Receives:** GHL inbound-message events. **Does:** deterministic opt-out check → minimal-context LLM call → threshold routing → write results to GHL → event log. **Returns:** updated contact/tags/note; events.
- **Failure:** idempotent by message id; dead-letter queue; unprocessed messages remain visible to humans; backlog alert.
- **Pilot shortcut:** start with **no LLM in the send path** — GHL workflows send approved messages; humans read replies; add LLM triage in PoC step 2 as *suggest-only*.

### 5.5 LLM provider — **C + D**
- Vendor undecided (no LLM integration exists today). **Receives** minimum necessary text/context (no full CRM record; redact phone/email). **Returns** strict JSON (`label`, `confidence`, `summary`, `suggested_reply?`, `flags`). Code validates against an allow-list; model output never triggers actions by itself.
- **Needs approval (D):** account, key, data-use/retention/no-training terms, spend cap.
- **Failure:** timeout/invalid JSON → `unclear` → human.

### 5.6 SMS / email delivery via GHL — **B + D**
- SMS requires a registered sender (A2P 10DLC). Registration has been done at least once for HeyPearl's own forms (**evidence: code comments only**); **per-customer sender registration is unverified** and may be required (lead time: unknown). Email requires an authenticated sending domain.
- Failure: carrier filtering/spike in errors → pause SMS segment, email-only fallback, alert Ops.

### 5.7 Human review queue — **B → C**; Reporting — **B + C**
- Start in GHL (tasks/pipeline stage + saved views). Reporting starts as GHL reports + a manually QA'd weekly export; a portal dashboard is a later **C**. Missing data is labeled "incomplete," never silently estimated.

### 5.8 Grokbot
- **Todd's Grokbot:** out of bounds, as above.
- **HeyPearl Grokbot:** if Misti later wants one, treat it as **its own project** with its own scope, accounts (**D**), build (**C**), legal review (especially anything that discovers or enriches contacts) and approval. Lead Revival v1 works without it.

## 6. Data handling & security requirements
- Customer data processed only under signed terms; least-privilege; prefer customer-side CSV export to standing credentials.
- Real customer data **never** in dev/test/demo; synthetic fixtures only.
- Encrypt in transit/at rest; MFA; access logging; per-customer isolation; no cross-customer or cross-client (including Todd's) data paths.
- Redact PII from logs; retention and deletion terms (**open decision**); secrets in Vercel env vars per environment; token rotation.
- Incident response in `07`.

## 7. Build-vs-configure recommendation
**Phase 2 PoC uses HeyPearl's own GHL test sub-account with *synthetic contacts only*** (**B + D**), built from GHL workflows + a **thin orchestration endpoint** (**C**). Prove, in order: (1) CSV import + tagging; (2) approved-template send to internal test numbers/addresses; (3) inbound webhook receipt; (4) STOP handling; (5) suggest-only LLM triage; (6) handoff + calendar. Anything that fails verification is replaced by a manual SOP step for the pilot rather than assumed.

## 8. Failure-mode summary

| Failure | Detection | Automatic response | Human action |
|---|---|---|---|
| GHL API down | non-2xx/timeouts | pause sends, queue | Ops notified |
| Webhook missed | reconciliation compares GHL inbound vs processed | reprocess | Ops review |
| LLM down/garbage | timeout/invalid JSON | label `unclear` → review | Reviewer handles |
| Ledger unreachable | health check | **halt all sends** | Tech fixes |
| STOP not processed | QA audit/complaint | — | Incident procedure (`07`) |
| Carrier blocks SMS | delivery errors spike | pause SMS | Ops investigates; email only |
| Reviewer backlog | queue age | auto-pause campaign | Ops staffs |
