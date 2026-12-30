> [!INTERVIEW]
> - **[Stripe](#/stripe)'s Integration round** scores retries, duplicate webhooks and 429/503 handling, not just the happy path ([Practical rounds](#/lld/practical-rounds)).
> - **System design deep dives** ask "What happens when X is slow or down?" Answer with the rules below {ours}. The concepts (idempotency, rate limiting, sagas) are on [Core concepts](#/system-design/concepts).

> [!JOB]
> - Every remote call has a timeout, and one deadline flows down the call tree, so no hop outlives its caller ([SRE book ch. 22, 2016](https://sre.google/sre-book/addressing-cascading-failures/) {H}).
> - Retries live in one layer, with backoff, jitter and a budget, and side effects are idempotent ([Brooker, AWS, 2019](https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter) {H}).
> - Under overload the service sheds and degrades instead of falling over (SRE book ch. 22).

> [!TLDR]
> - **A deadline on every call,** passed down the call tree.
> - **Retry in one layer only,** with backoff, jitter and a budget of under 10% of traffic.
> - **Retry side effects only behind an idempotency key.** A timeout doesn't prove the write failed.
> - **Shed load early** and degrade on purpose.
> - **Make the main path more reliable** instead of adding a rarely tested fallback.

## Rules of thumb for remote calls {#rules}

| Pattern | Rule of thumb | Source |
|---|---|---|
| **Timeouts** | One on every remote call, including connect and DNS/TLS. Pick an acceptable false-timeout rate (e.g. 0.1%) and set the timeout at the downstream's matching percentile (p99.9) | [Brooker, AWS, 2019](https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter) {H} |
| **Deadline propagation** | Pass one absolute deadline down the call tree, minus a few hundred ms per hop. Check the time left before each stage, and cancel work that can no longer finish in time | [SRE book ch. 22, 2016](https://sre.google/sre-book/addressing-cascading-failures/) {H} |
| **Retries: where** | In **one layer only**. Five layers with 3 retries each can send 243x the load to a failing database | Brooker |
| **Retries: how many** | At most 3 attempts per request. Keep retries under 10% of each client's traffic, which caps growth near 1.1x instead of almost 3x. Never retry permanent errors, and honour `Retry-After` {ours} | [SRE book ch. 21, 2016](https://sre.google/sre-book/handling-overload/) {H} |
| **Backoff and jitter** | Exponential backoff with a cap, plus randomness, so clients don't retry in sync. Spread cron jobs and timers too; Brooker prefers a fixed per-host offset there, so load stays easy to debug | Brooker |
| **Idempotency** | Retry side effects only behind an idempotency key. A timeout doesn't prove the side effect didn't happen | Brooker; the pattern is on [Core concepts](#/system-design/concepts) |
| **Load shedding** | Reject early (e.g. HTTP 503) once in-flight requests pass a limit. Shed low-priority traffic first. Keep queues short | SRE ch. 22 |
| **Graceful degradation** | Do less work under load (a cached subset, cheaper ranking). Exercise this mode regularly so it works when you need it | SRE ch. 22 |
| **Circuit breakers** | Closed, then open after N failures, then a half-open trial call. Log and alert on every trip. When to skip them: see the disagreement below | [Fowler, 2014](https://martinfowler.com/bliki/CircuitBreaker.html) {H} |
| **Fallbacks** | Amazon almost never uses fallback paths: they're rarely tested and can make outages worse. Make the main path more reliable, or run the "fallback" all the time as a real failover | [Gabrielson, AWS, 2019](https://builder.aws.com/content/3EuS9Sakq7L3VLQIF3qzfMfke1Y/avoiding-fallback-in-distributed-systems) {H} {outdated} |
| **Tail latency** | Fan-out multiplies slow requests. If 1 call in 100 is slow, a request that waits on 100 servers is slow 63% of the time. Hedged requests send a backup after the p95 latency, for about 5% extra load | [Dean and Barroso, CACM 2013](https://research.google/pubs/the-tail-at-scale/) {H}; numbers via [Colyer, 2015](https://blog.acolyer.org/2015/01/15/the-tail-at-scale/) {M} |

## Script: new dependency call {#script}

Paste this into the PR or design doc whenever code calls a new dependency {ours}.

> [!SCRIPT] · new dependency call
> ```text
> [ ] Timeout set, and smaller than the caller's remaining deadline
> [ ] Retry policy lives in one layer, with backoff, jitter and a budget
> [ ] Idempotent, or uses a key, if the call has side effects
> [ ] Fail open or closed decided (authorization always fails closed)
> [ ] Metrics: rate, errors and latency per dependency
> [ ] Known: what users see while the dependency is down
> ```

## Failure modes {#failure-modes}

Each is the rule above, broken {ours}.

- Retries at every layer, multiplying load on a dependency that's already failing.
- Retrying a write after a timeout with no idempotency key, so the customer is charged twice.
- Crashed tasks restarting in sync with no jitter. On 12 June 2025 this overloaded a Spanner table behind Google Cloud's Service Control; Google then audited all its systems for randomized backoff ([Google incident report, Jun 2025](https://status.cloud.google.com/incidents/ow5i3PPK96RduMcb1SsW) {H}).
- A fallback path nobody exercises, found broken in the middle of an outage.
- Failing open on authorization.

## Where reliability experts disagree {#experts-disagree}

| Question | Positions | Our call |
|---|---|---|
| Circuit breakers? | Fowler: use them and alert on trips ([Fowler, 2014](https://martinfowler.com/bliki/CircuitBreaker.html) {H}). Brooker: they add modes that are hard to test and slow recovery, so prefer token-bucket retry limits ([Brooker, AWS, 2019](https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter) {H}) | Add retry budgets first. Add a breaker only where there's a clear degraded response, and test the open state |
| Fall back or fail open? | Amazon avoids fallback paths ([Gabrielson, AWS, 2019](https://builder.aws.com/content/3EuS9Sakq7L3VLQIF3qzfMfke1Y/avoiding-fallback-in-distributed-systems) {H}). After its June 2025 outage, Google is making Service Control fail open ([incident report, Jun 2025](https://status.cloud.google.com/incidents/ow5i3PPK96RduMcb1SsW) {H}) | Fail open only where a wrong "allow" costs less than an outage (quotas, rate limits). Never fail open on authorization. Exercise the path continuously |

<details class="more"><summary>Considered and left out (2)</summary>

| Item | Why it's out |
|---|---|
| *Release It!* (Nygard) as a reading | Paid, and the free AWS Builders' Library and SRE chapters cited here cover the same stability patterns |
| Explaining idempotency, rate limiting and sagas here | They live on [Core concepts](#/system-design/concepts). This page keeps only the coding rules |

</details>
