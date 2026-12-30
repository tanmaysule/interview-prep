> [!INTERVIEW]
> - This page is a dev fixture. It uses every Markdown convention once, so the shell, search and the curation check run on real-looking content {ours}.
> - Example round signal: propose an idempotency key on every write endpoint ([Stripe docs, idempotent requests](https://docs.stripe.com/api/idempotent_requests) {H}).

> [!JOB]
> - Same rule at work: a retried write must never charge a customer twice. See [Idempotent writes](#/dev-sample/idempotent-writes).
> - Keep a brag document from day one; it later feeds the story cards ([Evans, brag documents](https://jvns.ca/blog/brag-documents/) {H}).

> [!TLDR]
> - **The two-goal strip comes first**, then this TL;DR, with 6 bullets at most.
> - **Every H2 carries a stable id** such as `{#practices}`, so links survive a rename.
> - **Every source link carries a badge:** {H} official, {M} trusted secondary, {L} a single report.
> - **Labels say whose view it is:** {ours}, {vendor}, {doc} and {outdated}.
> - **Books are named by ID only**, for example Books B2.
> - **Checklists save on this device**, and scripts have a Copy button.

## Badges and labels {#badges}

| Write | Renders as | Example |
|---|---|---|
| `{H}` | High: primary or official source | [Stripe docs, idempotent requests](https://docs.stripe.com/api/idempotent_requests) {H} |
| `{M}` | Medium: trusted secondary source | [Hello Interview, delivery framework](https://www.hellointerview.com/learn/system-design/in-a-hurry/delivery) {M} |
| `{L}` | Low: a single report or forum post | [LeetCode Discuss, Google 2026 report](https://leetcode.com/discuss/post/8546037/google-2026-interviews-8-leetcode-proble-6c8a/) {L} |
| `{ours}` | Our synthesis | Run one framework the same way every time {ours} |
| `{vendor}` | Vendor data | Experienced engineers did worse than new grads on a first mock ([interviewing.io, Roblox post](https://interviewing.io/blog/roblox-eng-manager-practices-on-interviewingio) {vendor} {M}) |
| `{doc}` | From your doc | [Example doc link](https://example.com/sample-doc-link) {doc} |
| `{outdated}` | May be outdated | Safari's 7-day cap on script-written storage ([WebKit blog, Mar 2020](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/) {H} {outdated}) |

## Callouts {#callouts}

> [!NOTE]
> Callouts use GitHub's alert syntax, so this file also previews well on GitHub ([GitHub Docs, alerts](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax#alerts) {H}).

> [!TIP]
> Open the curation check at `#/lint` before every commit that touches `content/` {ours}.

> [!WARNING] Not ready by the date? Postpone.
> At large companies with central hiring, postponing is usually fine. Ask for double your own estimate ([Lerner, interviewing.io](https://interviewing.io/blog/its-ok-to-postpone-your-interviews-if-youre-not-ready) {H}).

## Practices {#practices}

### Idempotent writes {#idempotent-writes}

1. **Send an idempotency key with every retried write.** The server stores the first result and replays it for repeats ([Stripe docs, idempotent requests](https://docs.stripe.com/api/idempotent_requests) {H}).
2. **Store the key in the same transaction as the side effect,** so a crash can't record one without the other {ours}.
3. **Rate-limit at the edge with a token bucket.** It allows short bursts and smooths the rest ([Stripe blog, Mar 2017](https://stripe.com/blog/rate-limiters) {H}).

### Practice loop {#practice-loop}

1. **Attempt the problem timed, on paper.** Then read a breakdown ([Hello Interview, delivery framework](https://www.hellointerview.com/learn/system-design/in-a-hurry/delivery) {M}).
2. **List what you missed, then redo it from scratch** a few days later {ours}.

## Script: ask for the round list {#script}

> [!SCRIPT] {ours}
> "Before I prepare, could you send the round list for this loop, and say which rounds allow AI tools?"

## Live widget {#widget}

Widgets render from JSON data. Until their module ships, a placeholder shows instead {ours}.

<div data-widget="tracks"></div>

## Resources: one per need {#resources}

| Need | Resource | Why | Fallback |
|---|---|---|---|
| Interview technique | [Hello Interview, delivery framework](https://www.hellointerview.com/learn/system-design/in-a-hurry/delivery) {M} | One framework for every design prompt | The System Design Primer, if you prefer text |
| Coding readiness gate | [NeetCode, how to use NeetCode](https://neetcode.io/courses/lessons/how-to-use-neetcode-effectively) {H} | Unseen Mediums in 20-25 minutes is the gate | None needed |
| Mock scoring | [Tech Interview Handbook, rubrics](https://www.techinterviewhandbook.org/coding-interview-rubrics/) {H} | Four areas to score after each mock | None needed |
| Topic map | [Example doc link](https://example.com/sample-doc-link) {doc} | Your own checklist of design topics | None needed |
| Fundamentals at depth | Books B2, selected chapters | Replication, sharding and transactions, one level down | Kleppmann's free lectures, for infra loops |

## Page blocks {#blocks}

Which block each template requires, and what the curation check counts {ours}.

| Block | Round page | Job page | Company page | Cap | Checked by |
|---|---|---|---|---|---|
| Two-goal strip | Required | Required | Required | One per page | Strip comes first |
| TL;DR | Required | Optional | Optional | 6 bullets | Rule 4 |
| Top tips | None | None | Required | 5 tips | Rule 4 |
| Experts disagree | Optional | None | None | 3 rows | Rule 4 |
| Resources | Required | None | None | 8 added, plus `{doc}` links | Rules 1 and 4 |

## Experts disagree {#disagree}

| Question | Positions | Our call |
|---|---|---|
| Estimate numbers upfront? | One camp estimates first; another only when a number changes the design | Say you will estimate at decision points {ours} |
| Name products or generic parts? | Name the technology, or stay generic unless you know it well | Name a product only if you can explain it one level down {ours} |

## Checklist {#checklist}

- [ ] Run the 45-minute framework from memory {id:framework-from-memory}
- [ ] Explain idempotency keys in two minutes, with one failure mode
- [ ] Score your last mock on the four rubric areas {id:score-last-mock}

## Code block {#code}

A page's site.json entry, as an example of a code block:

```json
{ "id": "dev-sample", "title": "Dev sample: every convention", "shelf": "reference", "goal": "both", "file": "content/_dev/sample.md", "checked": "2026-12-30", "dev": true }
```

<details class="more"><summary>Considered and left out (2)</summary>

| Item | Why it's out |
|---|---|
| A second TL;DR lower down | The template allows one; a second repeats the first (rule 8) |
| Tabs for "interview" and "job" | Topics are lopsided, so half the tabs would be nearly empty |

</details>
