import { notFound, redirect } from "next/navigation"
import { getChatGptClient } from "@/config/env"
import { DisconnectChatGptButton } from "@/features/auth/components/disconnect-chatgpt-button"
import { createScope, getMcpUrls } from "@/lib/auth/mcp-config"
import { getAuthorizedSession } from "@/lib/auth/session"
import { listMcpConnections } from "@/lib/db/mcp-connections"

const dateFormat = new Intl.DateTimeFormat("es", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "UTC",
})

export default async function ConnectionsPage() {
  const client = getChatGptClient()
  if (!client) notFound()
  const session = await getAuthorizedSession()
  if (!session) redirect("/auth/signin?callbackUrl=%2Fauth%2Fconnections")

  const connections = await listMcpConnections(
    session.user.id,
    client.id,
    getMcpUrls().resource
  )
  return (
    <main className="mx-auto max-w-xl space-y-3 px-3 py-6 sm:px-6">
      <a
        href="/workspace?view=settings"
        className="inline-flex min-h-11 items-center text-sm underline"
      >
        Volver a Ajustes
      </a>
      <h1 className="text-xl font-semibold">Conexiones de ChatGPT</h1>
      {connections.length === 0 ? (
        <p className="text-sm">No hay conexiones activas.</p>
      ) : (
        <ul className="divide-y divide-zinc-200 rounded-xl border border-zinc-200 dark:divide-zinc-800 dark:border-zinc-800">
          {connections.map((connection) => (
            <li
              key={connection.id}
              className="flex flex-wrap items-center justify-between gap-2 p-3"
            >
              <div>
                <p className="font-medium">
                  {connection.scopes.includes(createScope)
                    ? "Lectura y creación"
                    : "Solo lectura"}
                </p>
                <time
                  dateTime={connection.createdAt.toISOString()}
                  className="text-sm text-zinc-600 dark:text-zinc-400"
                >
                  {dateFormat.format(connection.createdAt)} UTC
                </time>
              </div>
              <DisconnectChatGptButton connectionId={connection.id} />
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
