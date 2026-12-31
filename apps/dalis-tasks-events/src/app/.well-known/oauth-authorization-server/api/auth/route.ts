import { oauthProviderAuthServerMetadata } from "@better-auth/oauth-provider"
import { getChatGptClient } from "@/config/env"
import { auth } from "@/lib/auth/auth"

export async function GET(request: Request) {
  if (!getChatGptClient()) return new Response(null, { status: 404 })
  return oauthProviderAuthServerMetadata(auth)(request)
}
