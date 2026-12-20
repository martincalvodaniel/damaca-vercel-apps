"use server"

import { revalidatePath } from "next/cache"
import { getChatGptClient } from "@/config/env"
import { getMcpUrls } from "@/lib/auth/mcp-config"
import { getAuthorizedSession } from "@/lib/auth/session"
import { revokeMcpConnection } from "@/lib/db/mcp-connections"
import { mcpConnectionIdSchema } from "@/schemas/mcp-auth"

export async function disconnectChatGpt(form: FormData) {
  const connection = mcpConnectionIdSchema.safeParse(form.get("connection"))
  const session = await getAuthorizedSession()
  const client = getChatGptClient()
  if (!connection.success || !session || !client) return

  await revokeMcpConnection(
    session.user.id,
    client.id,
    getMcpUrls().resource,
    connection.data
  )
  revalidatePath("/auth/connections")
}
