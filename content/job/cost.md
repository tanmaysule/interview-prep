> [!INTERVIEW]
> - **System design:** estimation, and follow-ups like "Cut this system's cost by 30%" {ours}. The numbers: [Estimation numbers](#/system-design/numbers).
> - **AI design rounds:** cost and latency questions about tokens, caching and model choice ([Cost and speed](#/ai/cost-speed)) {ours}.
> - **Count it twice:** when you write a practice problem up as a real design doc (a plan task), fill in the cost section below with real numbers {ours}.

> [!JOB]
> - You know the cost per unit of business output (per request, per tenant, per GB stored) and use it in design decisions ([AWS Well-Architected cost pillar, checked Dec 2026](https://docs.aws.amazon.com/wellarchitected/latest/cost-optimization-pillar/design-principles.html) {H}).
> - Every line of the bill has an owner (same source).
> - Savings never trade away reliability your SLOs depend on {ours}.

> [!TLDR]
> - **Put a cost estimate in every design doc.**
> - **Attribute spend to owners and measure cost per unit of output.** Both are AWS Well-Architected principles.
> - **Stop idle non-production environments.** Running dev for only 40 of 168 weekly hours saves about 75%.
> - **Know the usual surprises:** data transfer across zones and regions, logs and high-cardinality metrics, unlimited retention, LLM tokens.
> - **Measure before you cut,** and never cut redundancy your SLOs need.

## Practices {#practices}

1. **Put a cost estimate in every design doc,** using the [Estimation numbers](#/system-design/numbers) {ours}. Template below.
2. **Attribute spend to owners.** It's an AWS Well-Architected cost principle ([AWS, legacy cost pillar](https://docs.aws.amazon.com/wellarchitected/latest/cost-optimization-pillar/design-principles.html) {H}).
3. **Measure efficiency as cost per unit of output,** e.g. per request, per tenant or per GB stored (same source).
4. **Stop idle non-production environments.** AWS's example: running dev only 40 of 168 weekly hours saves about 75% (same source).
5. **Check the SLO before you cut redundancy.** The [error budget table](#/slos/budget) shows how few bad minutes each extra nine allows {ours}.
6. **Price reliability features as well.** Hedged requests, for example, cut tail latency for about 5% extra load ([tail latency](#/reliability/rules)). Say which SLO each extra cost buys {ours}.

## Usual cost surprises {#surprises}

Where bills grow without anyone deciding they should {ours}:

- cross-zone and cross-region data transfer;
- log volume and high-cardinality metrics;
- over-provisioned replicas;
- unlimited retention (set a period per store with the [privacy review](#/security/script));
- LLM tokens ([Cost and speed](#/ai/cost-speed)).

## Cutting cost to a target {#cut}

For "cut this by 30%", at work or as an interview follow-up. Say the steps in order before naming any cut {ours}.

1. **Measure first:** cost per unit of output, and the three biggest lines, each with an owner (practices 2-3).
2. **Take the free win:** stop idle non-production environments (practice 4).
3. **Walk the surprises list** above, starting with the biggest line.
4. **Test each cut against the SLO.** Drop any cut that spends more error budget than the [policy](#/slos/policy) allows.
5. **Write it up** as a design doc, with the saving per change and an owner per line ([cost section](#/cost/template)).

## Script: cost section for a design doc {#template}

Drop this into section 5 of the [design doc template](#/design-docs/templates). The fields follow the practices above {ours}.

> [!SCRIPT] · cost section
> ```text
> Unit of output: <per request | per tenant | per GB stored>
> Volume: <units per month, today and at the 12-month forecast>
> Cost per unit: <$> → monthly total: <$>
> Biggest lines: compute · storage · data transfer · logs and metrics
>                LLM tokens
> Owner of this spend: <team>
> Cheapest change that still meets the SLO: <option and saving>
> ```

## Failure modes {#failure-modes}

- Optimising before measuring.
- Cutting redundancy your SLOs depend on.
- Nobody owning the bill.

## Checklist {#checklist}

Once per team you join {ours}.

- [ ] Find who owns your service's spend, and its three biggest cost lines {id:cost-owner}
- [ ] Write down the service's cost per unit of output (per request, tenant or GB) {id:cost-unit}
- [ ] Check that non-production environments stop outside working hours {id:cost-idle}

<details class="more"><summary>Considered and left out (1)</summary>

| Item | Why it's out |
|---|---|
| LLM cost tactics (prompt caching, model routing, batching) | They live on [Cost and speed](#/ai/cost-speed), their one home |

</details>
