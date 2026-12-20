# Delivery log

> Historical reference. Check the [current workflow](../../../plan/workflow.md) for tracking and delivery.

The iteration state is maintained in [iterations.md](iterations.md); this file records observed evidence only.

<a id="01--catalog-and-central-access-management"></a>
The Tasks identity rollback and unconditional database-refresh suspension are tracked in [root AGW-13](../../../plan/iterations.md#agw-13--restore-independent-tasks-authentication-and-suspend-database-refresh), with one [shared delivery log](../../../plan/iteration-log.md#agw-13-restore-independent-tasks-authentication-and-suspend-database-refresh).

## 01 — Catalog and central access management

- Changes: generated `apps/damaca-hub` from `mongo-google`, then replaced its global user-grant flow with verified-identity catalog access and app-scoped requests/grants. Added an editable five-app seed catalog, gated preproduction links, pending/rejected/revoked states, admin review and grant/revoke actions, stable indexes, and safe Mongo integration coverage. Removed the unused starter's global `user_access` flow. Added the future OIDC boundary in [access-integration.md](../docs/access-integration.md); updated the monorepo inventory, shared lockfile, README and product instructions.
- Validation: `bun run type-check --filter=@damaca/damaca-hub` passes; `bun run test --filter=@damaca/damaca-hub` passes (17 tests, 37 expectations); `bun run test:generator` passes (6 tests, 37 expectations); `bun install --frozen-lockfile` passes; `git diff --check` passes. Explicit Biome check over the new app and edited docs reports no errors; it reports six warnings in copied starter modules/environment configuration. Mongo integration passes on temporary MongoDB 8 at loopback with a fresh, empty `damaca_hub_test_a1b2c3d4` database; it verified idempotent seeds, request races and reopens, stale decisions, per-app isolation, grant/revoke behavior and indexes. The test dropped only that database and the temporary container was stopped.
- Build: Turbopack's default build fails in this environment while binding its auxiliary port (`Operation not permitted`), including when rerun with escalation. The same production build passes with `next build --webpack` and disposable placeholder OAuth/Mongo environment values.
- Limits: no real Google OAuth credentials or configured callbacks were available, so the live sign-in flow was not exercised. Responsive layout and keyboardable native controls were source-reviewed; no authenticated browser session was available for an interactive visual review. Domains remain unset and the other five applications remain unintegrated, as scoped.

<a id="02--match-hub-session-cookie-detection"></a>

## 02 — Match Hub session cookie detection

- Changes: configured the Hub proxy's `getSessionCookie` check with Better Auth's `damaca-hub` cookie prefix and added regression coverage for authenticated and unauthenticated requests.
- Validation: `bunx biome check apps/damaca-hub/src/proxy.ts apps/damaca-hub/src/proxy.test.ts apps/damaca-hub/plan/iterations.md apps/damaca-hub/plan/iteration-log.md` passes; `bun run type-check --filter=@damaca/damaca-hub` passes; `bun run test --filter=@damaca/damaca-hub` passes (24 tests, 71 expectations); `bun run build --filter=@damaca/damaca-hub` passes; `git diff --check` passes. Commit `ae7574c` is published on `origin/int`; Vercel deployment `6LpUgGtEYnHnyqQcCVBwvL8e42du` is Ready on the stable alias, and the browser shows the authenticated application catalog after Google login.
- Limits: Vercel reported remote build cache unavailable, so the deployment built without remote caching. No production or `main` changes were made.

<a id="03--improve-site-administration-navigation"></a>

## 03 — Improve site administration navigation

- Changes: removed the “Back to applications” control and the Settings-page administration link. Added a role-filtered Site administration item to the main navigation. Wrapped each application administration panel in a native `<details>` disclosure, collapsed by default with a keyboard-operable summary and visible disclosure indicator.
- Follow-up: moved Site administration to the second position, immediately after Home, and added a dedicated gear icon matching the navigation's outline style.
- Validation: Biome passes on the changed files; `bun run type-check --filter=@damaca/damaca-hub`, `bun run test --filter=@damaca/damaca-hub` (25 tests, 72 expectations), `bun run build --filter=@damaca/damaca-hub`, and `git diff --check` pass. The deployed `int` preview shows Site administration second in the admin navigation with its icon, no “Back to applications” link, and all five application disclosures closed by default; opening one expands its controls. Settings has no administration link in its content. At 390 px, the navigation and content fit without horizontal overflow. The local dev server could not start because ports 3005 and 3015 were occupied; those existing processes were left untouched.
- Publication: feature commit `a8e5829`, validation commit `cfb04a4`, and order/icon commit `fcac7aa` are on `origin/int`; the latest Vercel deployment is Ready on the stable preview alias.

## Shared consumer integration AGW-05

AGW-05 temporarily integrated Pocha Score and Card Wars. AGW-08 supersedes that product decision; see the current [root delivery](../../../plan/iterations.md#agw-08--public-games-and-hub-managed-oidc-clients).

<a id="04--keep-administrator-application-grants-explicit"></a>

## 04 — Keep administrator application grants explicit

- Changes: removed the restriction that blocked Hub administrators from receiving or revoking an explicit private-app grant. `ALLOWED_EMAILS` remains the source of Hub admin membership; OIDC authorization still depends on the per-app grant lookup. Updated the admin screen and access-request response to explain that an administrator must grant themselves access from Site administration.
- Validation: `bun run type-check --filter=@damaca/damaca-hub` passes; `bun run test --filter=@damaca/damaca-hub` passes (25 tests, 72 expectations); `bun run build --filter=@damaca/damaca-hub` passes; explicit Biome on the four changed files passes; `git diff --check` passes. Incremental lint reported zero files because it does not include the untracked/new diff in this checkout, so the explicit Biome invocation is the applicable lint evidence.
- Publication: commit `95e082b` is pushed to `origin/int`; Vercel deployment `63rH4bbWZxpjjJZVLXtFHqMbv6hU` is Ready on the stable Hub `int` alias. The deployed Site administration screen shows the updated policy and Tasks grant controls. After user confirmation, the Hub reported “Application access granted” and the administrator appeared in the Tasks authorized-accounts list for `int`.

## 05 — Restore OIDC routing exceptions

- [Acceptance](iterations.md#05--restore-oidc-routing-exceptions). Restored the exact Hub route expression from before AGW-22. The routing test covers all seven machine endpoints and representative browser routes.
- Hub lint, types, tests, build, and diff check passed locally. Hosted traffic was outside this delivery.
