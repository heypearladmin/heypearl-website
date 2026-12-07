# 10 — Open Decisions (for Misti)

*Status: DRAFT. Revised 2026-12-08. Nothing below is decided. "Blocks" = the roadmap phase that cannot complete without it. Integration codes: **A** verified · **B** configuration · **C** new development · **D** separate account/subscription/credential/approval.*

## Decisions needed

| # | Decision | Options | My recommendation | Blocks |
|---|---|---|---|---|
| 1 | **Delivery model** | A managed · B self-serve · C hybrid | **C Hybrid**, managed pilot; B only after pilot data (`01` §9) | P1 |
| 2 | **v1 scope boundary** | Revival of the *customer's own database* only vs. including new-lead discovery | **Own database only.** New-lead discovery (e.g., viral-post engagement, public contact lookup) is a separate product with its own legal review | P1 |
| 3 | **Grokbot position** | (a) Not part of v1 · (b) Build a dedicated HeyPearl Grokbot later | **(a).** Todd's Grokbot is a separate client system — **no use, no access, no modification**. A HeyPearl Grokbot, if ever wanted, is a separate approved project (**C + D**) | P1 (confirm boundary) |
| 4 | **Pricing & packages** | Starter/Growth/Managed hypotheses in `02` | Test with 5–10 discovery conversations; approve only after Phase 3 hours data | P4–P5 |
| 5 | **Pilot customer & terms** | Misti as client zero · a friendly agent · both | Decide who; pilot discount/free; testimonial/case-study permissions | P3–P4 |
| 6 | **Channel policy** | Email-only at launch · email + SMS where consent verified · add human call tasks | **Email first; SMS only for Tier-1 consent** with registered sender (`07` §3); no automated calling | P2 |
| 7 | **Legal counsel** | Retain TCPA/real-estate marketing counsel | **Yes, now** — questions: consent standards for old leads, EBR windows, state rules, quiet hours, opt-out timing, contract terms, per-appointment fees, claims review **[LEGAL]** | P1 |
| 8 | **GHL structure** | Sub-account per customer · shared account with isolation by tags · another platform | **Sub-account per customer** if HeyPearl's plan allows (**B + D, unverified**); never use or touch any client's (including Todd's) account | P1–P2 |
| 9 | **SMS registration ownership** | HeyPearl brand sends on behalf of customers · each customer registers their own sender | Likely **customer's own sender identity** (carriers and TCPA favor accurate sender identity) — confirm with GHL/counsel (**D**) | P2 |
| 10 | **LLM vendor & data terms** | Vendor choice; zero-retention/no-training terms; spend cap | Choose after PoC comparison; require contractual no-training/limited retention (**C + D**) | P2 |
| 11 | **Suppression/consent store** | Reuse portal's Supabase · new database · GHL DND + tags for pilot only | Pilot: GHL DND + controlled sheet under SOP; **build a proper ledger before any scale** (**C**) | P2–P3 |
| 12 | **DNC scrub method** | Vendor/subscription · customer-provided scrub | Select a compliant provider (**D**); required before any phone-based channel | P3 |
| 13 | **Human review staffing** | Existing staff · new hire/contractor | Part-time Ops Lead + independent Reviewer per 2–3 customers; validate with time tracking | P3 |
| 14 | **Should staff send replies on a customer's behalf (Managed tier)?** | Yes with written authorization · No (suggest-only) | Suggest-only for pilot; consider authorization later with counsel | P4–P5 |
| 15 | **Performance/contingent fees** | Per-appointment or on-close fees | **Avoid** at launch — licensing/referral-fee questions **[LEGAL]** | P5 |
| 16 | **Data retention/deletion** | Delete imports N days after campaign end; keep suppression ledger | e.g., 30 days — confirm with counsel | P2 |
| 17 | **Landing-page changes & indexing** | Index (organic) · `noindex` (targeted) · soften claims now | Ship the copy-only soften/remove-numbers PR first; decide indexing after positioning is approved (`08`) | P1 |
| 18 | **Lead capture destination for the page's form** | Email only (today) · GHL + email | **GHL + email**, reusing the `lead-magnet` pattern (**A pattern, C small, B env vars unverified**) | P1 |
| 19 | **Claims approval process** | Misti approves a "claims register" | Yes; every public claim mapped to evidence or removed | P1 |
| 20 | **Success metrics for pilot** | Process/quality metrics vs. outcome metrics | Process and safety metrics (zero ineligible sends, opt-out timeliness, QA accuracy); report outcomes but don't define success by them | P3 |

## Facts I could not verify (please confirm or supply)
1. **Dec 7 meeting content** — I could not access it (no matching meeting in Claude Meetings); I worked from the project brief only.
2. **Whether `GHL_API_KEY`, `GHL_LOCATION_ID`, `RESEND_API_KEY` are set in Vercel** (and their scopes/validity).
3. **HeyPearl's GHL plan** — sub-account creation rights, snapshots, messaging features, API limits.
4. **SMS registration status** for HeyPearl's own sender and whether each customer sender needs separate registration.
5. **Whether HeyPearl wants any Grokbot in its own stack** (Todd's is excluded regardless).
6. **Misti's intended market states** (affects legal scope).
7. **Current rule details** — recent FCC changes are reported inconsistently across sources; counsel to confirm effective dates and requirements.

## Corrections log (2026-12-08)
- Removed all assumptions that Grokbot is an available HeyPearl technology or integration; documented Todd's Grokbot as a separate client system that this product does not use, access, depend on or modify.
- Reassessed `/api/lead-magnet`: it is a single-contact capture endpoint (upsert + note + optional workflow trigger). It is **not** evidence of bulk processing, messaging, AI, qualification or scheduling capability; those are separately classified in `05` §2–3.
- Added A/B/C/D classification for every integration in `05`, `09` and this document.
