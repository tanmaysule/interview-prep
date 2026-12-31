> [!INTERVIEW]
> - **Before each loop,** rehearse in its setting (a plain doc for Google, two Mediums in 40 minutes for Meta, CoderPad for Databricks), reread the company page, and run 3 lead stories aloud {ours}.
> - **Ready means the gates pass,** not that week 16 arrived. A gate still open 14 days before a loop means [postpone](#/study-plan/postpone).

> [!JOB]
> - **Six Both tasks sit inside these hours,** so the on-the-job goal costs no extra time {ours}: brag doc (week 1), decision record (week 2), mentoring story (week 3), two of your own systems as deep dives (week 5), a real design doc (week 8) and a small RAG app with evals (week 12).
> - **After the offer,** set Status to Hired in Settings. Home switches to the [first 90 days](#/first-90-days) steps, habits (the brag doc keeps going every 2 weeks) and "when it happens" triggers.

> [!TLDR]
> - **Run three phases, not every track at once.** All the round plans side by side cost about 30 h a week. The calendar fits them into 17-18 h a week over 16 weeks, after a diagnosis week {ours}.
> - **Turn on only the tracks your loops test.** DSA, system design and behavioral apply everywhere. The recruiter's written round list decides the rest.
> - **Protect behavioral and design hours:** 1/10 to 1/8 for behavioral ([Huynh, Pragmatic Engineer, Apr 2026](https://newsletter.pragmaticengineer.com/p/learnings-from-conducting-1000-interviews) {H}) and a fixed 3-4 h a week for design {ours}. DSA can't borrow from either.
> - **Gate before you go:** most unseen Mediums solved in 20-25 minutes ([NeetCode, Jul 2026](https://neetcode.io/courses/lessons/how-to-use-neetcode-effectively) {H}). If you won't be ready by the date, postpone.
> - **Mock, then write a postmortem:** 5+ coding mocks with algorithm questions ([interviewing.io, undated](https://interviewing.io/blog/technical-interview-practice-gap) {M} {vendor}), and 3+ design mocks with different interviewers {ours}.

## Tracks for your loops {#tracks}

<div data-widget="tracks"></div>

1. **Ask every recruiter, in writing,** for the round list, which rounds allow AI, and which tool. Save the answers in the recruiter fields on each company page.
2. **Set My loops in Settings.** The widget turns each track On, Off or Depends. "Depends" means only some teams test it, so the recruiter's answer decides.
3. **Book hours sit inside the track blocks,** not on top ([Books](#/books/read-interview)).

| Track | Hours {ours} | Basis |
|---|---|---|
| Coding (DSA) | ~114 | The [Coding plan](#/coding/plan) at 11 h a week, then 6-7 h from week 6, so about 10 new problems a week instead of 15-20; then 4 h a week of re-solves and mocks. Tech Interview Handbook's plan is 3 months at 11 h a week ([Dec 2026](https://www.techinterviewhandbook.org/coding-interview-study-plan/) {H}) |
| System design | ~60 | A fixed 3-4 h every week (4 h in weeks 1-10, 3 h after), including 4 h of Both tasks |
| LLD, concurrency, practical rounds | ~40 | The [LLD plan](#/lld/practice-order), 8 weeks at 5-6 h; its week 8 AI sessions count under AI. Split 21 / 14.5 / 4.5 h, so each part turns on only where it's tested |
| AI-assisted coding, AI design | ~33 | The [AI plan](#/ai/practice), 6 weeks at 5 h, plus LLD week 8's two AI sessions (3 h). Split 13 / 20 h |
| CS fundamentals (infra loops) | ~14.5 | Kleppmann's lectures, about 7 h of video ([course post, Nov 2020](https://martin.kleppmann.com/2020/11/18/distributed-systems-and-elliptic-curves.html) {H}), Books B2 ch. 4 and 12, and 2 h on one [CS area](#/system-design/cs-fundamentals) (OS needs about 5) |
| Behavioral | ~33 | About 1/9 of the full plan, 1/7 of Google only. Huynh moves about 10 of every 80-100 prep hours to non-technical prep ([Pragmatic Engineer, Apr 2026](https://newsletter.pragmaticengineer.com/p/learnings-from-conducting-1000-interviews) {H}) |
| Recruiters, resume, negotiation | ~8 | ~3 h of [negotiation](#/compensation) prep before the first recruiter call, plus resume, referrals and references |

**Totals {ours}:** about 285 h with every track on except CS fundamentals, and about 300 h with it. Google only (DSA, system design, behavioral, recruiters) is about 215 h.

## The 16-week calendar {#calendar}

<div data-widget="calendar"></div>

- **Week 0 diagnoses in about 8 h** {ours}: 3 timed Mediums, one timed design problem on paper, and a story brainstorm. Finish its ~3 h of negotiation prep before your first recruiter call.
- **Each track keeps its own page's order** {ours}: DSA weeks 1-10 run in calendar weeks 1-10, LLD weeks 1-8 in weeks 6-16, and AI weeks 1-6 in weeks 11-16.
- **Infra loops fit the budget** unless AI system design is also on. Then CS fundamentals pushes weeks 11-13 and 15 to 20-21.5 h {ours}.
- **Unfinished tasks carry over** to Home, in amber. Nothing reschedules itself: drop work with the [compress steps](#/study-plan/compress).

## Readiness gates {#gates}

<div data-widget="gates"></div>

Check each gate cold, on problems you haven't seen {ours}. The AI gate applies only if a loop tests AI-assisted coding.

| Gate | How to check it | Why this bar |
|---|---|---|
| Coding speed | Unseen Mediums from your company lists, timed: most land in 20-25 minutes | NeetCode's readiness test ([lesson, Jul 2026](https://neetcode.io/courses/lessons/how-to-use-neetcode-effectively) {H}) |
| Coding mocks | 5 or more mocks with algorithm questions | 5+ practice interviews made passing almost 2x as likely; seniority made no difference ([interviewing.io, undated](https://interviewing.io/blog/technical-interview-practice-gap) {M} {vendor}) |
| System design | An unseen P1 problem through the 45-minute framework, then every box explained one level down (e.g. Kafka partitions and consumer groups) | Know how each box is actually built ([Bhayani, Aug 2023](https://arpitbhayani.me/notes/system-design-is-not-about-drawing-boxes-you-need-to) {M}). The bar is {ours} |
| Behavioral | 8-12 [story cards](#/behavioral/story-card), each with a LEVEL CHECK line, told in 2-3 minutes (3-4 at most) | Companies judge level on scope, contribution, impact and difficulty in every story ([Huynh, Apr 2026](https://newsletter.pragmaticengineer.com/p/learnings-from-conducting-1000-interviews) {H}) |
| AI-assisted coding | 8-10 timed drills, narrating and verifying every AI suggestion | Meta's AI round keeps its coding rubric, verification included ([Hello Interview, undated](https://www.hellointerview.com/blog/meta-ai-enabled-coding) {M}). The count is {ours} |

## Compress when a loop is booked {#compress}

Home shows this banner when your next loop comes before the plan ends.

1. **Drop every track the loop doesn't test.** The recruiter's written round list decides.
2. **Switch to the short versions:** the 8-week plan on [Coding](#/coding/plan) and the 4-week compression on [LLD](#/lld/practice-order). For a Rubrik or Databricks loop, read Books B5 in LLD week 1.
3. **In the last week,** read the company page and a few posts on its engineering blog.
4. **If a gate still isn't met,** [postpone](#/study-plan/postpone).

**Several loops?** Start the slow team-match companies (Google, Meta) first, so offers land within 2-4 weeks of each other ([timing](#/compensation/timing)).

## Postpone when a gate is still open {#postpone}

Home shows this banner when a booked loop is 14 days or less away and a gate is still open.

1. **Ask to postpone.** At large companies that interview first and match teams later, it's almost always fine ([Lerner, interviewing.io, undated](https://interviewing.io/blog/its-ok-to-postpone-your-interviews-if-youre-not-ready) {H}).
2. **Ask for at least double** your own estimate of the time you need. Lerner says maybe triple.
3. **Postpone again if you need to,** before the onsite. Her post has wording you can reuse.

## Mock plan {#mock-plan}

| Round | How many | When | Note |
|---|---|---|---|
| Coding | 5+ with algorithm questions; the calendar has 18-20 {ours} | Weekly from week 4; 2-3 a week in weeks 9-10 and 15-16 | Experienced engineers were 25% less likely than new grads to pass a first mock ([interviewing.io, undated](https://interviewing.io/blog/roblox-eng-manager-practices-on-interviewingio) {M} {vendor}). Mocks unlike the real loop add less ([senior guide, undated](https://interviewing.io/guides/hiring-process) {M}) |
| System design | 3+, each with a different interviewer; the calendar has 4-6 {ours} | Weeks 11-16 | Variety of interviewers matters ([interviewing.io guide, undated](https://interviewing.io/guides/system-design-interview) {M}) |
| Behavioral | 2+ with senior or staff engineers; the calendar has 3 {ours} | Week 8, then weeks 11-16 | Ask each one: "What level did that sound like?" |
| LLD / machine coding | 2 company-style | Weeks 13-14 | The [90-minute format](#/lld/machine-coding) |
| Concurrency | 1-2 company-style | Weeks 13-14 | Databricks style (single-, then multi-threaded) or Rubrik style (debug a multithreaded program) |
| AI-assisted coding | 8-10 timed drills | Weeks 14-16 | Narrate, and verify every AI change before accepting it |
| AI system design | 3 | Week 15 | Cost and latency maths, an eval plan, a security section |

**Where to get mocks:**
- **Free:** peers, ideally engineers at your target companies.
- **Paid:** interviewing.io, the source of the {vendor} data above.
- **Recorded:** record yourself at least once. Watch for silent stretches and skipped testing.

## After every mock or missed problem {#after-every-mock}

1. **Write a short postmortem:** what went wrong, and what you'll do next time.
2. **Score the 4 rubric areas:** communication, problem solving, technical competency and testing ([Tech Interview Handbook, Dec 2026](https://www.techinterviewhandbook.org/coding-interview-rubrics/) {H}).
3. **Add any repeated mistake to the bug list** on Home, and reread it before each mock. Free postmortem-log and bug-list templates: [BCtCI free resources, Aug 2025](https://nilmamano.com/blog/bctci-free-resources) {H}.

## System design practice loop {#sd-practice-loop}

For each problem:

1. **Attempt it timed, on paper,** before you read anything about it ([Hello Interview, undated](https://www.hellointerview.com/learn/system-design/in-a-hurry/how-to-prepare) {H}).
2. **Read the breakdown.**
3. **List what you missed,** including any box you named but couldn't explain one level down. Learn those.
4. **Redo it from scratch** a few days later.

Steps 3-4 as a routine are {ours}. The study order and the P0 and P1 lists are on [System design](#/system-design/study-order).

## When stuck on a coding problem {#when-stuck}

Use [MIKE and the 25-minute rule](#/coding/when-stuck) on Coding.

<details class="more"><summary>Considered and left out (5)</summary>

| Item | Why it's out |
|---|---|
| A problem or week count for system design | No trusted expert sets one (we checked Xu, Hello Interview, the Primer and DesignGurus) |
| Running every track's plan side by side | About 30 h a week next to a full-time job. The phased calendar replaces it |
| An interview-day logistics page | Formats (in person or virtual, CoderPad or IDE) sit on each company page. A generic checklist would be filler |
| An LLD readiness gate | No trusted source sets one. Use the [LLD checklist](#/lld/checklist) |
| Watching other people's recorded mocks | Passive, with no pass or fail signal. Real mocks and self-scoring calibrate better |

</details>
