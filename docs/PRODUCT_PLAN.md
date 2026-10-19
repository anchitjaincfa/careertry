# CareerTry product plan

## Product thesis

CareerTry helps a learner encounter the texture and tradeoffs of a career before committing time and tuition. A session should leave the learner with observations and questions—not a score, personality label, or implied recommendation.

This plan separates shipped prototype behavior from proposed capabilities. Items marked **current** exist in the repository; **next** means a candidate for the next stage; **later** means intentionally uncommitted. No roadmap item should be represented as validated, compliant, or generally available until its evidence and release gates are met.

## Principles

1. Reality before persuasion: show ordinary work, friction, and uncertainty.
2. Reflection before judgment: never infer suitability from a click path.
3. Provenance before polish: label sources, composites, review state, region, and version.
4. Privacy by minimization: collect the least data needed; prefer local or aggregate state.
5. Safe boundaries: career exploration is not clinical instruction or licensure advice.
6. Accessible alternatives: warnings, skip paths, keyboard support, reduced motion, print, and facilitated modes are product requirements.
7. Reversible releases: version, supersede, withdraw, and audit content.

## Delivery stages

### S0 — foundation and guardrails (**current**)

Goal: create a testable prototype whose limitations are hard to miss.

- Private repository; pinned package manager and core dependencies.
- Next.js/TypeScript application with schema-first domain contracts.
- Deterministic simulation state machine and browser storage sanitization.
- Six role and edition identifiers; illustrative demo data.
- Trust, methodology, glossary, and limitation messaging.
- Unit, schema, storage, and graph-integrity tests.
- CI: frozen install, lint, typecheck, tests, and production build.
- Baseline security headers and no-index policy.

Exit evidence: CI passes, every edition parses, graph references resolve, demo status is visible, and no real learner or patient data is required.

### S1 — coherent end-to-end demo (**current / next**)

Goal: prove the learner and facilitator interaction model without claiming outcome validity.

- **Current:** pathway browse, role detail, edition preview, chapter progress, choices, reflections, warning gates, debrief, and demo access.
- **Current:** compare, educator, editorial, admin, contribution, pricing, and join surfaces populated with synthetic data.
- **Next:** keyboard and screen-reader walkthrough; mobile and reduced-motion QA.
- **Next:** print/facilitator packet generated from the same edition version.
- **Next:** resume/clear-data controls tested across browsers.
- **Next:** broken-link, metadata, color contrast, focus order, and content-overflow checks.
- **Next:** explicit feedback channel that warns users not to include health or patient information.
- **Next:** product analytics plan evaluated before any tracking is enabled.

Exit evidence: scripted demo succeeds on supported browsers; accessibility defects are triaged; every visible claim maps to content metadata or is labeled illustrative.

### S2 — reviewed pilot

Goal: run a bounded pilot with accountable content review and informed participants.

- Recruit qualified practitioners for defined role/setting reviews.
- Record reviewer role, review scope, version, date, conflicts, comments, and dispositions.
- Create clinical/editorial sign-off workflow; approval applies only to the reviewed version and purpose.
- Replace synthetic quantitative facts with direct, dated, regional primary sources where numbers are necessary.
- Conduct learner comprehension research: can participants distinguish simulation, fact, choice consequence, and advice?
- Test facilitator guide, safeguarding escalation, content warnings, and opt-out paths.
- Add consent/notice appropriate to the pilot; collect no sensitive narrative by default.
- Define pilot success measures such as completion, comprehension, discussion quality, and reported ambiguity—not “career fit.”
- Establish incident response, support owner, withdrawal path, and content correction SLA.
- Complete accessibility evaluation with disabled participants; remediate by severity.
- Pre-register research questions when making evaluative claims.

Exit evidence: approved pilot protocol, traceable reviews, version-locked content, privacy/security review, accessibility findings addressed, and a published limitations summary. Practitioner review alone does not constitute validation.

### S3 — educator operations

Goal: support real cohorts while protecting individuals.

- Organization, educator, facilitator, and content-editor roles with least privilege.
- Rosterless join codes by default; optional institution identity integration only when required.
- Session creation, scheduling, edition selection, facilitation mode, replay, closure, and deletion.
- Learner-facing session notice; anonymous/pseudonymous participation options.
- Small-cell suppression, qualitative aggregation, minimum cohort thresholds, and export warnings.
- Facilitator dashboard with participation state, not individual “fit” scores.
- Version pinning so a cohort replays the edition it actually used.
- Printable and offline fallback materials; multilingual content packaging.
- Export controls, audit events, tenant boundaries, retention controls, and support workflow.
- Editorial workspace: draft, review, approve, publish, supersede, withdraw, rollback.
- Procurement materials: security overview, data map, subprocessors, accessibility status, service limits.

Exit evidence: tenant-isolation tests, authorization matrix tests, retention/deletion verification, operational runbooks, pilot agreements, and support readiness.

### S4 — production trust, safety, and reliability

Goal: earn a production designation through evidence, not language.

- Independent application security review and remediation tracking.
- Threat-model updates for every material architecture or data-flow change.
- SSO/SAML/OIDC where customers require it; MFA for privileged roles.
- Secret management, key rotation, dependency and container scanning, provenance/SBOM, protected deployments.
- Rate limiting, abuse controls, backups, restoration exercises, defined RPO/RTO, monitoring, and on-call ownership.
- Documented vulnerability intake and incident communications.
- Formal content governance board and reviewer credential verification.
- Accessibility conformance evaluation against the selected standard/version; publish status and exceptions accurately.
- Privacy/legal review by applicable jurisdictions and contracts; do not infer compliance from technical controls.
- Data subject request and institution offboarding workflows, if identifiable data exists.
- Availability objectives and public status communication.

Exit evidence: release checklist signed by named owners; high-risk findings resolved or explicitly accepted; recovery and incident exercises completed; claims reviewed.

### S5 — measured outcomes and integrations

Goal: learn whether CareerTry improves career-exploration decisions without turning behavior into a high-stakes score.

- Learning-management integrations using narrow scopes and tenant controls.
- Standards-based roster/session launch where justified.
- Program and labor-market links with geography, date, publisher, and freshness indicators.
- Research exports with consent, de-identification review, data dictionaries, and minimum-cell rules.
- Longitudinal studies separated from product analytics; ethics and consent reviewed.
- Content effectiveness experiments with guardrails; no dark patterns or enrollment optimization.
- Institution-level dashboards for usage and comprehension, never clinical competence.
- Source freshness jobs, stale-content alerts, and automated withdrawal rules.
- Webhooks/API keys with rotation, signatures, replay protection, and audit logs.
- Billing, entitlements, trials, invoicing, and cancellation only after access semantics are stable.

Exit evidence: integration security tests, documented metric definitions, bias/impact review, and credible study limitations. Correlation must not be marketed as causation.

### S6 — ecosystem and scale

Goal: broaden roles and contributors without lowering evidence standards.

- Multi-region, multi-language, and culturally reviewed editions.
- Additional industries only with domain-specific safety and reviewer frameworks.
- Contributor portal with credential checks, structured disclosures, licensing, moderation, and provenance.
- Reusable edition authoring kit, preview sandbox, validation rules, and migration tooling.
- Partner APIs, scoped marketplaces, and exportable learning objects.
- Content lineage across translations, adaptations, sources, reviews, and withdrawals.
- Regional hosting and configurable retention where justified by customer needs.
- Capacity planning, cost controls, multi-region recovery, and degradation modes.
- Public transparency reports for corrections, withdrawals, incidents, and research claims.
- Governance for automated/AI-assisted drafting: human accountability, disclosure, evaluation, and prohibited uses.

Exit evidence: scale tests, localization QA, contributor governance, regional reviews, and sustainable operational ownership.

## Exhaustive feature inventory

### Learner experience

- Role search, browse, filter, favorites, compare, glossary, and adjacent-role discovery.
- Specific setting/shift previews; time estimate; difficulty and content notices.
- Narrative, expectation calibration, dilemmas, scope boundaries, warning gates, reflection, chapter breaks, and debrief.
- Resume, restart, clear data, edition/version history, print, offline, and low-bandwidth modes.
- Keyboard, screen reader, zoom/reflow, contrast, reduced motion, captions/transcripts, plain language, and localization.
- Anonymous participation, transparent data notice, consent where needed, and support/safeguarding links.
- Personal notes export only by explicit action; never silently collect reflection text.
- No fit score, hidden ranking, diagnosis, employability prediction, or automated enrollment recommendation.

### Educator and facilitator

- Session drafts, scheduling, join codes, QR/deep links, edition pinning, delivery mode, facilitator prompts, and replay.
- Aggregate participation and comprehension signals with minimum thresholds and suppression.
- Rosterless mode, pseudonyms, accommodations, printing, offline packets, and co-facilitation.
- Exports with scope, timestamps, edition versions, disclosure labels, and audit events.
- Session close/delete, retention controls, correction notices, and support escalation.

### Content and editorial

- Structured role, edition, node, choice, fact, warning, glossary, and source models.
- Lifecycle: draft, in review, approved for purpose, active, superseded, withdrawn.
- Reviewer assignment, credential/conflict record, version diff, comments, dispositions, sign-off, and expiry.
- Provenance, geography, as-of date, retrieval date, direct source link, freshness SLA, and stale blocking.
- Clinical/scope review, representation review, accessibility review, legal copy review, and translation review.
- Preview, graph validation, orphan detection, warning coverage, link checks, snapshots, rollback, and withdrawal.

### Organization administration

- Tenant provisioning, roles, least privilege, SSO, MFA, domain verification, and access reviews.
- Branding with disclosure protections; configuration history; approved integrations.
- Retention, exports, deletion, legal holds if applicable, audit logs, billing, and support contacts.
- Data-processing settings and subprocessor visibility.

### Platform, security, and reliability

- Versioned APIs/contracts, authorization, tenant isolation, input/output validation, idempotency, pagination, and quotas.
- Encryption in transit/at rest where server data exists; managed secrets; rotation; backups; restore tests.
- Secure headers, dependency scanning, code review, branch protection, deployment approvals, SBOM, and provenance.
- Structured logs without sensitive content, metrics, traces, uptime checks, alerting, error budgets, and incident runbooks.
- Abuse, enumeration, scraping, credential stuffing, injection, XSS, CSRF, SSRF, denial-of-service, and supply-chain controls.

### Analytics and research

- Metric dictionary, event allowlist, schema version, purpose, retention, and opt-out.
- Aggregate funnel and comprehension measures; no sensitive free text by default.
- Small-cell suppression, de-identification review, cohort comparability, bias checks, and research separation.
- Experiment registry, guardrails, stopping rules, interpretation notes, and publication of limitations.

### Integrations and commercial operations

- LMS/identity launch, scoped roster sync, webhooks, exports, program directories, and source feeds.
- Contractual service boundaries, support tiers, status page, invoice/entitlement lifecycle, and cancellation.
- Sandbox credentials, integration test harness, deprecation policy, changelog, and customer migration windows.

## Cross-stage release gates

Every stage answers:

- What is implemented, what is proposed, and what is deliberately excluded?
- Which claims have evidence, for which version, population, region, and purpose?
- What data is collected, why, where, for how long, and who can access it?
- Can a learner skip, delete, correct, appeal, or get human help where applicable?
- Are content, accessibility, security, privacy, reliability, and support owners named?
- Can the release be rolled back and content be withdrawn?
- Do tests and manual review cover the highest-risk failure modes?

Roadmap scope is intentionally broad. Priority should be based on learner safety, evidence quality, and operational readiness—not feature count.
