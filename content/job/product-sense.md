> [!INTERVIEW]
> - **System design:** picking the 3 core features and quantified non-functional goals fast, and saying what's out of scope, is product sense under time pressure ([framework](#/system-design/framework)). [Meta](#/meta)'s product architecture round leans on APIs and user flows.
> - **Behavioral:** story slot 12 and questions 4 and 24 ([question list](#/behavioral/questions)). [Databricks](#/databricks) asks about projects tied to company goals, and [Stripe](#/stripe)'s operating principles include "Users first".

> [!JOB]
> - You challenge specs and offer the PM a cheaper or phased version up front ([Orosz: the product-minded software engineer, Sep 2019, updated Feb 2022](https://blog.pragmaticengineer.com/the-product-minded-engineer/) {H}).
> - You know how the business makes money and seek out user data and metrics (same source).
> - After launch you check whether the feature met its user and business goals (same source).

> [!TLDR]
> - **Learn the business model in month 1:** how the company makes money, what's growing, where your team fits.
> - **Feasibility risk is yours;** value and viability belong to the PM. Raise feasibility in discovery, not after the spec freezes.
> - **Pick metrics before you build.** For backend work, pair one user metric with one guardrail.
> - **Offer options, not just estimates.** Every "no" comes with a cheaper option and a reason.
> - **Prioritise by opportunity cost:** what are we *not* doing if we do this?
> - **Check the metric after launch** and report what happened, even when it didn't work.

## Which risk is yours {#risks}

Cagan splits product risk into four ([Cagan: the four big risks, 4 Dec 2017](https://www.svpg.com/four-big-risks/) {H}):

| Risk | Question | Owner |
|---|---|---|
| Value | Will users choose it? | PM |
| Usability | Can users figure it out? | Designer |
| Feasibility | Can we build it with the time, skills and technology we have? | **Tech lead (you)** |
| Business viability | Does it work for sales, legal, cost and brand? | PM |

Raise feasibility risks during discovery, while the spec can still change {ours}.

## Practices {#practices}

1. **Learn the business model in month 1.** How does the company make money, which parts are growing, and where does your team fit ([Orosz, Sep 2019, updated Feb 2022](https://blog.pragmaticengineer.com/the-product-minded-engineer/) {H})?
2. **Ask why** a feature, milestone or metric was chosen. Product-minded engineers are curious about the reasons, not only the spec (same source).
3. **Pick metrics before you build.** Use Google's HEART categories (Happiness, Engagement, Adoption, Retention, Task success), working from goal to signal to metric ([Rodden, Hutchinson and Fu, Google, CHI 2010](https://research.google/pubs/measuring-the-user-experience-on-a-large-scale-user-centered-metrics-for-web-applications/) {H}). For backend work, pair one user metric with one guardrail, such as task success plus a p99 latency target from your [SLOs](#/slos) {ours}.
4. **Get close to users.** Join user research sessions and customer support work (Orosz, same source).
5. **Offer options, not just estimates.** For each request, give the PM a cheaper or phased version alongside the full one (Orosz).
6. **Weigh each edge case's impact against its cost** before you build for it (Orosz).
7. **Prioritise by opportunity cost.** Ask what you're *not* doing if you do this, not only whether the return is positive. Doshi argues ROI thinking hurts product planning ([Lenny's Podcast ep. 3, Jun 2022](https://www.lennysnewsletter.com/p/episode-3-shreyas-doshi) {M}; episode summary only).
8. **Own it end to end.** After launch, check the metric you chose and report what happened, including when it didn't work (Orosz).
9. **Ask your PM for frequent feedback** on your product suggestions (Orosz).

## Script: saying no well {#script}

> [!SCRIPT] {ours}
> "I want this to land. Adding [X] by [date] means dropping [Y] or moving the date by about [N] weeks, but [X-lite] gets most of the user benefit for [cost]. I'd go with X-lite because [metric or user reason]; which do you prefer?"

**Rules** {ours}:
- Give the reason. It's the "proclaim reasons" rule from your negotiation notes ([at work](#/influence/negotiation-rules)).
- Offer at least one option, tied to a user or business metric.
- Let the PM make the value call: value risk is theirs (Cagan, above).

## Failure modes {#failure-modes}

- Treating the spec as fixed and never asking why.
- Gold-plating edge cases that affect almost nobody.
- Saying "no" without an option, or "yes" to everything and missing dates.
- Shipping and never checking whether the metric moved.
- Arguing about value, which is the PM's risk, when your real concern is feasibility, which is yours.

## Go deeper {#go-deeper}

Books B13, ch. 1 and 9, after Orosz's free article and before your first design doc.

<details class="more"><summary>Considered and left out (4)</summary>

| Item | Why it's out |
|---|---|
| Cagan's books, *INSPIRED* and *EMPOWERED* | Written for PMs. The four-risks split is the one takeaway an engineer needs |
| Doshi's five product-sense skills (Mar 2026) | A second framework aimed at PMs. Orosz's traits already cover engineers |
| Doshi's paid product-sense course | Paid, and aimed at PMs |
| All nine of Orosz's traits as a list | Folded into the practices above, so each one comes with an action |

</details>
