# 02 — Offer and Pricing (HYPOTHESES ONLY)

*Status: DRAFT. **None of these prices are approved HeyPearl pricing.** Every number below is an [ASSUMPTION] to be tested against real costs and 5–10 customer conversations.*

Recommended delivery model: **C — Hybrid** (see `01`). Packages are named per the brief: **Starter, Growth, Managed**.

---

## 1. Package overview

| | **Starter — "Revival Audit & Launch"** | **Growth — "Revival Engine"** | **Managed — "Revival Team"** |
|---|---|---|---|
| **Best for** | Solo agent testing the idea | Agent or small team with an active database | Teams (5+ agents) / brokerage pilots; owners who want hands-off |
| **Database audit** | Yes — up to ~2,500 contacts | Yes — up to ~10,000 contacts | Yes — up to ~25,000 contacts, per-agent segmentation |
| **Compliance gate** (consent tiering, DNC/suppression scrub, channel eligibility) | Yes | Yes | Yes + counsel-reviewed policy pack |
| **Setup & configuration** | One campaign, GHL pipeline + tags | Up to 3 campaigns/segments, custom fields, routing | Multi-agent routing, multiple campaigns, brokerage branding |
| **Outreach channels** | Email; SMS only where verified consent + registration | Same, plus follow-up sequences | Same, plus phone-task creation for human callers |
| **AI reply classification** | Yes (human reviews sample) | Yes + review queue | Yes + HeyPearl staff review all non-trivial replies |
| **Reply drafting** | Suggested replies | Suggested replies | Staff-approved replies sent on agent's behalf (customer-authorized) |
| **Handoff** | Notification + conversation summary | Same + calendar link flow | Same + appointment coordination support |
| **Reporting** | One end-of-campaign report | Monthly dashboard + review call | Weekly report + monthly strategy call |
| **Optimization** | None (one-time) | Monthly | Weekly |
| **Duration** | 30–45 days, one-time | Month-to-month after setup (suggest 3-month minimum) | Month-to-month after setup (3-month minimum) |
| **Human support** | Email | Email + monthly call | Dedicated ops contact |

## 2. Price hypotheses

| | One-time | Monthly | Notes |
|---|---|---|---|
| **Starter** | **$1,500 – $3,000** | — | Audit + setup + one 30–45 day campaign. Messaging usage included up to a cap. |
| **Growth** | **$1,500 – $3,500** setup | **$500 – $1,200** | Usage allowance included; overage at cost + margin. |
| **Managed** | **$3,000 – $7,500** setup | **$2,000 – $4,500** | Higher end for brokerages/multi-agent. |

**Pricing logic [RECOMMENDATION]:** price against the *cost of the alternative*, not the cost of the tool. A full-time ISA's fully loaded cost is typically a multiple of the Managed tier — but **[ASSUMPTION]** and **not to be used in marketing as a cited number**. Compare *capabilities*, not salary figures.

## 3. Cost assumptions (all [ASSUMPTION] — verify)

| Cost line | Assumption | How to verify |
|---|---|---|
| Platform (GHL seat/sub-account allocation) — **D: separate subscription/plan terms** | $50–$150 per customer per month, depends on HeyPearl's GHL plan; whether per-customer sub-accounts are allowed is **unverified** | Check actual GHL plan, sub-account rules |
| LLM API account — **D** | included in LLM line below | Vendor terms |
| DNC scrubbing provider — **D** | unknown; add per-customer cost if phone channels are used | Provider pricing |
| SMS carrier fees | A few cents per message segment incl. carrier fees; budget $100–$300/mo at campaign volumes | GHL/Twilio-style rate card |
| 10DLC brand/campaign registration | One-time + small recurring fees per customer; **lead time days to weeks** | GHL/TCR current fees |
| Email sending | Low; dedicated sending domain per customer recommended | Provider pricing |
| LLM usage | Cents per conversation; budget $20–$100/mo at pilot volumes | Token counts from PoC |
| Staff time | Audit 3–6 h · setup 6–12 h · monthly: Growth 2–4 h, Managed 10–20 h · **loaded rate $35–$60/h** | Time-track the pilot |
| Support/overhead | 10–15% of revenue | Finance |

## 4. Illustrative margin math (not forecasts)

| | Revenue | Direct cost | Margin |
|---|---|---|---|
| **Starter** (one-time $2,250 midpoint) | $2,250 | ~12 h × $50 = $600 + messaging/AI/registration ~$230 = **~$830** | **~63%** |
| **Growth** (monthly $800 midpoint) | $800 | platform $100 + messaging $120 + AI $40 + labor 3 h × $50 = $150 → **~$410** | **~49%** |
| **Managed** (monthly $3,000 midpoint) | $3,000 | platform $150 + messaging $300 + AI $100 + labor 15 h × $50 = $750 → **~$1,300** | **~57%** |

Setup fees (not included above) improve first-year margin. **Key sensitivity:** labor hours. If Growth takes 8 h/mo instead of 3, margin drops to ~19%. → Track hours from day one of the pilot.

## 5. What drives scalability

- Reusable GHL **snapshot** (templates, workflows, pipelines) **[ASSUMPTION that GHL snapshots fit this; verify]** reduces setup hours.
- Standard classification taxonomy and QA checklist reduce monthly labor.
- Productizing reporting (see `05`) removes manual report building.

## 6. Pricing risks and rules

1. **Don't sell volume.** Eligible contacts depend on consent; selling "send to 10,000 contacts" invites bad behavior. Price on *audit scope + campaigns + support*.
2. **No performance/contingent fees at launch** — **[LEGAL]** referral-fee/licensing questions.
3. **Usage transparency:** state clearly that messaging costs are carrier-driven and that SMS may be unavailable for some contacts.
4. **Refund/exit terms** (open decision): suggest the audit is non-refundable; ongoing tiers cancel monthly after the minimum.
5. **Pilot pricing:** discounted or free pilot for Misti's own business (client zero) in exchange for data and testimonial permission — requires approval.

## 7. Approvals needed from Misti

Delivery model · package names/scope · any price · minimum terms · pilot terms · whether Managed tier staff may *send replies* on a customer's behalf (liability and authorization) — see `10_Open_Decisions.md`.
