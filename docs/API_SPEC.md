# API and contract specification

## Status

CareerTry currently exposes **no application HTTP API**. The implemented contracts are TypeScript/Zod modules bundled with the Next.js application. The HTTP section below is a proposed S3+ interface for design review; it must not be treated as deployed behavior.

## Implemented in-process contracts

Source of truth: `src/contracts/**` and `src/sim/**`.

### Stable identifier sets

- Roles: `cna`, `medical-assistant`, `phlebotomist`, `pharmacy-tech`, `lpn`, `rn`.
- Editions: one setting/shift edition for each current role.
- Delivery modes: `solo`, `facilitated`, `pair`, `print`.
- Job features and demo flags are closed allowlists in `src/contracts/ids.ts`.
- Identifiers use lowercase letters, numbers, and hyphens, beginning with a letter or number.

### Edition

An edition includes:

```ts
{
  id: EditionId;
  roleId: RoleId;
  title: string;
  setting: string;
  shift: string;
  factRegion: "sample-region";
  version: string; // semantic x.y.z
  lifecycle: "draft" | "active" | "superseded" | "withdrawn";
  validationStatus: "illustrative" | "validated";
  practitionerReviewCount: 0 | 1 | 2;
  clinicalSignoff: "pending" | "approved";
  startNodeId: string;
  previewEndNodeId: string;
  compressionDisclosure: string;
  warnings: string[];
  facts: Fact[];
  nodes: SimNode[];
}
```

The current data uses `validationStatus: "illustrative"`, zero reviews, and pending clinical sign-off.

Node variants:

- `narrative` → `nextNodeId`
- `expectation-pre` → prompt, at least two options, `nextNodeId`
- `expectation-post` → prompt, reality text, `nextNodeId`
- `dilemma` → two to four choices
- `scope` → two to four choices plus sign-off state
- `dealbreaker` → job feature, prompt, `nextNodeId`
- `why-stay` → reason, `nextNodeId`
- `warning-gate` → warning, skip summary, continue/skip node IDs
- `reflection` → prompt, `nextNodeId`
- `chapter-break` → `nextNodeId`
- `debrief` → terminal compression disclosure

Each choice contains ID, label, consequence, reality note, next node, zero or more allowlisted flags, typicality (`common`, `sometimes`, `rare-serious`), and provenance fixed to `illustrative-composite`.

### Simulation state and actions

```ts
type SimulationState = {
  editionId: EditionId;
  editionHash: string; // "<edition-id>@<version>"
  currentNodeId: string;
  choiceIds: string[];
  flagIds: DemoFlagId[];
  expectationOptionIds: string[];
  visitedNodeIds: string[];
  mode: DeliveryMode;
  fullAccess: boolean;
  status: "playing" | "preview-complete" | "complete";
};

type SimulationAction =
  | { type: "continue" }
  | { type: "choose"; choiceId: string }
  | { type: "guess"; optionIndex: number }
  | { type: "reflect" }
  | { type: "skip-warning" }
  | { type: "continue-warning" };
```

`step` is deterministic. Unknown editions/nodes throw at lookup; actions invalid for the current node are safe no-ops. A preview-complete state does not advance without full access. No scoring function exists.

### Persisted progress

```ts
type SimulationProgress = {
  editionId: EditionId;
  editionHash: string;
  currentNodeId: string;
  choiceIds: string[];
  flagIds: string[];
};
```

The storage parser rejects unknown edition IDs, malformed hashes/node IDs, non-array ID lists, and unknown flags; it deduplicates and caps ID lists at 250. Persisted progress deliberately omits reflection text, expectation guesses, visited nodes, mode, status, and user identity.

### Synthetic aggregate report

```ts
{
  id: string;
  sessionLabel: string;
  synthetic: true;
  nBand: "<10" | "10–19" | "20–49" | "50+";
  cells: Array<{
    label: string;
    value: "<10" | "few" | "some" | "most" | "nearly all";
  }>;
}
```

This demonstrates reporting shape only. It is not computed from real learners.

## Proposed HTTP API (not implemented)

Base path: `/api/v1`. JSON requests and responses use UTF-8. All non-public endpoints require server-validated authentication and tenant authorization. The server derives tenant context from the principal, not solely from a request parameter.

### Public content

- `GET /roles?locale=&region=&cursor=&limit=`
- `GET /roles/{roleId}`
- `GET /editions/{editionId}`
- `GET /editions/{editionId}/versions/{version}`

Responses include lifecycle/evidence state, region, locale, version, warnings, compression, and source metadata. Withdrawn content returns a withdrawal representation or `410` according to policy; it must not silently look active.

### Sessions

- `POST /sessions` — educator creates a draft pinned to exact edition versions.
- `GET /sessions/{sessionId}`
- `PATCH /sessions/{sessionId}` — allowed fields depend on state.
- `POST /sessions/{sessionId}/open`
- `POST /sessions/{sessionId}/close`
- `DELETE /sessions/{sessionId}`
- `POST /session-grants/exchange` — exchange an expiring join code for a scoped participant session.

Create requests accept delivery mode, edition versions, opens/closes time, and approved privacy configuration. Join grants are random, rate limited, expire, can be revoked, and never grant educator privileges.

### Progress/events

- `PUT /sessions/{sessionId}/participants/me/progress`
- `DELETE /sessions/{sessionId}/participants/me/progress`
- `POST /events:batch`

Progress writes require edition ID/version and an idempotency key. The server validates node/choice/flag IDs against the pinned edition. Reflection text is not accepted. Event batches accept only a versioned allowlist, enforce byte/item limits, and reject unknown fields.

### Reports and exports

- `GET /sessions/{sessionId}/report`
- `POST /sessions/{sessionId}/exports`
- `GET /exports/{exportId}`
- `DELETE /exports/{exportId}`

Suppression is enforced server-side before authorization-checked output. Export generation is asynchronous, scoped to a tenant/session, expiring, audited, and never exposes suppressed small cells.

### Editorial

- `POST /editorial/editions`
- `POST /editorial/editions/{editionId}/versions`
- `POST /editorial/versions/{versionId}/reviews`
- `POST /editorial/versions/{versionId}/publish`
- `POST /editorial/versions/{versionId}/withdraw`

Publishing requires separation-of-duties rules, complete gates for the intended status, and an idempotency key. Published version bodies are immutable. Withdrawal requires reason, scope, and audit event.

### Administration and integrations

- `GET/PATCH /organizations/{organizationId}`
- `GET/POST/DELETE /organizations/{organizationId}/memberships`
- `GET/POST/DELETE /organizations/{organizationId}/integrations`
- `GET /organizations/{organizationId}/audit-events`
- `POST /webhooks/{provider}` for narrowly supported inbound providers.

Object-level authorization is mandatory on every operation. Organization IDs in paths are checked against the principal; possession of an ID is never authority.

## Protocol conventions for a future API

- Version by path for breaking changes; include schema/version identifiers in content and events.
- Use opaque, non-sequential IDs for private resources.
- Reject unknown request fields at privilege and persistence boundaries.
- Bound body size, list length, pagination, nesting, and batch work.
- Use cursor pagination with a server maximum.
- Use `Idempotency-Key` for create, publish, export, and webhook effects.
- Return `ETag`/version and require `If-Match` for conflicting editorial updates.
- Use secure, HttpOnly, SameSite cookies for browser sessions; protect state-changing browser requests against CSRF.
- Rate limit by operation, principal, tenant, and network risk.
- Include `requestId` in errors and logs without echoing sensitive input.
- Never log credentials, join codes, raw SSO assertions, reflection text, or unsanitized request bodies.

### Error shape

```json
{
  "error": {
    "code": "edition_version_conflict",
    "message": "The edition changed; reload before publishing.",
    "requestId": "req_opaque",
    "details": []
  }
}
```

Use stable machine codes. Messages disclose no tenant/object existence across authorization boundaries. Suggested statuses: `400` malformed, `401` unauthenticated, `403` unauthorized, `404` absent or concealed, `409` state/version conflict, `410` withdrawn, `413` too large, `422` valid JSON failing domain rules, `429` rate limited, and `5xx` server failure.

## Contract-change policy

A change to IDs, schemas, persistence, node semantics, evidence states, or future HTTP fields requires:

- compatibility and migration decision;
- fixtures and positive/negative tests;
- data-map and threat-model review;
- documentation of default, limits, and error behavior;
- versioning when meaning changes;
- confirmation that no new claim, score, or sensitive field was introduced accidentally.

