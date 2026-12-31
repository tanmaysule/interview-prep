> [!INTERVIEW]
> - **"Tell me about a production incident"** is a standard behavioral question: story slot 7 on [Behavioral](#/behavioral/story-slots).
> - **Tell it as detect, mitigate, root cause, prevent,** with numbers: minutes to detect, minutes to mitigate, users affected {ours}.

> [!JOB]
> - Incidents are declared early, and everyone has a clear role ([SRE book: managing incidents, 2016](https://sre.google/sre-book/managing-incidents/) {H}).
> - You mitigate first: stop the damage, restore service, keep evidence. The root cause comes later (same source).
> - Stakeholders hear from one comms lead on a stated schedule, so nobody has to guess (same source).

> [!TLDR]
> - **Declare an incident** when a second team is needed, customers can see it, or it's still unsolved after an hour.
> - **First ask what changed.** Google found about 70% of outages come from changes to a live system.
> - **Mitigate before you understand:** roll back, turn the flag off, drain the zone, shed load or scale up.
> - **Only the ops lead changes the system.** Everyone else feeds them.
> - **Push back on an overloaded rotation** with Google's limits: at most 2 incidents per 12-hour shift.

## When to declare an incident {#declare}

Any one of these is enough ([SRE book: managing incidents, 2016](https://sre.google/sre-book/managing-incidents/) {H}):

- A second team is needed.
- Customers can see the outage.
- The problem is still unsolved after an hour of focused work.

## Incident roles {#roles}

One person can hold several roles in a small incident (same source).

| Role | Owns |
|---|---|
| Incident commander | Overall state; assigns roles; removes blockers |
| Ops lead | The only person or group changing the system |
| Comms lead | Regular updates to stakeholders and the incident doc |
| Planning | Bugs, handoffs, and tracking temporary changes so they get reverted |

## Healthy on-call load {#load}

Google's SRE limits, published in 2016 ([SRE book: being on-call](https://sre.google/sre-book/being-on-call/) {H} {outdated}):

- **Time:** at most 50% of an SRE's time goes to operational work, with on-call capped at 25%.
- **Load:** at most 2 incidents per 12-hour shift.
- **Cost:** about 6 hours per incident, including the postmortem.

Use these numbers when you push back on an overloaded rotation. On-call load and pay for specific companies and teams aren't public, so ask during team matching ([Team matching](#/hiring/team-matching)) {ours}.

## Practices {#practices}

The first 10 minutes, in order {ours}:

1. **Acknowledge the page,** then open an incident channel and doc.
2. **Ask what changed:** deploys, config, feature flags, traffic, dependencies, certificates or quotas. Google found about 70% of outages come from changes to a live system ([SRE book ch. 1, 2016](https://sre.google/sre-book/introduction/) {H}). Making changes safer: [Safe rollouts](#/rollouts).
3. **Check scope:** which regions, tenants and endpoints, and since when.
4. **Mitigate:** roll back, turn the flag off, drain the bad zone, shed load or scale up. Do this before you understand why it broke.
5. **Post the first update** with the template below.

## Script: status update {#script}

Post it in the incident channel, and again at every "next update" time {ours}.

> [!SCRIPT] · status update
> ```text
> [SEV-n] <what users see>
> Started: <time UTC> · Scope: <regions, tenants, endpoints>
> Current action: <what> · Next update: <time UTC>
> ```

## Failure modes {#failure-modes}

- Debugging in production for an hour when a rollback would have taken five minutes.
- Several people changing the system at once.
- Going silent while stakeholders guess.
- Hero culture: one person fixes everything and nothing gets written down. Write it up: [Blameless postmortems](#/postmortems).

## Checklist {#checklist}

Before your first shift on a new team. Each item comes from a page on this shelf {ours}.

- [ ] Shadow one shift first, if the team runs on-call {id:oc-shadow}
- [ ] Roll your service back once in a drill, so you know it takes minutes ([rollback readiness](#/rollouts/script)) {id:oc-rollback}
- [ ] Open the dashboard and runbook linked from each paging alert ([SLOs](#/slos/observability)) {id:oc-runbooks}
- [ ] Read the service's recent postmortems for repeat themes ([Postmortems](#/postmortems/practices)) {id:oc-postmortems}
- [ ] Compare the rotation's load with the limits above {id:oc-load}

<details class="more"><summary>Considered and left out (1)</summary>

| Item | Why it's out |
|---|---|
| SRE book ch. 12, Effective Troubleshooting | Suggested as an optional add, but not yet summarised or checked against public sources. The method on [Performance debugging](#/performance/practices) covers slow services |

</details>
