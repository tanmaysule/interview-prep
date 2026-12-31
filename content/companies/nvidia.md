> [!INTERVIEW]
> - Target **IC3 or IC4 (Senior Software Engineer)**. Trap: IC3, IC4 and IC5 can all carry a "Senior" title, and some teams use Staff for IC4 or IC5, so the title doesn't show the level ([Design Gurus, Oct 2026](https://www.designgurus.io/blog/nvidia-software-engineer-levels) {M}). Ask which IC number the offer is, in writing.
> - **Each team runs its own loop,** with all interviewers from that team ([interviewing.io, 2026](https://interviewing.io/nvidia-interview-questions) {M}). Ask the hiring manager early which rounds and which language to expect.

> [!JOB]
> - **After you join:** equity is public NVIDIA stock; levels.fyi lists a main schedule of 40/30/20/10 over four years and advises asking which schedule your offer uses ([levels.fyi, Dec 2026](https://www.levels.fyi/companies/nvidia/salaries/software-engineer/locations/greater-bengaluru) {M}). Total pay therefore moves with the share price ({ours}; [Comparing offers](#/compensation/compare)).

> [!TLDR]
> - NVIDIA has no single engineering loop: it depends on the hiring manager, and all interviewers come from the hiring team ([interviewing.io, 2026](https://interviewing.io/nvidia-interview-questions) {M}).
> - Senior candidates typically get two 1-hour coding rounds, one or two system design rounds and a hiring manager round ([interviewing.io, 2026](https://interviewing.io/nvidia-interview-questions) {M}).
> - You must complete an in-person interview at an NVIDIA office before an offer ([NVIDIA, read Dec 2026](https://www.nvidia.com/en-us/about-nvidia/careers/how-we-hire/) {H}).
> - Unapproved outside tools such as ChatGPT during the interview disqualify you (same source).
> - Bengaluru averages about ₹62 LPA at IC3 and ₹92 LPA at IC4 total comp; stock makes this sensitive to the share price ([levels.fyi, 24 Dec 2026](https://www.levels.fyi/companies/nvidia/salaries/software-engineer/locations/greater-bengaluru) {M}).
> - Timeline reports range from about 6-8 weeks to 2-4 months.

<div data-widget="loop"></div>

## NVIDIA at a glance {#glance}

<div data-widget="glance"></div>

**Pay:** Bengaluru averages first-year total comp of ₹61.5 LPA at IC3 and ₹91.5 LPA at IC4 (IC2 ₹36.1 LPA, IC5 ₹1.54 Cr, IC6 ₹2.00 Cr); no base/stock/bonus split is shown ([levels.fyi, 24 Dec 2026](https://www.levels.fyi/companies/nvidia/salaries/software-engineer/locations/greater-bengaluru) {M}).

Stock is a large share of NVIDIA pay, so the same grant is worth more or less as the price moves; recompute at offer time ({ours}). All levels and cities are on [Salaries](#/salaries).

## Top 5 NVIDIA tips {#tips}

1. **Ask the hiring manager which rounds and which language to expect.** Loops differ by team, and at least one coding round targets the team's language ([interviewing.io, 2026](https://interviewing.io/nvidia-interview-questions) {M}).
2. **For systems or CUDA teams, prepare C++ without the standard library.** Reports mention writing memcpy, malloc, a hashmap or a thread-safe buffer from scratch, and explaining paging, context switches and spinlocks ([Calibrd, Nov 2026](https://www.calibrd.com/interview-prep/nvidia-interview) {L}; [Concurrency](#/lld/concurrency)).
3. **Rehearse one performance story with numbers:** the bottleneck, the fix and the measured speed-up. Calibrd suggests walking through one CUDA kernel for GPU roles (Calibrd, above; [Past-project deep dive](#/system-design/past-project)).
4. **Study the hardware your team targets for system design.** Guides point to GPU pipelines, high-throughput data processing and inference serving, and say to study CPU/GPU architecture ([interviewing.io, 2026](https://interviewing.io/nvidia-interview-questions) {M}; [System design](#/system-design/framework-60)).
5. **Get the IC level in writing, and ask which stock schedule applies.** One requisition can be filled at two levels, and same-title engineers can sit two levels apart ([Design Gurus, Oct 2026](https://www.designgurus.io/blog/nvidia-software-engineer-levels) {M}; [levels.fyi, Dec 2026](https://www.levels.fyi/companies/nvidia/salaries/software-engineer/locations/greater-bengaluru) {M}).

## The NVIDIA loop {#loop}

NVIDIA's own page describes only the outline: you meet the hiring manager, team members and others by phone, video or in person, and technical candidates may get a coding exercise, usually on HackerRank ([NVIDIA, read Dec 2026](https://www.nvidia.com/en-us/about-nvidia/careers/how-we-hire/) {H}). The rest is reported and varies by team.

| Stage | What happens | Source |
|---|---|---|
| Recruiter call, ~30 min | Background and fit; can be skipped with a strong referral | [interviewing.io, 2026](https://interviewing.io/nvidia-interview-questions) {M} |
| Technical screen, ~1 h | About 15 min of chat, then 45 min of technical questions; may be an online coding exercise | interviewing.io (above); NVIDIA (above) |
| Hiring manager call, ~30 min | Not always included, sometimes first: background, culture fit, then the pitch for the role | interviewing.io (above) |
| Coding x2, ~1 h each | Practical, domain-aligned problems or LeetCode-style; no shared question bank, so each interviewer picks | interviewing.io (above) |
| System design, 1-2 rounds | One may test depth and the other breadth; standard prompts plus team-specific ones | interviewing.io (above) |
| Hiring manager round, ~1 h | Past projects and senior-level scope | interviewing.io (above) |
| Onsite requirement | An in-person interview at an NVIDIA office is mandatory before an offer | NVIDIA (above) |

A second guide reports four or five 45-minute interviews on one day: systems coding with debugging, system design, domain-depth coding, a talk about past work, and sometimes code review ([Calibrd, Nov 2026](https://www.calibrd.com/interview-prep/nvidia-interview) {L}). Round counts conflict between sources, so confirm yours.

## How it's scored {#scoring}

- **Scorecards:** each interviewer submits a 1-5 scorecard and a committee decides after debate ([interviewing.io, 2026](https://interviewing.io/nvidia-interview-questions) {M}).
- **Senior weighting:** coding, system design and behavioral all matter; senior coding rounds are closer to pass/fail, and interviewers mostly assess how you approach problems (same source).

## Reported themes {#themes}

Themes only. Practise the pattern, not the exact problem.

| Round | Themes | Source |
|---|---|---|
| Systems coding (Senior System Software Engineer, Bangalore) | C qualifiers, endianness, memcpy with overlap, an allocator, linked-list Nth node from the end, pointer arithmetic | [takeuforward, undated](https://takeuforward.org/blogs/interview-experience/nvidia-senior-system-software-engineer-interview-experience-1) {L} |
| OS, Linux and networking (same loop) | Context switching, virtual memory, mutex vs semaphore vs spinlock, ISR flow, driver basics, what happens on `ping` | takeuforward (above) |
| Concurrency in C++ | A thread-safe semaphore; a ring-buffer producer-consumer queue | [interviewing.io, 2026](https://interviewing.io/nvidia-interview-questions) {M} |
| LLM-focused roles | KV-cache decoding, mixture-of-experts, LoRA, high-level distributed computing | interviewing.io (above) |

These are one Bengaluru loop and one guide; coverage of application-level teams is thin.

## AI-tool policy {#ai}

- **Default:** NVIDIA's hiring page says using unapproved outside tools, such as ChatGPT, during the interview disqualifies the candidacy ([NVIDIA, read Dec 2026](https://www.nvidia.com/en-us/about-nvidia/careers/how-we-hire/) {H}). It doesn't say which tools, if any, it approves.
- **For you:** treat every round as no-AI unless your recruiter says otherwise in writing, and ask ([Recruiter answers](#recruiter)). No NVIDIA AI-assisted coding round was found.

## NVIDIA location notes {#location}

- **Bengaluru:** the largest software hiring base among the companies checked: 122 open roles in NVIDIA's job feed in Dec 2026 ({ours}). Reported Indian work spans GPU and chip verification, CUDA, AI frameworks, DRIVE automotive and Spectrum-X networking, from job boards rather than NVIDIA ([Calibrd, Nov 2026](https://www.calibrd.com/interview-prep/nvidia-interview) {L}). Reported systems loops lean hardest on C ({L}, same source). Pay is above ([Salaries](#/salaries)).
- **Pune and Hyderabad:** no source gave team detail; postings point to GPU systems software, networking systems and driver or firmware work ({L}, search snippets only). Ask the recruiter which team and city.
- **UK/EU:** no 2025-2026 source on NVIDIA loops in Europe was found. Check the careers site for roles.
- **US:** no source shows a loop difference. The in-person onsite rule applies everywhere ([NVIDIA, read Dec 2026](https://www.nvidia.com/en-us/about-nvidia/careers/how-we-hire/) {H}); bring a physical government photo ID ([Calibrd, Nov 2026](https://www.calibrd.com/interview-prep/nvidia-interview) {L}).

## NVIDIA timeline {#timeline}

- **NVIDIA says** most candidates hear a decision within a few weeks of the first interview ([NVIDIA, read Dec 2026](https://www.nvidia.com/en-us/about-nvidia/careers/how-we-hire/) {H}).
- **Reported:** about 6-8 weeks end to end ([interviewing.io, 2026](https://interviewing.io/nvidia-interview-questions) {M}); one Bangalore senior loop took about 1.5 months and ended with no word ([takeuforward, undated](https://takeuforward.org/blogs/interview-experience/nvidia-senior-system-software-engineer-interview-experience-1) {L}); some roles were reportedly held after onsites in early 2026 ([Calibrd, Nov 2026](https://www.calibrd.com/interview-prep/nvidia-interview) {L}).
- Tell the recruiter about other deadlines so they can try to expedite (NVIDIA, above).

## Before the loop {#before}

- Confirm the team, language and whether coding is an online assessment or live ([Calibrd, Nov 2026](https://www.calibrd.com/interview-prep/nvidia-interview) {L}).
- Practise coding in a plain editor in the team's language ([Coding](#/coding/round-plan)).

## NVIDIA recruiter answers {#recruiter}

<div data-widget="recruiter"></div>

## NVIDIA practice links {#from-doc}

Coding drills are on [Coding](#/coding/patterns), design on [System design](#/system-design/framework-60), thread-safe code on [LLD concurrency](#/lld/concurrency) and [machine coding](#/lld/machine-coding), stories on [Behavioral](#/behavioral/format).

<details class="more"><summary>Considered and left out (4)</summary>

- **Pay for other levels and cities:** Salaries is their one home.
- **Glassdoor and Blind reports:** only search snippets seen, so not cited.
- **Campus and intern assessments:** a different track from senior hiring.
- **CUDA kernel optimisation question lists:** team-specific; no verified source opened.

</details>
