"use server"

import { getChatGptClient } from "@/config/env"
import { createScope, getMcpUrls } from "@/lib/auth/mcp-config"
import { getAuthorizedSession } from "@/lib/auth/session"
import {
  listMcpConnections,
  revokeMcpConnection,
} from "@/lib/db/mcp-connections"
import {
  disconnectChatGptSchema,
  mcpConnectionsAccountSchema,
} from "@/schemas/mcp-auth"

async function getConnectionsContext(expectedUserId: string) {
  const session = await getAuthorizedSession()
  const client = getChatGptClient()
  if (!session || session.user.id !== expectedUserId || !client) {
    throw new Error("ChatGPT connections are unavailable for this account")
  }
  return {
    userId: session.user.id,
    clientId: client.id,
    resource: getMcpUrls().resource,
  }
}

export async function readChatGptConnections(expectedUserId: string) {
  const { userId, clientId, resource } = await getConnectionsContext(
    mcpConnectionsAccountSchema.parse(expectedUserId)
  )
  const connections = await listMcpConnections(userId, clientId, resource)
  return connections.map(({ id, createdAt, scopes }) => ({
    id,
    createdAt: createdAt.toISOString(),
    canCreate: scopes.includes(createScope),
  }))
}

export async function disconnectChatGpt(input: unknown) {
  const { userId: expectedUserId, connectionId } =
    disconnectChatGptSchema.parse(input)
  const { userId, clientId, resource } =
    await getConnectionsContext(expectedUserId)
  await revokeMcpConnection(userId, clientId, resource, connectionId)
}
