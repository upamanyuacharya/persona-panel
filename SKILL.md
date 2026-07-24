---
name: persona-panel
description: Use when the user wants simulated consumer/user research on any app, site, landing page, product, report, or feature — "persona panel", "user journey audit", "have agents review this as users", "consumer panel", "what would users think", "UX audit with personas", "focus group". Works for full multi-day product audits down to a one-page landing review.
---

# Persona Panel — Simulated Consumer Research on Any Product

## Overview

Run N distinct consumer personas (Sonnet agents) through a simulated experience of a product, interview each in character, and synthesize a research report. The panel measures *fit* — who the product serves, who it alienates, what people would pay — not code quality. Agents are consumers: **they never see source code, repo paths, or implementation details.** They see only a consumer brief you write from the product's real screens.

## Step 0 — Parse intent (sizing + scope)

Decide four things from the user's request before touching anything:

| Decision | Default | Override signals |
|---|---|---|
| **Scope** | Full product audit (all pages) | "landing page", "just the homepage", "this report", "onboarding flow" → light review of that surface only |
| **Simulated usage** | One week of first-time use | Light review → single first visit; "long-term users" → month+ |
| **Agent count** | Pick 10–30 by scope: light single-page review ≈ 10–15; full multi-page product audit ≈ 20–30 | A user-stated number always wins (even >30) |
| **Market** | Infer from the product (language, currency, hospital/broker/payment realities on its screens); if genuinely ambiguous, ask | User names a market → use it; global product → mix markets |

Model is **always sonnet** for panel agents. Never Haiku, never Opus.

If the user's intent implies extra review elements (pricing sensitivity, competitor comparison, onboarding friction, trust/privacy, a feature they mention), add targeted questions to the interview — don't ask the user, infer and note it in the final report.

## Step 1 — Recon the product (you, not the agents)

Goal: see what a real user sees, so the brief is grounded in real screens and verbatim copy.

- Live URL reachable → screenshot key pages with your browser automation tooling (e.g. playwright-cli).
- Gated live site (Cloudflare Access etc.) → run the repo's dev server locally in background, screenshot localhost, stop the server when done.
- Landing page / static artifact → screenshot it; one page may be enough.
- Full audits: also send an Explore agent through the repo/docs for a product-level catalog of pages, copy, and flows (for YOUR brief only). Light reviews: skip the fan-out unless the screenshot can't show hidden states (error messages, dropdown contents) you need for the brief.

Read the screenshots yourself. Workflow agents cannot receive images — every visual fact must be translated into prose in the brief.

## Step 2 — Write the consumer brief

Length matches scope: ~3 pages for a full audit, ~1 page for a light review. Write it as the agent's *lived memory* of using the product. Must include:

- What the product is, one paragraph, no jargon the screens don't use.
- Look and feel (theme, typography, density, mobile behavior) as a user would describe it.
- Screen-by-screen: layout, real numbers/units shown, **verbatim copy snippets** (headings, buttons, warnings, empty states).
- "What you actually did during your week/visit" — a concrete usage narrative.
- Pricing status ("currently free — you're being asked what it would be worth").
- Instruction that each persona reinterprets the product through THEIR OWN data/life (their city, hospital/broker/income reality, their language).

## Step 3 — Design the personas

Maximally different from each other — reject flavors of the same person. No names; each is one dense paragraph. Vary every axis:

- Age (teen–70s), city tier (metro → village), occupation, income (bottom decile → top percentile)
- Tech comfort 1–10, domain comfort (finance/health/etc.) 1–10, language (many non-English-first where the market fits)
- **Product-relevant dimension** — the axis that matters for THIS product (disease stage, investor sophistication, team size, buyer vs end-user, current-solution loyalty, willingness to trust the product with credentials/money/data)
- 1–2 quirks or biases each (privacy-paranoid, chain-forward believer, fatalistic, gamer, auditor-brain, subscription-hater, stigma-driven secrecy…)

Include hostile fits on purpose (the person the product wasn't built for) — they produce the sharpest findings.

## Step 4 — Run the panel (Workflow, one phase)

Use the script template at [references/workflow-template.js](references/workflow-template.js). Hard-won rules:

- **Embed BRIEF and PERSONAS as constants inside the script.** Do NOT pass them via Workflow `args` — args passed as a JSON string silently reaches the script as one string and `args.personas.map` crashes. Write brief + personas to scratchpad files and generate the script with a small Node step that `JSON.stringify`s them in.
- Every `agent()` call: `{model: 'sonnet', schema: INTERVIEW_SCHEMA, phase: 'Interviews'}`.
- Interview prompt = stay-in-character framing + persona + brief + the moderator questions. Irrational answers are kept; regional-language flavor welcome.
- One or two agents may die on the StructuredOutput retry cap. Don't re-run the workflow — re-run just those personas via the Agent tool (sonnet, background), asking for a single JSON object as the final message, and merge. If more than ~3 fail, the schema or prompt is broken — diagnose and fix before retrying anything.
- No Workflow tool in your harness? Fan the same prompts out through whatever parallel-subagent mechanism exists, or run them sequentially — the interview prompt and schema are unchanged.

## Step 5 — Extract and synthesize (you, not an agent)

- Results live in the workflow return AND `<transcriptDir>/journal.jsonl` — parse the journal with Node into one `interviews.md` (it will exceed the Read cap; read it in offset/limit chunks, all of it).
- Synthesize yourself. Report depth scales with scope (light review → tighter report). The report must contain: methodology + panel composition; score distribution table with mean/median; **what united them** (near-universal findings with counts); most-loved features (retain list); most-disliked; sharpest criticisms quoted in full; verbatims throughout; willingness-to-pay tiers; **"things only one agent noticed — and you'd regret ignoring"** (singleton insights); a short prioritized action list split into "for the product today" vs "if it becomes X".
- File everything (report, interviews.md, brief, personas.json) in the project's docs folder — never loose in the working-directory root — and send the report to the user.

## Common mistakes

| Mistake | Fix |
|---|---|
| Passing brief/personas via Workflow `args` | Embed as constants in the script (see template) |
| Showing agents source code, repo paths, or an engineer's catalog | Agents get the consumer brief only |
| Personas that are demographic clones with different cities | Vary the product-relevant dimension and quirks hardest |
| Skipping recon and writing the brief from memory | Screenshot the real product; quote real copy |
| Synthesis that averages opinions into mush | Preserve dissent, count convergence, quote verbatims, surface singletons |
| Re-running the whole workflow for one failed agent | Re-run only that persona via Agent tool and merge |
| Asking the user how many agents | Pick 10–30 from scope; only a user-stated number overrides |
