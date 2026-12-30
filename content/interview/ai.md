> [!INTERVIEW]
> - **Where it shows up:** a 45-60 min AI-assisted coding round, LLM features inside system design, and "how do you use AI?" in behavioral rounds. Everywhere else, assume no AI until a recruiter confirms it in writing ([policy table](#/ai/policy)).
> - **What it decides:** judgment, not prompting tricks. Read, test, plan, delegate small pieces, verify every diff, and own the decisions.

> [!JOB]
> - **Carries over:** each of the [13 points](#/ai/working-with-ai) is a habit for shipping an LLM feature: an eval set that gates CI, pinned models, replayable traces, idempotent tools {ours}. Before launch, run the [LLM launch review](#/llm-production/script).
> - **Count it twice:** the RAG app with evals and traces ([week 2](#/ai/practice)) is also your AI interview story. Reviewing AI-written PRs at work: [Code review](#/code-review/ai-code).

> [!TLDR]
> - **AI rounds are real at several targets.** Meta expects you to use its built-in assistant in many interviews for select roles, design included ([Meta hiring process, checked Dec 2026](https://www.metacareers.com/hiring-process/) {H}). Google is piloting a Gemini round, and candidates report AI rounds at Stripe, Rippling, Uber, Databricks and Cloudflare ([policy table](#/ai/policy)).
> - **Default rule: no AI unless told.** Ask every recruiter in writing which rounds allow it and which tool.
> - **Classic coding stays.** Meta, Google and Stripe keep at least one no-AI coding round, so keep weekly no-AI DSA ([Coding](#/coding)).
> - **Scored on judgment.** Meta's AI round reuses its normal four-part coding rubric ([Hello Interview, checked Dec 2026](https://www.hellointerview.com/blog/meta-ai-enabled-coding) {M}). Over-reliance gets flagged ([Rippling](#/ai/policy)), and HackerRank's report shows the panel your whole chat ([HackerRank help, checked Dec 2026](https://hackerrank-knowledge-base.help.usepylon.com/articles/4698145256) {H}).
> - **Your 13 "Working with AI systems" points are the syllabus for both goals** ([the list](#/ai/working-with-ai)).
> - **Six weeks at 5-6 h:** a RAG app with evals, a guarded agent, 8-10 AI-assisted drills, 3-4 AI design mocks ([plan](#/ai/practice)) {ours}.

## How AI aptitude is tested {#formats}

| Format | What it looks like | Prepare with |
|---|---|---|
| **AI-assisted coding** | 45-60 min with a built-in assistant: fix, extend and optimise one multi-file project | [The coding round](#/ai/ai-coding) |
| **AI system design** | Design an LLM feature, RAG assistant or agent | [The design round](#/ai/ai-design) |
| **LLM questions in other rounds** | "How would you evaluate it? What if the model is wrong?" | [Your 13 points](#/ai/working-with-ai) |
| **"How do you use AI?"** | Your tools, how you check them, a time AI was wrong | [AI questions](#/ai/ai-questions) |
| **LLM take-home** | Build a small RAG app or agent, then walk through it | Skip: reported for AI-engineer roles, not senior generalist loops at your targets |

Sources: [Hello Interview, checked Dec 2026](https://www.hellointerview.com/learn/ai-coding/overview/introduction) {M}, [techinterview.org, 2026](https://www.techinterview.org/post/3233476824/ai-engineer-interview-rag-agents-evals/) {L}.

## AI policy at your targets {#policy}

Checked 2026-12-30. Rules vary by team, office and level, so treat every row as a question for your recruiter. Each company name links to its full AI-tool section.

| Company | AI in the loop (as reported) | Confidence | Sources |
|---|---|---|---|
| [Google](#/google/ai) | No AI by default. A Gemini "code comprehension" pilot from H2 2026 (read, debug and optimise existing code) started with early and mid-career roles on select US teams; it has spread but is still a pilot. A spokesperson said AI fluency is required for all SWE jobs. **L5:** not a reported pilot loop, so expect a standard loop with system design | Pilot: high. L5, India, UK: low | [Entrepreneur, May 2026](https://www.entrepreneur.com/business-news/google-is-testing-a-new-rule-transform-job-interviews) {M}, [Tech Times UK, Oct 2026](https://www.techtimes.co.uk/google-ai-fluency-software-engineering-interviews-1809326) {M}, [thita.ai, Nov 2026](https://thita.ai/blog/interview/google-ai-debugging-ai-system-design-rounds) {L} |
| [Meta](#/meta/ai) | **Official:** in select roles, many interviews include a CoderPad assistant you are "expected to use", design interviews too (with Mermaid diagrams); outside AI is banned; a practice session is in your Career Profile. **Reported:** the 60-min AI round replaced one of two onsite coding rounds from Oct 2025 (reported up to E7); the other stays no-AI (one aggregator says both went AI in 2026: unverified) | Official: high. Round details: medium-high | [Meta hiring process, checked Dec 2026](https://www.metacareers.com/hiring-process/) {H}, [Hello Interview, checked Dec 2026](https://www.hellointerview.com/blog/meta-ai-enabled-coding) {M}, [AlgoMonster, Dec 2026](https://algo.monster/ai-coding-interview/meta) {L} |
| [Stripe](#/stripe/ai) | Written rule: no AI "unless otherwise agreed in writing". 2026 reports: an "AI Programming Exercise" on HackerRank at the onsite, in some senior loops instead of system design. Integration and Bug Squash stay no-AI | Rule: high. AI round: low-medium | [Stripe Candidate Recruiting Resource, Jun 2025](https://docs.google.com/document/d/1zvJkO2c7GzukHG-_oqc5wbOLajpuh5FjbmZPcZPU1o0/export?format=pdf) {H} {outdated}, [thita.ai, Nov 2026](https://thita.ai/blog/interview/stripe-interview-process-2026) {L} |
| [Rippling](#/rippling/ai) | Oct 2026 report: an AI-assisted phone screen, then an onsite round adding a feature to an existing app with HackerRank's assistant. One candidate "relied too heavily on AI" | Medium-low | [Hello Interview, checked Dec 2026](https://www.hellointerview.com/learn/ai-coding/overview/introduction) {M}, [PracHub, checked Dec 2026](https://prachub.com/interview-experiences/rippling-software-engineer-interview-experience-ai-coding-project-presentation-and-rejection) {L} |
| [Databricks](#/databricks/ai) | Conflicting. A Nov 2026 senior report had an algorithms round done with AI and a feature in a very large repo with up to three agents. A Q4 2026 guide reportedly says AI coding isn't a regular round | Low | [PracHub, Nov 2026](https://prachub.com/interview-experiences/databricks-senior-software-engineer-interview-experience-ai-hit-counter-and-a-large-repo-feature) {L}, [1Point3Acres, Q4 2026](https://www.1point3acres.com/interview/guides/databricks-interview-trend-2026q4) {L} |
| [Uber](#/uber/ai) | Varies by team: debug or extend a codebase with HackerRank's assistant (one task: a money-transfer app, Java or Go only). The recruiter tells you in advance | Low-medium | [Educative, Dec 2026](https://www.educative.io/interview/companies/uber/ai-assisted-coding-interview) {L} |
| [Cloudflare](#/cloudflare/ai) | A 45-min AI-assisted round in London and Austin loops. None confirmed in Bengaluru, where a Mar 2026 senior loop had an LLM ticket-batching design question | Low | [aceround, Oct 2026](https://www.aceround.app/blog/cloudflare-software-engineer-interview-ai-assisted-coding) {L} {vendor}, [LeetCode Discuss, Mar 2026](https://leetcode.com/discuss/post/7901539/cloudflare-sse-bangalore-march-2026-by-a-inmh/) {L} |
| [Microsoft](#/microsoft/ai) | **Official:** no outside help "unless explicitly permitted". 2026 reports: Copilot, Claude Code or ChatGPT approved in some rounds, mainly on CoreAI-related teams | Official: high. Loops: low | [Microsoft careers, checked Dec 2026](https://careers.microsoft.com/v2/global/en/hiring-tips) {H}, [PracHub, 2026](https://prachub.com/resources/microsoft-ai-assisted-coding-interview-guide-2026-tools-rules-and-scoring) {L} |
| [Harness](#/harness/ai) | **Official:** the India guide lists an "AI-based assessment" on an existing codebase, judged on engineering judgement, not tool use. Tools not stated | Stage: high. Format: unknown | [Harness India candidate guide, checked 2026-12-30](https://www.harness.io/company/careers/india/engineering-candidate-guide) {H} |
| [Airbnb](#/airbnb/ai), [Apple](#/apple/ai) | No published policy. Unconfirmed AI rounds in some Airbnb US onsites and some Apple AI/ML or manager loops; standard coding is usually AI-free | Low | [Educative Airbnb, checked Dec 2026](https://www.educative.io/interview/companies/airbnb) {L}, [Educative Apple, checked Dec 2026](https://www.educative.io/interview/companies/apple) {L} |
| [Rubrik](#/rubrik/ai), [Nutanix](#/nutanix/ai) | No senior AI rounds reported (Rubrik has one US intern-loop mention; Nutanix searched 2026-12-30). Assume classic rounds and ask | Low | [techprep.app, checked Dec 2026](https://www.techprep.app/blog/rubrik-interview-process) {L} |

**India and London loops:** Google's pilot started on US teams, and Cloudflare's AI round is reported in London and Austin. In India, expect classic coding to last longer but AI questions in design and behavioral rounds; still prepare the AI round, because pilots are spreading {ours}.

**Ask before every loop,** and write prompts you'd show a hiring committee: HackerRank's report includes your full chat with the assistant (HackerRank help, above).

> [!SCRIPT] {ours}
> Before my loop, could you confirm in writing which rounds allow AI tools, which tool or models are provided, whether I can paste code and run tests, and whether the assistant chat is shared with the panel?

## The AI-assisted coding round {#ai-coding}

**Meta's three phases, the best documented** ([Hello Interview, checked Dec 2026](https://www.hellointerview.com/blog/meta-ai-enabled-coding) {M} {vendor}):
1. **Bug fix:** usually non-algorithmic (type cast, off-by-one, wrong condition). AI rules vary by interviewer; read the code first.
2. **Core feature:** candidates estimate 120+ lines, harder than a LeetCode medium. AI use is expected.
3. **Optimisation:** bigger inputs expose a slow solution. Naming the fix and its trade-off scored well even unfinished.

**What gets scored.** Published rubrics (Meta, the Google pilot, Canva, Shopify) mix decomposition, code quality (including understanding the AI's code), verification, communication and judgment about when to use AI ([Entrepreneur, May 2026](https://www.entrepreneur.com/business-news/google-is-testing-a-new-rule-transform-job-interviews) {M}, [Canva Engineering, Jun 2025](https://canva.dev/blog/engineering/yes-you-can-use-ai-in-our-interviews) {H} {outdated}, [Hello Interview Shopify, checked Dec 2026](https://www.hellointerview.com/blog/shopify-ai-enabled-coding) {M}).

**A 60-minute workflow** (from [interviewing.io, checked Dec 2026](https://interviewing.io/blog/how-to-use-ai-in-meta-s-ai-assisted-coding-interview-with-real-prompts-and-examples) {M} and Hello Interview):
1. **Minutes 0-8, no AI.** Read the README, file tree and entry points; run the tests; say what each module does.
2. **Bug fix.** Reproduce with a failing test, then fix small bugs yourself. Use the AI to explain code, then check its claims.
3. **Plan before you prompt.** State approach, data structures and complexity first. Then delegate well-defined pieces: boilerplate, a helper, tests.
4. **Prompt like a ticket:** files and signatures, constraints ("don't change X's public API"), expected output, edge cases, "list your assumptions".
5. **Review every diff** as if a co-worker wrote it. Run tests after each change; add edge-case tests yourself.
6. **One file or function at a time.** Big multi-file rewrites are a common failure.
7. **Two failed prompts, then fix it by hand:** "Don't prompt your way out of it" (Hello Interview).
8. **Optimisation:** name the bottleneck, give two options with trade-offs, build one.
9. **Last 3 minutes:** what works, what's untested, what you'd do next.

> [!WARNING] Expect a weaker assistant than yours
> interviewing.io warns of "a rather underpowered model", and candidates found the real assistant less helpful than in practice (Hello Interview). Drill on a small, cheap model.

**Senior signal** {ours}: keep the design open for the next phase, set up tests unasked, keep narrating while the AI works, and name the risks in its output.

**Drills:** take a problem from the [LLD problem set](#/lld/problem-set) and do it in 60 minutes with a small-model assistant, narrating aloud. Add a planted bug and a "make it 100x faster" phase.

## The AI system design round {#ai-design}

**Where it shows up:**
- **Meta:** design interviews run in CoderPad with Mermaid diagrams and the assistant ([Meta hiring process, checked Dec 2026](https://www.metacareers.com/hiring-process/) {H}). An older guide says AI is coding-only ([interviewing.io, Oct 2025](https://interviewing.io/blog/how-is-ai-changing-interview-processes-not-much-and-a-whole-lot) {M}); Meta's page is newer, so trust it and confirm.
- **Google:** AI product integration is reportedly required above entry level ([Tekedia, Oct 2026](https://www.tekedia.com/google-expands-ai-powered-hiring-tests-making-ai-fluency-mandatory-for-software-engineers/) {M}). Whether its "AI System Design" round means designing an AI system or designing with Gemini is unsettled (thita.ai, above), so prepare both.
- **Cloudflare Bengaluru** (ticket batching through an LLM, above) and **Databricks** ("document-processing pipeline for LLM use", [Aced, 2026](https://www.aced.io/blog/ai-engineer-interview-questions) {L}).

LLM-serving infrastructure ("Design ChatGPT": KV cache, GPU routing, streaming) is on [System design](#/system-design/llm-serving).

**Framework: classic design plus the LLM steps** {ours}
1. **Clarify:** what a good answer is, cost of a wrong one, first-token vs full-answer latency, scale, data sensitivity and region.
2. **Code or model:** code for deterministic steps, the model only for judgment over messy language ([point 6](#/ai/code-vs-agent)).
3. **High level:** gateway, orchestrator, retrieval and reranker, model router with fallbacks, tools, traces, feedback store ([Chip Huyen, Jul 2024](https://huyenchip.com/2024/07/25/genai-platform.html) {M}).
4. **Context pipeline:** ingest, chunk, embed, index, permission filters, re-index.
5. **Safety and quality:** guardrails on input, retrieval, output and actions, measured for wrongly blocked requests too; golden set, calibrated judge, A/B tests.
6. **Operations and evolution:** latency budget per hop, cost per request, quotas, retries, 10x growth, safe model upgrades.

**Worked outline: internal-docs assistant for 50k employees** {ours}
- **Requirements:** cited answers that respect document permissions; first token under ~2 s, streamed; index fresh within ~1 hour.
- **Estimate:** 250k questions a day is ~3 QPS, ~30 at a 10x peak. At ~4k input and ~500 output tokens, that's ~1B input and ~125M output tokens a day. Prefix caching and a small model for easy questions are the biggest cost levers.
- **Query path:** auth, hybrid retrieval with the **ACL filter inside the index query, not after**, rerank to 5-8 chunks, generate with a citations schema, check citations and PII, stream.
- **Evals:** 200-500 real questions with expected source docs; recall@k plus judged faithfulness, in CI on every prompt, model or chunking change.
- **Failures and security:** empty retrieval says "I don't know"; timeouts retry once, then fall back to a second model. Documents are untrusted input; no write tools; per-department index partitions.
- **Trade-offs to say:** bigger context vs better retrieval, reranker latency vs quality, freshness vs indexing cost.

## Working with AI systems: your 13 points {#working-with-ai}

Your list, in your order. Each point gives the facts, then a "Say this" outline that is also the habit to keep on the job {ours}.

### 1. Outputs vary: design for non-determinism {doc} {#nondeterminism}
- **Why:** sampling (temperature, top-p); serving-side batching that shifts results even at temperature 0 ([Thinking Machines, Sep 2025](https://thinkingmachines.ai/blog/defeating-nondeterminism-in-llm-inference/) {H}); and changes to model, prompt or retrieved docs.
- **Say this:**
  1. Shrink the output space (schemas, enums, short answers) and test properties, not strings.
  2. Run each eval case k times. pass@k means one of k tries succeeds, pass^k means all k do. Customer-facing agents need pass^k: 75% per try gives ~42% for three in a row ([Anthropic, Jan 2026](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) {H}).
  3. Log prompt version, model snapshot, parameters and retrieved doc IDs for replay; make actions idempotent ([point 9](#/ai/retries)).
- **Likely question:** "Why can temperature 0 still vary?"

### 2. Evals: define "good", keep a test set, rerun on every change {doc} {#evals}
- **Why:** without evals, every prompt tweak or model upgrade is a guess. Husain and Shankar call error analysis (reading real outputs, grouping failures) the most important eval activity, and spend 60-80% of development time on error analysis and evaluation ([AI Evals FAQ, Sep 2026](https://hamel.dev/blog/posts/evals-faq/) {H}).
- **Say this:**
  1. Agree success with the product owner: task success, faithfulness, safety, latency, cost.
  2. Build the set from real traffic and error analysis, not benchmarks.
  3. Code checks where possible; an LLM judge only for subjective criteria, with pass/fail rubrics, validated against human labels ([Pragmatic Engineer, Dec 2025](https://newsletter.pragmaticengineer.com/p/evals) {M}).
  4. For RAG, score retrieval (recall@k) separately from generation (faithfulness).
  5. Capability evals start at a low pass rate; regression evals sit near 100%. Move a saturated capability eval into regression (Anthropic, above).
  6. Gate CI on it, and add every incident as a case ([point 13](#/ai/feedback)).
- **Likely question:** "How do you know a prompt change helped?"

### 3. Failure modes {doc} {#failure-modes}

| Failure | Looks like | First fix |
|---|---|---|
| Hallucination | Invented facts, APIs, citations | Ground in sources, verify citations exist, allow "I don't know" |
| Wrong tool call | Wrong tool or arguments | Fewer, clearly named tools; schema validation ([Anthropic, Sep 2025](https://www.anthropic.com/engineering/writing-tools-for-agents) {H}) |
| Ignored instructions | Format drift | Key rules next to the task; validate and repair |
| Sycophancy | Agrees with a wrong premise | Ask for evidence; separate verifier |
| Truncation | Cut-off JSON | Token budgets; check the finish reason |
| Over-refusal | Declines valid requests | Tune guardrails; measure false positives |

- **Say this:** name the failure, then layer the fix: prevent (context, constrained output), detect (validators, sampled judging, user flags), contain (no irreversible action unchecked), learn (add to evals).
- **Likely question:** "Your bot cites a policy that doesn't exist. Fix it."

### 4. Check before acting: validate outputs, require human approval for risk {doc} {#check-before-acting}
- **Why:** model output is untrusted input. OWASP's 2025 list has Improper Output Handling and Excessive Agency ([OWASP, 2025 edition](https://genai.owasp.org/llm-top-10/) {H}); the Aug 2026 edition moves Excessive Agency up to LLM03 ([Akamai summary, Aug 2026](https://www.akamai.com/blog/ai/2026/aug/owasp-top-10-llm-applications-2026-realistic-security-model) {M}).
- **Say this:**
  1. The model proposes; deterministic code decides.
  2. Validate in layers: schema, business rules, allowlists, limits.
  3. Human approval by risk tier (reversibility, blast radius, money, PII), with a preview.
  4. Parameterised queries, escaped HTML, sandboxes, an audit log.
- **Example:** a refund agent proposes `{order_id, amount, reason}`; code checks ownership, the amount against the payment and policy cap, and the daily count. Small refunds run; large ones queue for a human; every execution carries an idempotency key.

### 5. Context: what goes into the prompt decides the answer {doc} {#context}
- **Why:** most "the model is dumb" bugs are context bugs: wrong chunks, stale data, missing permissions, noise. Anthropic warns of "context rot" as context grows ([Anthropic, 2025](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) {H}); Chroma found reliability drops with input length across 18 models ([Chroma, Jul 2025](https://www.trychroma.com/research/context-rot) {M}).
- **Say this:** retrieve, don't stuff (hybrid search plus reranking); filter by permission before retrieval; compact long history; fetch details through tools; put stable instructions first so they cache.
- **Likely question:** "Why not use a 1M-token context?"

### 6. Use code where code works: workflow vs agent {doc} {#code-vs-agent}
- **Why:** Anthropic separates workflows (predefined code paths) from agents (the model directs its own steps) and advises the simplest solution that works ([Anthropic, Dec 2024](https://www.anthropic.com/engineering/building-effective-agents) {H}). OpenAI says to check first whether deterministic code is enough ([OpenAI, Apr 2025](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf) {H}).

| Plain code | LLM step in a workflow | Agent |
|---|---|---|
| Known rules; money, auth | Fixed steps, one needs language judgment | Steps unknown in advance |
| High volume, low latency | Extraction, classification, summaries | Open-ended research or coding, result checkable |

- **Say this:**
  1. Stop at the lowest rung that works: code, one LLM call with retrieval, workflow, one agent, several agents {ours}.
  2. Name the patterns: prompt chaining, routing, parallelisation, orchestrator-workers, evaluator-optimizer (Anthropic).
  3. Split into several agents only when prompts carry many if-then branches or tools overlap; overlap matters more than tool count (OpenAI).
  4. Give agents step and token budgets, stop conditions and tool allowlists.
- **Likely question:** "When would you not use an agent?"

### 7. Versioning: pin models, version prompts {doc} {#versioning}
- **Why:** providers retire models and aliases move to new snapshots, so pin dated IDs and watch the deprecation pages ([OpenAI, checked Dec 2026](https://developers.openai.com/api/docs/deprecations) {H}, [Anthropic, checked Dec 2026](https://platform.claude.com/docs/en/about-claude/model-deprecations) {H}).
- **Sharpest edge:** vectors from different embedding models can't be compared, so a new embedding model means re-embedding everything.
- **Say this:** prompt registry with owners and changelog; log `{prompt_version, model_id, params}` per call; upgrade through evals, shadow traffic, then a 5%, 50%, 100% canary with automatic rollback; build the new index beside the old, then switch.

### 8. Observability: log inputs, outputs and tool calls so you can trace and replay {doc} {#observability}
- **Trace per request:** input, prompt version, model, retrieved doc IDs, every tool call (arguments, result, latency), output, tokens, cost, finish reason, guardrail decisions, feedback. OpenTelemetry's GenAI conventions are still in development, so expect attribute names to change ([GitHub, Jun 2026](https://github.com/open-telemetry/semantic-conventions-genai) {H}).
- **Say this:** dashboards for first-token and total latency (p95), errors, cost per tenant, guardrail rates, sampled judge scores and thumbs-down rate; PII redacted before logging; all metadata, sampled payloads.
- **Likely question:** "The bot gave a wrong answer yesterday. Debug it." Trace, check the chunks, replay with the fix, add an eval case.

### 9. Retries and fallbacks: timeouts, retries, safe actions that can run twice {doc} {#retries}
- **Why:** besides timeouts, 5xx and 429s, LLMs return bad JSON and cut-off output, and naive retries double side effects. Stripe's `Idempotency-Key` is the model answer: a repeated key returns the saved result ([Stripe docs, checked Dec 2026](https://docs.stripe.com/api/idempotent_requests) {H}).
- **Say this:**
  1. Timeouts for first token and for the whole request; retries, backoff and budgets as for any remote call ([Reliability](#/reliability/rules)).
  2. An idempotency key on every side-effecting tool (conversation ID plus step).
  3. Send validator errors back once or twice, then fail closed.
  4. Fallback chain: region, other model, cached answer, human. Exercise it, because untested fallbacks fail when needed ([Reliability](#/reliability/experts-disagree)).
  5. Long agent jobs on a queue with checkpoints.

### 10. Cost and speed {doc} {#cost-speed}
- **Why:** tokens drive both. Output tokens usually cost more and come out one at a time; reasoning models also bill thinking tokens.
- **Levers** {ours}:
  1. **Prompt caching:** stable prefix first. Anthropic bills cache reads at 0.1x base input (less on its newest models) and writes at 1.25x (5-minute) or 2x (1-hour) ([Anthropic docs, checked Dec 2026](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) {H}).
  2. **Routing:** small model first, escalate on low confidence.
  3. **Shorter prompts and outputs;** batch APIs for offline work; exact-match response caching.
  4. **Streaming** for perceived latency.
- **Say this:** cost = requests × (input tokens × input price + output tokens × output price); budget latency per hop; check each lever against evals.
- **Likely question:** "p95 is 8 s and we need 2 s."

### 11. Security: prompt injection, data leaks, PII, least privilege {doc} {#security}
- **Know the list:** OWASP LLM Top 10 2025, led by Prompt Injection and Sensitive Information Disclosure ([OWASP, 2025 edition](https://genai.owasp.org/llm-top-10/) {H}). The Aug 2026 edition keeps those two on top and broadens System Prompt Leakage into Hidden Context Exposure (Akamai, above); use the 2025 names unless you've read it.
- **For agents:** OWASP's Agentic Top 10 opens with Agent Goal Hijack and Tool Misuse ([OWASP, Dec 2025](https://genai.owasp.org/ai-security-initiative/top-10-for-agentic-applications/) {H}).
- **Lethal trifecta:** private data, untrusted content and a way to send data out, together, invite leaks ([Simon Willison, Jun 2025](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/) {H}). Remove one leg, usually outbound {ours}.
- **Say this:** read-only scoped tools; authorisation in code, never the prompt; tenant-filtered indexes; no secrets in prompts; allowlisted output URLs; PII redacted; token quotas; injection cases in evals.
- **Likely question:** "Can a better system prompt stop injection?" Not reliably; design for containment.

### 12. Compliance: where data goes, how long it's kept, which region {doc} {#compliance}
- **Know the flow:** what leaves for the provider, training use (commercial APIs generally don't train on API data by default: [OpenAI, checked Dec 2026](https://openai.com/enterprise-privacy/) {H}), retention, and region.
- **Name, don't recite:**
  - **GDPR:** erasure must reach vector stores, caches and logs.
  - **India DPDP:** core duties apply from 13 May 2027 ([Hogan Lovells, Nov 2025](https://www.hlc.com/en/publications/indias-digital-personal-data-protection-act-2023-brought-into-force-) {M}); check whether a proposed shortening has been notified.
  - **EU AI Act:** high-risk duties for AI in hiring and credit move to 2 Dec 2027 ([Hogan Lovells, May 2026](https://www.hlc.com/en/publications/eu-legislators-agree-to-delay-for-highrisk-ai-rules) {M}).
- **Say this:** draw the data flow, classify fields, redact before the model, route by region, set retention per store, keep audit trails.

### 13. Feedback loops: capture corrections, feed them back into evals {doc} {#feedback}
- **What:** explicit signals (thumbs, edits to drafts) and implicit ones (retry, escalate, abandon) feed error analysis, then the eval set, then fixes.
- **Say this:** attach feedback to the trace ID; triage weekly; turn confirmed failures into regression tests; watch for bias (unhappy users click more); get consent before fine-tuning on it; report edit and escalation rates as KPIs.

## LLM fundamentals your list doesn't cover {#fundamentals}

| Concept | Be able to say | Source |
|---|---|---|
| Tokens, context | ~4 characters or ¾ of an English word per token; code and JSON cost more. Max output is a separate, smaller limit | [OpenAI help, checked Dec 2026](https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them) {H} |
| Vector search | ANN indexes such as HNSW trade a little recall for speed. Hybrid BM25 plus vector is the default; rerank the top 50-100 | [HNSW paper, 2016](https://arxiv.org/abs/1603.09320) {H} |
| RAG | Contextual retrieval cut failed top-20 retrievals by 49%, and by 67% with reranking | [Anthropic, Sep 2024](https://www.anthropic.com/news/contextual-retrieval) {H} |
| Prompt, RAG or fine-tune | Find the failure type first: missing knowledge points to RAG, inconsistent behaviour to fine-tuning. OpenAI's self-serve fine-tuning shut down 15 Dec 2026, so lead with RAG plus good prompts | [OpenAI, checked Dec 2026](https://developers.openai.com/api/docs/guides/optimizing-llm-accuracy) {H}, [OpenAI, checked Dec 2026](https://developers.openai.com/api/docs/guides/model-optimization) {H} |
| Tools and MCP | The model picks a tool and arguments; your code runs it. MCP is an open protocol under the Linux Foundation since Dec 2025; third-party MCP servers are a supply-chain risk | [MCP blog, Dec 2025](https://blog.modelcontextprotocol.io/posts/2025-12-09-mcp-joins-agentic-ai-foundation/) {H} |
| Latency | Prefill drives time to first token, decode drives total time. KV cache and batching are on [LLM serving](#/system-design/llm-serving) | [vLLM paper, 2023](https://arxiv.org/abs/2309.06180) {H} |
| LLM judges | Position and verbosity bias: randomise order and calibrate on human labels | [LLM-as-a-judge paper, 2023](https://arxiv.org/abs/2306.05685) {H} |
| Basics | Next-token prediction, pre- vs post-training, why models hallucinate, temperature | [Karpathy, Feb 2025](https://www.youtube.com/watch?v=7xTGNNLPyMI) {M} |

## "How do you use AI?" questions {#ai-questions}

**Expect:** how you use AI tools and where they fail you; a time AI-written code caused a bug; how you review AI-written PRs; how you measured an LLM feature. Reported at Rippling's recruiter screen ([dev.to, Dec 2026](https://dev.to/kevin2023code/rippling-interview-process-questions-263d) {L}) and in an Apple Hyderabad loop ([LeetCode Discuss, May 2026](https://leetcode.com/discuss/post/8137711/apple-swe-interview-experience-selected-pmdxu/) {L}). The answer skeleton is on [Behavioral](#/behavioral/ai-at-work).

**Numbers that show you measure rather than assume:**
- 84% of developers use or plan to use AI, but 46% distrust its accuracy vs 33% who trust it ([Stack Overflow survey, Jul 2025](https://survey.stackoverflow.co/2025/ai) {H}).
- DORA calls AI a "mirror and a multiplier" of a team's strengths and weaknesses ([Google blog, Sep 2025](https://blog.google/technology/developers/dora-report-2025/) {H}).
- METR found experienced developers 19% slower with AI in early 2025 ([METR, Jul 2025](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/) {H}). In Feb 2026 it said they are likely faster now, but its data can't size the gain ([METR, Feb 2026](https://metr.org/blog/2026-02-24-uplift-update/) {H}). Quote both or neither.

## Six-week practice plan {#practice}

About 5-6 h a week alongside DSA and system design; placement in the 16 weeks is on the [Study plan](#/study-plan/tracks) {ours}.

| Week | Focus | Done when |
|---|---|---|
| 1 | The 13 points and fundamentals; Anthropic's agents and context guides; the evals FAQ | You can explain each point aloud in 2 minutes |
| 2 | **Mini RAG app** over docs you know: hybrid search, reranking, citations | A 30-50 question eval set with recall@5 and faithfulness runs in CI |
| 3 | **Small tool-using agent** with schema checks, approval for writes, idempotency keys and a step budget | It survives one injection attack you wrote |
| 4 | **AI-assisted drills**, 2 × 60 min ([format](#/ai/ai-coding)) | Self-scored on Meta's four areas, with over-reliance noted |
| 5 | **3 AI design mocks**: internal-docs assistant, refund agent, 10M-tickets-a-day summariser | Cost and latency estimates on each; one mock with a peer |
| 6 | **Company polish:** Meta practice session and a Mermaid design mock; Gemini code reading (Google); HackerRank multi-part builds plus no-AI Integration and Bug Squash (Stripe); a large-repo agent task (Databricks) | Written AI-policy answer from each recruiter |

Every week: one or two timed **no-AI** DSA sessions ([Coding](#/coding)).

## AI prep checklist {#checklist}

- [ ] Each recruiter has answered the AI script in writing {id:ai-recruiter-policy}
- [ ] Can explain all 13 points with an example and a failure story {id:ai-13-points}
- [ ] Can explain each fundamentals row in two minutes {id:ai-fundamentals}
- [ ] Can name the main OWASP LLM and agentic risks and the lethal trifecta, and design around them {id:ai-security}
- [ ] Built and can demo a RAG app with evals and an agent with approval and idempotency {id:ai-builds}
- [ ] Done 8 or more timed AI-assisted drills on a weak model, narrating {id:ai-drills}
- [ ] Done 3 or more AI design mocks with cost maths, an eval plan and a security section {id:ai-design-mocks}
- [ ] Can estimate an LLM feature's daily cost in under 2 minutes {id:ai-cost-estimate}
- [ ] Have 2-3 stories: how you use AI, a time it was wrong, how you review AI-written code {id:ai-stories}

## AI prep resources {#resources}

| Need | Resource | Why | Fallback |
|---|---|---|---|
| AI-assisted coding round | [Hello Interview AI coding hub, checked Dec 2026](https://www.hellointerview.com/learn/ai-coding) {M} {vendor} | Best-documented walkthroughs of Meta's and Shopify's rounds | [interviewing.io Meta guide, checked Dec 2026](https://interviewing.io/blog/how-to-use-ai-in-meta-s-ai-assisted-coding-interview-with-real-prompts-and-examples) {M}: if the hub doesn't match your loop; shows real prompts |
| Workflow vs agent | [Anthropic, Building effective agents, Dec 2024](https://www.anthropic.com/engineering/building-effective-agents) {H} | Short; the source of the pattern names | [OpenAI agents guide, Apr 2025](https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf) {H}: if you need guardrail layers and agent-split rules |
| Evals | [Husain and Shankar, AI Evals FAQ, Sep 2026](https://hamel.dev/blog/posts/evals-faq/) {H} | Error analysis first; current edition | [Anthropic, Demystifying evals, Jan 2026](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) {H}: if you're evaluating an agent |
| Context | [Anthropic, Effective context engineering, 2025](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) {H} | Point 5 in one read | None needed |
| LLM security | [OWASP LLM Top 10, 2025 edition](https://genai.owasp.org/llm-top-10/) {H} | The list interviewers name | None needed |
| Platform building blocks | [Chip Huyen, Building a GenAI Platform, Jul 2024](https://huyenchip.com/2024/07/25/genai-platform.html) {M} | Every box of an AI design answer | None needed |
| LLM basics | [Karpathy, Deep Dive into LLMs, Feb 2025](https://www.youtube.com/watch?v=7xTGNNLPyMI) {M} | The two-minute basics in one sitting | None needed |

No book for this page. Machine-coding sets live on [LLD](#/lld/problem-set) and no-AI DSA lists on [Coding](#/coding/patterns).

## Where AI experts disagree {#disagree}

| Question | Positions | Our call |
|---|---|---|
| When to start evals | Husain and Shankar: write evaluators only for failures you've seen ([FAQ, Sep 2026](https://hamel.dev/blog/posts/evals-faq/) {H}). Anthropic: start early with 20-50 tasks from real failures ([Jan 2026](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) {H}) | Both start from real failures. Say: "a small set built from observed failures, then grow it." {ours} |
| Agent frameworks | Anthropic: start with raw APIs. Chip Huyen: starting too complex is a pitfall ([Jan 2025](https://huyenchip.com/2025/01/16/ai-engineering-pitfalls.html) {M}). OpenAI's guide builds on its own Agents SDK | Plain APIs by default; name a framework only if you can explain what it does underneath {ours} |

<details class="more"><summary>Considered and left out (7)</summary>

| Item | Why it's out |
|---|---|
| A 2025-2026 timeline | Dates sit inline and in the policy table (rule 3) |
| Company-attributed AI-engineer prompts (Scale AI, Sierra, xAI, Anthropic) | AI-engineer loops, not generalist backend |
| *AI Engineering* (Huyen); ByteByteGo's *Generative AI System Design Interview* | Newer free sources cover evals; the ByteByteGo book targets ML-engineer rounds ([Books](#/books)) |
| The full OWASP 2026 order; fine compliance dates (DPDP phases, EU watermarking) | Not checked against primary text, or too fine for an interview |
| Amazon's GenAI ban and Canva's AI-first round as context rows | Not your targets; Canva's rubric is used in the coding section |
| Eval sample sizes (30+ traces, 100-200 labels) as a disagreement row | Dropped in expert curation; error analysis and judge validation are in point 2. Other expert drops: [Experts](#/experts/left-out) |
| Eugene Yan's LLM patterns (2023); Karpathy's tokenizer lecture | Older or deeper than loops test |

</details>
