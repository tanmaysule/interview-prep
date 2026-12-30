> [!INTERVIEW]
> - **System design:** "How do you deploy and roll this out?" Answer with a flag, one box, waves, bake time and automatic rollback {ours}.
> - **[Harness](#/harness):** its domain is CI/CD and feature flags, so this page doubles as domain prep for that loop {ours}.
> - **AI design rounds:** model and prompt rollouts follow the same path ([LLM features in production](#/llm-production)) {ours}.

> [!JOB]
> - Every change, config and generated data included, goes through the same staged path with automatic rollback {ours}. A global data push can otherwise spread in seconds ([Google Cloud incident report, Jun 2025](https://status.cloud.google.com/incidents/ow5i3PPK96RduMcb1SsW) {H}).
> - You can roll back in minutes, and you've practised it {ours}.

> [!TLDR]
> - **Most outages follow a change to a live system** ([On-call](#/on-call/practices)). Three major 2025 outages came from changes that spread too fast or weren't guarded: Google Cloud (June), AWS (October), Cloudflare (November).
> - **Stage everything** through one box, waves and bake time: code, config, flags, generated files and data.
> - **Put new code paths behind flags that are off by default.** Every flag gets a removal ticket and an expiry date.
> - **Roll back automatically** on an aggregate alarm, with no human watching.

## The staged pipeline {#pipeline}

Copy the shape; the numbers are Amazon's ([Liguori, AWS, 2020](https://builder.aws.com/content/3ErTKQOTKc5NIw031UePBPxTQ6I/automating-safe-hands-off-deployments) {H} {outdated}).

1. **Pre-production:** functional and end-to-end tests. A "zeta" stage checks that the new code works with what's already running in production.
2. **One box first** in each wave. It serves at most 10% of the Region's or zone's requests, and rolls back automatically on bad metrics.
3. **Waves:** a low-traffic Region first, one zone or cell at a time, then wider waves. Rolling updates replace at most about a third of hosts at once.
4. **Bake time:** at least 1 h after each one-box, 12 h after the first Region, and 2-4 h after later waves. A global rollout takes about 4-5 business days.
5. **Automatic rollback** on an aggregate high-severity alarm, with no human watching. New deployments are blocked while that alarm is active.
6. **No deploys at night, at weekends or on holidays,** so on-call can respond. Many Amazon teams also skip Fridays and late afternoons.

## Feature flags by type {#flags}

From [Hodgson on martinfowler.com, 2017](https://martinfowler.com/articles/feature-toggles.html) {H}.

| Type | Lives for | Use |
|---|---|---|
| Release | Days to weeks | Ship dark, turn on gradually |
| Experiment | Hours to weeks | A/B tests |
| Ops | Mostly short; some are permanent kill switches | Turn off an expensive feature under load |
| Permission | Months to years | Per-customer or per-plan features |

**Flag hygiene** (same source). Old flags are inventory that costs money to keep.

- Create the removal ticket when you create the flag.
- Give each flag an expiry date, with a "time bomb" test that fails after it.
- Cap the total number of flags.

## The 2025 outages and their lessons {#outages-2025}

All three are primary postmortems.

| Outage | What happened | Lesson |
|---|---|---|
| 12 Jun 2025: [Google Cloud](https://status.cloud.google.com/incidents/ow5i3PPK96RduMcb1SsW) {H} | A new quota-check code path had no feature flag, so the staged rollout never exercised it. A policy record with blank fields was replicated worldwide in seconds and hit a null pointer | Put new code paths on critical binaries behind flags that are off by default. Handle invalid data. Spread global data changes out gradually |
| 19-20 Oct 2025: [AWS us-east-1](https://aws.amazon.com/message/101925/) {H} | A race in DynamoDB's DNS automation let a stale plan overwrite a newer one. Cleanup then deleted every IP for the endpoint | Guard automation against stale state and cap how much it can change at once. AWS disabled the automation worldwide and is adding a "velocity control" on load-balancer capacity removal |
| 18 Nov 2025: [Cloudflare](https://blog.cloudflare.com/18-november-2025-outage/) {H} | A database permission change doubled a generated feature file. It went to every machine, hit a hard limit, and an unhandled error crashed the proxy | Validate files you generate yourself as strictly as user input. Add global kill switches. Review error paths |

## Script: rollback readiness {#script}

Paste this into the PR or change ticket before any risky change {ours}.

> [!SCRIPT] · rollback readiness
> ```text
> [ ] We can roll back in minutes, and we've practised it
> [ ] The old version can read data the new version writes
> [ ] The new behaviour is behind a flag that's off by default
> [ ] The canary has explicit pass/fail metrics, not "looks fine"
> [ ] Config and data pushes are staged like binaries
> ```

Making old and new versions read each other's data: [Schema and data migrations](#/migrations/expand-contract).

## Failure modes {#failure-modes}

From the outages above.

- A new code path shipped with no flag, so staging never ran it (Google Cloud).
- Automation acting on a stale plan with no limit on blast radius (AWS).
- A generated file trusted because "we" made it, pushed everywhere at once (Cloudflare).
- A canary judged by eye instead of by explicit metrics {ours}.

<details class="more"><summary>Considered and left out (2)</summary>

| Item | Why it's out |
|---|---|
| CrowdStrike, July 2024 | Older. The 2025 outages teach the same staged-rollout lesson, with primary postmortems |
| Books B10, ch. 17 (shipping to production) | This page covers the same ground from free primary sources |

</details>
