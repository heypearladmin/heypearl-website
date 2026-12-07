# 04 — Customer Journey (Purchase → Measurable Results)

*Status: DRAFT. Timelines are [ASSUMPTION]. Gates marked 🔒 must pass before the next stage; a failed gate pauses the project.*

Roles: **Customer** (agent/team lead) · **Ops** (HeyPearl onboarding/campaign operator) · **Tech** (HeyPearl implementer) · **Reviewer** (second HeyPearl person for QA) · **Counsel** (external attorney, advisory).

---

## Delivery readiness by stage (what exists vs. what must be built)
Codes: **A** verified · **B** configuration · **C** new development · **D** separate account/approval. *No stage below is automated end-to-end today; the pilot uses supervised/manual steps wherever a capability is not yet verified.*

| Stage | Capability | Status | Pilot approach |
|---|---|---|---|
| 1 Onboarding | Intake form, agreements | **C** (form) / **D** (counsel-reviewed contracts) | Manual docs + checklist |
| 2 Analysis | Import, dormancy/segmentation, suppression, eligibility | **C** (engine) · **D** (DNC scrub provider) | Supervised script + GHL CSV import (**B**) |
| 3 Configuration | Tags, pipeline, workflows, templates | **B** (GHL UI) · SMS sender registration **D** | Built by hand from a template sub-account |
| 4 Reactivation | Sending approved messages | **B + D** (GHL messaging, registered sender, authenticated email domain) | Small ramped sends via GHL workflows |
| 5 Qualification | Reply classification | **C + D** (LLM account) | Humans classify at first; LLM *suggest-only* after PoC |
| 6 Handoff | Notification + calendar | **B** (GHL) · Calendly link **A** | GHL notification to agent |
| 7 Reporting | Metrics | **B** (GHL reports) + **C** (dashboard) | Weekly manually QA'd report |

Everything runs in a **HeyPearl-owned, customer-specific workspace**. No step touches Todd's Grokbot, accounts, CRM, contacts or workflows.

---

## Compliance foundations (apply to every stage) — [LEGAL]
Research notes, not legal advice; confirm with counsel before launch.

- **TCPA:** marketing texts/calls using automated systems generally require appropriate prior consent (commonly "prior express written consent" for marketing). *Existing contact ≠ consent.*
- **Revocation:** FCC rules require honoring opt-outs promptly. Sources reviewed report the rules were revised in late 2026 (effective date reported as 2026-11-25; 10-business-day maximum retained; a proposal to shorten it is pending) — **dates reported inconsistently; verify** against the [Federal Register notice](https://www.govinfo.gov/content/pkg/FR-2024-03-05/html/2024-04587.htm) and law-firm summaries from [Faegre Drinker](https://www.faegredrinker.com/en/insights/publications/2026/10/new-fcc-rule-gives-callers-more-control-over-tcpa-opt-outs-if-they-act) and [DLA Piper](https://www.dlapiper.com/en-cz/insights/publications/2026/10/fcc-tcpa-rule). **HeyPearl policy [RECOMMENDATION]: process opt-outs within 24 hours, well inside any legal limit.**
- **National/state Do Not Call:** scrub phone numbers before any marketing call/text; the "established business relationship" window commonly cited is shorter for inquiries than for transactions — *many dormant leads will fall outside it*.
- **Quiet hours:** federal rule commonly cited as 8 a.m.–9 p.m. recipient-local time; some states are stricter.
- **State "mini-TCPA" laws** exist (e.g., Florida); scope by state.
- **CAN-SPAM:** accurate headers, physical address, working opt-out honored promptly.
- **SMS registration:** carriers require A2P 10DLC brand/campaign registration; unregistered traffic is filtered. **[VERIFIED]** HeyPearl has run a registration/review; **[UNVERIFIED]** whether each customer sender needs its own.
- **Fair Housing:** no content or targeting based on protected classes; no steering language.
- **Privacy:** minimum necessary data, secure transfer/storage, retention and deletion terms, vendor terms for AI processing.

---

## Stage 1 — Customer Onboarding (days 0–5)
**Customer experience:** Signs agreement and pays; completes a short intake form (≈15 min); schedules kickoff.
| Step | Owner | Output |
|---|---|---|
| Agreement + Data Processing terms signed (customer attests they own the data and have lawful basis; authorizes HeyPearl to process) | Ops | Signed docs |
| Intake: CRM name, DB size, lead sources, states of operation, licensing/brokerage compliance contact, existing opt-out/DNC lists, who answers replies | Customer | Intake record |
| Access plan: preferred method = **customer exports contacts (CSV)** or grants least-privilege access; **no real database touched in the HeyPearl pilot/test environments** | Tech + Customer | Access method |
| Compliance assessment: consent evidence per source; sender identity; SMS registration need; brokerage policies | Ops + Counsel (as needed) | Compliance profile |
| 🔒 **Gate 1:** signed terms + intake complete + named human responder + data handling plan | Ops | Go/no-go |

## Stage 2 — Database Analysis (days 3–10)
| Step | Output |
|---|---|
| Import into isolated workspace; validate formats | Clean dataset |
| Identify dormant contacts (no activity > X months, configurable) | Dormancy flag |
| Identify prior buyer/seller inquiries and transaction history where fields exist | Intent flag |
| Categorize by source, recency, engagement history | Segments |
| **Suppression/exclusion:** opt-outs, DNC scrub, bounced/invalid, existing clients, litigants/complaints, minors/unknown, out-of-scope states | Suppressed list |
| Channel eligibility per contact: email / SMS / human call-task / none, with *reason codes* | Eligibility matrix |
| **Audit report to customer:** counts reviewed, eligible per channel, suppressed, data-quality issues — *actual* counts only | Report #1 |
| 🔒 **Gate 2:** customer reviews audit; counsel-approved rules applied; Reviewer signs off | Go/no-go |

**Honest expectation set here:** eligible volume may be lower than total contacts.

## Stage 3 — Campaign Configuration (days 8–15)
| Step | Output |
|---|---|
| Define target audience (segment-level) | Campaign brief |
| Message templates per segment/channel (agent-approved; see `03` samples) | Approved templates |
| Channel rules + quiet hours by recipient time zone | Send policy |
| Follow-up rules (cadence, max touches, stop conditions) | Sequence |
| CRM config: tags, pipeline stages, custom fields, assignment rules | GHL setup |
| Escalation and human-handoff rules (what goes to a person, SLA) | Handoff policy |
| SMS: sender registration/warm-up status confirmed | Registration proof |
| 🔒 **Gate 3:** customer approves every template and the schedule; test sends to internal numbers; Reviewer QA checklist (`07`) passed | Go/no-go |

## Stage 4 — Lead Reactivation (launch ramp, weeks 3–6)
- **Ramped launch [RECOMMENDATION]:** start with a small cohort (e.g., ≤5% of eligible contacts), review results and complaints for 48–72 h, then widen in steps.
- Outreach goes only to contacts passing eligibility at *send time* (re-checked).
- Personalization limited to approved CRM fields (first name, area, inquiry type, approximate timing) — no sensitive inferences.
- Replies handled per Stage 5; every message/outcome logged; STOP and equivalents processed deterministically.

## Stage 5 — Qualification
Each reply is classified (AI suggests, rules enforce opt-outs, humans review):

| Category | Action |
|---|---|
| **Interested in buying** | Tag, create opportunity, notify agent |
| **Interested in selling** | Tag, create opportunity, notify agent (high priority) |
| **Wants information** | Suggested reply (reviewed) or agent follow-up |
| **Not ready yet** | Tag "nurture", re-queue after configured delay (if allowed) |
| **Wants to speak with an agent** | Immediate notification, human takes over |
| **Does not want contact** | **Suppress immediately across all channels** (customer + HeyPearl lists), confirm per policy |
| **Unclear / sensitive / complaint** | Human review queue; **never auto-replied** |

## Stage 6 — Appointment & Handoff
- Route to assigned agent (round-robin/rules) with: contact, source, history, conversation summary, classification and confidence.
- Notify via the agent's chosen channel; target response SLA agreed in Stage 3 (suggest ≤ 2 business hours — **[ASSUMPTION]**).
- Scheduling: share the agent's calendar link or human books; the system records "appointment requested" and "appointment booked" as separate events.
- Outcomes (showed, no-show, not interested, converted) recorded by the agent; HeyPearl prompts weekly.

## Stage 7 — Reporting
Metrics and definitions (all labeled **Actual** from system logs; anything modeled is labeled **Estimate**; sample dashboards are labeled **Illustrative**).

| Metric | Definition | Source |
|---|---|---|
| Contacts reviewed | Rows ingested and analyzed | System |
| Eligible for reactivation | Passed compliance gate for ≥1 channel | System |
| Suppressed/excluded | By reason code | System |
| Outreach attempts | Messages sent per channel | GHL logs |
| Delivered/bounced | Provider status | GHL/provider |
| Responses | Inbound replies (excluding auto-replies) | GHL |
| Positive responses | Classified interested/wants info/wants agent (post-human-QA) | Classification + QA |
| Qualified opportunities | Positive + agent-confirmed viable | Agent confirmation |
| Appointments requested | Prospect asked to meet | Event |
| Appointments booked | Calendar-confirmed | Calendar |
| Opt-outs / complaints | STOP requests; complaints raised | GHL + manual log |
| Classification accuracy (internal) | QA sample agreement | Weekly QA |

Reports include a plain-language "what this does and doesn't tell you." No benchmark is shown unless sourced.

## Stage-to-stage timeline (assumption)
Weeks 0–1 onboarding → 1–2 audit → 2–3 configuration (+SMS registration lead time, unknown) → 3–6 ramped launch → ongoing monthly optimization (Growth/Managed).

## Journey risks
SMS registration delays · customer slow to approve templates · customer without a responder · poor data quality · eligible set too small — each has a defined response in `07_Operational_SOP.md`.
