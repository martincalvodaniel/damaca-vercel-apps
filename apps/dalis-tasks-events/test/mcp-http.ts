import assert from "node:assert/strict"
import { createHash, randomUUID } from "node:crypto"
import { makeSignature } from "better-auth/crypto"
import { getAuthEnv, getChatGptClient, getDatabaseEnv } from "@/config/env"
import { auth } from "@/lib/auth/auth"
import { hashMcpToken } from "@/lib/auth/chatgpt-oauth"
import { createScope, getMcpUrls, readScope } from "@/lib/auth/mcp-config"
import { addCivilDays, todayInTimeZone } from "@/lib/calendar/civil-date"
import { closeDatabaseConnection } from "@/lib/db/client"
import {
  getActiveMcpConnection,
  listMcpConnections,
  revokeMcpConnection,
} from "@/lib/db/mcp-connections"
import { executeRemoteRecurringPlanOperation } from "@/lib/db/remote-item-commands"

const { baseUrl, allowedEmails, secret } = getAuthEnv()
const database = getDatabaseEnv()
const client = getChatGptClient()
const firstEmail = "mcp-first@example.com"
const secondEmail = "mcp-second@example.com"
assert.match(baseUrl, /^http:\/\/127\.0\.0\.1:\d+$/)
assert.match(database.databaseName, /^dalis-mcp-test-[a-z\d-]+$/)
assert.match(
  database.uri,
  /^mongodb:\/\/127\.0\.0\.1:\d+\/\?directConnection=true$/
)
assert.equal(allowedEmails, `${firstEmail},${secondEmail}`)
assert.equal(client?.id, "dalis-mcp-test")
assert.equal(client.redirectUri, "https://chatgpt.com/connector/oauth/test")
const { issuer, resource, metadata } = getMcpUrls()
const fixtureClient = client
const basic = `Basic ${Buffer.from(`${client.id}:${client.secret}`).toString("base64")}`

async function fixture(email: string) {
  const { internalAdapter } = await auth.$context
  const user = await internalAdapter.createUser(
    { email, emailVerified: true, name: "Fixture" },
    { method: "test" }
  )
  const session = await internalAdapter.createSession(user.id, false)
  assert.ok(session)
  const signature = await makeSignature(session.token, secret)
  return {
    user,
    cookie: `better-auth.session_token=${encodeURIComponent(`${session.token}.${signature}`)}`,
  }
}

async function token(
  body: URLSearchParams,
  method: "basic" | "post" = "basic"
) {
  if (method === "post") {
    body.set("client_id", fixtureClient.id)
    body.set("client_secret", fixtureClient.secret)
  }
  const response = await fetch(`${issuer}/oauth2/token`, {
    method: "POST",
    headers: {
      ...(method === "basic" && { authorization: basic }),
      "content-type": "application/x-www-form-urlencoded",
    },
    body,
  })
  const result = await response.json()
  assert.equal(
    response.status,
    200,
    JSON.stringify({
      error: result.error,
      error_description: result.error_description,
    })
  )
  assert.equal(typeof result.access_token, "string")
  assert.equal(typeof result.refresh_token, "string")
  return {
    access: result.access_token as string,
    refresh: result.refresh_token as string,
    scope: result.scope as string,
  }
}

async function authorize(
  cookie: string,
  requested: string,
  granted = requested,
  method: "basic" | "post" = "basic"
) {
  const state = randomUUID()
  const verifier = randomUUID() + randomUUID()
  const request = new URL(`${issuer}/oauth2/authorize`)
  request.search = new URLSearchParams({
    response_type: "code",
    client_id: fixtureClient.id,
    redirect_uri: fixtureClient.redirectUri,
    scope: requested,
    state,
    resource,
    prompt: "consent",
    code_challenge_method: "S256",
    code_challenge: createHash("sha256").update(verifier).digest("base64url"),
  }).toString()
  const authorization = await fetch(request, {
    headers: { cookie },
    redirect: "manual",
  })
  assert.equal(authorization.status, 302)
  const consent = new URL(authorization.headers.get("location") ?? "", baseUrl)
  assert.equal(consent.pathname, "/auth/connect/consent")
  const consentPage = await fetch(consent, { headers: { cookie } })
  assert.equal(consentPage.status, 200)
  assert.match(await consentPage.text(), /Permitir solo lectura/)
  const decision = await fetch(`${issuer}/oauth2/consent`, {
    method: "POST",
    headers: { origin: baseUrl, cookie, "content-type": "application/json" },
    body: JSON.stringify({
      accept: true,
      scope: granted,
      oauth_query: consent.search.slice(1),
    }),
  })
  const decisionBody = await decision.json()
  assert.equal(decision.status, 200, JSON.stringify(decisionBody))
  assert.equal(typeof decisionBody.url, "string")
  const callback = new URL(decisionBody.url)
  assert.equal(callback.origin + callback.pathname, fixtureClient.redirectUri)
  assert.equal(callback.searchParams.get("state"), state)
  assert.equal(callback.searchParams.get("iss"), issuer)
  const code = callback.searchParams.get("code")
  assert.ok(code)
  return token(
    new URLSearchParams({
      grant_type: "authorization_code",
      code,
      redirect_uri: fixtureClient.redirectUri,
      code_verifier: verifier,
      resource,
    }),
    method
  )
}

function initialize(access?: string) {
  return fetch(resource, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      accept: "application/json, text/event-stream",
      ...(access && { authorization: `Bearer ${access}` }),
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "initialize",
      params: {
        protocolVersion: "2025-03-26",
        capabilities: {},
        clientInfo: { name: "dalis-mcp-fixture", version: "1.0.0" },
      },
    }),
  })
}

async function call(
  access: string,
  name: string,
  args: Record<string, unknown> = {}
) {
  const response = await fetch(resource, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "mcp-protocol-version": "2025-03-26",
      accept: "application/json, text/event-stream",
      authorization: `Bearer ${access}`,
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 2,
      method: "tools/call",
      params: { name, arguments: args },
    }),
  })
  assert.equal(response.status, 200)
  const envelope = await response.json()
  assert.ok(envelope.result?.structuredContent, JSON.stringify(envelope.error))
  return {
    ...envelope.result.structuredContent,
    challenge: envelope.result._meta?.["mcp/www_authenticate"],
  }
}

async function taskAssertions(
  first: Awaited<ReturnType<typeof fixture>>,
  read: string,
  create: string,
  other: string
) {
  const requestId = randomUUID()
  const draft = {
    requestId,
    title: "Comprar pilas",
    description: "Recargables",
  }
  const rejected = await call(read, "create_task", draft)
  assert.equal(rejected.status, "insufficient_scope")
  assert.match(rejected.challenge?.[0] ?? "", /tasks:create/)
  const empty = await call(read, "list_tasks")
  assert.equal(empty.status, "empty")
  assert.equal(empty.appUrl, `${baseUrl}/workspace`)
  const [created, retried] = await Promise.all([
    call(create, "create_task", draft),
    call(create, "create_task", draft),
  ])
  assert.equal(created.status, "created")
  assert.equal(created.appUrl, `${baseUrl}/workspace`)
  assert.equal(retried.status, "created")
  assert.deepEqual(created.task, retried.task)
  assert.equal(created.task.date, null)
  const otherRequest = await call(create, "create_task", {
    ...draft,
    requestId: randomUUID(),
  })
  assert.equal(otherRequest.status, "created")
  assert.notEqual(created.task.id, otherRequest.task.id)

  const preview = await call(read, "list_tasks", { limit: 1, title: "pilas" })
  assert.equal(preview.status, "partial")
  assert.equal(preview.appUrl, `${baseUrl}/workspace`)
  assert.equal(preview.tasks.length, 1)
  assert.equal("description" in preview.tasks[0], false)
  const more = await call(read, "list_tasks", {
    limit: 1,
    title: "pilas",
    cursor: preview.nextCursor,
  })
  assert.equal(more.status, "ok")
  assert.equal(more.tasks.length, 1)
  assert.notEqual(preview.tasks[0].id, more.tasks[0].id)
  const detail = await call(read, "get_task", { id: created.task.id })
  assert.equal(detail.task.description, "Recargables")
  assert.equal(detail.appUrl, `${baseUrl}/workspace`)
  assert.equal(
    (await call(other, "get_task", { id: created.task.id })).status,
    "not_found"
  )
  assert.equal((await call(other, "list_tasks")).status, "empty")

  const today = todayInTimeZone("UTC")
  const tomorrow = addCivilDays(today, 1)
  const seriesId = randomUUID()
  const series = await executeRemoteRecurringPlanOperation(first.user.id, {
    operationId: randomUUID(),
    protocolVersion: 1,
    baseRevision: 0,
    command: {
      type: "item.create",
      itemId: seriesId,
      input: {
        kind: "plan",
        variant: "task",
        title: "Probar repetición",
        description: "",
        status: "not_started",
        checklist: [],
        schedule: {
          mode: "all_day",
          startDate: today,
          endDateExclusive: tomorrow,
        },
        recurrence: {
          frequency: "daily",
          interval: 1,
          anchorDate: today,
          timeZone: "UTC",
          end: { type: "count", count: 2 },
        },
      },
    },
  })
  assert.equal(series.status, "applied")
  const appearances = await call(read, "list_tasks", {
    startDate: today,
    endDate: tomorrow,
  })
  assert.equal(appearances.status, "ok")
  assert.deepEqual(
    appearances.tasks.map(({ date }: { date: string }) => date),
    [today, tomorrow]
  )
  const occurrence = await call(read, "get_task", {
    id: appearances.tasks[1].id,
  })
  assert.equal(occurrence.task.date, tomorrow)

  const sync = new URL("/api/sync/changes", baseUrl)
  sync.searchParams.set("expectedUserId", first.user.id)
  const download = await fetch(sync, { headers: { cookie: first.cookie } })
  assert.equal(download.status, 200)
  const journal = await download.json()
  assert.ok(JSON.stringify(journal).includes(created.task.id))
}

try {
  const resourceDiscovery = await fetch(metadata)
  assert.equal(resourceDiscovery.status, 200)
  assert.deepEqual((await resourceDiscovery.json()).scopes_supported, [
    readScope,
    createScope,
    "offline_access",
  ])
  const serverDiscovery = await fetch(
    `${baseUrl}/.well-known/oauth-authorization-server/api/auth`
  )
  assert.equal(serverDiscovery.status, 200)
  assert.ok(
    (await serverDiscovery.json()).scopes_supported.includes(createScope)
  )
  const before = await initialize()
  assert.equal(before.status, 401)
  assert.match(before.headers.get("www-authenticate") ?? "", /tasks:read/)

  const first = await fixture(firstEmail)
  const second = await fixture(secondEmail)
  const read = `${readScope} offline_access`
  const create = `${readScope} ${createScope} offline_access`
  const firstRead = await authorize(first.cookie, create)
  assert.equal(firstRead.scope, read)
  const firstCreate = await authorize(first.cookie, create)
  assert.equal(firstCreate.scope, create)
  const secondRead = await authorize(second.cookie, read, read, "post")
  const introspection = await fetch(`${issuer}/oauth2/introspect`, {
    method: "POST",
    headers: { authorization: basic },
    body: new URLSearchParams({
      token: firstRead.access,
      token_type_hint: "access_token",
    }),
  })
  const introspected = await introspection.json()
  assert.equal(
    introspection.status,
    200,
    JSON.stringify({
      error: introspected.error,
      description: introspected.error_description,
    })
  )
  assert.equal(introspected.active, true)
  assert.equal(introspected.iss, issuer)
  assert.equal(introspected.sub, first.user.id)
  assert.ok([introspected.aud].flat().includes(resource))
  assert.ok(
    await getActiveMcpConnection(
      hashMcpToken(firstRead.access),
      first.user.id,
      client.id,
      resource
    )
  )
  const initialized = await initialize(firstRead.access)
  assert.equal(initialized.status, 200)
  assert.match(
    (await initialized.json()).result.instructions,
    /use appUrl exactly/
  )
  assert.equal((await initialize(firstCreate.access)).status, 200)
  assert.equal((await initialize(secondRead.access)).status, 200)

  await taskAssertions(
    first,
    firstRead.access,
    firstCreate.access,
    secondRead.access
  )

  const rotated = await token(
    new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: firstRead.refresh,
      resource,
    })
  )
  const connections = await listMcpConnections(
    first.user.id,
    client.id,
    resource
  )
  assert.equal(connections.length, 2)
  const readConnection = connections.find(
    ({ scopes }) => !scopes.includes(createScope)
  )
  assert.ok(readConnection)
  await revokeMcpConnection(
    second.user.id,
    client.id,
    resource,
    readConnection.id
  )
  assert.equal((await initialize(rotated.access)).status, 200)

  await revokeMcpConnection(
    first.user.id,
    client.id,
    resource,
    readConnection.id
  )
  assert.equal((await initialize(rotated.access)).status, 401)
  assert.equal((await initialize(firstCreate.access)).status, 200)
  assert.equal((await initialize(secondRead.access)).status, 200)
  const firstSession = await fetch(`${issuer}/get-session`, {
    headers: { cookie: first.cookie },
  })
  assert.equal((await firstSession.json()).user.id, first.user.id)

  await (await auth.$context).internalAdapter.updateUser(first.user.id, {
    emailVerified: false,
  })
  assert.equal((await initialize(firstCreate.access)).status, 403)
  console.log(
    "MCP discovery, OAuth, scope consent, token rotation, connection revocation and active account checks passed; task isolation, retry, recurring reads and the sync journal passed"
  )
} finally {
  await closeDatabaseConnection()
}
