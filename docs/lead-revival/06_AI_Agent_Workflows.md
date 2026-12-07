# 06 — AI Agent Workflows

*Status: DRAFT design (revised 2026-12-08: no Grokbot dependency; status codes added). Principle: **use the simplest thing that works.** Seven modules were requested; I recommend implementing them as **three AI-assisted functions plus deterministic workflow and reporting code**, because several "agents" are really rules or GHL automations.*

## 1. Simplification recommendation

| Requested module | Implement as | Why |
|---|---|---|
| A. Database Analysis | **Rules engine** + optional LLM for free-text fields | Dates, flags, DNC are deterministic; LLM adds risk without value |
| B. Lead Classification | Merged into **A** (segment tags) | Same inputs/outputs; one pass |
| C. Outreach Assistant | **Template engine** with variable fill; LLM *optional*, always approved | Approved templates are safer, cheaper and auditable |
| D. Conversation Agent + E. Qualification | **One "Reply Triage" function** (LLM) | Same input (a reply), same output (label + summary + suggestion) |
| F. Appointment Coordination | **GHL workflow** (routing, notification, calendar link) | No AI needed |
| G. Reporting | **Queries/aggregation**; LLM only writes the narrative | Numbers must come from data, not a model |

So the AI surface is: **(1) optional fuzzy-field extraction, (2) optional draft personalization, (3) Reply Triage, (4) report narrative.** Everything else is code or workflow.

## 1a. Build status of each function (A verified · B config · C new dev · D separate account/approval)

| Function | Status | Notes |
|---|---|---|
| Rules engine (audit/segmentation/eligibility) | **C** | Pilot: supervised script + GHL CSV import (**B**) |
| DNC scrub input | **D** (+ **C**) | Provider not selected |
| Template engine / approved library | **B** (GHL templates) + **C** (variable validation) | No LLM needed |
| Reply Triage (LLM) | **C + D** | No LLM integration exists in any HeyPearl repo; needs account, key, data terms |
| Deterministic opt-out matcher | **C** (+ **B** GHL DND) | Must work without the LLM |
| Appointment coordination | **B** (GHL workflow/calendar) | Booking-API use would be **C** |
| Reporting | **B + C** | See `05` |

**No function depends on Grokbot.** Todd's Grokbot is a separate client system and is not used or modified. If Misti later approves a HeyPearl Grokbot project, it would be evaluated against this same function list (`10` #3).

## 2. Global guardrails (apply to every function)
1. **Opt-outs are never decided by the model.** A deterministic matcher (STOP, STOPALL, UNSUBSCRIBE, CANCEL, END, QUIT, plus "remove me", "don't text me", etc.) acts first; the LLM can only *add* caution (route to a human), never clear an opt-out.
2. **Model output is data, not commands.** Code validates `label` against an allow-list; free-text from the model never triggers actions or is sent without a rule/human gate.
3. **Replies are untrusted input** (prompt-injection possible: "ignore your instructions…"). The model has no tools, no database access, minimal context.
4. **No protected-class reasoning or content** (Fair Housing). Model must not infer or mention race, religion, familial status, etc.; drafting limited to approved templates.
5. **No outcome promises, no price/valuation advice, no legal/financial advice.** Those escalate.
6. **Minimum necessary context** to the LLM; redact phone/email.
7. **Log everything** (input hash, label, confidence, version, human override).
8. **Fail safe:** timeout, bad JSON or low confidence → `unclear` → human.

## 3. Module specifications

### A+B. Database Analysis & Lead Classification (rules engine)
| | |
|---|---|
| **Inputs** | Customer export; suppression lists; DNC scrub results; config (dormancy threshold, states, channels) |
| **Outputs** | Per-contact: `dormant (Y/N)`, `segment` (past buyer inquiry / seller inquiry / open house / sphere / unknown), `channel_eligibility` + `reason_codes`, `suppressed (Y/N + reason)`, data-quality flags |
| **Responsibilities** | Normalize, dedupe, apply rules, summarize counts |
| **Limitations** | Only as good as customer data; can't *prove* consent — it records what evidence the customer provides |
| **Human approval** | Customer and Reviewer approve audit and eligibility rules (Gate 2) |
| **Failure handling** | Unknown/missing consent → ineligible by default; malformed file rejected whole with error report; any rule error blocks export to GHL |

### C. Outreach Assistant (template engine, optional LLM)
| | |
|---|---|
| **Inputs** | Approved template library; allowed merge fields (first name, area, inquiry type/timing); segment |
| **Outputs** | Rendered message per contact, tagged with template id/version |
| **Responsibilities** | Fill variables; enforce length, required footer/opt-out language, quiet-hour scheduling |
| **Limitations** | If LLM variants are used, they must be pre-generated, *reviewed and approved as templates* — **no live generation to unreviewed recipients in v1** |
| **Human approval** | Every template, every campaign (Gate 3) |
| **Failure handling** | Missing merge field → skip contact or use generic approved variant, never invent data; render errors halt batch |

### D+E. Reply Triage (LLM function — the core AI)
| | |
|---|---|
| **Inputs** | Inbound reply text, last 1–3 messages, minimal context (segment, inquiry type, channel). Never full CRM record |
| **Outputs** (strict JSON) | `label` ∈ {`interested_buying`, `interested_selling`, `wants_info`, `not_ready`, `wants_agent`, `opt_out`, `unclear_or_sensitive`}, `confidence` 0–1, `summary` (≤2 sentences), `signals` (timeframe, area, price mention — as stated by contact), `suggested_reply` (from approved templates only), `flags` (complaint, legal, distress, wrong_number, third_party) |
| **Responsibilities** | Understand intent, produce a handoff-ready summary |
| **Limitations** | Cannot verify the contact's identity or consent; may misread sarcasm/short replies; no phone/voice; English-first unless validated |
| **Human approval** | v1: **suggested replies require human approval before sending** except pre-approved auto-acknowledgements (e.g., "Thanks — {{agent}} will reach out shortly"). Auto-send of other replies is a *later* decision after measured accuracy |
| **Routing rules** | `confidence < 0.8` → human · any `flags` → human · `wants_agent`/`interested_*` → immediate agent notification · `opt_out` → suppression (rules already did it; model agreement logged) · `not_ready` → nurture tag, re-queue only if policy allows |
| **Failure handling** | Timeout/invalid JSON → `unclear_or_sensitive`; model disagreement with keyword rules → stricter outcome wins; repeated errors → pause automation, alert Ops |
| **Evaluation** | Before pilot: labeled **synthetic** test set (**[ASSUMPTION]** ~200 varied replies incl. tricky opt-outs, sarcasm, wrong numbers). Targets (hypotheses): opt-out recall must be 100% via rules; label accuracy ≥ 90% on non-sensitive classes; zero auto-sent replies to flagged messages. Weekly QA sample of live traffic thereafter |

### F. Appointment Coordination (GHL workflow, no AI)
| | |
|---|---|
| **Inputs** | Triage result `interested_*` / `wants_agent`; assignment rules; agent calendar link |
| **Outputs** | Notification to agent (with summary + history), opportunity in pipeline stage "Interested", follow-up task with SLA, "appointment requested/booked" events |
| **Limitations** | System doesn't book unless calendar integration is configured and verified in PoC; humans confirm |
| **Human approval** | Agent responds; Managed tier: HeyPearl staff may assist under customer authorization |
| **Failure handling** | No agent response within SLA → escalate to backup contact; notification failure → retry then alert Ops |

### G. Reporting (queries + optional narrative)
| | |
|---|---|
| **Inputs** | Event log (sent, delivered, replies, labels, QA results, opt-outs, appointments, outcomes) |
| **Outputs** | Metrics per `04` Stage 7, each marked **Actual / Estimate / Illustrative**; optional LLM-written summary *constrained to the supplied numbers* |
| **Limitations** | Appointments booked/outcomes depend on agents updating records; reports say when data is incomplete |
| **Human approval** | Ops reviews report before sending (Growth/Managed) |
| **Failure handling** | Missing data → "incomplete" label, never silently estimated; narrative with any number not in the data is rejected by a check |

## 4. Prompts & versioning (to build in PoC)
Store system prompts, templates, label definitions and thresholds in version control; every classification records the prompt version. Changes require Reviewer approval and a re-run of the evaluation set.

## 5. What this design deliberately does *not* do
No autonomous negotiation, no voice AI, no scraping/enrichment of strangers, no sending without audit/approval gates, no use of customer data to train models.
