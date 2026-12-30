> [!INTERVIEW]
> - **AI system design rounds** probe evals, guardrails, versioning and cost. The full treatment, with a "Say this" outline per point, is [Working with AI systems](#/ai/working-with-ai) {ours}.
> - **"How did you measure an LLM feature?"** comes up in AI questions ([AI questions](#/ai/ai-questions)). The quality SLI below is the answer {ours}.

> [!JOB]
> - An LLM feature runs through the same craft as any other service: staged rollouts, SLOs and postmortems {ours}.
> - Output quality is an SLI that can page, next to latency and errors {ours}.
> - Every quality incident ends as new eval cases, so it can't silently return {ours}.

> [!TLDR]
> - **Ship it like code:** pin the model, version prompts, then shadow, canary and ramp with automatic rollback.
> - **Add a quality SLI to its SLOs,** such as the pass rate of sampled outputs scored by a judge, next to time to first token and error rate.
> - **Write postmortems for quality incidents,** not only outages, and turn each one into new eval cases.
> - **Everything else** (evals, guardrails, cost levers, compliance) lives on [Working with AI systems](#/ai/working-with-ai).

## Practices {#practices}

Our synthesis {ours}. Each practice reuses a craft page; the LLM-specific detail lives in the linked point on the AI page.

1. **Ship a prompt or model change like a binary.** Pin the model ID and version every prompt. Each change goes through the [staged pipeline](#/rollouts/pipeline): shadow traffic, a canary, then a ramp with automatic rollback ([Versioning](#/ai/versioning)).
2. **Page on quality as well as uptime.** Add a quality SLI, e.g. the pass rate of sampled outputs scored by a judge, beside time to first token and error rate. Give it an error budget and a [burn-rate alert](#/slos/burn-rate) ([Evals](#/ai/evals), [Observability](#/ai/observability)).
3. **Close every quality incident with eval cases.** Write a [postmortem](#/postmortems/script) for quality incidents too, with "added N cases to the eval set" as an action item ([Feedback loops](#/ai/feedback)).
4. **Apply the rest of the shelf unchanged:**

| Craft page | What it means for an LLM feature | LLM detail |
|---|---|---|
| [Reliability patterns](#/reliability) | Deadlines, retries in one layer with a budget, and idempotency keys on any tool call with side effects | [Retries](#/ai/retries) |
| [Cost awareness](#/cost) | Tokens are a usual cost surprise; put them in the design doc's [cost section](#/cost/template) | [Cost and speed](#/ai/cost-speed) |
| [Security and privacy](#/security) | Secrets never go in prompts, and PII stays out of logs and traces | [Security](#/ai/security), [Compliance](#/ai/compliance) |
| [Code review](#/code-review/ai-code) | For AI-written code, the author proves it works: a watched run and a test that fails on revert | None |

## Script: LLM launch review {#script}

Run this before an LLM feature takes real traffic. Each line comes from a practice above {ours}.

> [!SCRIPT] · LLM launch review
> ```text
> Model: <pinned model ID> · Prompt version: <id>
> Eval set: <link, N cases, pass rate>
> Rollout: shadow → canary <%> → ramp
> Automatic rollback on: <quality SLI, error rate, time to first token>
> SLOs: quality pass rate <target> · error rate <target>
>       time to first token <percentile, target>
> Traces: logged per request, enough to replay a bad answer
> Quality incident path: postmortem → new eval cases
> Cost per request: <$> · Owner of this spend: <team>
> ```

## Failure modes {#failure-modes}

Each is one of the practices above, skipped {ours}.

- Prompt edits shipped as config, skipping the staged path.
- Uptime SLOs only, so a drop in answer quality pages nobody.
- Quality incidents closed without new eval cases, so they come back.
- A floating model alias instead of a pinned model, so behaviour changes under you.

<details class="more"><summary>Considered and left out (1)</summary>

| Item | Why it's out |
|---|---|
| A full six-stage LLM lifecycle table | It restated [Working with AI systems](#/ai/working-with-ai) (rule 3). Cut to the links that reuse this shelf's craft |

</details>
