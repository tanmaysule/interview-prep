> [!INTERVIEW]
> - **Story slot 5** and questions 12-13 (pushing back on a manager, PM or deadline) and 25 (delivering despite blockers) ([question list](#/behavioral/questions)).
> - **The answer is itself the signal:** a crisp story that leads with the result shows the same skill as a good status update ([CARL](#/behavioral/format)) {ours}.

> [!JOB]
> - Your manager and stakeholders are never surprised, in either direction ([Larson: staying aligned with authority, checked Dec 2026](https://staffeng.com/guides/staying-aligned-with-authority/) {H}).
> - Updates are short, written, regular and lead with the conclusion. Risks are raised "when you first spot it" ([Orosz: how to lead a project, Jan 2020](https://blog.pragmaticengineer.com/how-to-lead-a-project-in-software-development/) {H}).
> - Managing up means more bandwidth and less friction for your manager, never controlling information to hide problems (Larson, same source).

> [!TLDR]
> - **Never surprise your manager.** Treat each surprise as an incident to learn from.
> - **Send a weekly written update** that opens with ON TRACK, AT RISK or OFF TRACK and what you need.
> - **For executives, give the answer first,** and never bring a question without a proposed answer.
> - **Escalate a real cross-team disagreement within hours,** jointly with the other side, on one page you both call fair.
> - **If the same kind of decision keeps escalating,** fix the cause, such as a missing owner or unclear decision rights.

## Practices {#practices}

1. **Map stakeholders at kickoff.** List everyone affected and mark each as Driver, Approver, Contributor or Informed ([DACI](#/alignment/practices)). Keep one central place for project docs and set up the channels ([Orosz, Jan 2020](https://blog.pragmaticengineer.com/how-to-lead-a-project-in-software-development/) {H}).
2. **Never surprise your manager.** Push information with a weekly email or a short channel post, and pass on context from other teams ([Larson: staying aligned, checked Dec 2026](https://staffeng.com/guides/staying-aligned-with-authority/) {H}).
3. **Don't let your manager surprise you.** In 1:1s, ask how your priorities fit theirs and what else you should be watching (adapted from Larson, same source).
4. **Lead with the conclusion.** For executives, use SCQA (Situation, Complication, Question, Answer) and state the answer first ([Larson, citing Minto: present to executives, checked Dec 2026](https://staffeng.com/guides/present-to-executives/) {H}).
5. **Never fight feedback in an executive meeting.** Offer one or two relevant data points at most, then let it go and revisit later (same source).
6. **Make cross-team asks complete:** what you need, from whom, by when, and why it matters to *them* {ours}.
7. **Know who runs the project.** Big multi-team projects usually get a TPM. Team-level projects at big tech are led by an engineer, who also does the project management ([Orosz: how Big Tech runs projects, updated Sep 2023](https://blog.pragmaticengineer.com/project-management-at-big-tech/) {H}).

## Script: weekly status update {#status-update}

Built from Orosz's weekly update email (milestones, estimates, status) plus Larson's "lead with the conclusion" {ours}. For incidents, use the [incident update](#/on-call/script) instead.

> [!SCRIPT] · weekly status update
> ```text
> Subject: [Project] status <YYYY-MM-DD>: ON TRACK | AT RISK | OFF TRACK
> TL;DR (2 lines): status; what changed since last week; what I need from you (if anything)
> Milestones: <name> | <date> | <status>   (if a date moved, say why and give the new date)
> Done this week: outcomes, not activity
> Next week: top 3
> Risks/blockers: <risk> | impact | mitigation | owner | need X from <person> by <date>
> Decisions made (link the ADR) / decisions needed (who, by when)
> ```

## Escalating well {#escalate}

1. **Escalate early.** Raise a fundamental disagreement within hours, not days. Teams that quietly work around each other build ill will, and deferred conflict turns into blocking conflict ([Bosworth, now Meta CTO, 1 Apr 2019](https://boz.com/articles/escalate-early) {H}).
2. **Escalate jointly.** When the two sides report to different managers, go together to managers at the same level on both sides, with one page: context, impact, options with pros and cons, where you disagree, and the guidance you need ([CIO.com, 5 Nov 2025](https://www.cio.com/article/4084206/escalation-management-tips-for-making-faster-better-decisions.html) {M}). Send it only when both sides agree it's fair {ours}.
3. **Tell your manager before you go up.** It's "never surprise your manager" applied to escalations {ours}.
4. **Keep work moving** on the parts you agree on while you wait {ours}.
5. **Escalate the decision, not the person** {ours}.
6. **Treat repeat escalations as a defect.** If the same kind of decision keeps going up, find the cause: no owner, unclear decision rights, ownership split across teams, or unstated constraints. Ask leaders to fix that cause, for example with a named owner ([Calçado: treat escalations as defects, 18 Aug 2026](https://philcalcado.com/2026/08/18/treat_escalations_as_defects.html) {H}).

## Script: joint decision brief {#decision-brief}

Combines DACI, Bezos's one-way and two-way doors, and CIO.com's one-page escalation document {ours}.

> [!SCRIPT] · joint decision brief
> ```text
> DECISION NEEDED: <one-sentence question>        BY: <date>; cost of delay: <...>
> DRIVER / APPROVER (one person) / CONTRIBUTORS / INFORMED
> WHAT WE AGREE ON:
> THE CRUX (what we actually disagree on):
> OPTION A: benefits | costs | who prefers it and why
> OPTION B: benefits | costs | who prefers it and why
> REVERSIBLE?: one-way / two-way door
> EACH SIDE'S RECOMMENDATION + what would change their mind
> Both authors confirm this is a fair summary: [x] <name> [x] <name>
> ```

## Failure modes {#failure-modes}

- Status reports that list activity ("worked on X") instead of outcomes and dates.
- Going straight to OFF TRACK without ever having reported AT RISK.
- Escalating alone, or over the other person's head. It damages trust.
- Hiding a problem until you have a fix.
- Writing for engineers when the reader is an executive, who needs the impact first.

## Go deeper {#go-deeper}

Books B14, before your first project update.

<details class="more"><summary>Considered and left out (3)</summary>

| Item | Why it's out |
|---|---|
| PMI's "Escalate is not a dirty word" | Blocked (HTTP 403). Larson's "never surprise your manager" covers telling your manager first |
| An "Experts disagree" row on escalation (Bosworth: early and often; Calçado: repeated escalations are a defect) | Both positions are folded into steps 1 and 6 above, which is our call |
| Incident status updates | Their one home is [On-call](#/on-call/script) |

</details>
