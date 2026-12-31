import "server-only"

import { getAuthBaseUrl } from "@/config/env"

export const createScope = "tasks:create"
export const readScope = "tasks:read"
export const authPath = "/api/auth"
export const mcpPath = "/api/integrations/mcp"

export function getMcpUrls() {
  const base = new URL(getAuthBaseUrl()).origin
  return {
    issuer: `${base}${authPath}`,
    resource: `${base}${mcpPath}`,
    workspace: new URL("/workspace", base).href,
    metadata: `${base}/.well-known/oauth-protected-resource${mcpPath}`,
  }
}
