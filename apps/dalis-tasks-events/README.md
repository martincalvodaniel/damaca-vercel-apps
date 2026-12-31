# Dalis Tasks & Events

Mobile-first, offline-capable personal planning app built with Next.js, React, TypeScript, Better Auth and the native MongoDB driver. The interface is in Spanish.

- [User guide (Spanish)](plan/user-guide.md)
- [Release readiness and operating checklist (Spanish)](plan/release-readiness.md)
- [Current plan](plan/master.md)
- [Historical iterations](plan/iterations.md)
- [Historical delivery evidence](plan/iteration-log.md)
- [Physical two-device acceptance checklist](plan/manual-device-checklist.md)
- [Monorepo agent workflow](../../plan/workflow.md)
- [Historical workflow evidence (not normative)](plan/workflow-history.md)

## Local development

Use the installed Bun toolchain and provide the required environment variables read by `src/config/env.ts`. Login uses this app’s Google OAuth credentials and `ALLOWED_EMAILS`; configure the exact callback `<BETTER_AUTH_URL>/api/auth/callback/google`. Never commit credentials or environment files.

```bash
bun run dev
```

Open [localhost:3000](http://localhost:3000). Development mode supports local persistence; test offline shell preparation and reopening with a built application.

## Validation

```bash
bun run lint
bun run type-check
bun run test
bun run build
```

Isolated MongoDB and compiled Next scenarios use the owned-resource runners described in [the sync test environment](plan/sync-test-environment.md). Opt-in integration scenarios do not run against a user database by default.

MongoDB indexes belong in `src/lib/db/ensure-indexes.ts`. `getDatabase()` applies **all registered indexes** once per process, identically in development, Preview and Production. There is no branch or environment exclusion. Missing indexes are created idempotently; duplicates or incompatible definitions fail without deleting or repairing data. This bootstrap does not migrate old documents or resolve synchronization conflicts.

Publish commits to `int` and deploy Preview manually when requested. Promotion to `main` and production verification are separate release actions; see the operating checklist above. Do not erase browser storage or a database as an upgrade procedure.

## Private ChatGPT MCP

The Preview connector uses the same Google account and access rules as the Tasks web app. Configure `CHATGPT_CLIENT_ID`, `CHATGPT_CLIENT_SECRET` and `CHATGPT_REDIRECT_URI` together for the `int` branch in Vercel. Use the exact redirect URI shown by the private ChatGPT connector. Point the connector at `/api/integrations/mcp` on the Preview origin configured in `BETTER_AUTH_URL`. Keep the credentials and data for this pilot separate from other apps and environments.

The first authorization grants `tasks:read`. Creating a task requests a separate grant for `tasks:create`. The app checks the account and the active authorization on each MCP request. In **Ajustes → Conexiones de ChatGPT** you can disconnect one authorization while keeping the web session open.

The connector reads server-synced tasks. It returns the account's synced time zone when available and uses UTC for the default agenda when there is no synced time zone. Creating a task uses the normal sync journal. Devices see it when they sync, and retries with the same request ID return the same task. When ChatGPT links back to Tasks, it uses the `appUrl` returned by the tool, which points to `/workspace` on the same origin as the MCP.

From the monorepo root, run `bash apps/dalis-tasks-events/test/run-mcp-http.sh` with Docker and `mongo:8`. This builds Tasks and exercises the MCP with two fixture accounts in an isolated MongoDB replica set. The real ChatGPT and Google sign-in pilot uses the configured HTTPS Preview.
