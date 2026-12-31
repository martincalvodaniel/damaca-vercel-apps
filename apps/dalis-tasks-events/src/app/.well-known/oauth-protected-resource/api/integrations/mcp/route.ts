import { getChatGptClient } from "@/config/env"
import { createScope, getMcpUrls, readScope } from "@/lib/auth/mcp-config"

export function GET() {
  if (!getChatGptClient()) return new Response(null, { status: 404 })
  const { issuer, resource } = getMcpUrls()
  return Response.json({
    resource,
    authorization_servers: [issuer],
    scopes_supported: [readScope, createScope, "offline_access"],
    bearer_methods_supported: ["header"],
  })
}
