> [!INTERVIEW]
> - Target **SDE-3**, the 3rd of 7 software levels; SDE-4 is the next one up and pays ~50% more ([levels.fyi, Dec 2026](https://www.levels.fyi/companies/flipkart/salaries/software-engineer/locations/greater-bengaluru) {M}). Trap: "Senior" titles on job posts don't say which of the two you are being hired at, so ask the recruiter for the level in writing ([level mapping](#/compensation/levels)).

> [!JOB]
> - **After you join:** equity is private ESOPs, liquid only through company buybacks. The latest was approved 4 Dec 2026 at ₹713.40 per option, with payment by 31 Jan 2027 and a cumulative cap that leaves most people able to sell about 5-8% ([Indian Startup News, Dec 2026](https://indianstartupnews.com/news/walmart-opens-fresh-flipkart-esop-buyback-at-rs-71340-per-option-former-employees-left-out-again-12868336) {M}). Former employees were excluded.

> [!TLDR]
> - The loop reported for SDE-3 is four stages: machine coding, DSA, system design, hiring manager ([PracHub SDE-3 report, Mar 2025](https://prachub.com/interview-experiences/flipkart-software-development-engineer-sde-3-interview-with-multiple-technical-domains-13320) {L} {outdated}).
> - Machine coding is 90 minutes and comes first. A Flipkart engineer reviews your code the next day ([PracHub SDE-3 report, Mar 2025](https://prachub.com/interview-experiences/flipkart-software-development-engineer-sde-3-interview-with-multiple-technical-domains-13320) {L} {outdated}). Practise it on [Machine coding](#/lld/machine-coding).
> - Concurrency is expected from the start, not added later (same source).
> - No official AI-tool policy was found. One 2026 candidate says Flipkart suspected AI use in machine coding ([PracHub report, Jan 2026](https://prachub.com/interview-experiences/flipkart-software-engineer-interview-with-machine-coding-and-a-later-reversal-5691) {L}). Assume no AI.
> - IPO is not near: reports in Dec 2026 say it is deferred to 2028. Value your ESOPs at buyback price only ([Indian Startup News, Dec 2026](https://indianstartupnews.com/news/walmart-opens-fresh-flipkart-esop-buyback-at-rs-71340-per-option-former-employees-left-out-again-12868336) {M}).

<div data-widget="loop"></div>

## Flipkart at a glance {#glance}

<div data-widget="glance"></div>

**Pay:** SDE-3 averages about ₹55.7 LPA and SDE-4 about ₹84.3 LPA total compensation in Bengaluru, with stock vesting 25% a year over 4 years ([levels.fyi, updated 2026-12-15](https://www.levels.fyi/companies/flipkart/salaries/software-engineer/locations/greater-bengaluru) {M}). All levels and both cities are on [Salaries](#/salaries).

## Top 5 Flipkart tips {#tips}

1. **Make machine coding your strongest skill.** 90 minutes, working and extensible, with concurrency built in; the reported SDE-3 task was a food order management system ([Machine coding](#/lld/machine-coding); [PracHub SDE-3 report, Mar 2025](https://prachub.com/interview-experiences/flipkart-software-development-engineer-sde-3-interview-with-multiple-technical-domains-13320) {L} {outdated}).
2. **Write code you can defend line by line.** The next-day review asks about design choices and edge cases, and one 2026 candidate was asked for another round over suspected AI use even after explaining the work ([PracHub report, Jan 2026](https://prachub.com/interview-experiences/flipkart-software-engineer-interview-with-machine-coding-and-a-later-reversal-5691) {L}). Write it yourself and keep notes on why.
3. **Prepare both LLD and HLD for one design slot.** One SDE-3 report had a 2-hour design round covering both, judged on trade-offs and scalability ([System design framework](#/system-design/framework-60); [PracHub SDE-3 report, Mar 2025](https://prachub.com/interview-experiences/flipkart-software-development-engineer-sde-3-interview-with-multiple-technical-domains-13320) {L} {outdated}).
4. **Have a past project ready in detail.** The hiring-manager round digs into the best feature you built from zero to one ([Past-project deep dive](#/system-design/past-project)).
5. **Ask about the level and the debrief timing early.** One 2026 candidate waited about 4 weeks after the loop and was then told there were no openings ([PracHub report, Jan 2026](https://prachub.com/interview-experiences/flipkart-software-engineer-interview-with-machine-coding-and-a-later-reversal-5691) {L}). Keep other processes going.

## The Flipkart loop {#loop}

No official loop page was found ([Flipkart Careers, read Dec 2026](https://www.flipkartcareers.com/) {H}: no process described). This is the reported loop:

| Stage | What happens | Source |
|---|---|---|
| Machine coding, 90 min | Build a working system from a short spec, online, concurrency required | [PracHub SDE-3 report, Mar 2025](https://prachub.com/interview-experiences/flipkart-software-development-engineer-sde-3-interview-with-multiple-technical-domains-13320) {L} {outdated} |
| Code review, ~30 min, next day | A Flipkart engineer goes through your code line by line | same; [PracHub report, Jan 2026](https://prachub.com/interview-experiences/flipkart-software-engineer-interview-with-machine-coding-and-a-later-reversal-5691) {L} |
| DSA | Two medium problems at a brisk pace (45 min in the 2026 report) | both PracHub reports |
| System design | SDE-3 report: LLD plus HLD in 2 hours. 2026 report: 1 hour | both PracHub reports |
| Hiring manager, ~45 min | Past projects, a feature built from zero to one, behavioral woven in | both PracHub reports |

Order and round count vary between reports; the reported cycles are 2025-2026 and cover SDE-3 and an unlabelled level.

## How it's scored {#scoring}

- **Machine coding:** working code, concurrency, and answers to design and edge-case questions in the review ([PracHub SDE-3 report, Mar 2025](https://prachub.com/interview-experiences/flipkart-software-development-engineer-sde-3-interview-with-multiple-technical-domains-13320) {L} {outdated}).
- **DSA:** clear explanation of approach while coding (same source).
- **Design:** trade-offs, scalability and the reasoning behind choices (same source).

## Reported themes {#themes}

Themes only. Practise the pattern, not the exact problem.

| Round | Themes | Source |
|---|---|---|
| Machine coding | Food order management with constrained features; concurrency | [PracHub SDE-3 report, Mar 2025](https://prachub.com/interview-experiences/flipkart-software-development-engineer-sde-3-interview-with-multiple-technical-domains-13320) {L} {outdated} |
| DSA | One DP and one tree problem | [PracHub report, Jan 2026](https://prachub.com/interview-experiences/flipkart-software-engineer-interview-with-machine-coding-and-a-later-reversal-5691) {L} |

## Flipkart AI-tool policy {#ai}

- **Default:** no official policy was found. One 2026 candidate was told the company suspected AI use in the online machine-coding round ([PracHub report, Jan 2026](https://prachub.com/interview-experiences/flipkart-software-engineer-interview-with-machine-coding-and-a-later-reversal-5691) {L}).
- **For you:** ask the recruiter in writing whether any round allows AI; if not, drill the code review above, not [AI-assisted coding](#/ai/ai-coding) {ours}.

## Flipkart location notes {#location}

- **India:** Flipkart's headquarters moved from Singapore back to India in March 2026, and engineering hiring is concentrated in Bengaluru ([TechCrunch, Mar 2026](https://techcrunch.com/2026/03/09/flipkart-moves-its-headquarters-back-to-india-ahead-of-ipo/) {M}).
- **UK/EU:** no UK or EU engineering office was found {L}; treat this as a Bengaluru-only role.

## Flipkart timeline {#timeline}

- **About 2 to 4+ weeks** of waiting after the loop in one 2026 report, ending in a rejection ([PracHub report, Jan 2026](https://prachub.com/interview-experiences/flipkart-software-engineer-interview-with-machine-coding-and-a-later-reversal-5691) {L}). No full first-call-to-offer figure was found.

## Flipkart ESOPs and IPO {#esops}

- **Buybacks:** July 2026 round at ₹713.4 per option, up to 5% of options vested in the prior 3 years, paid August 2026 ([Inc42, Jul 2026](https://inc42.com/buzz/flipkart-launches-second-esop-liquidity-event/) {M}). December 2026 round at the same price ([Indian Startup News, Dec 2026](https://indianstartupnews.com/news/walmart-opens-fresh-flipkart-esop-buyback-at-rs-71340-per-option-former-employees-left-out-again-12868336) {M}).
- **IPO:** TechCrunch reported a target of FY ending March 2027 ([TechCrunch, Mar 2026](https://techcrunch.com/2026/03/09/flipkart-moves-its-headquarters-back-to-india-ahead-of-ipo/) {M}); later reports say 2028 (sources above). Newer reports win.

## Before the Flipkart loop {#before}

- Read the [Flipkart Engineering blog](https://blog.flipkart.tech/) {L} (could not be opened in this check) for what problem each component solves and where it fails.

## Flipkart recruiter answers {#recruiter}

<div data-widget="recruiter"></div>

## Flipkart practice links {#from-doc}

The Flipkart machine-coding sets and workat.tech problems are on [LLD resources](#/lld/resources); round plans on [Coding](#/coding/round-plan).

<details class="more"><summary>Considered and left out (4)</summary>

- **Glassdoor and LeetCode Discuss reports:** blocked or not opened, so not cited.
- **A Towards AI post saying an agentic-AI machine-coding round expects AI use:** snippet only, paywalled; unverified.
- **SDE-4 as "Tech Lead" and the Architect ladder:** third-party sources disagree.
- **Bar raiser round at SDE-3:** only one SDE-2 mention seen.

</details>
