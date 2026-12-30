> [!INTERVIEW]
> - **[Stripe](#/stripe)'s reported themes** include masking card numbers in logs ([Practical rounds](#/lld/practical-rounds)).
> - **[Airbnb](#/airbnb/themes)'s code review PRs** are seeded with logic and security bugs. Check object-level access first, then injection and secrets {ours}.
> - **Raise security and privacy in every system design** without being asked: who may read each object, and where PII is stored and logged {ours}.

> [!JOB]
> - Security starts in the design doc, as a threat model ([Threat Modeling Manifesto, checked Dec 2026](https://www.threatmodelingmanifesto.org/) {H}).
> - It's enforced in code and in the build pipeline, not bolted on before launch {ours}.
> - The server checks that the caller may access each specific object ([OWASP API Top 10, 2023](https://api-security.owasp.org/editions/2023/en/0x11-t10) {H}), and authorization always fails closed {ours}.

> [!TLDR]
> - **Threat-model in four questions,** and put the answers in the design doc.
> - **Broken access control is still #1** in the OWASP Top 10:2025. Check object-level access on the server.
> - **Two new categories in 2025:** software supply chain failures, and mishandling of exceptional conditions.
> - **Secrets live in a secret manager.** Never put them in code, logs or prompts.
> - **Keep PII out of logs, traces and analytics copies,** and make deletion reach every copy.

## Threat model in four questions {#threat-model}

From the [Threat Modeling Manifesto, checked Dec 2026](https://www.threatmodelingmanifesto.org/) {H}.

1. What are we working on?
2. What can go wrong?
3. What are we going to do about it?
4. Did we do a good enough job?

Put the answers in the design doc's cross-cutting section ([design doc template](#/design-docs/templates)).

## OWASP Top 10:2025, as checks {#owasp}

The list was released in Nov 2025 ([OWASP Top 10:2025](https://top10.owasp.org/2025/0x00_2025-Introduction) {H}; [The Register, 11 Nov 2025](https://www.theregister.com/2025/11/11/new_owasp_top_ten_broken/) {M}). SSRF was folded into A01. Only the items that change what you build are listed.

| Item | Check |
|---|---|
| **A01 Broken Access Control** (still #1) | Check on the server that the caller may access *this specific object*. It's also API1:2023 Broken Object Level Authorization ([OWASP API Top 10, 2023](https://api-security.owasp.org/editions/2023/en/0x11-t10) {H}) |
| **A02 Security Misconfiguration** | Secure defaults, no debug endpoints, least-privilege IAM |
| **A03 Software Supply Chain Failures** (new; broadens 2021's Vulnerable and Outdated Components) | Pin dependencies with lockfiles, scan them, and review new dependencies like code |
| **A05 Injection** | Parameterised queries; encode output |
| **A07 Authentication Failures** | Use the company's auth library; don't roll your own |
| **A09 Security Logging and Alerting Failures** | Log security events (failed auth, permission changes) without PII |
| **A10 Mishandling of Exceptional Conditions** (new) | Fail safe, and validate data and config you generate yourself, the Cloudflare lesson ([2025 outages](#/rollouts/outages-2025)) |
| **Resource limits** (API4:2023 Unrestricted Resource Consumption) | Rate limits, page-size caps and payload limits |
| **Secrets** {ours} | In a secret manager, and rotated. Never in code, logs or prompts |

## Script: privacy review {#script}

These practices are the same in India, London and the US. Only data-protection law differs (GDPR and UK GDPR, India's DPDP Act, the EU AI Act); it lives on [Compliance](#/ai/compliance).

Paste this into the design doc's cross-cutting section {ours}.

> [!SCRIPT] · privacy review
> ```text
> [ ] Stored fields are classified (PII, financial, health)
> [ ] We collect only what the feature needs
> [ ] PII stays out of logs, traces and analytics copies
> [ ] Every store has a retention period
> [ ] Deletion reaches caches, search indexes, derived datasets, backups
> [ ] Access to sensitive data is logged
> ```

## Failure modes {#failure-modes}

- Doing authorization only in the UI or the API gateway.
- Secrets in environment files that get committed.
- Trusting internal callers by default.
- Logging full request bodies.

## Checklist {#checklist}

In your first weeks on a team {ours}.

- [ ] Find the company's auth library, secret manager and dependency scanner (A07, secrets, A03) {id:sec-tools}
- [ ] Search your service's logs for PII and full request bodies {id:sec-logs}

<details class="more"><summary>Considered and left out (3)</summary>

| Item | Why it's out |
|---|---|
| STRIDE and other detailed threat-model taxonomies | The four questions are enough for design docs |
| OWASP API Security Top 10 (2023) as a second resource | Same need as the OWASP Top 10:2025. Its two key items (object-level authorization, resource limits) are folded into the checks above |
| Whether the OWASP Top 10:2025 is "final" | Doesn't change what to do. The Register (11 Nov 2025) reported it as final |

</details>
