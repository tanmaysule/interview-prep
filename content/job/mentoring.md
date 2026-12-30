> [!INTERVIEW]
> - **Story slot 8** and questions 20-21 ([question list](#/behavioral/questions)). Give a before and after for the mentee (what they own now, or their promotion), and name the mode you used and why {ours}.
> - **Don't offer "reviewed juniors' PRs" as mentoring.** Interviewers count it as routine work ([red flags](#/behavioral/red-flags)).

> [!JOB]
> - People around you take on bigger scope, lead projects and get promoted. Larson calls a couple of hours a week spent developing the team a possible lasting legacy ([Larson: work on what matters, checked Dec 2026](https://staffeng.com/guides/work-on-what-matters/) {H}).
> - You pick deliberately between mentoring, coaching and sponsoring ([modes](#/mentoring/modes)) {ours}.
> - Juniors who use AI can still explain why their code works and which edge cases they tested ([Osmani, 25 Apr 2025](https://addyo.substack.com/p/avoiding-skill-atrophy-in-the-age) {H}).

> [!TLDR]
> - **Pick the mode on purpose:** mentor (advise), coach (ask), sponsor (open doors).
> - **Delegate the problem and the outcome,** not the steps, with check-ins agreed in advance.
> - **Teach through review:** say why, point at the problem, and name what they did well.
> - **Give feedback as observation, impact, then a question or request.**
> - **Sponsor someone for one visible opportunity every quarter.**
> - **With juniors who lean on AI,** ask them to explain the code and protect pairing time.

## Three modes {#modes}

Our synthesis {ours} from [Hogan: coaching questions, Nov 2022](https://larahogan.me/blog/creative-coaching-questions) {H} and [Hogan: sponsorship, May 2017](https://larahogan.me/blog/what-sponsorship-looks-like/) {H}.

| Mode | You... | Use when |
|---|---|---|
| **Mentor** | give advice from your experience | they lack context you have |
| **Coach** | ask open questions ("What have you tried?", "What would you try next?") so they find the answer. Hogan: ask three before giving any advice | they're stuck but can solve it with some structure |
| **Sponsor** | use your influence to get them visible work and promotion | they're ready for bigger scope |

## Practices {#practices}

**Delegating**

1. **Hand over the problem and the outcome,** not the steps. Use it to grow them: let them run standups or own a milestone ([Orosz: how to lead a project, Jan 2020](https://blog.pragmaticengineer.com/how-to-lead-a-project-in-software-development/) {H}).
2. **Don't hoard easy hands-on tasks, and don't micromanage.** Decide which calls are yours, which go to whoever knows more, and which need team consensus ([Fournier, InfoQ interview, Apr 2017](https://www.infoq.com/articles/book-review-managers-path) {H}).
3. **Agree check-in points in advance,** scaled to their experience {ours}.

**Code review as teaching** (labels and review rules: [Code review](#/code-review/practices))

4. **Point out the problem, say why, and let them find the fix.** Give direct code only when that helps more, and name what they did well ([Google eng-practices: comments, checked Dec 2026](https://google.github.io/eng-practices/review/reviewer/comments.html) {H}).

**Feedback**

5. **Use Hogan's feedback equation,** even for small comments ([Hogan: feedback equation, Jul 2018](https://larahogan.me/blog/feedback-equation/) {H}):
   - **Observation:** facts only.
   - **Impact:** the effect the other person cares about.
   - **Question or request:** a genuinely curious question, or what you'd like changed.

**Sponsoring**

6. **Sponsor with concrete actions:** suggest them to lead a project, facilitate a postmortem or give a team talk. Forward their project summary to a new audience and say why it mattered ([Hogan, May 2017](https://larahogan.me/blog/what-sponsorship-looks-like/) {H}).

**Juniors who lean on AI** ([Osmani, 25 Apr 2025](https://addyo.substack.com/p/avoiding-skill-atrophy-in-the-age) {H}; applying it to mentoring is our adaptation {ours})

7. **Ask them to explain the code and the edge cases they tested,** and to try a problem themselves before prompting. Osmani reports juniors who ship fast with AI but struggle to say why a solution works.
8. **Protect pairing time.** Osmani warns that learning by osmosis can suffer when everyone is heads-down with AI. Team norm, in his words: "AI can draft it, but we own it."

## The tech lead role, without managing {#tech-lead}

- **A set of duties, not a rung.** Being tech lead "doesn't make you the technical dictator" ([Fournier, InfoQ, Apr 2017](https://www.infoq.com/articles/book-review-managers-path) {H}).
- **Your coding time may drop to about 30%** (same source).
- **The job:** delegate, and run the weekly rhythm on [Project leadership](#/project-leadership/rhythm).
- **Your example sets the standard.** If seniors approve PRs without reading them, everyone will. Praise colleagues' wins on public channels ([Reilly, book excerpt, 14 Dec 2022](https://newsletter.pragmaticengineer.com/p/the-staff-engineers-path) {H}).
- **Do it at least once,** even if you plan to stay an individual contributor (Fournier).

## Script: feedback to a mentee {#script}

Hogan's three parts, worded by us {ours}.

> [!SCRIPT] · feedback
> "In yesterday's review, three of your comments said what to change but not why. The author rewrote the code twice without knowing what mattered. Could you add a one-line reason to each blocking comment?"

## Failure modes {#failure-modes}

- Taking back delegated work the moment it gets hard. They learn nothing, and you become the bottleneck.
- Review comments that dictate fixes with no reason, or 40 nits with no labels.
- Mentoring the same people forever without ever sponsoring them.
- Taking the tech-lead role without changing your day-to-day ([Fournier, InfoQ, Apr 2017](https://www.infoq.com/articles/book-review-managers-path) {H}).

## Go deeper {#go-deeper}

Books B15, ch. 2, when you first get a mentee, intern or new hire.

<details class="more"><summary>Considered and left out (4)</summary>

| Item | Why it's out |
|---|---|
| Comment severity labels (Nit, Optional, FYI) in full | Their one home is [Code review](#/code-review/practices). Only the teaching angle stays here |
| Hogan's "Manager Voltron" | About building a manager's support network. Low priority for an IC |
| Grove's "task-relevant maturity" | Not checked against the primary source. The delegation practices cover it |
| BCG's "38% of leaders say AI reduced mentoring" | Not checked on a primary page |

</details>
