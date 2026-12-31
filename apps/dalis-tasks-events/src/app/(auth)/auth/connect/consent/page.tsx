import { verifyOAuthQueryParams } from "@better-auth/oauth-provider"
import { notFound } from "next/navigation"
import { getAuthEnv, getChatGptClient } from "@/config/env"
import { ChatGptConnectCard } from "@/features/auth/components/chatgpt-connect-card"
import { createScope, getMcpUrls, readScope } from "@/lib/auth/mcp-config"
import { getAuthorizedSession } from "@/lib/auth/session"
import { listMcpConnections } from "@/lib/db/mcp-connections"

export default async function ChatGptConsentPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const client = getChatGptClient()
  if (!client) notFound()

  const [params, session] = await Promise.all([
    searchParams,
    getAuthorizedSession(),
  ])
  const query = new URLSearchParams()
  for (const [name, values] of Object.entries(params)) {
    if (typeof values === "string") query.append(name, values)
    else for (const value of values ?? []) query.append(name, value)
  }
  const scopes = query.get("scope")?.split(" ") ?? []
  if (
    !session ||
    !scopes.includes(readScope) ||
    query.get("client_id") !== client.id ||
    !(await verifyOAuthQueryParams(query.toString(), getAuthEnv().secret))
  ) {
    return (
      <main className="mx-auto max-w-md space-y-2 p-4">
        <h1 className="text-xl font-semibold">Conexión no disponible</h1>
        <p>
          Vuelve a iniciar la conexión desde ChatGPT con tu cuenta de Dalis.
        </p>
      </main>
    )
  }

  const availableScopes =
    scopes.includes(createScope) &&
    !(
      await listMcpConnections(
        session.user.id,
        client.id,
        getMcpUrls().resource
      )
    ).some((connection) => connection.scopes.includes(readScope))
      ? scopes.filter((scope) => scope !== createScope)
      : scopes

  return (
    <ChatGptConnectCard
      step="consent"
      email={session.user.email}
      requestedScopes={availableScopes}
      createScope={createScope}
    />
  )
}
