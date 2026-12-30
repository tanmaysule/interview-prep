> [!INTERVIEW]
> - **What it decides:** whether you get a loop, and at Google, part of what the committee reads: referrer notes go into the packet ([referrals](#/resume/referrals)).
> - **Every line is fair game.** Interviewers ask about any bullet, so each one should open a story on your [story card](#/behavioral/story-card).

> [!JOB]
> - **Keep the brag doc going after you join.** It rebuilds this resume in minutes and feeds your reviews ([brag doc](#/reviews-promo/brag-doc)).
> - **Scope that grows over time** (a feature, then a service, then a cross-team initiative) is the same story a promotion case tells ([Reviews and promotion](#/reviews-promo)) {ours}.

> [!TLDR]
> - **Spend referrals on your best-fit role first.** Google allows only 3 applications in a rolling 30 days and 90 days before reapplying to the same job ([Google Careers help, checked Dec 2026](https://support.google.com/googlecareers/answer/6095391?hl=en) {H}).
> - **Ask warm contacts directly; ask strangers for their view first.** Keep a cold ask under ~100 words with the exact job ID, one reason you fit, and one clear ask ([template](#/resume/referrals)).
> - **Write every bullet as "accomplished [X] as measured by [Y], by doing [Z]"**, Google's own formula ([Google resume-writing guide, 2021](https://services.google.com/fh/files/misc/resume-writing-tips-for-veterans-2021.pdf) {H}).
> - **Tailor every resume** to the job description. Orosz calls it "the most important thing you can do" ([freeCodeCamp, 2020](https://www.freecodecamp.org/news/how-to-write-a-developer-resume-recruiters-will-read/) {M}).
> - **Show senior scope with numbers:** design decisions, migrations, reliability, mentoring, hiring and cross-team work. Put your best 3 bullets in the top third of page 1 {ours}.

## Referrals {#referrals}

**Why they matter:** at Google, referrer notes go into the hiring-committee packet ([interviewing.io Google guide, checked Dec 2026](https://interviewing.io/guides/hiring-process/google) {M}). A referral still doesn't guarantee an interview.

**Who to ask, best first** ([Aced, referral guide, checked Dec 2026](https://www.aced.io/blog/guide-to-tech-job-employee-referral) {M}):
1. **People you know at the company:** former colleagues, classmates, event contacts. A former colleague can vouch for your work.
2. **College alumni,** found through LinkedIn's alumni search.
3. **Your wider network:** ask friends and ex-colleagues for an intro. Former employees can't refer you, but may know someone who can.
4. **Strangers, by cold message.** The hardest route, with a very high rejection rate.

**How to ask** (Aced, above; [Simplify, checked Dec 2026](https://simplify.jobs/blog/how-to-ask-for-job-referral) {M}):
1. **Warm contact:** ask directly. **Cold contact:** ask for their perspective or a quick call first, and let the referral follow.
2. **Keep a cold ask under ~100 words.** Name the exact job ID or link, give one concrete reason you fit, and make one clear ask.
3. **Make it easy:** attach a tailored resume and a short blurb they can paste into the referral form.
4. **Ask for specifics:** "worked with him on X; strong at Y" carries more weight than a generic referral {ours}.
5. **Follow up once** after several days, then stop.

> [!SCRIPT] Referral ask
> Hi [name], I'm applying for [Senior Software Engineer, team, job link or ID] at [company]. I've spent [N] years on [backend area]; in my current role I lead [one-line impact with a number].
>
> If you're comfortable, would you refer me? I've attached my resume and a 3-line summary you can paste in.
>
> Happy to jump on a quick call if that's easier. Thanks either way!

## Resume checklist {#resume-checklist}

**Bullets**
- [ ] Start from a blank document for each job and match it to the description and minimum qualifications; keep it short, and skip the cover letter unless asked ([Google: How we hire, checked Dec 2026](https://www.google.com/about/careers/applications/how-we-hire/) {H}) {id:res-tailor}
- [ ] Each bullet follows the X-Y-Z formula: impact first, technologies at the end ([template](#/resume/bullet-template)) {id:res-xyz}
- [ ] Achievements, not duties, with active verbs: led, drove, rolled out (Orosz, above) {id:res-achievements}
- [ ] Numbers everywhere: team size, SLA, latency, cost, users, incidents reduced (Orosz) {id:res-numbers}
- [ ] Anything you led states the team size and scope (Google) {id:res-led}

**Senior signals**
- [ ] A headline under 10 words with your role and years ([Tech Interview Handbook, Dec 2026](https://www.techinterviewhandbook.org/resume/) {M}), e.g. "Senior Backend Engineer, 8 yrs, distributed payments" {id:res-headline}
- [ ] Progression is visible, including promotions within one employer ([Orosz, via Dargo's review, 2022](https://www.sandordargo.com/blog/2022/05/21/the-tech-resume-by-gergely-orosz) {M}) {id:res-progression}
- [ ] Leadership shown with a number each: design docs or architecture decisions, migrations, reliability or on-call fixes, mentoring ("mentored 3 engineers, 2 promoted"), hiring, cross-team influence {ours} {id:res-leadership}
- [ ] Your best 3 bullets sit in the top third of page 1 {ours} {id:res-top-third}
- [ ] An AI line only if it's true and measured {ours} {id:res-ai}
- [ ] You can tell a story from every bullet ([story bank](#/behavioral/story-bank)) {id:res-story}

**Format** (TIH)
- [ ] A PDF built in Word or Google Docs, with selectable text and standard fonts at 10pt or larger {id:res-pdf}
- [ ] Standard section headings without symbols, so ATS parsers read them {id:res-headings}
- [ ] Job-description keywords mirrored honestly; each acronym spelled out once, e.g. "Amazon Web Services (AWS)" {id:res-keywords}
- [ ] A simple top-to-bottom layout with sparing bold (Orosz) {id:res-layout}
- [ ] Pasted into a plain-text file to check the reading order {id:res-plaintext}

**Hygiene**
- [ ] Every number verified (TIH) {id:res-verify}
- [ ] No internal code names or non-public financials; use % instead {ours} {id:res-confidential}
- [ ] LinkedIn matches your titles, dates and headline {ours} {id:res-linkedin}
- [ ] Removed: objective statement, photo, full address, skill-level bars; very old roles cut to one line {ours} {id:res-remove}
- [ ] Accurate end dates; adding "laid off" next to a role is optional ([Formation, checked Dec 2026](https://formation.dev/blog/how-to-talk-about-being-laid-off-in-an-interview) {M}). How to talk about it: [Behavioral](#/behavioral/job-changes) {id:res-layoff}

## Bullet template {#bullet-template}

> [!SCRIPT] Resume bullet
> Accomplished [X] as measured by [Y], by doing [Z]. [technologies]

Made-up example of the shape: *Cut p99 checkout latency from 800 ms to 300 ms for [N] daily users by moving price lookups to a precomputed cache (Java, Redis).* The result and its measure lead, the method follows, and the tools come last (Google and Orosz, above).

## Referral and resume resources {#resources}

| Need | Resource | Why | Fallback |
|---|---|---|---|
| Resume format and ATS rules | [Tech Interview Handbook, resume, Dec 2026](https://www.techinterviewhandbook.org/resume/) {M} | Maintained, concrete formatting rules | none |
| Writing bullets | [Google: How we hire](https://www.google.com/about/careers/applications/how-we-hire/) {H} | The X-Y-Z formula from a target company | [Google resume-writing guide, 2021](https://services.google.com/fh/files/misc/resume-writing-tips-for-veterans-2021.pdf) {H}: if the main page won't load (it renders by script) |
| A senior engineer's resume | [Orosz, freeCodeCamp, 2020](https://www.freecodecamp.org/news/how-to-write-a-developer-resume-recruiters-will-read/) {M} | An ex-Uber engineering manager's rules: tailoring, impact first, numbers | none |
| Asking for referrals | [Aced, referral guide](https://www.aced.io/blog/guide-to-tech-job-employee-referral) {M} | Who to ask and how, in order | none |

## Where resume experts disagree {#disagree}

| Question | Positions | Our call |
|---|---|---|
| One page or two for a senior engineer? | TIH: one page. Google's resume guide: 1-2 pages at most, aiming for 1 with under 10 years' experience ([Google resume-writing guide, 2021](https://services.google.com/fh/files/misc/resume-writing-tips-for-veterans-2021.pdf) {H}) | One page under 10 years' experience. Past that, two is fine if page 1 carries your best work |

<details class="more"><summary>Considered and left out (5)</summary>

- **Referral hire-rate statistics** (Standout's ~7x, citing Pinpoint; an INFORMS column's ~60% offer rate): low confidence, mixed with selection bias, and they don't change how you ask.
- **Orosz's reported two-page remark (Coding Sans interview):** paywalled and unverified; Google's own guide answers the question.
- **A LinkedIn bullet in the TL;DR:** the hygiene checklist covers it.
- **"Cold applications rarely work" (Orosz, 2026):** anecdotal quotes, not survey data (expert-plans).
- **Referral bonuses as a reason the referrer benefits:** true at many big companies, but it doesn't change how you ask.

</details>
