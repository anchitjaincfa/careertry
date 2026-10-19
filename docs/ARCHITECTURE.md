# Architecture

## Status and scope

This document describes the repository as built, then a possible production decomposition. The current application is a statically data-backed, browser-executed prototype. It has no application database, user accounts, server API, telemetry collector, payment processor, or institutional integration.

## Current system

```text
GitHub (private source)
   │ push / pull request
   ▼
GitHub Actions ── lint · typecheck · Vitest · Next production build
   │
   └── optional Vercel deployment
             │
             ▼
        Next.js App Router
        ├── server-rendered route shells and metadata
        ├── bundled role / edition / synthetic report data
        ├── client simulation player
        └── browser localStorage + sessionStorage
```

### Major modules

| Area | Path | Responsibility |
| --- | --- | --- |
| Routes | `src/app/**` | Public prototype pages and route-level metadata |
| UI | `src/components/**` | Layout, domain views, simulation player, and console views |
| Contracts | `src/contracts/**` | IDs, demo codes, copy, Zod schemas, route builders, and in-process types |
| Content | `src/data/**` | Bundled roles, scenario editions, glossary, and synthetic educator data |
| Simulation | `src/sim/engine.ts` | Pure state transition, progress, access, and delivery mode |
| Browser persistence | `src/sim/storage.ts` | Sanitized progress loading/saving and CareerTry data clearing |
| Platform configuration | `next.config.ts` | Response headers and Next.js configuration |
| Tests | `src/**/*.test.ts`, `tests/**` | State, storage, schema/graph, and repository policy checks |

### Route surfaces

- Learner: `/`, `/pathways`, `/roles/[id]`, `/editions/[id]`, `/play/[editionId]`, `/compare`, `/glossary`.
- Trust and commercial: `/methodology`, `/trust`, `/pricing`, `/contribute`, `/join`.
- Prototype consoles: `/educator`, `/educator/sessions/new`, `/educator/sessions/replay`, `/educator/reports`, `/editorial`, `/editorial/review`, `/admin`.

The console routes are demonstrations, not authenticated administrative systems. Their presence must not be interpreted as access control.

## Runtime flow

1. A route imports role and edition content bundled at build time.
2. Zod schemas validate content when modules are evaluated.
3. The player calls `createInitialState` for a selected edition.
4. `step(edition, state, action)` deterministically transitions between nodes. Invalid actions are no-ops.
5. The player saves a reduced progress record to `localStorage`; user-entered reflection text is not part of that record.
6. Demo access is stored in `sessionStorage`.
7. No application request sends learner progress to a CareerTry backend because no backend exists.

### Important invariants

- Role, edition, job-feature, delivery-mode, and flag IDs come from closed identifier lists.
- Edition nodes use a discriminated union and explicit version/lifecycle/review metadata.
- Every transition must reference a node in the same edition.
- Progress is bound to `editionId@semantic-version`.
- Loaded progress is parsed as untrusted input and allowlisted/sized before use.
- Preview completion blocks further transitions until full demo access is granted.
- Choice paths are observations only; the engine does not calculate a score.
- Synthetic aggregate reports use qualitative bands and explicit `synthetic: true`.

## Trust boundaries

1. **Repository boundary:** contributors and dependencies can change executable code or content.
2. **CI boundary:** GitHub Actions runs third-party actions and package lifecycle code.
3. **deployment boundary:** Vercel receives repository source/build output and serves the application.
4. **browser boundary:** all storage is user-controlled and must be treated as untrusted.
5. **external-link boundary:** future source or program links lead outside CareerTry.
6. **future service boundary:** identity, database, analytics, email, payments, LMS, and webhooks would each create a new data processor and attack surface.

## Current quality architecture

- `pnpm install --frozen-lockfile` makes dependency resolution reproducible relative to the committed lockfile.
- ESLint and TypeScript enforce static checks.
- Vitest covers schemas, graph integrity, engine transitions, storage sanitation, and documentation/security-policy presence.
- `next build` catches route/build integration failures.
- Security headers deny framing, restrict permissions, suppress the framework header, and define a content security policy.
- Both metadata and `X-Robots-Tag` currently request no indexing. `robots.txt` allows fetches; it is not an access-control mechanism.

Passing these checks is evidence about the checked commit only. It is not proof of accessibility conformance, security, clinical correctness, privacy compliance, or validity.

## Proposed production architecture

Adopt services only when a stage requires them. A reasonable S3+ shape is:

```text
Browser
  │ HTTPS
  ▼
Web/BFF ─── Identity provider
  │
  ├── Content service ── versioned content store + source/review lineage
  ├── Session service ── tenant/session store + retention jobs
  ├── Aggregate service ── suppression rules + educator reports
  ├── Audit stream ── append-only privileged/action events
  └── Integration workers ── LMS, email, exports, signed webhooks
```

### Boundary rules for a production system

- The browser never decides authorization, review status, tenant scope, or suppression.
- The server validates every request and response against versioned contracts.
- Tenant identity is derived from the authenticated principal, never a request-supplied tenant ID alone.
- Published content is immutable by version; corrections create a new version or withdrawal record.
- Raw individual events, if collected at all, are separate from educator aggregates and have shorter retention.
- Reflection text remains local by default. A save/share feature would require explicit action, purpose, retention, access, and deletion semantics.
- Audit logs exclude learner narrative and secrets.
- Public content delivery and private administration use distinct authorization and caching policies.
- Background work is idempotent, observable, retry bounded, and dead-lettered.
- Webhooks are signed, timestamped, replay protected, and delivery attempts are auditable.

## Suggested production data domains

| Domain | Examples | Owner | Key property |
| --- | --- | --- | --- |
| Identity | user, organization, role, membership | Platform | least privilege and tenant isolation |
| Content | role, edition, node, source, review, release | Editorial | immutable published versions |
| Delivery | session, join grant, mode, edition pin | Education | minimal participant identity |
| Learning events | progress/comprehension event | Product | allowlisted, purpose-limited, short-lived |
| Reports | thresholded aggregates | Education | no small-cell disclosure |
| Operations | audit, incident, deployment | Platform | access controlled and retention defined |
| Commercial | entitlement, invoice reference | Operations | separated from learner activity |

## Architecture decisions to preserve

- Keep the simulation engine pure and content-driven.
- Keep IDs and boundary schemas explicit.
- Treat demo codes as demonstration affordances, never credentials.
- Prefer aggregate or local state over person-level storage.
- Pin cohorts to edition versions.
- Separate sourced facts from synthetic/composite narrative.
- Require human accountability for content review and publication.
- Fail closed for privileged operations and fail safe for learner reflection.

## Changes requiring architecture and threat-model review

- Authentication, accounts, rosters, or multi-tenancy.
- Any networked persistence or analytics.
- Free-text collection, file uploads, or messaging.
- AI-generated/personalized content or recommendations.
- Payments, email, LMS, webhooks, or third-party embeds.
- Public indexing, user-generated contributions, or search.
- Claims about clinical correctness, accessibility, educational outcomes, or compliance.

