import { toNextJsHandler } from "better-auth/next-js"
import { auth } from "@/lib/auth/auth"
import { authPath } from "@/lib/auth/mcp-config"

const handler = toNextJsHandler(auth)
export const GET = handler.GET

const tokenErrors = new Set([
  "invalid_client",
  "invalid_grant",
  "invalid_request",
  "invalid_scope",
  "invalid_target",
  "unsupported_grant_type",
])
const tokenReasons = new Map([
  ["invalid code", "authorization_code_invalid"],
  ["redirect_uri is required", "redirect_uri_missing"],
  ["redirect_uri mismatch", "redirect_uri_mismatch"],
  ["requested resource not authorized", "resource_not_authorized"],
  ["PKCE is required for this client", "pkce_required"],
  [
    "code_verifier required because PKCE was used in authorization",
    "code_verifier_missing",
  ],
  ["code verification failed", "code_verifier_mismatch"],
  ["session no longer exists", "session_missing"],
])

export async function POST(request: Request) {
  const response = await handler.POST(request)
  if (
    response.status < 400 ||
    new URL(request.url).pathname !== `${authPath}/oauth2/token`
  ) {
    return response
  }

  // Record only known protocol error codes and fixed categories.
  const body: unknown = await response
    .clone()
    .json()
    .catch(() => null)
  const error =
    body &&
    typeof body === "object" &&
    "error" in body &&
    typeof body.error === "string" &&
    tokenErrors.has(body.error)
      ? body.error
      : "other"
  const reason =
    body &&
    typeof body === "object" &&
    "error_description" in body &&
    typeof body.error_description === "string"
      ? (tokenReasons.get(body.error_description) ?? "other")
      : "other"
  console.warn("Tasks OAuth token exchange rejected", {
    status: response.status,
    error,
    reason,
  })
  return response
}
