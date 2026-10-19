# CareerTry

CareerTry is an **illustrative prototype** for exploring the everyday reality of allied-health work before enrollment. It combines role overviews with short, decision-based shift previews designed to prompt better questions—not to score learners or predict career fit.

> Current status: prototype content is synthetic or illustrative, practitioner review is not recorded, and clinical sign-off is pending. CareerTry is not clinical instruction, a competency assessment, licensure guidance, individualized career advice, or a validated decision instrument.

## What works today

- Six allied-health role pathways: CNA, medical assistant, phlebotomist, pharmacy technician, LPN, and RN.
- Versioned, schema-checked scenario editions with narrative, expectation, dilemma, scope, warning, reflection, and debrief nodes.
- A deterministic simulation engine with preview and full-demo states.
- Browser-local progress and demo access; no application backend or account system.
- Educator, editorial, administration, comparison, trust, methodology, pricing, glossary, and contribution prototype surfaces.
- Synthetic educator sessions and aggregate reports, visibly labeled as fictional.
- Content warnings, skip paths, evidence labels, and lifecycle metadata.
- Automated lint, type checking, unit tests, schema/graph checks, and production build in GitHub Actions.

Use demo code `DEMO-HEALTH` for the illustrative guided flow.

## Product boundaries

All current role facts, sessions, reports, and scenarios are demo material unless a screen explicitly identifies a dated source. Choices are not grades, diagnoses, recommendations, or evidence of competence. Requirements and scope of practice vary by jurisdiction, setting, employer, supervision, and training. See [demo limitations](docs/DEMO_LIMITATIONS.md) before evaluating the prototype.

Current state is stored in the browser:

- `localStorage`: sanitized progress under `careertry:progress:<edition-id>`.
- `sessionStorage`: demo access under `careertry:demo-access`.
- Reflection text is intentionally not included in saved progress.
- No server-side learner record, telemetry pipeline, account, payment flow, or production API is implemented.

The repository is private. That does not make a deployed preview private: configure Vercel access controls if a deployment should be restricted.

## Stack

- Next.js 16 App Router, React 19, TypeScript
- Tailwind CSS 4
- Zod contracts
- Vitest
- pnpm 10 on Node.js 22
- Vercel-compatible deployment

## Local development

Local development is optional; the repository can be built and deployed through GitHub and Vercel.

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://localhost:3000`.

Validation:

```bash
pnpm lint
pnpm typecheck
pnpm test
pnpm build
# or
pnpm check
```

## Documentation

| Document | Purpose |
| --- | --- |
| [Product plan](docs/PRODUCT_PLAN.md) | S0–S6 delivery stages and feature inventory |
| [Architecture](docs/ARCHITECTURE.md) | Current system, target boundaries, and data flows |
| [Threat model](docs/THREAT_MODEL.md) | Assets, threats, mitigations, and open risks |
| [Data map](docs/DATA_MAP.md) | Current and proposed data handling |
| [Content standard](docs/CONTENT_STANDARD.md) | Editorial, evidence, safety, and review rules |
| [Demo limitations](docs/DEMO_LIMITATIONS.md) | What the prototype can and cannot demonstrate |
| [API specification](docs/API_SPEC.md) | Implemented in-process contracts and proposed HTTP API |
| [Deployment](docs/DEPLOYMENT.md) | GitHub/Vercel deployment and release checks |

## CI and release posture

Every push to `main` and every pull request runs frozen dependency installation, lint, type checking, Vitest, and the production build. Passing CI means those automated checks succeeded for that commit; it does **not** establish clinical validity, regulatory compliance, security certification, or accessibility conformance.

The repository contains `public/robots.txt` with `Allow: /` so crawlers may fetch routes. The application currently sends `X-Robots-Tag: noindex, nofollow` and equivalent metadata, so search indexing remains intentionally disabled. See [deployment](docs/DEPLOYMENT.md#crawler-policy).

## License

See [LICENSE](LICENSE).
