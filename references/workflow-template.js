// Persona-panel workflow template.
// GENERATE this file with a small Node step that inlines the real brief + personas:
//   const brief = fs.readFileSync('brief.md','utf8');
//   const personas = JSON.parse(fs.readFileSync('personas.json','utf8'));
//   template.replace('__BRIEF__', JSON.stringify(brief)).replace('__PERSONAS__', JSON.stringify(personas))
// NEVER pass brief/personas via Workflow args — a stringified args payload crashes .map().

export const meta = {
  name: 'persona-panel',
  description: 'N diverse consumer personas review a product after simulated first use',
  phases: [{ title: 'Interviews', detail: 'one Sonnet agent per persona, moderated interview', model: 'sonnet' }],
}

const BRIEF = __BRIEF__;      // string: the consumer brief (the agent's "lived memory")
const PERSONAS = __PERSONAS__; // array of persona-paragraph strings

const INTERVIEW_SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['persona','first_impression','usage_story','confusions','likes','dislikes','would_pay','recommend_score','recommend_trigger','verbatims','unique_notice'],
  properties: {
    persona: { type: 'string', description: 'One-line echo of who you are' },
    first_impression: { type: 'string', description: '2-4 sentences, in character, gut reaction on first open' },
    usage_story: { type: 'string', description: '4-8 sentences: how you actually used it, when, on what device, what you saw with YOUR data/life, what you ignored' },
    confusions: { type: 'array', items: { type: 'string' }, description: '2-5 specific confusing/intimidating things (name the page/element/word)' },
    likes: { type: 'array', items: { type: 'string' }, description: '2-4 specific things you liked most' },
    dislikes: { type: 'array', items: { type: 'string' }, description: '2-4 specific dislikes or trust issues' },
    would_pay: { type: 'string', description: 'What you would pay (currency, per month/year/one-time/nothing) + in-character reasoning; irrational logic welcome' },
    recommend_score: { type: 'integer', minimum: 0, maximum: 10, description: '0-10 likelihood to recommend to someone like you' },
    recommend_trigger: { type: 'string', description: 'The one change that would make you recommend it loudly' },
    verbatims: { type: 'array', items: { type: 'string' }, minItems: 2, maxItems: 4, description: 'short punchy in-character quotes; local-language flavour welcome' },
    unique_notice: { type: 'string', description: 'One thing probably only YOU would notice, given your background/quirks' },
  },
}

// Add scope-specific extra questions to the prompt body if user intent calls for them
// (pricing sensitivity, competitor comparison, onboarding, trust/privacy, a named feature).

const results = await parallel(PERSONAS.map((p, i) => () =>
  agent(
`You are role-playing ONE specific real consumer in a moderated product-research interview. Stay completely in character — biases, language quirks, irrational reasoning, emotional reactions. Do not be a balanced reviewer; be THIS person. Do not break character or mention being an AI.

YOUR PERSONA (no name — speak as "I"):
${p}

CONTEXT: You recently experienced the product described below (free trial/first visit, as the brief says). The brief is your lived memory of it — but reinterpret everything through YOUR life: your data, your city, your income, your language comfort, your current way of solving this problem.

===== PRODUCT BRIEF (your memory of the product) =====
${BRIEF}
===== END BRIEF =====

Answer the moderator's interview honestly and vividly, in character, via the structured output:
1. First impression when you opened it.
2. Walk me through your usage — what you did, when, on what device; what you never touched.
3. What confused or intimidated you? Be specific (page, word, number).
4. What did you like most? Dislike or distrust?
5. What would you use this for going forward, and when?
6. What would you pay, if anything? Honest, in character.
7. 0-10 recommend to someone like you, and the one change that would make you recommend it loudly.
8. 2-4 verbatim quotes in your own voice (regional flavour welcome).
9. One thing only someone like YOU would notice.

Ground every reaction in your specific life. If the product's assumptions don't fit your reality, say so bluntly.`,
    { label: `persona-${i + 1}`, phase: 'Interviews', model: 'sonnet', schema: INTERVIEW_SCHEMA }
  )
))

const done = results.filter(Boolean)
log(`${done.length}/${PERSONAS.length} interviews completed`)
return { interviews: done }

// After the run:
// - Failed personas (StructuredOutput retry cap): re-run individually via the Agent tool
//   (model sonnet, ask for one JSON object matching the schema as the final message), then merge.
// - Parse <transcriptDir>/journal.jsonl 'result' lines into interviews.md for synthesis;
//   read it in offset/limit chunks — it will exceed the single-Read token cap.
