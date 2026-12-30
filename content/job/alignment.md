> [!INTERVIEW]
> - **Story slots 3, 4 and 5** (cross-team initiative, peer disagreement, pushback on a manager or PM) and questions 8-13 and 22-23 ([question list](#/behavioral/questions)). Name the decision's owner, the options you rejected, who you pre-wired and how the relationship ended up {ours}.
> - **System design:** picking one option, saying what it costs and when you'd switch is the senior trade-off signal ([senior bar](#/system-design/senior-bar)). Proposing deep dives and checking them with the interviewer is pre-wiring in miniature ([framework](#/system-design/framework)) {ours}.

> [!JOB]
> - People who must act on a decision knew about it before the meeting that made it {ours}.
> - Every important decision has one named approver, a written record and a stated reason ([Atlassian: DACI, Oct 2020](https://www.atlassian.com/blog/teamwork/daci-method-for-better-project-decisions) {H}).
> - Reversible decisions move fast; only decisions that are hard to undo get heavy process ([Bezos, 2016 shareholder letter](https://www.aboutamazon.com/news/company-news/2016-letter-to-shareholders) {H}).

> [!TLDR]
> - **Classify the decision first.** Two-way doors go fast with a small group; one-way doors go slowly and wide.
> - **One approver per decision,** named in the doc next to a "decision needed by" date.
> - **Pre-wire:** nobody should hear your proposal for the first time in the decision meeting.
> - **Diagnose before you argue:** are you disagreeing about execution, impact or optics?
> - **Disagree and commit,** and write the signal that would reopen the decision into the ADR.
> - **Escalate real misalignment between teams early.** More meetings won't fix different goals.

## Practices {#practices}

1. **Classify the decision.** Two-way doors (reversible) get a small group and a light process; one-way doors (hard to undo) get time and wide consultation. Bezos warns against one process for everything: most decisions need only about 70% of the information you'd like ([Bezos, 2016 shareholder letter](https://www.aboutamazon.com/news/company-news/2016-letter-to-shareholders) {H}).
2. **Name the roles with DACI.** One **D**river runs the process, one **A**pprover decides ("just one person, not several"), **C**ontributors give input and **I**nformed people hear the result. Atlassian keeps it for big decisions that affect several teams ([Atlassian, Oct 2020](https://www.atlassian.com/blog/teamwork/daci-method-for-better-project-decisions) {H}).
3. **Put the decision on the doc's first lines:** a named approver, a "decision needed by" date, and a 3-line TL;DR that ends with what you need from readers ([header below](#/alignment/doc-header)) {ours}. Which document to write, and its template: [Design docs](#/design-docs/which-doc).
4. **Pre-wire (nemawashi).** Before the decision meeting, take the draft to each key stakeholder one-on-one and ask what they'd change. Send an early draft to any executive who will attend ([Larson: present to executives, checked Dec 2026](https://staffeng.com/guides/present-to-executives/) {H}).
5. **Gather perspectives widely, but write alone.** If you're stuck, show the draft to five people and ask what's missing ([Larson: engineering strategy, checked Dec 2026](https://staffeng.com/guides/engineering-strategy/) {H}).
6. **Go into a disagreement to align, not to win** ([Larson: learn to never be wrong, checked Dec 2026](https://staffeng.com/guides/learn-to-never-be-wrong/) {H}):
   - ask three good questions before you share your view;
   - assume a missing piece of context would reconcile both views (Larson, citing Franklin Hu);
   - if the room isn't ready, don't force it: form a small group to dig in, or escalate;
   - in technical disputes, data beats opinion and the style guide beats preference; if two approaches are equally valid, accept the author's ([Google eng-practices: standard, checked Dec 2026](https://google.github.io/eng-practices/review/reviewer/standard.html) {H}).
7. **Name the level of the disagreement.** Doshi splits product work into execution, impact and optics; conflict starts when people fixate on different levels without saying so ([Doshi thread, 12 Mar 2021](https://threadreaderapp.com/scrolly/1370248637842812936) {H}). Ask: "Are we arguing about how well it's built, or whether it's worth building?"
8. **Disagree and commit.** State your objection once, clearly, then commit fully if the call goes the other way (Bezos, same letter). Record the decision as an ADR with your confidence and what would trigger a re-evaluation ([Fowler, 24 Mar 2026](https://www.martinfowler.com/bliki/ArchitectureDecisionRecord.html) {H}), then tell the Informed group {ours}.
9. **Escalate true misalignment early.** When two teams want different things, Bezos warns the dispute otherwise gets settled by exhaustion (same letter). How: [Escalating well](#/stakeholders/escalate).

## Script: a decision went against you {#script}

> [!SCRIPT] {ours}
> "I still think option A carries more risk, mainly because of [reason]. I've made my case and we're going with B, so I'm fully behind it. Can we agree to look at this again if [measurable signal] happens by [milestone]?"

## Script: the top of a decision doc {#doc-header}

Paste above the design doc's first section {ours}.

> [!SCRIPT] · decision header
> ```text
> APPROVER: <one person>        DECISION NEEDED BY: <date>
> DRIVER: <you>   CONTRIBUTORS: <names>   INFORMED: <teams>
> DOOR: one-way (hard to undo) | two-way (reversible)
> TL;DR: 1) what we propose  2) why, in one line  3) what I need from you, by when
> ```

## Failure modes {#failure-modes}

- Hearing objections for the first time in the decision meeting, because nobody was pre-wired.
- Treating every choice as a one-way door, so the team moves slowly (Bezos, same letter).
- "Committing" in the meeting, then quietly slow-walking the work.
- Doc templates so heavy that people stop writing docs. Larson's advice is to keep the template simple ([Larson: engineering strategy, checked Dec 2026](https://staffeng.com/guides/engineering-strategy/) {H}).
- A decision with no recorded reason, which gets argued again six months later.

## Go deeper {#go-deeper}

Books B14, before your first decision request.

<details class="more"><summary>Considered and left out (5)</summary>

| Item | Why it's out |
|---|---|
| Design doc and ADR templates | Their one home is [Design docs](#/design-docs). Only the decision header stays here |
| RACI and RAPID | One decision-roles framework is enough, and DACI is used |
| Atlassian's claim that DACI gives 25% higher success (citing McKinsey) | Not verified against McKinsey |
| Amazon PR/FAQ and six-page narratives | A product-launch tool rarely written by senior engineers at your targets. The design doc covers the need |
| Bezos's "Type 1 / Type 2" labels via Business Insider India | The site was unreachable on 2026-12-30. The 2016 letter makes the same point as two-way doors |

</details>
