import "server-only"

import { getAuthEnv, getChatGptClient } from "@/config/env"
import { isEmailAllowed, parseAllowedEmails } from "@/lib/auth/allowed-emails"
import { auth } from "@/lib/auth/auth"
import { hashMcpToken } from "@/lib/auth/chatgpt-oauth"
import { createScope, getMcpUrls, readScope } from "@/lib/auth/mcp-config"
import { getActiveMcpConnection } from "@/lib/db/mcp-connections"
import { accessTokenClaimsSchema } from "@/schemas/mcp-auth"

const allowedEmails = parseAllowedEmails(getAuthEnv().allowedEmails)

export async function getMcpOwner(request: Request) {
  const client = getChatGptClient()
  if (!client) return { status: 404 } as const

  const { issuer, resource } = getMcpUrls()
  const origin = request.headers.get("origin")
  if (
    origin &&
    origin !== "https://chatgpt.com" &&
    origin !== new URL(resource).origin
  ) {
    return { status: 403 } as const
  }

  const token = request.headers
    .get("authorization")
    ?.match(/^Bearer ([A-Za-z0-9._~-]{1,2048})$/i)?.[1]
  if (!token) return { status: 401 } as const

  const basic = Buffer.from(
    `${encodeURIComponent(client.id)}:${encodeURIComponent(client.secret)}`
  ).toString("base64")
  const introspection = await auth.handler(
    new Request(`${issuer}/oauth2/introspect`, {
      method: "POST",
      headers: { authorization: `Basic ${basic}` },
      body: new URLSearchParams({ token, token_type_hint: "access_token" }),
    })
  )
  if (introspection.status === 400 || introspection.status === 401) {
    return { status: 401 } as const
  }
  if (!introspection.ok) throw new Error("OAuth introspection failed")
  const claims = accessTokenClaimsSchema.safeParse(await introspection.json())
  if (!claims.success) return { status: 401 } as const

  const { sub, iss, aud, client_id: clientId, exp, scope } = claims.data
  const audience = Array.isArray(aud) ? aud : [aud]
  if (
    iss !== issuer ||
    !audience.includes(resource) ||
    clientId !== client.id ||
    exp <= Date.now() / 1000
  ) {
    return { status: 401 } as const
  }

  const scopes = scope.split(/\s+/)
  if (!scopes.includes(readScope)) return { status: 401 } as const

  const user = await (await auth.$context).internalAdapter.findUserById(sub)
  if (!user?.emailVerified || !isEmailAllowed(user.email, allowedEmails)) {
    return { status: 403 } as const
  }

  const connectionId = await getActiveMcpConnection(
    hashMcpToken(token),
    sub,
    client.id,
    resource
  )
  if (!connectionId) return { status: 401 } as const
  return {
    status: 200,
    ownerId: user.id,
    canCreate: scopes.includes(createScope),
  } as const
}
