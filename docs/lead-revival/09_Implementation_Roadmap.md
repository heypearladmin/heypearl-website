# 09 — Implementation Roadmap

*Status: DRAFT. Durations are [ASSUMPTION]. Revised 2026-12-08 for the independence principle: this is a HeyPearl-owned build; Todd's Grokbot and any Todd systems/data are out of scope and untouched; a HeyPearl Grokbot is a separate future decision.*

Status codes: **A** implemented+verified · **B** configuration · **C** new development · **D** separate account/credential/approval.
Roles: **Misti** (product owner/approver) · **Product Lead** · **Tech Lead** (HeyPearl developer) · **Ops Lead** · **Reviewer** (independent QA) · **Counsel** (external attorney).

Ground rules for every phase: no production changes or deploys without Misti's approval; no real customer databases in dev/test; no changes to existing customer workflows; every integration labeled A–D before work starts.

---

## Phase 1 — Product definition & approval (≈2 weeks)

| | |
|---|---|
| **Deliverables** | Misti decisions on `10` (delivery model, scope of v1, pricing hypotheses to test, claims); counsel engaged with a written question list; landing-page copy PR (soften claims, remove implied-performance numbers); confirmation of GHL account capabilities (sub-accounts, snapshots, messaging); decision on Grokbot boundary (documented: Todd's = out of scope; HeyPearl Grokbot = not v1) |
| **Dependencies** | Misti availability; counsel retained **(D)**; GHL admin access for HeyPearl's account; Dec 7 meeting notes (not accessible to me — Misti/team to supply) |
| **Responsible** | Misti (decisions) · Product Lead (docs, discovery) · Tech Lead (GHL capability check) |
| **Acceptance criteria** | `10` has a decision or an owner+date for every blocking item · counsel question list sent · GHL capability checklist answered with evidence · v1 scope signed off in writing · discovery: ≥5 agent conversations completed and summarized (to validate ICP/pain, since market demand is currently **[ASSUMPTION]**) |
| **Risks** | Decisions stall · counsel unavailable · GHL plan lacks needed features (→ re-scope platform) · discovery contradicts the premise (→ pivot or narrow to "audit only") |

## Phase 2 — Technical proof of concept (≈3–4 weeks)

| | |
|---|---|
| **Deliverables** | HeyPearl test GHL sub-account with **synthetic contacts only**; verified, documented answers (with screenshots/logs) for each PoC step: ① CSV import + tagging **(B)** ② approved-template send to internal test numbers/emails **(B + D: sender setup, registration)** ③ inbound reply webhook received by a minimal receiver **(B + C)** ④ STOP/opt-out handling end to end **(B + C)** ⑤ suggest-only LLM triage on a synthetic reply set **(C + D: LLM account, key, terms)** ⑥ handoff notification + calendar flow **(B)** ⑦ event log → weekly report **(B + C)**; PoC findings memo: what works / what's manual; updated `05` register |
| **Dependencies** | Phase 1 approvals; GHL test sub-account; SMS sender registration lead time (unknown — start immediately, **D**); LLM vendor choice and spend cap **(D)**; synthetic dataset and ~200-reply labeled test set |
| **Responsible** | Tech Lead (build) · Reviewer (verify claims independently) · Product Lead (test data) |
| **Acceptance criteria** | Each PoC step has pass/fail evidence · opt-out recall 100% on the keyword test set · STOP processed in <1 min in test · no step relies on an assumed capability (failures become documented manual SOP steps) · security checklist (`05` §6) satisfied · zero real personal data used |
| **Risks** | GHL API lacks needed endpoints/webhooks/signing · SMS registration delays · LLM mislabels edge cases · scope creep into a full product — keep to the six steps |

## Phase 3 — Internal testing (≈2–3 weeks)

| | |
|---|---|
| **Deliverables** | Operational SOP exercised end to end by HeyPearl staff on *HeyPearl-owned test data* (or Misti's own explicitly authorized, consent-verified contacts, if she chooses to be client zero — Misti's decision); QA checklists run; incident drill (simulated mis-send and STOP failure); time-tracking of every step to validate labor assumptions in `02`; classification accuracy report; counsel-reviewed templates and consent/eligibility policy **[LEGAL]**; demo/audit-report template (Illustrative-labeled) for sales |
| **Dependencies** | Phase 2 pass; counsel feedback; staff for Ops Lead + Reviewer roles |
| **Responsible** | Ops Lead · Reviewer · Counsel · Tech Lead |
| **Acceptance criteria** | All QA checklist items pass twice · drill completed within target response times · measured hours per stage recorded and pricing model re-run · counsel sign-off on policy and templates · written go/no-go from Misti |
| **Risks** | Hidden manual effort makes margins unattractive · compliance policy narrower than hoped (small eligible set) · staff capacity |

## Phase 4 — Pilot customer (≈6–8 weeks, 1–2 customers)

| | |
|---|---|
| **Deliverables** | Signed pilot agreement (scope, data terms, no-guarantee language, pilot pricing — **Misti-approved**); isolated customer sub-account; completed audit report (actual counts) and Gate 1–3 approvals; ramped launch per `07`; weekly QA and reports; mid-pilot and final review; case notes (with customer permission only) |
| **Dependencies** | Phase 3 go decision; a customer who has a named responder, a CRM export, documented lead sources and consent evidence; SMS registration for that customer's sender **(D)**; GHL sub-account capacity **(B/D)** |
| **Responsible** | Ops Lead (delivery) · Reviewer (QA) · Tech Lead (support) · Misti (relationship, approvals) · Counsel (advisory) |
| **Acceptance criteria** | Zero sends to suppressed/ineligible contacts · all opt-outs processed within policy · weekly reports delivered with Actual/Estimate/Illustrative labels · customer-reported satisfaction with process (not outcomes) · hours-per-week within a tolerance set in Phase 3 · lessons documented. *Success is **not** defined as a number of appointments.* |
| **Risks** | Few replies (honest outcome — report it) · customer data quality · complaint/regulatory event (pause per `07`) · customer expectations drift to guarantees · responder too slow |

## Phase 5 — Commercial launch (≈4–6 weeks after pilot review)

| | |
|---|---|
| **Deliverables** | Approved packages and pricing (from pilot data); contracts, data-processing terms, privacy-policy update; final website updates (offer, reporting preview, differentiators, internal links, conversion tracking, GHL lead capture, OG image); sales kit (`03`); onboarding automation (intake form, checklists); decision on productization (self-serve tier B) vs. staying Hybrid; decision on a HeyPearl Grokbot **only if** a separate project is approved |
| **Dependencies** | Phase 4 acceptance; counsel sign-off on contracts/claims; Misti approvals; capacity plan for Ops/Reviewer |
| **Responsible** | Misti · Product Lead · Ops Lead · Tech Lead · Counsel |
| **Acceptance criteria** | Claims register approved · pricing approved · SOP updated with pilot learnings · capacity for first N customers confirmed (N set by Misti) · launch checklist signed · rollback/pause plan documented |
| **Risks** | Over-promising in marketing · support load · regulatory changes (re-verify rules before launch — they have changed recently) · margin erosion from labor |

## Cross-phase dependency map

```
Phase 1 decisions ──► Phase 2 PoC ──► Phase 3 internal test ──► Phase 4 pilot ──► Phase 5 launch
        │                  │                   │
   counsel engaged   SMS registration     counsel sign-off
   (start now)       lead time (start now) on policy/templates
```

## Items with long lead times — start in Phase 1
Counsel engagement · SMS sender registration (per sender; time unknown) · GHL capability confirmation · LLM vendor terms review · DNC provider selection.
