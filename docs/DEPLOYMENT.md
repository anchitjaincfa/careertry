# Deployment

## Status

CareerTry is compatible with Vercel deployment from its private GitHub repository. This document describes the intended setup and release checks; it does not assert that a particular Vercel project, domain, access policy, or production environment is active.

The current build requires no application database and no runtime environment variables. Add secrets only when a reviewed feature actually needs them.

## GitHub-to-Vercel setup

1. In Vercel, create a project by importing the private `anchitjaincfa/careertry` repository through the GitHub integration.
2. Keep the framework preset as Next.js and repository root as `./`.
3. Use the package manager declared in `package.json`: pnpm 10.17.1.
4. Build command: `pnpm build`. Install command: `pnpm install --frozen-lockfile`.
5. Use Node.js 22 to match CI.
6. Do not add client-visible `NEXT_PUBLIC_*` values for secrets; those values are bundled for browsers.
7. Enable Vercel deployment protection for previews and production if the audience should be restricted. A private GitHub repository does not make its deployments private.
8. Require the GitHub `CI / validate` check before promoting a commit.
9. Prefer preview → review → production promotion. Do not use a preview containing real learner, patient, or institution data.
10. Record the Vercel project owner, access roles, domains, protection setting, log/analytics configuration, region, and incident contact outside the repository's public-facing content.

## Release checklist

### Automated gate

GitHub Actions must pass for the exact commit:

- frozen dependency installation;
- ESLint;
- TypeScript without emit;
- Vitest unit/contract/repository-policy tests;
- Next.js production build.

### Manual product gate

- Key routes render on phone and desktop widths.
- Navigation, deep links, unknown routes, and browser refresh work.
- Keyboard-only flow has visible focus and logical order.
- Screen-reader names/status changes are understandable.
- 200% zoom/reflow, contrast, reduced motion, and print are checked.
- Every edition shows illustrative/review/sign-off state and compression limits.
- Warning gates appear before sensitive content and both branches complete.
- Preview unlock, resume, restart, and clear-data behavior are checked.
- Synthetic educator/report data remains clearly fictional.
- No console errors, broken source links, secrets, real records, or unsupported claims appear.

Manual checks identify issues but do not by themselves establish formal accessibility, security, content, or compliance status.

## Environment separation

Use separate Vercel projects or clearly isolated environments for preview/staging and production when server state is introduced. Never point preview builds at production databases or credentials.

Future environment variables should be:

- documented by name, purpose, owner, environment, rotation, and whether server-only;
- stored in Vercel/GitHub secret stores, never committed;
- least privilege and distinct per environment;
- rotated after personnel or integration changes and any suspected exposure;
- excluded from application logs and error responses.

## Headers and browser policy

`next.config.ts` currently applies:

- `Content-Security-Policy`
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: no-referrer`
- a restrictive `Permissions-Policy`
- `X-Robots-Tag: noindex, nofollow`

It also disables `X-Powered-By`. Verify deployed headers with the actual production URL after each platform/configuration change. The current CSP permits inline script/style needed by the prototype; replacing that allowance with a tested nonce/hash design is a production hardening task.

## Crawler policy

`public/robots.txt` contains:

```text
User-agent: *
Allow: /
```

That file permits crawler fetching; it does not grant application authorization or request indexing. The application separately emits `robots` metadata and `X-Robots-Tag: noindex, nofollow`, which currently request that fetched pages not be indexed or followed.

This split is intentional for prototype observability, but crawler behavior is not a security boundary. Use deployment protection for confidentiality. Before public launch, make one explicit decision:

- keep no-index metadata/header for a private/bounded demo; or
- remove no-index directives in code, verify canonical metadata/sitemap/content readiness, and keep `robots.txt` permissive for a public launch.

Do not ship conflicting policy accidentally.

## Rollback and content withdrawal

### Code rollback

- Promote a previously verified Vercel deployment or revert the offending commit through normal Git history.
- Do not rewrite shared history.
- Confirm headers, routes, and data behavior after rollback.
- Record the incident and any secret rotation required.

### Content withdrawal

Current editions are bundled into builds, so withdrawal requires a code/content change and redeployment. Set lifecycle to withdrawn, prevent normal launch, show an appropriate explanation where required, and invalidate/correct links or caches. Preserve version lineage and reason in the editorial record when that system exists.

Production content operations should support urgent withdrawal independently of a full application release, with server-enforced lifecycle and cache invalidation.

## Observability

No application telemetry pipeline is currently implemented. Vercel may expose request/build logs and analytics depending on project configuration. Deployment owners must verify what is enabled, who can access it, fields captured, retention, region, and deletion—not assume defaults.

Before real use, define:

- uptime and route probes that contain no sensitive data;
- build/deploy failure alerts;
- client/server error collection with URL/query and user-input redaction;
- owner and severity thresholds;
- incident and content-correction channels;
- retention for logs, traces, metrics, and deployment artifacts.

## Post-deploy verification

With the deployed base URL:

```bash
curl -I "${BASE_URL}/"
curl "${BASE_URL}/robots.txt"
```

Confirm a successful response, expected content type, security headers, `X-Robots-Tag`, and permissive robots body. Then manually walk `/`, `/pathways`, one role, one edition, preview and full-demo branches, `/methodology`, and `/trust`.

## Production-readiness additions

Before storing real data or enabling authenticated consoles: complete architecture/threat/data reviews; protect branches and deployment environments; use server-side authorization and tenant isolation; establish backups/restoration, retention/deletion, incident response, vulnerability intake, dependency update policy, secret rotation, support, accessibility evaluation, and content sign-off. Describe verified controls precisely; do not label the service compliant or validated without appropriate evidence.

