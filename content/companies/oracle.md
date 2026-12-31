> [!INTERVIEW]
> - Target **IC4 (Principal Member of Technical Staff)**. Trap: **"Senior" titles are IC3**: Senior MTS, Senior Software Engineer and Senior Platform Software Engineer all sit one level below IC4 ([DesignGurus, 2026](https://www.designgurus.io/answers/detail/oracle-senior-and-principal-software-engineer-interview-questions) {M}; [level mapping](#/compensation/levels)). Ask for the IC number in writing before the loop.
> - **OCI is not all of Oracle.** Each org runs its own loop; OCI reportedly adds concurrency, distributed-systems, networking and logging design prompts, while Applications roles lean on Java and SQL ([Aced, Dec 2026](https://www.aced.io/guides/oracle-software-engineer-interview) {M}).

> [!JOB]
> - **After you join:** one report says the hiring manager handles the salary discussion ([Glassdoor reviews, search snippet, 2026](https://www.glassdoor.co.in/Interview/Oracle-Interview-E1737-RVW94411330.htm) {L}). Ask who owns the offer and how team fit is decided ([Team matching](#/hiring/team-matching)).

> [!TLDR]
> - Oracle publishes nothing on its rounds; everything here is from candidate reports and guides, and IC4 reports are thin ([DesignGurus, 2026](https://www.designgurus.io/answers/detail/oracle-senior-and-principal-software-engineer-interview-questions) {M}).
> - Reported IC4 loop: HackerRank, one or two screens, then five rounds: two coding, two design (low-level and architecture), and a final Bartender round; a hiring-manager round is in many reports (DesignGurus, above).
> - The Bartender round is bar-raiser style: an outsider from another team, behavioral plus past-project depth ([Aced, Dec 2026](https://www.aced.io/guides/oracle-software-engineer-interview) {M}).
> - AI is banned in interviews unless the interviewer directs otherwise, per Oracle's jobs blog (search snippet only {L}).
> - Bengaluru IC4 averages about ₹82 LPA total comp ([levels.fyi, Dec 2026](https://www.levels.fyi/companies/oracle/salaries/software-engineer/locations/greater-bengaluru) {M}).
> - Timeline is reported at about 3-8 weeks, with long silences possible.

<div data-widget="loop"></div>

## Oracle (OCI) at a glance {#glance}

<div data-widget="glance"></div>

**Pay:** Bengaluru IC4 averages ₹82.2 LPA total comp, IC3 ₹46.2 LPA and IC5 ₹89.3 LPA. The page gives averages only, no base/stock/bonus split and no sample size ([levels.fyi, 2026-12-30](https://www.levels.fyi/companies/oracle/salaries/software-engineer/locations/greater-bengaluru) {M}).

IC4 is far above IC3 but close to IC5, so check which level you are offered. All levels and cities are on [Salaries](#/salaries).

## Top 5 Oracle tips {#tips}

1. **Confirm the IC number, not the title.** "Senior" is IC3 and Principal is IC4; a candidate aiming for IC4 can be run through an IC3 loop ([DesignGurus, 2026](https://www.designgurus.io/answers/detail/oracle-senior-and-principal-software-engineer-interview-questions) {M}; [Down-levels](#/compensation/down-level)).
2. **Prepare two design rounds.** IC4 reports have a low-level design and an architecture round; the same question extends to service boundaries, migration from the current system and the contract other teams build on (DesignGurus, above; [System design](#/system-design/framework-60), [LLD](#/lld/machine-coding)).
3. **Draw your current project's architecture and defend it.** The hiring manager round covers ownership, conflict and business impact; Bartender rounds add past-project depth ([Aced, Dec 2026](https://www.aced.io/guides/oracle-software-engineer-interview) {M}; [Past-project deep dive](#/system-design/past-project)).
4. **Rehearse OCI-flavoured fundamentals:** concurrency, distributed systems, databases, networking or logging designs (Aced, above; [Concurrency](#/lld/concurrency)). The Dec 2026 Bengaluru OCI Observability posting asks for fault-tolerant, highly available, multi-tenant design ([Oracle job 353422, posted Dec 2026](https://careers.oracle.com/jobs/#en/sites/jobsearch/job/353422) {H}).
5. **Ask before each round whether AI is allowed.** The default is no, and rules differ by round; have one concrete AI-at-work example ready ([Aced, Dec 2026](https://www.aced.io/guides/oracle-software-engineer-interview) {M}; [Behavioral](#/behavioral/ai-at-work)).

## The Oracle loop {#loop}

Reported, not official ([DesignGurus, 2026](https://www.designgurus.io/answers/detail/oracle-senior-and-principal-software-engineer-interview-questions) {M}; [Aced, Dec 2026](https://www.aced.io/guides/oracle-software-engineer-interview) {M}):

| Stage | What happens | Source |
|---|---|---|
| Recruiter call | Role, level, location | Aced (above) |
| HackerRank test | Two problems at IC3; IC4 may add one or two screens (coding or design) | DesignGurus (above) |
| Technical screen | About 60 min live coding, sometimes 90 | Aced (above) |
| Loop: coding x2 | DSA; 45-60 min each | DesignGurus; Aced |
| Loop: design x2 (IC4) | One low-level, one architecture | DesignGurus (above) |
| Loop: hiring manager | Current work plus one project in depth; not in every report | DesignGurus (above) |
| Loop: Bartender, usually last | Someone from outside the team; behavioral and past-project depth, sometimes a design question | Aced (above) |

Bengaluru reports show variation: a 2026 snippet describes five rounds in the order hiring manager, DSA, design, director, hiring manager, taking about 8 weeks (a Glassdoor review seen only as a search snippet, not opened {L}). Expect your team's loop to differ.

## How it's scored {#scoring}

- **Design at IC4:** beyond the service itself, service boundaries, the migration path and cross-team contracts ([DesignGurus, 2026](https://www.designgurus.io/answers/detail/oracle-senior-and-principal-software-engineer-interview-questions) {M}).
- **Hiring manager and Bartender:** ownership, leadership, conflict and business impact ([Aced, Dec 2026](https://www.aced.io/guides/oracle-software-engineer-interview) {M}). No published rubric exists.

## Reported themes {#themes}

Themes only. Practise the pattern, not the exact problem.

| Round | Themes | Source |
|---|---|---|
| Design (IC3 reports) | Ticket-booking API and schema, URL shortener | [LeetCode Discuss search, 2026](https://leetcode.com/discuss/post/8642941/) {L} |
| Bartender (PMTS, Bengaluru, Nov 2025) | Past-project deep dive, mentorship, a self-healing distributed system | [LeetCode Discuss search, 2025](https://leetcode.com/discuss/post/7363208/oracle-pmts-bangalore-offer-by-anonymous-1auz/) {L} {outdated} |

Both rows are search snippets, as LeetCode and Glassdoor blocked fetches.

## AI-tool policy {#ai}

- **Default:** Oracle's jobs blog says AI, online search or code generation during the interview is prohibited unless the interviewer directs otherwise, and encourages AI for preparation ([Oracle jobs blog, search snippet, 2026](https://blogs.oracle.com/jobsatoracle/navigating-your-job-search-ai-bestpractices) {L}). It is a blog, not a formal policy.
- **Reported exceptions:** some interviewers ask you to use AI, rules differ by round, and some ask how you use AI at work ([Aced, Dec 2026](https://www.aced.io/guides/oracle-software-engineer-interview) {M}). Drills: [AI-assisted coding](#/ai/ai-coding) {ours}.

## Location notes {#location}

- **Bengaluru:** a Senior Platform Software Engineer role in OCI Observability was posted 2026-12-24 ([Oracle job 353422](https://careers.oracle.com/jobs/#en/sites/jobsearch/job/353422) {H}). It asks for 3+ years, so it is likely an IC3 band; the posting did not print an IC number. It is not IC4 evidence.
- **Hyderabad:** no opened source ties the Bengaluru OCI loop to Hyderabad. A job-board snippet that said some roles pair the two cities now returns 404 and was dropped. No Hyderabad-specific loop report found.
- **UK/EU and US:** no source on loop differences was found.

## Timeline {#timeline}

- Offers can come the day after the loop or weeks later; recruiters sometimes go quiet between stages, so ask for a decision date after each round ([Aced, Dec 2026](https://www.aced.io/guides/oracle-software-engineer-interview) {L}). Sources quote 3-6 weeks in one guide and about 8 weeks in one Bengaluru report.

## Before the loop {#before}

- Read the OCI posting for your team and prepare design around its domain, such as observability, networking or provisioning ([Oracle job 353422](https://careers.oracle.com/jobs/#en/sites/jobsearch/job/353422) {H}).
- Rehearse in a plain editor; the screen is live HackerRank ([Coding](#/coding/round-plan)).

## Recruiter answers {#recruiter}

<div data-widget="recruiter"></div>

## Practice links {#from-doc}

Coding drills on [Coding](#/coding/resources), design on [System design](#/system-design/resources), LLD on [LLD](#/lld/machine-coding), stories on [Behavioral](#/behavioral/story-bank).

<details class="more"><summary>Considered and left out (3)</summary>

- **Pay for other levels and cities:** Salaries is their one home.
- **Glassdoor and LeetCode report details:** both blocked, so cited only as snippets.
- **Oracle Health and Applications loops:** not OCI.

</details>
