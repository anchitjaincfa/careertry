# Data map

## Scope and status

This map distinguishes current code from possible future operation. The current CareerTry prototype has no application backend, account system, database, analytics collector, email service, payment flow, or real educator roster. Bundled sessions and reports are synthetic.

This is an engineering inventory, not a legal conclusion. Applicable privacy duties depend on actual deployment, contracts, users, jurisdictions, configuration, and data practices.

## Current data flow

```text
Bundled role/edition/synthetic report data
               │ build
               ▼
        Next.js application
               │ user actions
               ▼
 Browser memory ── selected state/reflection while interacting
      │
      ├── localStorage: reduced simulation progress
      └── sessionStorage: demo access indicator

No CareerTry application API or database receives this state.
Hosting/CDN infrastructure may still create operational request logs
under the host's configuration and terms.
```

## Current inventory

| Data | Example fields | Source | Location | Purpose | Lifetime/control | Classification |
| --- | --- | --- | --- | --- | --- | --- |
| Bundled role content | role ID, title, summary, training text, job features | repository | Git/build/client bundle | render role pages | repository/version lifecycle | public prototype content |
| Bundled edition content | nodes, choices, consequences, warnings, status, review count | repository | Git/build/client bundle | run simulation | repository/version lifecycle | public illustrative content |
| Synthetic facts | “Sample Region (illustrative)” values and replacement source note | repository | Git/build/client bundle | demonstrate provenance model | repository/version lifecycle | public synthetic content |
| Synthetic sessions/reports | fictional session labels, qualitative cells, n-band | repository | Git/build/client bundle | demonstrate consoles | repository/version lifecycle | public synthetic content |
| Progress | edition ID/hash, current node ID, choice IDs, flag IDs | learner interactions | browser `localStorage` | resume an edition | until browser/site data is cleared; app clear removes `careertry:*` | local behavioral state |
| Demo access | access indicator | demo code interaction | browser `sessionStorage` | unlock illustrative full demo | browser session/app clear | local access state, not authentication |
| Reflection draft | user-entered reflection text if UI retains it | learner | browser component memory only | in-session reflection | intended to end with component/page lifecycle | potentially sensitive; not persisted by progress contract |
| HTTP operational data | IP, user agent, path, timestamp may be processed | browser/network | Vercel/CDN/platform logs if enabled | delivery/security/operations | depends on deployment configuration | operational identifier data |

The repository cannot prove the host's active log settings, retention, region, access, or subprocessors. Deployment owners must record those facts.

## Current non-collection commitments reflected in code

- `SimulationProgress` contains no name, email, free text, demographic, patient, school, employer, health, disability, immigration, payment, or precise location field.
- `toProgress` copies only edition ID/hash, current node ID, choice IDs, and flag IDs.
- Stored input is sanitized against ID patterns, known editions/flags, and a 250-item list cap.
- Reflection prompts state that words are not included in saved progress.
- Demo reports declare `synthetic: true`; session titles are marked fictional.
- Clearing CareerTry data removes `careertry:*` local-storage keys and the demo access session key.

Browser-local does not mean risk-free: other people using the same browser profile, browser extensions, device backups, screenshots, and compromised scripts may expose local state.

## Data intentionally absent today

- Accounts, passwords, SSO assertions, organization memberships, or roles.
- Rosters, student IDs, names, emails, phone numbers, or addresses.
- Server-side progress, individual outcomes, assessment scores, or “fit” profiles.
- Saved reflections, chat, uploads, messages, or support forms.
- Analytics events, ad pixels, cross-site trackers, or marketing profiles.
- Payment cards, invoices, or billing contacts.
- Real patient, practitioner, employer, institution, cohort, or research participant records.
- Production source-review evidence or reviewer identity.

If implementation changes any item, update this map, notices, threat model, contracts, tests, and retention/delete behavior before release.

## Proposed S3+ data domains

These are requirements, not implemented stores.

| Domain | Minimum fields | Purpose | Default retention direction | Access |
| --- | --- | --- | --- | --- |
| Identity/membership | provider subject, email if required, tenant, role, status | authentication/authorization | membership term + short operational window | user and authorized tenant/platform admins |
| Edition/review | immutable version, content, source metadata, reviewer role, decision, time | accountable publishing | long-lived lineage; withdrawals retained | public subset; restricted editorial record |
| Session | tenant, creator, edition version, mode, join grant, status, dates | deliver a cohort activity | configurable short period after close | authorized educators/admins |
| Participant link | random pseudonym or roster reference only if required | session continuity | shorter than session/report unless contract requires | learner and narrowly authorized educator |
| Event | allowlisted event type, session/edition version, coarse time | completion/comprehension aggregation | short, documented, purpose-limited | aggregation service; restricted support |
| Aggregate report | thresholded qualitative cell, cohort band, edition/version | educator discussion | contract/configuration based | authorized tenant roles |
| Audit | actor, tenant, action, object/version, time, outcome, request ID | accountability/security | defined security period | restricted administrators/security |
| Integration | provider, scoped credential reference, sync cursor, status | LMS/SSO/webhook operations | connection lifetime + revocation evidence | restricted tenant/platform admins |
| Commercial | customer, entitlement, invoice/provider reference | access/billing | financial/contract requirement | operations; separated from learning data |
| Support | contact, ticket, minimal diagnostic context | user support | short defined period | support personnel; no patient/learner narrative by default |

“De-identified” or “anonymous” should be used only after a documented method and re-identification assessment; removing a name alone is insufficient.

## Event allowlist proposal

If analytics is introduced, begin with a deny-by-default schema. Candidate low-detail events:

- `edition_started`: edition ID/version, delivery mode, anonymous session nonce.
- `chapter_reached`: edition ID/version, chapter number.
- `edition_completed`: edition ID/version, elapsed-time band.
- `warning_skipped`: edition ID/version, warning category.
- `data_cleared`: no edition path or prior state required.

Do not include reflection text, choice labels, URL query strings, free-text errors, patient details, exact timestamps in educator exports, stable cross-context device IDs, or inferred fit. Decide whether choice/flag events are necessary before collecting them; their interpretability and sensitivity may exceed their value.

Each event needs an owner, purpose, lawful/contractual basis as applicable, field schema, retention, recipients, user notice, opt-out/consent behavior, and deletion semantics.

## Retention and deletion requirements for future storage

- Set an explicit duration per table/object and environment; “indefinite” is not a default.
- Enforce expiry in code and verify deletion, including queues, search indexes, replicas, exports, and backups.
- Define backup retention and restoration behavior so deleted data is not silently reactivated.
- Session owners can close/delete sessions; organization offboarding has an export/delete procedure.
- Learners can clear local state today. Future identifiable accounts require access, correction, export, and deletion workflows where applicable.
- Legal or contractual holds, if needed, are scoped, logged, and released.
- Aggregates must not preserve linkable small cells after source data expires without a documented purpose.

## Data transfer checklist

Before adding a processor or integration, record:

- Exact fields and purpose.
- Controller/processor roles as determined by counsel/contract.
- Authentication, encryption, tenant scope, region, and onward subprocessors.
- Retention, deletion, export, incident notice, and support access.
- Production/test data separation.
- Failure/retry behavior and log redaction.
- User/institution notices and configuration.
- Security/privacy review evidence and responsible owner.

## Data-map change gate

A pull request that adds a form, API route, database, analytics SDK, authentication, logs with user-controlled fields, upload, AI feature, integration, or export must update this document and the threat model. The release owner must verify that UI copy and contracts match actual behavior.

