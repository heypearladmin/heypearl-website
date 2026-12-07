# 01 — Product Strategy: HeyPearl Lead Revival

*Status: DRAFT for Misti's review · Prepared 2026-12-08 · Nothing in this folder is approved HeyPearl policy, pricing or commitment.*

**Labels used in every document:** **[VERIFIED]** = confirmed in the repo or a cited source · **[ASSUMPTION]** = working guess to be replaced with data · **[RECOMMENDATION]** = my proposal, needs approval · **[UNVERIFIED]** = claimed or discussed but not confirmed by me · **[LEGAL]** = needs qualified counsel before relying on it.

---

## 0. What I could and could not verify

| Item | Status | Detail |
|---|---|---|
| `/lead-revival` page exists and is live | **[VERIFIED]** | Built in `heypearl-website`, merged to `main` (commit `a1989bd`) and deployed to production on 2026-12-08 at the owner's explicit request, *before* this strategy work began. |
| HeyPearl's website has a narrow GoHighLevel integration | **[VERIFIED in code]** | `src/app/api/lead-magnet/route.ts` captures **one contact per form submission** (upsert + tags + note + optional workflow trigger). It is **not** evidence of bulk processing, outbound messaging, AI, qualification or scheduling; those require new work (see `05` §2–3). Whether the env vars/token work in production is **unverified**. |
| HeyPearl has been through SMS (A2P 10DLC) registration/review | **[VERIFIED]** (from code comments) | `ConsentBlock.tsx` is built to a "GHL A2P 10DLC compliant" template; `/api/contact` comments mention "A2P review". Registration *status per sender* is not verified. |
| Customer portal tracks a GHL sub-account per product | **[VERIFIED]** | `heypearl-portal` has a `ghl_subaccount` field on products. |
| Grokbot | **Corrected by owner** | **Todd's Grokbot is a separate, client-specific system for Todd's real estate business — not a HeyPearl-owned or shared platform.** HeyPearl has no Grokbot deployment this product can assume. Lead Revival does **not** use, access, depend on or modify Todd's Grokbot, account, CRM, contacts or workflows. A HeyPearl Grokbot is, at most, a future option needing a separate approved development decision. (Earlier repo/web searches also found no HeyPearl Grokbot code or any evidence of what it does — consistent with this.) |
| Content of the December 7 meeting | **[UNVERIFIED]** | The Claude Meetings connector returned no meetings for that period, so I have only the summary in the project brief. The brief itself says Misti has *not* approved a pricing or delivery model. |
| Current legal rules | **[LEGAL]** | See `04` and `07`. Summaries are research notes, not legal advice. |

---

**Independence principle:** Lead Revival is a **HeyPearl-owned service with its own independent architecture and per-customer isolated workspaces.** Every technology is classified **A** (implemented+verified) · **B** (configuration) · **C** (new development) · **D** (separate account/subscription/credential/approval) in `05`.

---

## 1. What exactly is HeyPearl Lead Revival?

**[RECOMMENDATION]** HeyPearl Lead Revival is a **campaign-based database reactivation program for real estate agents, teams and brokerages**. HeyPearl audits a customer's existing contact database for who may *legitimately* be contacted, then runs consent-aware, human-supervised re-engagement campaigns (email first; SMS and calls only where consent and registration allow), uses AI to classify replies and draft responses for review, and hands interested people to the agent with context — with reporting that separates real numbers from estimates.

It is **not** a chatbot, a drip sequence, a lead-buying product, or an ISA replacement. It is the *process and infrastructure* an ISA would otherwise improvise: audit → segment → approved outreach → reply handling → handoff → measurement.

**The product in one sentence:** *We find out who in your database you can and should talk to again, restart those conversations safely, and put the interested ones on your calendar.*

## 2. What problem are we solving?

1. **Sunk lead spend.** Agents pay (money, time, ad budget) for contacts that then go quiet. **[ASSUMPTION]** that most agents have no systematic process to revisit them; this must be validated in discovery calls.
2. **Follow-up is the bottleneck, not lead volume.** A human ISA is expensive, inconsistent and hard to hire (Misti's Facebook ISA-job-post observation is the origin of the idea, **[UNVERIFIED]** beyond the brief).
3. **Hidden risk.** Agents often don't know which contacts carry usable consent, are on Do Not Call lists, or have opted out in another system. A naive "blast everyone" tool creates legal exposure. A *compliance-first audit* is a real, valuable service on its own.

## 3. Ideal customer profile (ICP)

**Primary (pilot + first 10 customers) [RECOMMENDATION]:**
- Solo agents and small teams (1–10 agents) with **~1,500–15,000 contacts** in a CRM or exportable list **[ASSUMPTION on range]**.
- Already pay for leads or have years of sphere/open-house/web-inquiry data.
- Use a CRM that can export contacts with: source, dates, last activity, phone/email, DNC/opt-out flags.
- Have a *named human* who will take interested replies within hours.
- Operate in **states where HeyPearl's counsel has reviewed rules** (unknown today; see Open Decisions).

**Secondary (after pilot):** teams with an ISA who is overloaded; brokerages wanting a standard reactivation offering for agents.

**Poor fit (say no):** databases of *purchased, scraped or consent-less* lists; customers who want volume texting with no oversight; customers with no one to answer replies.

## 4. How is this different from hiring an ISA?

| | Human ISA | HeyPearl Lead Revival |
|---|---|---|
| **Strength** | Live phone judgment, rapport, nuance, objection handling | Consistency, capacity, speed to first reply handling, perfect record-keeping, no hiring |
| **Cost shape** | Salary/commission, ramp time, turnover risk | Setup + monthly fee (see `02`, hypotheses only) |
| **Weakness** | Inconsistent follow-up, limited hours, one person's attention | Cannot hold a real phone conversation or exercise professional judgment |
| **Compliance** | Depends on individual discipline | Rules enforced in workflow (suppression, quiet hours, STOP handling), but *policy* must still be set by humans |

**Honest framing [RECOMMENDATION]:** *"Automation can take on the repetitive parts of working an old database. A person still needs to handle real conversations, appointments and anything sensitive. For many agents the right answer is not 'ISA or HeyPearl' but 'HeyPearl so your ISA/you only talk to people who raised their hand.'"* Do **not** call it a replacement for an ISA.

## 5. How is this different from ordinary CRM automation?

Ordinary drip campaigns send the same sequence to a tagged list. Lead Revival differs in five ways that are real, defensible product features:
1. **Compliance-gated audit** before any message (consent tiering, DNC/suppression scrub, channel eligibility).
2. **Segmentation** by recency, source, past intent (buyer/seller), and history — different message per segment.
3. **Two-way reply understanding:** replies are classified (interested buyer / seller / info / not ready / wants agent / opt-out / unclear) and routed, not left in an inbox.
4. **Human-in-the-loop handoff** with conversation summary and SLA.
5. **Measurement** from contacts reviewed through appointments, with opt-outs and complaints visible.

**[ASSUMPTION]** Competing CRM-native features (e.g., GHL's own conversation AI) can do parts of 3. Our differentiator is the *service wrapper* (audit, policy, QA, reporting), not a unique model.

## 6. What should AI handle?

Rules-first; AI only where language understanding is needed. Details in `06`.
- Draft first-touch/follow-up messages **from pre-approved templates and permitted CRM fields only**.
- Classify inbound replies into the six outcome categories + "unclear/escalate".
- Summarize conversation context for the agent.
- Suggest (not auto-send, in v1) replies for non-trivial cases.
- Help segment/score records using CRM fields (recency, source, tags).
- Write the narrative layer of reports (numbers come from system data, not the model).

## 7. What should humans handle?

- **Policy:** which consent evidence counts, which states/channels are in scope, quiet-hour rules (HeyPearl + customer + counsel).
- **Approval** of every message template and every campaign before launch.
- **All live conversations** beyond the first simple exchange; all appointments and pricing/valuation talk.
- **Sensitive replies:** complaints, legal threats, ambiguous opt-outs, anything touching protected-class/fair-housing topics, distress (divorce, death, foreclosure), or "who gave you my number?".
- **Weekly QA** sampling of AI classifications and sent messages.
- **Opt-out and DNC adjudication** for edge cases.

## 8. What results should customers expect?

**[RECOMMENDATION]** Promise *process and visibility*, never outcomes.
- Expected deliverables: a database audit, a compliant campaign, handled replies, a handoff of interested contacts, and a report with measured metrics.
- **No guarantees** of appointments, transactions or revenue. Planning ranges (e.g., reply rates) are **[ASSUMPTION]** until the pilot produces real data; they must not appear in marketing.
- Possible honest outcomes include: "only 30% of your database was eligible," or "few replies" — the audit's value is knowing this *before* spending on outreach.

## 9. Delivery models compared

| Dimension | **A. Fully managed** | **B. AI system (self-serve)** | **C. Hybrid** |
|---|---|---|---|
| What HeyPearl does | Everything: audit, config, sending, conversation review, reporting | Provides a configured system connected to the customer's CRM; customer runs it | HeyPearl builds/configures, monitors and optimizes; agent handles qualified conversations/appointments |
| Revenue | Highest per customer (retainer) | Lowest per customer, most scalable (subscription) | Middle; setup fee + recurring |
| Operational load on HeyPearl | **High** (staff time scales with customers) | **Low** after build, but support burden + engineering | **Medium** |
| Compliance exposure | Highest (HeyPearl effectively *is* the sender) | Customer is sender, but HeyPearl's product enables mistakes if guardrails are weak | Shared, clearer: HeyPearl enforces gates; customer attests to consent and owns replies |
| Customer experience | Easiest for the agent | Hardest (non-technical agents) | Good: low effort, but agent engaged where it matters |
| Time to first revenue | Fast (service) | Slow (product build) | Fast-ish (service-led; humans cover unbuilt parts) |
| Key risk | Margin erosion as labor grows | Support, liability, product maturity | Scope creep toward A if not disciplined |
| Fit with what exists today | Fair: GHL is a candidate platform, but only a narrow contact-capture integration exists today | Poor today (no multi-tenant product) | **Best** (smallest build; humans cover unbuilt capabilities) |

### Recommendation: **Model C (Hybrid), launched as a managed pilot and productized over time**
Why: (1) it needs the least new technology — GHL (a candidate platform, **B + D** configuration/account items) plus a thin orchestration layer (**C**), with humans covering anything not yet built or verified; (2) it keeps humans on compliance and conversations where risk concentrates; (3) it generates revenue before a product exists; (4) the setup/optimize work becomes the template for a later self-serve tier (B) once real campaign data exists. Model A is offered only as a premium tier for teams/brokerages (the "Managed" package in `02`). Model B is a **Phase-2 product**, not a launch model.

## 10. Monetization (hypotheses)

1. **Paid Database Audit** (low-friction entry; valuable even if they never launch).
2. **Setup/configuration fee.**
3. **Monthly recurring fee** for active campaigns, monitoring, optimization and reporting.
4. **Usage pass-through** (SMS/email/AI/phone-number costs) — transparent or bundled.
5. **Add-ons:** extra campaigns, extra agents/routing, brokerage rollouts.
6. **Not recommended:** per-appointment or closing-contingent fees — **[LEGAL]** state licensing and referral-fee rules may apply; avoid until counsel clears.

Price points are in `02` as hypotheses only.

## 11. Explicitly out of scope for v1

- **Viral-post engagement mining, finding public contact info for strangers, any social-media scraping.** These were discussed on Dec 7 **[UNVERIFIED]** but carry platform-terms, privacy and consent risk, and are *new-lead generation*, not revival of a customer's own database. **[RECOMMENDATION]** keep as a separate future concept requiring its own legal review. Never access private social data.
- Voice AI that calls people.
- Fully autonomous (no-human) conversations.
- Any customer database not provided by the customer under agreement.
- **Todd's Grokbot and anything of Todd's** (account, CRM, contacts, workflows). Separate client system; not used, accessed, or modified.
- **A HeyPearl Grokbot.** Future option only; needs its own approved project (`10` #3).

## 12. Strategic risks (top five)

1. Eligible-contact fraction is smaller than customers expect (consent/DNC) → mitigate with audit-first selling and honest expectations.
2. TCPA/state litigation exposure → counsel, consent tiering, quiet hours, STOP handling, small ramped sends.
3. SMS carrier registration delays/filtering → email-first, per-customer registration lead time in onboarding.
4. AI misclassification of an opt-out or sensitive reply → opt-outs by deterministic keyword rules; human QA; conservative thresholds.
5. Over-promising in marketing → claims approval process (see `08`, `10`).
