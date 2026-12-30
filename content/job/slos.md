> [!INTERVIEW]
> - **System design:** turn your non-functional requirements into SLOs, e.g. "99.9% of checkouts succeed within 500 ms" {ours}.
> - **Deep dives:** answer "How would you know it's broken?" with SLIs and burn-rate alerts {ours}. The two-minute concept version: [Core concepts](#/system-design/concepts).

> [!JOB]
> - "Just enough SLOs" to cover what users feel, so each one drives decisions ([SRE book ch. 4, 2016](https://sre.google/sre-book/service-level-objectives/) {H}).
> - An error-budget policy that everyone agreed to before the first incident ([SRE Workbook, 2018](https://sre.google/workbook/error-budget-policy/) {H}).
> - Pages fire only when users are being hurt fast enough to need a human now ([SRE Workbook: alerting on SLOs, 2018](https://sre.google/workbook/alerting-on-slos/) {H}).

> [!TLDR]
> - **An SLI is good events ÷ valid events,** measured close to the user, using percentiles rather than averages.
> - **99.9% over 30 days allows 43.2 bad minutes.** At 99.99% (4.3 minutes), only automation can respond in time {ours}.
> - **Page on burn rate over two windows,** not on CPU. A fast burn pages; a slow burn opens a ticket.
> - **Agree the budget policy before the first incident.** Budget gone means a change freeze, except P0 and security fixes.

## Set up SLOs in six steps {#setup}

1. **List the critical user journeys,** e.g. "checkout succeeds", "search returns".
2. **Define each SLI as good events ÷ valid events,** measured as close to the user as possible. Use percentiles, because averages hide the slow tail ([SRE book ch. 4, 2016](https://sre.google/sre-book/service-level-objectives/) {H}).
3. **Pick a target and a window,** e.g. 99.9% over 30 days (same chapter):
   - don't just copy today's performance;
   - start loose and tighten later;
   - keep a tighter internal target than anything you promise externally.
4. **Compute the error budget** (table below).
5. **Write the budget policy** and get it agreed before the first incident ([template](#/slos/policy)).
6. **Alert on burn rate** (table below). Dashboards cover everything else.

## Error budget per 30 days {#budget}

Our arithmetic: 30 days = 43,200 minutes {ours}.

| SLO | Allowed bad minutes | Rough fit {ours} |
|---|---|---|
| 99% | 432 min (7.2 h) | Internal tools |
| 99.9% | 43.2 min | Most user-facing services |
| 99.95% | 21.6 min | Important APIs |
| 99.99% | 4.3 min | Needs automation, because humans can't respond that fast |

## Page on burn rate, not on causes {#burn-rate}

From [SRE Workbook: alerting on SLOs, 2018](https://sre.google/workbook/alerting-on-slos/) {H}.

| Budget used | Long window | Short window | Burn rate | Action |
|---|---|---|---|---|
| 2% | 1 h | 5 min | 14.4 | Page |
| 5% | 6 h | 30 min | 6 | Page |
| 10% | 3 days | 6 h | 1 | Ticket |

The alert fires only when both windows are over the threshold. The short window is 1/12 of the long one, so the alert also clears soon after the fix (same source).

## Observability that SLOs need {#observability}

Basics (metrics, logs, traces, the four golden signals) are on [Core concepts](#/system-design/concepts).

- **RED per service:** rate, errors, duration. It's Tom Wilkie's method, written up by [Grafana, 2018](https://grafana.com/blog/the-red-method-how-to-instrument-your-services/) {M}. Its resource-side partner, USE, is on [Performance debugging](#/performance/practices).
- **Structured logs that carry a trace ID** across every hop, including async queues {ours}.
- **One dashboard per SLO,** linked from every alert. Every paging alert links a runbook {ours}.

## Script: error-budget policy {#policy}

Based on Google's example policy ([SRE Workbook, 2018](https://sre.google/workbook/error-budget-policy/) {H}). Fill in the header and get it signed off before you need it.

> [!SCRIPT] · error-budget policy
> ```text
> Service: <name> · SLOs: <links> · Date: <YYYY-MM-DD>
> Agreed by: <team, product owner, SRE>
> 1. Budget used up in the 4-week window: freeze changes, except P0
>    bugs and security fixes, until the service is back within its SLO.
> 2. One incident uses more than 20% of the budget: a postmortem with
>    at least one P0 action item.
> 3. One class of outage uses more than 20% of the budget in a quarter:
>    a P0 item in the following quarter's plan.
> 4. Exception: feature work continues if the cause was outside the
>    team, such as a company-wide network failure or another team's
>    outage.
> ```

## Failure modes {#failure-modes}

- Too many SLOs, so none of them drives a decision.
- Paging on CPU or memory instead of user pain, which causes alert fatigue.
- A budget with no agreed policy, so blowing it changes nothing.

<details class="more"><summary>Considered and left out (2)</summary>

| Item | Why it's out |
|---|---|
| Reading the full SRE book and SRE Workbook | Too long. The chapters linked on this shelf cover what a senior engineer needs |
| Specific observability vendors | Every employer's stack differs. Learn theirs in your first weeks ([First 90 days](#/first-90-days)) |

</details>
