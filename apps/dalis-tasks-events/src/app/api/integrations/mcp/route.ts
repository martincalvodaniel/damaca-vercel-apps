import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js"
import {
  registerTaskTools,
  taskLinkInstructions,
} from "@/features/mcp/task-tools"
import { getMcpUrls, readScope } from "@/lib/auth/mcp-config"
import { getMcpOwner } from "@/lib/auth/mcp-owner"

export const runtime = "nodejs"

export async function POST(request: Request) {
  const headers = new Headers({ "Cache-Control": "no-store" })
  try {
    const owner = await getMcpOwner(request)
    if (owner.status !== 200) {
      if (owner.status === 401) {
        headers.set(
          "WWW-Authenticate",
          `Bearer resource_metadata="${getMcpUrls().metadata}", scope="${readScope} offline_access"`
        )
      }
      return new Response(null, { status: owner.status, headers })
    }

    const server = new McpServer(
      { name: "dalis-tasks-events", version: "0.1.0" },
      { capabilities: { tools: {} }, instructions: taskLinkInstructions }
    )
    registerTaskTools(server, owner.ownerId, owner.canCreate)
    const transport = new WebStandardStreamableHTTPServerTransport({
      enableJsonResponse: true,
      maxRequestBodySize: 131_072,
    })
    await server.connect(transport)
    try {
      const response = await transport.handleRequest(request)
      response.headers.set("Cache-Control", "no-store")
      return response
    } finally {
      await server.close()
    }
  } catch (error) {
    console.error(
      "Tasks MCP request failed",
      error instanceof Error ? error.name : "Unknown error"
    )
    return new Response(null, { status: 503, headers })
  }
}

export function GET() {
  return new Response(null, { status: 405, headers: { Allow: "POST" } })
}

export { GET as DELETE }
