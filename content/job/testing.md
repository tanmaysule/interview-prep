> [!INTERVIEW]
> - **Machine coding and [Stripe](#/stripe)'s practical rounds** expect working tests, and Bug Bash expects one regression test per bug ([Practical rounds](#/lld/practical-rounds)).
> - **Coding rounds** expect you to test before you say "done" ([The 45-minute plan](#/coding/round-plan)).
> - **Behavioral:** a flaky suite you fixed, with the before and after rate, fits story slot 11, "raised the quality bar" ([story slots](#/behavioral/story-slots)) {ours}.

> [!JOB]
> - Fast, deterministic tests catch most bugs before review {ours}.
> - Tests cover the behaviour customers rely on, not just line counts ([Software Engineering at Google, ch. 11, 2020](https://abseil.io/resources/swe-book/html/ch11.html) {H}).
> - Every bug you fix leaves a regression test behind {ours}.

> [!TLDR]
> - **Start near 80/15/5** unit, integration and end-to-end by test count. Integration-test every data path against a real database or queue {ours}.
> - **Coverage is a weak signal.** It shows a line ran, not that anything checked it.
> - **Fix flaky tests at the root.** Near 1% flakiness, tests start to lose their value.
> - **Load-test past the breaking point** to see the service shed load and recover.
> - **AI raises change volume.** DORA's 2025 report links AI adoption to higher throughput but lower stability, so tests matter more.

## Practices {#practices}

From [Software Engineering at Google, ch. 11, 2020](https://abseil.io/resources/swe-book/html/ch11.html) {H} unless marked. Google's own figures date from 2020 {outdated}.

1. **Start from about 80% unit, 15% integration and 5% end-to-end,** by test count. Expect your team's mix to differ.
2. **Size and scope are separate things.** Small means one process, with no I/O or sleeping; medium, one machine and localhost only; large, several machines. A broad-scope test can still be small.
3. **Follow the Beyoncé Rule:** if you don't want it to break, test it. If an infrastructure change breaks your product and you had no test, the fix is yours.
4. **Treat coverage as a weak signal.** Google warns that "code coverage only measures that a line was invoked". Ask whether the behaviours customers rely on are tested.
5. **Fix flakiness at the root.** Google's flaky rate is about 0.15%, and near 1% tests start to lose their value. Automatic reruns only postpone the fix.
6. **Add a regression test for every bug you fix** {ours}.
7. **Load-test past the breaking point.** Check that the service sheds load instead of crashing, and recovers on its own ([SRE book ch. 22, 2016](https://sre.google/sre-book/addressing-cascading-failures/) {H}).
8. **Tighten tests as AI raises change volume.** In DORA's 2025 report, AI adoption is linked to higher delivery throughput but still to lower stability. DORA's explanation: more change without strong tests and fast feedback ([Google Cloud, 24 Sep 2025](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report) {H}).

## Script: per-PR test check {#script}

Paste this into your PR template {ours}.

> [!SCRIPT] · per-PR test check
> ```text
> [ ] A new behaviour has a test that fails without the change
> [ ] Data paths tested against a real database or queue (containers),
>     not only mocks
> [ ] No sleeps or real network calls in unit tests
> [ ] Error paths are tested, not just the happy path
> ```

## Failure modes {#failure-modes}

- Mocking everything, so tests pass and production fails.
- Slow, flaky end-to-end suites that everyone ignores.
- Tests tied to implementation details, which break on every refactor.

## Checklist {#checklist}

Once per team you join {ours}.

- [ ] Measure the suite's flaky-test rate and compare it with the 1% line (practice 5) {id:test-flaky}
- [ ] Check that every data path has an integration test against a real database or queue {id:test-data-paths}
- [ ] Run one load test past the breaking point, and watch the service shed load and recover (practice 7) {id:test-load}

## Where testing experts disagree {#experts-disagree}

| Question | Positions | Our call |
|---|---|---|
| What mix of tests? | Google: about 80/15/5 unit, integration, end-to-end ([Software Engineering at Google, ch. 11, 2020](https://abseil.io/resources/swe-book/html/ch11.html) {H}). Kent C. Dodds' "testing trophy" puts integration tests at the centre, building on Guillermo Rauch's 2016 line "Write tests. Not too many. Mostly integration." ([Dodds, 2021](https://kentcdodds.com/blog/the-testing-trophy-and-testing-classifications) {H}) | For backend services, unit-test pure logic. Integration-test every data path against a real database or queue in containers. Keep end-to-end tests to a few critical journeys |

<details class="more"><summary>Considered and left out (2)</summary>

| Item | Why it's out |
|---|---|
| Code-coverage targets (e.g. "80%") | Google warns coverage measures execution, not checking, and teams treat targets as ceilings |
| Chaos engineering programmes | Beyond a senior engineer's daily work. Load tests past the breaking point (practice 7) cover the need |

</details>
