> [!INTERVIEW]
> - **[Databricks](#/databricks)' System Programming round** expects rough hardware costs, e.g. how long an SSD write takes ([LLD by company](#/lld/targets)).
> - **[Cloudflare](#/cloudflare) and [Stripe](#/stripe) run debugging rounds.** The loop is the same as below: hypothesis, measure, smallest fix {ours}.
> - **Latency numbers to know** are on [Estimation numbers](#/system-design/numbers). For a "slow Linux box" question ([Nutanix](#/nutanix) asks them), answer with the USE step below ([CS fundamentals](#/system-design/cs-fundamentals)).

> [!JOB]
> - You measure, form a hypothesis, change one thing, and check the result with numbers {ours}.
> - You know where time goes at both p50 and p99 {ours}.
> - Every fix leaves a guard behind so it can't quietly regress {ours}.

> [!TLDR]
> - **Service view first (RED), then resource view (USE).** For every resource, including pools and locks, check errors, then utilisation, then saturation.
> - **Profile before you guess.** CPU flame graphs find hot code; off-CPU, lock and GC views explain requests that are slow while the CPU is idle.
> - **Trace one slow request** end to end to find the hop that dominates.
> - **Fix the biggest contributor first,** verify under load, then add a guard: a CI benchmark or a latency SLO alert.

## Practices {#practices}

The eight-step method. Steps 1, 5, 7 and 8 are our synthesis {ours}.

1. **Define the problem:** which metric, which percentile, since when, and what changed.
2. **Take the service view, RED:** rate, errors and duration per endpoint and per dependency ([RED method](#/slos/observability)).
3. **Take the resource view, USE:** for every resource (CPU, memory, disk, network, connection pools, locks), check errors first, then utilisation and saturation ([Gregg, USE method, 2012](https://www.brendangregg.com/usemethod.html) {H}).
4. **Profile:** CPU flame graphs for hot code, plus off-CPU, lock and GC views when the CPU is idle but requests are slow ([Gregg, flame graphs, checked Dec 2026](https://www.brendangregg.com/flamegraphs.html) {H}).
5. **Trace one slow request** end to end to find the hop that dominates.
6. **Fix the biggest contributor first.**
7. **Verify** with a load test and production dashboards.
8. **Add a guard** so it doesn't regress: a benchmark in CI or a latency SLO alert.

## Usual backend suspects {#suspects}

Check these at steps 3 and 4 {ours}.

- N+1 queries, and missing or unused indexes.
- Lock contention and connection-pool exhaustion.
- GC pauses.
- Chatty RPCs: batch them.
- Unbounded queues.
- Cache stampedes ([Core concepts](#/system-design/concepts), Caching row).
- Serialisation costs.
- Wide fan-out, which makes rare slowness common. Cut the fan-out, set tight per-call timeouts, or hedge requests ([tail latency numbers](#/reliability/rules)).

## Script: slow-service note {#script}

Fill it in as you go and post it in the ticket or incident channel. The fields follow the eight steps {ours}.

> [!SCRIPT] · slow-service note
> ```text
> Problem: <metric> at <percentile> is <value> (normal: <value>)
>          since <time UTC>
> What changed: <deploys, config, traffic, dependencies>
> RED: <endpoint or dependency that moved>
> USE: <resource> · errors <..> · utilisation <..> · saturation <..>
> Profile: <flame graph link> · Slow trace: <link>, dominant hop <..>
> Fix: <the one change>
> Verified: <load test and dashboard, before → after>
> Guard: <CI benchmark or latency SLO alert>
> ```

## Failure modes {#failure-modes}

- Optimising averages while p99 hurts users.
- Guessing without a profile.
- Speeding up something that isn't the bottleneck.
- Benchmarking on a laptop with data that looks nothing like production.

## Checklist {#checklist}

Once per service you own, before you need it under pressure {ours}.

- [ ] Take a CPU flame graph of the service in production, so you know the tool works (step 4) {id:perf-profile}
- [ ] Pull up one slow request's trace end to end (step 5) {id:perf-trace}
- [ ] Find or write a load test you can rerun to verify a fix (step 7) {id:perf-load}
- [ ] Put a latency guard in place: a CI benchmark or a latency SLO alert (step 8) {id:perf-guard}

<details class="more"><summary>Considered and left out (2)</summary>

| Item | Why it's out |
|---|---|
| Netflix's "Linux performance in 60 seconds" checklist | Tied to specific tools. The USE method covers the approach on any stack |
| Gregg's flame graphs page as a second resource | Same need as the USE method. It's cited once, in step 4 |

</details>
