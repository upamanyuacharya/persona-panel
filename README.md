# 🧑‍🤝‍🧑 Persona Panel

**Run a simulated focus group on anything you've built — in about 15 minutes.**

Persona Panel is an agent skill. Give it your app, website, landing page, or product idea. It creates 10–30 wildly different simulated consumers, lets each one "use" your product, interviews every one of them in character, and hands you a research report: what people loved, what confused them, what they'd pay, and the one insight you'd regret ignoring.

No sign-ups. No recruiting. No waiting three weeks for a research agency.

---

## 🎯 What it does, in 30 seconds

1. **You say:** "Run a persona panel on my app."
2. **The skill looks at your product** — takes screenshots, reads the real copy on your screens.
3. **It writes a consumer brief** — a plain-language description of what a first-time user sees and does. *(The panel never sees your code.)*
4. **It invents 10–30 distinct personas** — different ages, cities, incomes, tech comfort, biases, and life situations. A retired paper-file hoarder. A privacy-paranoid teen. A time-poor executive who delegates everything.
5. **Each persona "uses" your product for a week**, then sits a moderated interview: first impression, confusions, likes, dislikes, willingness to pay, 0–10 recommend score, and quotes in their own voice.
6. **You get one synthesized report** — convergent findings with counts, verbatim quotes, pay tiers, and singleton insights only one persona caught.

```mermaid
flowchart LR
    A["🗣️ Your request"] --> B["📸 Recon<br/>screenshots + real copy"]
    B --> C["📄 Consumer brief<br/>(no source code)"]
    C --> D["🎭 10–30 personas<br/>maximally different"]
    D --> E["🎤 Parallel interviews<br/>one agent each, in character"]
    E --> F["📊 Synthesis report<br/>loves · confusions · pricing · singletons"]
```

---

## 🤔 Why this exists

Real user research is the gold standard. It is also slow, expensive, and usually skipped. Most solo builders and small teams ship with **zero** outside eyes on the product. The first honest feedback arrives as a churn number.

A simulated panel is not a replacement for real users. It is the thing you can actually do **today, before shipping**, and it is shockingly good at catching a specific class of problem: **fit blindness**.

You built the product for someone like you. The panel is built to *not* be you:

- 🈳 The English-only interface your users' parents can't read
- 💸 The pricing page that assumes a payment reality most of your market doesn't live in
- 😨 The bold red "SEVERE" label that reads as data to you and as a 2am panic attack to a caregiver
- 🔒 The proud "PRIVATE" badge that a stigma-conscious user reads as a spotlight, not a shield
- 🕳️ The empty dashboard panel that quietly makes your poorest users look like your sickest ones

Every one of those examples came from a real panel run. One persona out of thirty caught each of them. That's the point: **diversity of simulated eyes finds what one pair of real eyes — yours — structurally cannot.**

---

## 📊 What the report looks like

Every panel produces one report with this skeleton:

| Section | What you learn |
|---|---|
| 🧮 **Scorecard** | 0–10 recommend distribution, mean, median — and *who* sits at the floor and ceiling |
| 🤝 **What united them** | Findings that 20+ personas hit independently, with counts |
| 💚 **Retain list** | The features every persona class loved — do not touch these |
| 💢 **Sharpest criticisms** | The most cutting critiques, quoted in full |
| 💰 **Willingness to pay** | Price tiers by segment, with each persona's (sometimes irrational) reasoning |
| 💎 **Singleton insights** | Things only ONE persona noticed — often the most valuable section |
| ✅ **Action list** | Prioritized fixes, split into "for the product today" vs "if it becomes a product" |

Personas answer **in character**, in their own voice, local-language flavor included. Irrational answers are kept on purpose — real consumers are irrational too.

> *"Photo daalo, number khud aa jaata hai — ye jaadu jaisa hai."* (Drop a photo in, the numbers appear by themselves — it's like magic.)
>
> *"Two tabs, two different opinions about whether my numbers are stable — pick a story and tell it consistently."*
>
> *"This is written for big-hospital people, not for us who stand in the queue."*

---

## 🧪 Use cases — way beyond website reviews

The panel works on **anything a consumer can experience**, digital or not:

| Use case | Example prompt |
|---|---|
| 📱 **Full app audit** | "Run a persona panel on my finance dashboard — full user-journey audit, 30 agents." |
| 🛬 **Landing page check** | "Persona panel on my landing page — light review, just first impressions and whether they'd click Sign Up." |
| 💳 **Pricing page** | "Have a panel react to this pricing page. I mainly want willingness to pay per segment." |
| 🚪 **Onboarding flow** | "Panel the signup flow — where do people bail, and why?" |
| 📄 **A report or deck** | "Would a panel of investors actually read this 40-page PDF? Where do they stop?" |
| 📚 **Docs / README** | "Panel my README as 12 developers of varying seniority — can they install it without help?" |
| 💡 **Pre-build concept** | "No product yet — brief the panel from this feature spec and tell me who would use it." |
| 📦 **Physical product idea** | "Panel this packaging copy and price point for a consumer supplement." |
| ⚖️ **A/B on two designs** | "Run the same 15 personas over both homepage drafts and compare." |

If you can describe the experience in a page or three of plain prose, the panel can review it. Apps, dashboards, PDFs, decks, emails, store listings, product concepts — all fair game.

---

## 📦 Install

The skill is two files. Installing means putting the folder where your agent looks for skills.

### Claude Code

```bash
git clone https://github.com/upamanyuacharya/persona-panel.git ~/.claude/skills/persona-panel
```

Restart your session. Done — the agent auto-discovers it. Trigger with anything like "run a persona panel on X".

### Codex CLI, Copilot CLI, Gemini CLI

These runtimes all recognize the cross-runtime skills directory:

```bash
git clone https://github.com/upamanyuacharya/persona-panel.git ~/.agents/skills/persona-panel
```

### Any other harness (or plain chat)

No skills system? The skill is just instructions. Paste the contents of [`SKILL.md`](SKILL.md) into your agent's context (system prompt, project instructions, or the chat itself) and then make your request. If the harness has no parallel-subagent tool, the agent can run the interviews sequentially — slower, same output.

**Requirements:** an agentic harness that can (a) take screenshots or read your product's pages, and (b) spawn sub-agents. Claude Code with Sonnet-class subagents is the reference setup. The panel agents are deliberately **Sonnet** — smart enough to stay in character, cheap enough to run thirty of.

---

## 🗣️ Prompting tips

The skill parses your intent, so plain requests work. But you get sharper results if you:

1. **Name the scope.** "Full audit" vs "just the landing page" changes everything — brief length, agent count, interview depth.
2. **Name the market if it isn't obvious.** "All personas in Brazil" / "US enterprise buyers" / "tier-2 India". Otherwise the skill infers it from your product's screens.
3. **State your real question.** "I mainly want to know if anyone would pay" or "I want to know what scares first-time users." The skill folds targeted questions into every interview.
4. **Set the count only if you care.** It picks 10–30 automatically (light review ≈ 10–15, full audit ≈ 20–30). Say "50 agents" and it obeys.
5. **Ask for hostile fits.** "Include people this was NOT built for" — they produce the sharpest findings. (The skill does this by default, but leaning in helps.)
6. **Give access.** A live URL is best. A gated app? Point the skill at the repo so it can run a dev server and screenshot locally. No product yet? Hand it the spec.

### 💡 Pro tip: teach your agent its model routing

The panel is opinionated: **interview agents are always Sonnet-class** — never a small/fast model (they break character), never your top model (30× the cost for no gain). If your `CLAUDE.md` / `AGENTS.md` already routes subagent models, the skill slots right in. If not, add something like this to your global instructions:

```markdown
## Subagent model policy
- Default subagent model: sonnet-class (in-character simulation, research, implementation subtasks).
- Escalate to the top model only for hard reasoning or taste-sensitive review.
- Never drop to a small/fast model for persona or review work.
```

---

## ⚠️ Honest limits

- **Simulated ≠ real.** These are language-model consumers. Treat findings as *directional* — strong hypotheses to verify, not statistics. When the panel and a real user disagree, the real user wins.
- **Convergence is signal, precision is not.** If 24 of 30 personas trip over the same button, believe it. If one persona says they'd pay exactly $7/month, don't build your pricing model on it.
- **The panel inherits model biases.** It's better at simulating consumers well-represented in training data. Exotic niches come out flatter.
- **It measures fit, not correctness.** It will not find your bugs. Run a code review for that.

---

## 🗂️ What's in this repo

```
persona-panel/
├── SKILL.md                       # The skill — the full process an agent follows
├── references/
│   └── workflow-template.js       # Parallel-interview script template + interview schema
└── README.md                      # You are here
```

## 📄 License

MIT. Use it, fork it, panel your competitor's landing page with it.
