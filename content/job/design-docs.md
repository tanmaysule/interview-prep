> [!INTERVIEW]
> - **System design is a design doc given out loud.** The sections map almost one to one: requirements, entities and API, design, deep dives {ours}. Round framework: [System design](#/system-design/framework).
> - **Past-project rounds** ask you to walk through a design you built: Google's reworked G&L (reported May 2026), Uber's "previously solved problem", and the Databricks and Airbnb deep dives ([Past-project deep dive](#/system-design/past-project)).
> - **Do this:** write a 2-page doc for one of your two deep-dive systems with the template below. It doubles as prep for those rounds {ours}.
> - **Behavioral:** "a hard technical trade-off: what did you reject?" is the Alternatives section told as a story ([Behavioral questions](#/behavioral/questions)) {ours}.

> [!JOB]
> - The doc is written before the code, while changing direction is still cheap ([Ubl, 2020](https://www.industrialempathy.com/posts/design-docs-at-google/) {H}).
> - It argues trade-offs and rejected options; it is not an implementation manual (same source).
> - Every hard-to-reverse decision leaves an ADR, so the reasons outlive the people who made them ([Nygard, Nov 2011](https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions) {H}).

> [!TLDR]
> - **Write a short design doc (1-3 pages)** for work with real trade-offs, more than a few days of effort, or other teams affected.
> - **Write a 1-2 page ADR** for each choice that's hard to reverse: a database, a protocol, a framework.
> - **No trade-offs, no doc.** A good PR description is enough.
> - **Goals, non-goals and alternatives earn the most trust** {ours}. Each alternative says in one line why it lost.
> - **Talk to the 2-3 likeliest objectors before the wide review,** and keep the doc current while you build.

## Which document to write {#which-doc}

| Situation | Write | Length |
|---|---|---|
| Real trade-offs, more than a few days of work, or other teams affected | Design doc or RFC | 1-3 pages (a "mini doc") for incremental work; about 10-20 for large projects. Split it if it grows past that ([Ubl, 2020](https://www.industrialempathy.com/posts/design-docs-at-google/) {H}) |
| One significant choice that's hard to reverse | ADR | 1-2 pages ([Nygard, Nov 2011](https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions) {H}) |
| The solution is obvious, with no real alternatives | Nothing: write a good PR description | Ubl: skip the doc if it would only be an implementation manual |

## Practices {#practices}

1. **Draft early with a few co-authors,** then hold a wider review, light or formal ([Ubl, 2020](https://www.industrialempathy.com/posts/design-docs-at-google/) {H}).
2. **Pre-wire the wide review.** Walk the 2-3 people most likely to object through the draft first {ours}. How: [Creating alignment](#/alignment).
3. **Keep it alive.** Update the doc whenever the design changes during implementation. Re-read it a year or two later to learn what you got right and wrong (Ubl, same source).
4. **Pull the cross-cutting section from its homes:** threat model ([Security](#/security/threat-model)), SLO impact ([SLOs](#/slos)), failure modes ([Reliability](#/reliability)), cost ([Cost](#/cost/template)), rollout and migration ([Rollouts](#/rollouts), [Migrations](#/migrations)) {ours}.
5. **Keep ADRs in the repo** at `doc/arch/adr-NNN.md`, numbered in sequence and never reused. Write each in full sentences, as "a conversation with a future developer". A reversed decision stays in the record, marked as superseded ([Nygard, Nov 2011](https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions) {H}).
6. **Size your docs to your level.** At senior level (Google L5, Meta E5) you write docs for your team's projects and review peers' docs. A doc that aligns 2+ teams is staff-level scope, so lead one when you can: it's promotion evidence ([Reviews and promotion](#/reviews-promo)) {ours}.
7. **Ask how the team decides.** In team-match calls, ask "How are design decisions made and recorded?" Processes range from formal review boards to light circulation ([Team matching](#/hiring/team-matching)) {ours}.

## Script: design doc and ADR templates {#templates}

Design doc sections 1-5 come from [Ubl, 2020](https://www.industrialempathy.com/posts/design-docs-at-google/) {H}. Sections 6-7 are ours {ours}.

> [!SCRIPT] · design doc
> ```text
> Title · Authors · Reviewers · Last updated
> Status: Draft | In review | Approved | Superseded
> 1. Context and scope: what exists today and what we're building
>    (facts only, not a requirements doc)
> 2. Goals and non-goals: bullets. Non-goals are reasonable goals
>    we chose to skip
> 3. Design: overview diagram, then APIs, data model and storage,
>    key flows (only what matters)
> 4. Alternatives considered: 2-3 options, each with why it lost
> 5. Cross-cutting concerns: security and privacy, observability
>    and SLOs, failure modes, cost
> 6. Rollout and migration: flags, stages, backfill, how to roll back
> 7. Risks and open questions: each with an owner and a resolve-by date
> ```

ADR sections and status values from [Nygard, Nov 2011](https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions) {H}.

> [!SCRIPT] · ADR
> ```text
> ADR-NNN: <title>
> Status: proposed | accepted | deprecated | superseded by ADR-N
> Context:
> Decision:
> Consequences:
> ```

Before you send a doc for review, paste this under its title {ours}.

> [!SCRIPT] · pre-review check
> ```text
> [ ] A reader new to the team can follow the context section
> [ ] At least one non-goal is listed
> [ ] Each alternative states why it lost, in one line
> [ ] Failure modes, SLO impact and a cost estimate are covered
> [ ] A rollout and rollback plan exists
> [ ] Every open question names an owner
> [ ] The 2-3 people most likely to object have seen it
> ```

## Failure modes {#failure-modes}

- The doc is written after the code, to justify a decision already made.
- The "alternatives" are straw men.
- Nobody updates the doc during implementation, so it misleads the next engineer.
- Review waits for one big meeting, which blocks the work. Ubl notes that engineers go straight to key reviewers instead ([Ubl, 2020](https://www.industrialempathy.com/posts/design-docs-at-google/) {H}).

## Go deeper {#go-deeper}

Books B4, ch. 1-11 and ch. 21: its habit of sketching two designs before picking one feeds the Alternatives section.

<details class="more"><summary>Considered and left out (3)</summary>

| Item | Why it's out |
|---|---|
| Books B13 as this page's Go deeper | Its home is [Product sense](#/product-sense), and the first-90-days plan already schedules it before your first design doc |
| Books B14 as this page's Go deeper | It teaches updates and decision requests; its home is the leadership pages |
| A per-company guide to design-review processes | Little public detail beyond Google. Practice 7 asks in team matching instead |

</details>
