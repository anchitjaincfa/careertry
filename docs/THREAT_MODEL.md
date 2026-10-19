# Threat model

## Scope

This is a living engineering threat model for the current CareerTry prototype and foreseeable production expansion. It is not a security audit, certification, penetration test, privacy assessment, or compliance determination.

Current scope includes the private GitHub repository, GitHub Actions, optional Vercel deployment, Next.js application, bundled content, and browser storage. There is presently no CareerTry application backend, production identity system, database, payment flow, telemetry pipeline, or real cohort data.

## Security and safety objectives

1. Do not expose secrets, private source, unpublished content, or privileged deployment controls.
2. Do not let untrusted browser state execute code, cross edition boundaries, or create false review status.
3. Do not present illustrative content as clinical instruction, validated evidence, or personalized career advice.
4. Preserve content/version integrity and make withdrawal possible.
5. Prevent one organization or learner from accessing another's data if server features are introduced.
6. Minimize collection and prevent sensitive learner or patient narrative from entering logs or reports.
7. Keep the service available enough for its stated use, with safe degradation and recovery.

## Assets

- Source code, workflow definitions, dependency lockfile, deployment tokens, and repository history.
- Edition text, sources, reviews, sign-offs, lifecycle/version metadata, and withdrawal state.
- Brand/trust language and evidence-status labels.
- Browser progress and access state.
- Future: identities, organization memberships, sessions, rosters, events, reports, exports, audit logs, integration credentials, billing references, and support records.
- Learner dignity and decision autonomy; practitioner/patient privacy; educator trust.

## Actors

- Learner or evaluator using a normal browser.
- Educator/facilitator and organization administrator (future authenticated roles).
- Content author, reviewer, clinical approver, and publisher.
- Repository contributor and CI/deployment administrator.
- Curious crawler or scraper.
- Opportunistic attacker, abusive user, compromised dependency/action, malicious insider, and misconfigured third-party integration.

## Trust boundaries

| Boundary | Untrusted input or capability | Current control | Residual concern |
| --- | --- | --- | --- |
| Browser ↔ application bundle | URL params, storage, user clicks | closed IDs, Zod content, storage sanitization, encoded React rendering | client state can be altered; access flag is not security |
| Contributor ↔ repository | code/content/workflow changes | private repo, Git history, CI | branch protections/review settings not evidenced here |
| CI ↔ dependencies/actions | install scripts, registry packages, action tags | frozen lockfile, minimal read permission | action tags and registry remain supply-chain risks |
| Deployment ↔ public internet | requests, crawlers, hostile origins | CSP, frame denial, no-sniff, permissions policy | CSP permits inline scripts/styles; no WAF/rate limit evidenced |
| Content ↔ learner | plausible but inaccurate or harmful narrative | prominent illustrative labels, warnings, skip path, pending-review state | content has not been practitioner/clinically validated |
| Future tenant ↔ service | IDs, auth tokens, API payloads | not implemented | requires authorization and isolation design |
| Future integrations ↔ service | rosters, webhooks, files, URLs | not implemented | creates SSRF, injection, replay, scope, and privacy risks |

## Threat analysis

### Spoofing

- A user alters `sessionStorage` to grant demo access. This is expected in the prototype; demo access is not authentication and protects no sensitive asset.
- An attacker impersonates an educator, reviewer, or organization in a future system.
- A forged webhook or email misrepresents a platform event.

Required for production: managed identity, secure session cookies, MFA for privileged users, server-side role/tenant checks, signed time-bounded invitations, signed webhooks, key rotation, and anti-replay controls.

### Tampering

- Browser progress is edited, malformed, or copied across versions. Current allowlists, safe IDs, semantic edition hashes, and graph lookup reduce impact; the server must never trust this state later.
- A contributor changes an edition's status, facts, reviewer count, or sign-off without accountable review.
- A compromised dependency or workflow changes the build.
- An educator export is altered and later presented as an official report.

Required: protected branches/environments, CODEOWNERS or equivalent review, immutable published editions, signed release provenance, audit trail, export version/timestamp/hash, dependency update controls, and withdrawal procedures.

### Repudiation

- A privileged user denies approving, publishing, exporting, or deleting data.
- A reviewer record cannot show the exact content version and scope examined.
- A webhook consumer disputes receipt.

Required: append-only audit events with actor, tenant, action, object/version, time, request ID, and disposition; retention and access rules; webhook attempt ledger. Do not place learner narrative or secrets in audit logs.

### Information disclosure

- Secrets enter source, logs, build output, client environment variables, source maps, or support tickets.
- Future route or object identifiers enable cross-tenant access.
- Small educator cohorts or detailed exports re-identify learners.
- Reflections, health details, disability accommodations, patient information, or immigration/employment details are collected unintentionally.
- A private GitHub repository is assumed to make a Vercel URL private.

Current protections are data minimization, no backend, no saved reflection text, synthetic reports, frame denial, referrer suppression, and no-index signaling. Required: secret scanning/rotation, server authorization, tenant-isolation tests, small-cell suppression, purpose/retention controls, log redaction, restricted previews, export safeguards, and processor review.

### Denial of service

- Large or cyclic content graphs degrade builds or lock the player.
- Future APIs face request floods, expensive exports, login abuse, or webhook retry storms.
- A dependency or platform outage prevents deployment.

Current static content and CI graph checks limit some cases. Required: size/depth limits, cycle policy, quotas, rate limiting, bounded pagination/jobs/retries, caching, timeouts, circuit breakers, monitoring, capacity tests, and documented degraded modes.

### Elevation of privilege

- A future learner calls educator/editor/admin functions.
- An organization administrator crosses tenant boundaries.
- A content author self-approves clinical status.
- A CI pull request or compromised action obtains write/deployment authority.

Required: deny-by-default authorization, server-enforced capability matrix, separation of duties, step-up auth for destructive actions, short-lived credentials, least-privilege workflow tokens, protected environments, and negative authorization tests.

## Product abuse and safety cases

Security controls do not cover every important harm.

| Abuse/failure | Harm | Guardrail |
| --- | --- | --- |
| “Right answer” interpretation | Choices treated as clinical guidance | no scoring; consequences framed as illustrative; clinical review before stronger status |
| Fit/employability inference | Learner is labeled or steered | prohibit individual fit scores/rankings; report observations only |
| Forced exposure | Distressing content without agency | notice before content, skip path, equivalent summary, no penalty |
| Fabricated authority | Composite appears to be testimony or evidence | explicit provenance and evidence status at point of use |
| Stale local requirements | Learner acts on incorrect scope/training details | geography/as-of metadata, primary sources, expiry, withdrawal |
| Cohort re-identification | Small group reports expose individuals | qualitative bands, threshold suppression, no free-text aggregation |
| Patient/practitioner disclosure | Real case details enter content or feedback | prohibit identifiable details, moderation/escalation, deletion path |
| Recruitment manipulation | Scenario becomes an enrollment funnel | balanced work texture, no dark patterns, separate research from sales |
| AI hallucination/bias (future) | Personalized false or stereotyped content | no autonomous publishing/advice; human review, evaluation, traceability |

## Current controls verified by repository inspection

- Zod contracts and closed identifier lists for content.
- Pure transition engine with safe no-op behavior for invalid actions.
- Browser progress sanitation and maximum list length.
- No saved reflection field in the progress contract.
- Explicit illustrative, synthetic, pending, and compression labels.
- Warning-gate nodes provide continue and skip branches.
- Secure response header baseline and indexing disabled by metadata/header.
- CI with read-only repository permission and deterministic lockfile install.
- Automated contract, graph, engine, storage, and repository-policy tests.

These are implementation observations, not assurances that controls are complete or effective in every environment.

## Priority risk register

| Priority | Risk | Current state | Next evidence |
| --- | --- | --- | --- |
| P0 before real users/data | Unreviewed content is mistaken for guidance | disclosed but still plausible | qualified review, comprehension test, versioned sign-off |
| P0 before backend | Broken object/tenant authorization | no backend yet | threat review, capability matrix, negative integration tests |
| P0 before collection | Sensitive or unexpected data collection | no collection backend | approved data map, notices, event allowlist, retention/deletion tests |
| P1 | Supply-chain/workflow compromise | frozen lockfile; mutable action tags | dependency review, action SHA pinning, protected environments, provenance |
| P1 | Public preview exposure | repo private; deployment may be public | Vercel access policy and preview inventory |
| P1 | Accessibility barrier or forced exposure | warnings/skip path exist | manual assistive-tech and content-warning QA |
| P2 | CSP weakness | inline scripts/styles allowed | nonce/hash strategy tested with Next.js |
| P2 | Stale or withdrawn content remains cached | version fields exist | expiry/withdrawal process and cache invalidation test |

## Verification cadence

- Update this model for every new trust boundary or high-risk feature.
- Review content/safety threats for every edition release.
- Run authorization and tenant-isolation tests before any multi-tenant pilot.
- Exercise secret rotation, incident response, content withdrawal, backup restoration, and deletion before production claims.
- Record accepted risks with owner, rationale, compensating control, expiry, and re-review date.

