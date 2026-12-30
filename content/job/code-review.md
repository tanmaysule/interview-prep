> [!INTERVIEW]
> - **Code review and debugging rounds:** [Airbnb](#/airbnb)'s code review round, [Stripe](#/stripe)'s Bug Bash, and [Cloudflare](#/cloudflare)'s debugging and code review. Rank issues by severity, logic and security first {ours}. Bug Bash steps: [Practical rounds](#/lld/practical-rounds).
> - **Behavioral:** "How do you raise the bar on your team?" covers code review, design review and hiring ([Behavioral questions](#/behavioral/questions)). The reviewer order below is a ready answer {ours}.
> - **AI questions:** "How do you review AI-written PRs?" Answer with the two proofs below ([AI questions](#/ai/ai-questions)) {ours}.

> [!JOB]
> - You approve once a change clearly improves overall code health, even if it isn't perfect ([Google eng-practices: standard, checked Dec 2026](https://google.github.io/eng-practices/review/reviewer/standard.html) {H}).
> - You reply within one business day, at a natural break rather than mid-focus ([Google eng-practices: speed, checked Dec 2026](https://google.github.io/eng-practices/review/reviewer/speed.html) {H}).
> - Your own changes are small, and every PR you send or approve carries proof that it works {ours}.

> [!TLDR]
> - **Approve when code health improves,** not when the change is perfect.
> - **Reply within one business day.** Keep your own changes near 100 lines, with refactors in separate PRs.
> - **Check design first and style last.** Automate style with linters.
> - **The author owns AI-written code.** Each PR carries a run you watched and a test that fails if the change is reverted.
> - **Expect a slower queue.** In one vendor-partnered survey, 45% named review capacity the biggest drag on delivery {vendor}. Small PRs matter more {ours}.

## What to check, in order {#order}

From [Google eng-practices: what to look for, checked Dec 2026](https://google.github.io/eng-practices/review/reviewer/looking-for.html) {H}.

1. **Design.** Does this belong here, now?
2. **Functionality.** Edge cases, concurrency, behaviour users will see.
3. **Complexity.** Could a future reader change this safely? Is there over-engineering?
4. **Tests.** Are they correct, and do they fail when the code breaks?
5. **Naming, comments, style, consistency, docs.** Automate style with linters so humans don't argue about it.
6. **Every line, in context.** Look at the whole file, not just the diff.
7. **Good things.** Say what was done well.

## Practices {#practices}

**As a reviewer**

1. **Favour approving.** Google: "reviewers should favor approving a CL" once it improves code health ([standard](https://google.github.io/eng-practices/review/reviewer/standard.html) {H}).
2. **Approve with comments** when the rest is optional or minor, or when you trust the author to fix it ([speed](https://google.github.io/eng-practices/review/reviewer/speed.html) {H}).
3. **Don't break focus for a review.** Reply at your next natural break; "one business day is the maximum time" (same source).
4. **Label every comment** as blocking, nit, optional or question, then say what's wrong, why it matters and a suggested fix {ours}. Prefix polish with "Nit:" so the author knows it can be skipped, as Google's standard asks ([standard](https://google.github.io/eng-practices/review/reviewer/standard.html) {H}).

**As an author**

5. **Keep it small.** About 100 lines is usually reasonable and 1,000 usually too large. A 200-line change spread over 50 files is also too big ([Google eng-practices: small CLs, checked Dec 2026](https://google.github.io/eng-practices/review/developer/small-cls.html) {H}).
6. **Separate refactors from behaviour changes,** each in its own PR (same source).
7. **Split big work** by stacking PRs, or by layer: shared code or stubs first, then up the stack to the client (same source).
8. **Answer confusion in the code,** not the thread. Make the code clearer or add a comment, because future readers won't see the review ([Google eng-practices: handling comments, checked Dec 2026](https://google.github.io/eng-practices/review/developer/handling-comments.html) {H}).
9. **Disagree with a trade-off,** and ask which option the reviewer prefers. Never reply in anger (same source).

## Reviewing AI-written code {#ai-code}

1. **The author owns it;** "the AI wrote it" is no defence. Willison's rule: "deliver code you have proven to work" ([Willison, 18 Dec 2025](https://simonwillison.net/2025/Dec/18/code-proven-to-work/) {M}). Every PR you send or approve carries two proofs:
   - a manual run you watched, with the output pasted in;
   - a test that fails if the change is reverted.
2. **Look for what AI typically gets wrong** {ours}:
   - code that looks right but is wrong;
   - APIs or config flags that don't exist;
   - changes much wider than the task;
   - copied patterns that ignore local conventions;
   - tests that only assert what the code already does.
3. **Plan for slower reviews.** In DORA's 2025 survey, 30% of respondents reported little or no trust in AI-generated code ([Google Cloud, 24 Sep 2025](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report) {H}). In a LeadDev survey of 377 engineers and leaders, run with the AI code-review vendor CodeRabbit, 45% named review capacity the biggest drag on delivery ([LeadDev, 2026](https://leaddev.com/the-ai-code-review-report-2026/) {M} {vendor}).

## Script: PR description {#script}

Every field comes from the author practices above {ours}.

> [!SCRIPT] · PR description
> ```text
> What: <one line>
> Why: <the problem> · Design doc or ticket: <link>
> Proof it works: <manual run output, pasted>
>                 <test that fails if this change is reverted>
> Not in this PR: <refactors or follow-ups, split out>
> Self-review: [ ] read my own diff  [ ] ran the tests
> ```

## Failure modes {#failure-modes}

- Rubber-stamping big PRs.
- Burying the one real issue under a pile of nits.
- Blocking on taste.
- Reviews that wait days.
- One reviewer becoming the bottleneck for the whole team.

<details class="more"><summary>Considered and left out (4)</summary>

| Item | Why it's out |
|---|---|
| LinearB and Faros AI figures on AI-written PRs (acceptance rates, review time) | Seen only second-hand, inconsistent across write-ups, and vendor data |
| "Code review is *the* 2026 bottleneck" as a headline | Rests on one vendor-partnered survey. Kept only as a labelled data point |
| DORA's AI Capabilities Model (7 capabilities) | The list appears only as an image in Google's announcement, so it couldn't be verified in text |
| Books B4 as this page's Go deeper | One pointer to it is enough, and it sits on [Design docs](#/design-docs) |

</details>
