> [!INTERVIEW]
> - **Behavioral story slot 11,** "raised the quality bar" (testing, reliability, tech debt, process), on [Behavioral](#/behavioral/story-slots). State the cost of delay you removed, using the register's column {ours}.
> - **System design:** name the shortcut you'd take now and when you'd pay it back {ours}.

> [!JOB]
> - Debt is visible and ranked by how much it slows people down ([Jaspan and Green, IEEE Software, May-Jun 2023](https://ieeexplore.ieee.org/document/10109339) {H}).
> - It's paid down continuously, not only in occasional "fixit weeks" (same source).
> - Debt taken on purpose is recorded with a trigger for paying it back ([Fowler, 2009](https://martinfowler.com/bliki/TechnicalDebtQuadrant.html) {H}).

> [!TLDR]
> - **Ask engineers, not only metrics.** In Google's study, no code metric predicted what engineers reported.
> - **"Migration needed or in progress" topped Google's list** of debt that slows engineers down.
> - **Aim for "proactive" at least:** debt tracked and prioritised, not only fixit weeks.
> - **Debt can be the right call** if you record it with a pay-back trigger.
> - **Get debt work funded** by tying it to a number leadership tracks: incidents, on-call load, cost or a DORA metric.

## Google's 10 categories of tech debt {#categories}

Most to least reported as slowing engineers down at Google ([Jaspan and Green, IEEE Software, May-Jun 2023](https://ieeexplore.ieee.org/document/10109339) {H}; IEEE is paywalled, so read the free [mirror PDF](https://jimmyhmiller.com/pdfs/google-tech-debt.pdf) {H}). The authors expect the list to apply at other companies, but not the order, which may also have shifted since {outdated}.

1. Migration needed or in progress
2. Documentation on projects and APIs
3. Testing (poor quality or coverage, flaky tests)
4. Code quality (rushed or prototype design)
5. Dead or abandoned code
6. Code degradation (hasn't kept up with standards)
7. Team lacks expertise (turnover, inherited code)
8. Dependencies (unstable, cause rollbacks)
9. Migration poorly executed or abandoned
10. Release process (rollout and monitoring need work)

## Practices {#practices}

1. **Ask engineers alongside any metric,** through a survey or a team retro. Google tested 117 metrics against three of the categories, and single-metric regressions explained under 1% of the variance (same paper).
2. **Move up the maturity levels** (same paper). Aim for proactive at least:
   - reactive: occasional fixits only;
   - proactive: tracked and prioritised;
   - strategic: named champions, root causes addressed;
   - structural: built into the team's workflow.
3. **Take on debt deliberately when it pays.** Fowler calls knowingly taking on debt to hit a release "prudent" and "deliberate" ([Fowler, 2009](https://martinfowler.com/bliki/TechnicalDebtQuadrant.html) {H}). Record it with a pay-back trigger.
4. **Tie debt to a number leadership already tracks:** incident count, on-call load, cost, or one of DORA's five delivery metrics. These are change lead time, deployment frequency, failed-deployment recovery time, change fail rate and deployment rework rate ([dora.dev, updated 2026-01-05](https://dora.dev/guides/dora-metrics/) {H}). Persuasion tactics: [Influence without authority](#/influence).
5. **Staff a migration to the end before you start it** {ours}. Category 9 is what happens otherwise. The steps: [Schema and data migrations](#/migrations).

## Script: debt register {#script}

One row per item. Copy it into your team's tracker or doc {ours}.

> [!SCRIPT] · debt register
> ```text
> | Item | Category (1-10) | Who or what it slows | Cost of delay (incidents, hours per week, lead time) | Fix | Size | Pay-back trigger |
> |---|---|---|---|---|---|---|
> ```

## Script: asking for debt time {#script-ask}

For a planning meeting with your manager or PM. It leads with a number they already track, per practice 4 {ours}.

> [!SCRIPT] · asking for debt time
> "Fixing [item] would cut [incidents / on-call pages / lead time] by about [amount] a month, for [size] of work. If we leave it, [pay-back trigger] will force it anyway, at a worse time. Can we put it in the next plan?"

## Failure modes {#failure-modes}

- Rewriting from scratch.
- Debt tickets with no impact statement.
- "We'll fix it later" with no trigger.
- Starting a migration without the staff to finish it.

## Checklist {#checklist}

Once per team you join {ours}.

- [ ] Ask in a retro which debt slows people down most, before trusting any metric {id:td-retro}
- [ ] Start the team's debt register with the top five items, each with a cost of delay {id:td-register}

<details class="more"><summary>Considered and left out (1)</summary>

| Item | Why it's out |
|---|---|
| DORA's deployment rework rate as a 2025-2026 change | It was added in DORA's 2024 report ([DORA metrics history](https://dora.dev/insights/dora-metrics-history/) {H}). It sits in practice 4, where it changes a decision |

</details>
