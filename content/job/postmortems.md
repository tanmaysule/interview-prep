> [!INTERVIEW]
> - **"Biggest mistake" and "a time you failed"** (story slot 6 on [Behavioral](#/behavioral/story-slots)) use this page's structure: impact, contributing causes, what you changed in the system {ours}.
> - **Interviewers listen for whether you fixed the system or blamed a person** {ours}. The same test applies to incident stories ([On-call and incidents](#/on-call)).

> [!JOB]
> - Triggers are agreed before any incident, so writing a postmortem is routine, not a punishment ([SRE book: postmortem culture, 2016](https://sre.google/sre-book/postmortem-culture/) {H}).
> - Postmortems name contributing causes and assume good faith. Google: "You can't 'fix' people, but you can fix systems and processes." (same source)
> - Every action item has an owner, a due date and a ticket {ours}.

> [!TLDR]
> - **Agree the triggers in advance:** user-visible impact past a threshold, any data loss, an on-call intervention, a monitoring failure, or any stakeholder's request.
> - **"Human error" is never the end of the chain.** Ask why the system let it happen.
> - **Senior engineers review every draft.** An unreviewed postmortem has little value.
> - **Keep action items few and typed** (prevent, detect, mitigate), each with an owner, a date and a ticket.

## When to write a postmortem {#triggers}

Agree these triggers before any incident happens ([SRE book: postmortem culture, 2016](https://sre.google/sre-book/postmortem-culture/) {H}):

- user-visible downtime or degradation past a threshold;
- any data loss;
- an on-call intervention, such as a rollback or rerouting traffic;
- resolution time past a threshold;
- a monitoring failure;
- a request from any stakeholder.

Your error-budget policy adds one more: a single incident that uses more than 20% of the budget ([SLOs and alerting](#/slos/policy)).

## Practices {#practices}

1. **Blameless.** Focus on contributing causes, and assume everyone acted in good faith on what they knew ([SRE book: postmortem culture, 2016](https://sre.google/sre-book/postmortem-culture/) {H}).
2. **Reviewed.** Senior engineers check the draft before it's published, because an unreviewed postmortem has little value (same source).
3. **Shared** as widely as is useful (same source).
4. **No end-user details** that could identify anyone (same source).
5. **Re-read them monthly** for repeat themes {ours}. A class of outage that uses more than 20% of the budget in a quarter earns a P0 item in the plan ([error-budget policy](#/slos/policy)).

## Script: postmortem template {#script}

Sections from [Google's example postmortem, 2016](https://sre.google/sre-book/example-postmortem/) {H}. The notes in square brackets are ours {ours}.

> [!SCRIPT] · postmortem
> ```text
> Title · Date · Authors · Status
> Summary: 2-3 lines
> Impact: users, duration, $ / SLO budget used
> Root causes and trigger: [list contributing factors;
>   "human error" is never the end of the chain]
> Resolution: what stopped the damage
> Detection: how we found out and how long it took
>   [did an alert fire, or did a customer tell us?]
> Action items: [type: prevent / detect / mitigate · owner · due · ticket]
> Lessons learned: what went well · what went wrong · where we got lucky
> Timeline (UTC)
> Supporting information
> ```

## Script: blameless review questions {#script-review}

For the review meeting, when a question starts to point at a person. Each rewrite applies a rule above {ours}.

> [!SCRIPT] · blameless review
> ```text
> Instead of                 Ask
> "Who ran the command?"     "What let that command through?"
> "Why didn't you check?"    "What would have shown the problem sooner?"
> "Human error."             "Which guard, test or alert was missing?"
> "Be more careful."         "Which action item prevents this,
>                             or detects it in minutes?"
> ```

## Failure modes {#failure-modes}

- "Engineer ran the wrong command" given as the root cause. Ask why the system let that command through.
- Action items with no owner or date.
- More action items than the team can finish.
- Postmortems nobody reads again {ours}.

## Checklist {#checklist}

- [ ] Agree the postmortem triggers and their thresholds with your team, before the next incident ([triggers](#/postmortems/triggers)) {id:pm-triggers}

<details class="more"><summary>Considered and left out (1)</summary>

| Item | Why it's out |
|---|---|
| Quality incidents in LLM features | Their extra step (turn each one into eval cases) lives on [LLM features in production](#/llm-production), its one home |

</details>
