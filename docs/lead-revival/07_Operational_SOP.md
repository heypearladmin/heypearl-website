# 07 — Operational SOP (Standard Operating Procedure)

*Status: DRAFT for the pilot. Time targets are [ASSUMPTION]. Compliance steps marked [LEGAL] need counsel sign-off before use with real customers.*

**Roles:** **Ops Lead** (owns the customer project) · **Tech** (data, GHL, integrations) · **Reviewer** (independent QA; never the person who built the campaign) · **Counsel** (external attorney) · **Customer Responder** (agent/ISA who answers handoffs) · **Misti** (approver of policy, pricing, claims).

---

## 0. Scope and separation rules
- Lead Revival runs in **HeyPearl-owned, customer-specific workspaces**. Staff must **never** use, open, copy from, or modify Todd's Grokbot, Todd's account, CRM, contacts or workflows for this service, nor mix any customer's data with another customer's, with HeyPearl marketing contacts, or with any other client's systems.
- **Pilot operating mode:** wherever a capability is not yet verified (see status codes in `05`/`04`), use the supervised/manual step described there. Do not improvise automation on customer data.
- Do not describe unbuilt capabilities to customers; describe the pilot process as it is.

## 1. Pre-engagement checklist (before accepting a customer)
- [ ] Customer has a named human who will answer interested replies within the agreed SLA.
- [ ] Customer operates in states HeyPearl has reviewed **[LEGAL]**.
- [ ] Customer attests they own the data and have a lawful basis to contact; signs data-processing terms.
- [ ] Database source disclosed. **Purchased/scraped/unknown-origin lists are declined** or limited to email-only after review.
- [ ] Customer understands: no guarantees; eligible volume may be small; messaging costs apply.

## 2. Data handling
1. Receive data only through the agreed secure method (preferred: customer-uploaded CSV to a restricted location). **Never via email attachment or chat.**
2. Work only in the designated workspace; **no real customer data in development, test or demo environments.**
3. Minimize: import only needed columns.
4. Access limited to named staff, MFA required, access logged.
5. Logs and tickets must not contain phone numbers/emails/message text (use contact IDs).
6. Deletion: at campaign end (or on request) delete imports and derived files; confirm in writing; retain only the suppression ledger entries (needed to keep honoring opt-outs) and aggregate metrics. *Retention period = open decision.*

## 3. Onboarding compliance gate (Gate 1/2) [LEGAL]
For each lead *source* (not each contact), record: how contacts opted in, what they were told, date range, evidence location (form screenshots, terms). Then assign each contact a channel tier:

| Tier | Evidence | Allowed channels (HeyPearl default policy) |
|---|---|---|
| **1** | Documented opt-in covering SMS marketing from this sender/brand, within agreed age; not on DNC/suppression | Email + SMS (registered sender) |
| **2** | Email address, no SMS consent evidence; not opted out | Email only (CAN-SPAM compliant) |
| **3** | Phone only / unclear consent | **No automated outreach**; optional human call-task *only if counsel confirms the call is permitted* (DNC, relationship window) |
| **X** | Opt-out, DNC (without permissible relationship), invalid, existing client, complaint, out-of-scope state, unknown | **No contact** |

Rules: unknown evidence → **Tier X**. Re-check eligibility at *send time*. Quiet hours enforced per recipient time zone (federal baseline commonly 8 a.m.–9 p.m.; stricter state rules applied).

## 4. Campaign build & approval (Gate 3)
1. Ops writes campaign brief (segment, channel, volume, schedule, stop rules).
2. Templates drafted from the approved library; **Customer approves each in writing**; Counsel reviews new language [LEGAL].
3. Required elements: sender identity, opt-out instruction (SMS: STOP; email: unsubscribe + physical address), no unverifiable claims, no protected-class language, no outcome promises.
4. Tech configures GHL: tags, pipeline, workflows, assignment, handoff notifications, STOP handling.
5. **Reviewer QA checklist** (all must pass):
   - [ ] Eligibility matrix matches approved rules; spot-check 50 random contacts per tier.
   - [ ] Suppression list loaded; test contact on it is blocked.
   - [ ] STOP/variant test: reply STOP from a test number → suppressed in <1 min, confirmation sent per policy, no further sends.
   - [ ] Quiet-hours test across time zones.
   - [ ] Template render test with missing fields.
   - [ ] Handoff test: notification arrives with summary; SLA timer starts.
   - [ ] Sender registration confirmed (SMS) / SPF-DKIM-DMARC pass (email).
   - [ ] Reporting events fire.

## 5. Launch ramp
- Day 1: send ≤ ~5% of eligible contacts **[ASSUMPTION]** in the customer's local morning window.
- Hold 48–72 h; review: opt-out rate, complaints, delivery errors, classification QA.
- **Stop triggers (pause automatically and alert Ops):** any complaint alleging unsolicited contact; opt-out rate above agreed threshold (suggest > 3% of a batch — **[ASSUMPTION]**); delivery failure spike; a mis-sent message; reviewer queue breach.
- Widen in steps only after Reviewer + Ops sign-off. Log every step.

## 6. Daily / weekly operations
**Daily (Ops, ≤30 min):** check dashboard (sends, replies, opt-outs, errors); clear human-review queue within SLA; confirm responder is answering handoffs.
**Weekly:** QA sample — Reviewer checks ≥30 classified replies and ≥30 sent messages; record accuracy; investigate misses; update templates only via approval; send report (Growth/Managed).
**Monthly (Growth/Managed):** optimization review with the customer: what worked, segments to retire, new templates, re-audit for new data.

## 7. Escalation matrix

| Situation | Who | Target |
|---|---|---|
| Opt-out/STOP (any variant) | Automatic; Ops verifies in daily check | Immediate; policy **≤ 24 h** manual processing of non-keyword requests |
| "Who gave you my number?" / complaint | Ops + Customer; Counsel if threatened | Same business day; **pause that contact and consider pausing campaign** |
| Legal threat / attorney letter / regulator inquiry | Ops → Misti → Counsel | Immediately; pause campaign |
| Distress (death, divorce, foreclosure), minor, third party | Human only, no automation, no marketing follow-up | Same day |
| Fair-housing-sensitive topic | Human only | Same day |
| Interested lead not answered by Customer Responder in SLA | Ops → backup contact | Per SLA |
| Wrong number / not the person | Suppress number for the campaign; flag record | Immediate |
| AI misclassification found | Reviewer logs; fix rule/prompt; re-test | Within week; critical (opt-out missed) → immediate |

## 8. Incident response
**Definition:** message sent to a suppressed/ineligible contact; data exposure; STOP failure; security event.
1. **Contain:** pause affected campaign(s) and integrations (Ops/Tech).
2. **Assess:** scope, recipients, data involved (Tech + Reviewer) — within 24 h.
3. **Notify:** Misti immediately; Customer promptly; Counsel to advise on any legal notification duties [LEGAL] (data-breach and TCPA exposure analysis).
4. **Remediate:** correct suppression, apologize to affected contacts if advised, fix root cause.
5. **Document & learn:** incident record, root cause, preventive action; update checklists.

## 9. Offboarding
Stop campaigns → export final report → confirm suppression list transferred to the customer (they must keep honoring it) → delete data per §2 → written confirmation → revoke integration tokens.

## 10. Quality records to keep
Consent-source evidence references · approved templates + approvals · QA checklists · weekly QA results · opt-out log · incident log · time tracking per customer (to validate pricing assumptions in `02`).

## 11. Capacity guidance (hypothesis)
Pilot: one Ops Lead part-time + one Reviewer part-time per 2–3 customers. Revisit after measuring actual hours.
