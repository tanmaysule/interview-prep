> [!INTERVIEW]
> - **Behavioral:** story slots 1, 2 and 10, and questions 1, 3, 15 and 25 ([question list](#/behavioral/questions)).
> - **Past-project deep dives** at Uber, Databricks, Airbnb and in Google's reworked G&L probe scope, trade-offs and what broke ([deep dive](#/system-design/past-project)). Your project brief, estimate range and premortem output are the artefacts to describe {ours}.

> [!JOB]
> - Written goals and non-goals, a definition of done, and milestones that can each ship on their own {ours}.
> - Estimates given as ranges and updated as uncertainty falls; risks found early by a premortem, each with an owner {ours}.
> - A weekly rhythm of goals, written updates and demos ([Orosz: how to lead a project, Jan 2020](https://blog.pragmaticengineer.com/how-to-lead-a-project-in-software-development/) {H}). The project ends with impact measured, not just "merged" {ours}.

> [!TLDR]
> - **Start with a one-page brief:** problem, goals, non-goals, success metric, stakeholders, milestones, top risks.
> - **Estimate in ranges:** size each task, multiply by its uncertainty, quote expected to worst case.
> - **Run a premortem 1-3 months before launch,** not the week before.
> - **Keep a weekly rhythm:** goals, a written update, a demo every week or two, risks raised the day you spot them.
> - **Land cross-team work in writing:** every dependency has an owner and a date.
> - **Finish with the metric and a retro,** then add the result to your brag doc.

## Scope and kickoff {#kickoff}

1. **Write a one-page brief** (script below) {ours}. Write a full design doc when [Design docs](#/design-docs/which-doc) says you need one.
2. **Make the first milestone the smallest thing that ships** to users or to production {ours}.
3. **Hold a kickoff with an agenda and every stakeholder** (PM, designer, data scientist, EM). Get your EM's feedback on it first ([Orosz, Jan 2020](https://blog.pragmaticengineer.com/how-to-lead-a-project-in-software-development/) {H}).
4. **Hold a separate engineering kickoff for the "how",** then milestone planning for the "when", so dates don't push the design into shortcuts ([Orosz: engineers leading projects, part 2, Feb 2022](https://newsletter.pragmaticengineer.com/p/engineers-leading-projects-part-2) {H}; free part).
5. **Run the RFC process:** announce intent, write the doc, send it for review, and follow up with approvers (Orosz, Jan 2020).

## Estimate in ranges {#estimate}

From [Kaplan-Moss: my estimation technique, 25 May 2021](https://jacobian.org/2021/may/25/my-estimation-technique/) {H}.

- **Size each task:** small 1 day, medium 3, large 5, extra-large 10.
- **Uncertainty multiplier:** low ×1.1, moderate ×1.5, high ×2, extreme ×5.

1. **Break the work into tasks.** Most should be small or medium; split anything extra-large.
2. **Multiply each task by its uncertainty,** then quote a range from expected to worst case ("3-8 weeks"), never one date.
3. **Spike first for extreme uncertainty.** Time-box the research (typically 1-2 weeks) before committing to a date.
4. **Track actual times against estimates** so you get better.
5. **Assume the worst for code you don't know** ([Orosz, Jan 2020](https://blog.pragmaticengineer.com/how-to-lead-a-project-in-software-development/) {H}).
6. **Have the engineers who'll do the work help estimate.** Leaving them out is "one of the easiest ways to demotivate engineers" ([Orosz: how Big Tech runs projects, updated Sep 2023](https://blog.pragmaticengineer.com/project-management-at-big-tech/) {H}).

## Premortem {#premortem}

One hour, 1-3 months before launch ([Doshi: pre-mortems, checked Dec 2026](https://docs.superhuman.com/@shreyas/pre-mortems) {H}). The method comes from Gary Klein ([HBR, Sep 2007](https://hbr.org/2007/09/performing-a-project-premortem) {M}).

1. **Ask everyone to imagine the launch has failed.**
2. **Each person quietly writes at least two Tigers,** plus any Paper Tigers and Elephants:
   - **Tigers:** clear threats that will hurt unless handled;
   - **Paper Tigers:** worries you don't share but others might;
   - **Elephants:** things the team isn't talking about.
3. **Vote quietly, then discuss.** Afterwards, the leader picks the top 3-5 and gives each a mitigation and an owner.

## Execution rhythm {#rhythm}

From [Orosz, Jan 2020](https://blog.pragmaticengineer.com/how-to-lead-a-project-in-software-development/) {H}.

1. **Agree team goals** at the start of each week.
2. **Send a weekly written update** ([template](#/stakeholders/status-update)).
3. **Demo weekly or every two weeks,** even if all you can show is code.
4. **Raise risks the day you spot them.**
5. **Help stalled work get finished.** "Time spent getting work finished is always time well spent" ([Larson: work on what matters, checked Dec 2026](https://staffeng.com/guides/work-on-what-matters/) {H}).

## Landing cross-team work and wrapping up {#landing}

1. **List every dependency,** with an owner on each team and a date, and confirm each commitment in writing {ours}.
2. **Escalate jointly and early** when a dependency stalls ([Escalating well](#/stakeholders/escalate)).
3. **Announce deprecations before the migration starts,** so new projects don't build on the old system ([Reilly, book excerpt, 14 Dec 2022](https://newsletter.pragmaticengineer.com/p/the-staff-engineers-path) {H}).
4. **Run a retrospective,** at least at the end (Orosz, Jan 2020).
5. **Measure the metric you chose at kickoff,** celebrate, and make sure others hear about the team's work (Orosz).
6. **Add the result to your [brag doc](#/reviews-promo/brag-doc).**

## Script: one-page project brief {#brief}

Our template {ours}, from the scoping, estimation and premortem steps above. Get it agreed before the kickoff.

> [!SCRIPT] · one-page project brief
> ```text
> PROJECT: <name>   LEAD: <you>   APPROVER: <one person>   STATUS: draft | agreed
> PROBLEM: <who is hurting today, with a number>
> GOALS: <2-3 outcomes>        NON-GOALS: <reasonable goals we chose to skip>
> SUCCESS METRIC: <user metric> + guardrail <e.g. p99 latency>, measured on <date>
> STAKEHOLDERS: Driver / Approver / Contributors / Informed
> MILESTONES: M1 <smallest shippable thing>, <range> | M2 ... | M3 ...
> ESTIMATE: <expected>-<worst case> weeks; spikes needed: <...>
> DEPENDENCIES: <team> | <owner> | <date> | confirmed in writing? y/n
> TOP RISKS: <risk> | owner | mitigation   (refresh after the premortem)
> DESIGN DOC NEEDED?: yes / no
> ```

## Failure modes {#failure-modes}

- A single-date estimate given on day 1 and never revisited.
- A big-bang milestone with nothing shippable for months.
- Treating "merged" as done. Impact is never measured, so the project can't become a promotion story.
- A premortem run the week before launch, when nothing can change.
- Process for its own sake. Most big-tech engineers Orosz asked had never used Scrum, and leads "add as little process as they can" ([Orosz, updated Sep 2023](https://blog.pragmaticengineer.com/project-management-at-big-tech/) {H}).

## Go deeper {#go-deeper}

Books B10, ch. 16, when you start leading a project; Books B11, ch. 5-6, the first time you lead one across teams.

<details class="more"><summary>Considered and left out (4)</summary>

| Item | Why it's out |
|---|---|
| Scrum and agile certifications | Most big-tech engineers have never used Scrum (Orosz, above) |
| Klein's "30% better at finding causes" premortem figure | Secondary sources disagree on what the 1989 study measured, and it doesn't change what you do |
| Reilly's "leading big projects is rarely genius" line | The O'Reilly preview blocked fetching, and it's motivational rather than actionable |
| Orosz's collection of company RFC templates | Design-doc templates have one home: [Design docs](#/design-docs/templates) |

</details>
