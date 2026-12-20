import "server-only"

import { createHash } from "node:crypto"
import { oauthProvider } from "@better-auth/oauth-provider"
import { symmetricEncrypt } from "better-auth/crypto"
import { getChatGptClient } from "@/config/env"
import {
  authPath,
  createScope,
  getMcpUrls,
  readScope,
} from "@/lib/auth/mcp-config"

export function hashMcpToken(value: string) {
  return createHash("sha256").update(value).digest("base64url")
}

export function createTasksOAuthProvider() {
  const { resource } = getMcpUrls()
  let encryptedSecret: Promise<string> | undefined
  const scopes = [createScope, readScope, "offline_access"]
  return oauthProvider({
    loginPage: "/auth/connect/sign-in",
    consentPage: "/auth/connect/consent",
    scopes,
    advertisedMetadata: { scopes_supported: [readScope, "offline_access"] },
    // The resolver admits one client and this provider has one resource.
    enforcePerClientResources: false,
    resources: getChatGptClient()
      ? [
          {
            identifier: resource,
            allowedScopes: scopes,
          },
        ]
      : [],
    // Opaque tokens retain their authorization code family on refresh.
    disableJwtPlugin: true,
    storeTokens: { hash: hashMcpToken },
    grantTypes: ["authorization_code", "refresh_token"],
    accessTokenExpiresIn: 300,
    codeExpiresIn: 60,
    allowDynamicClientRegistration: false,
    allowUnauthenticatedClientRegistration: false,
    clientPrivileges: () => false,
    extensions: [
      {
        clientDiscovery: {
          id: "dalis-tasks-chatgpt",
          matches: () => true,
          resolve: async (context, id) => {
            const client = getChatGptClient()
            if (!client || id !== client.id) return null
            encryptedSecret ??= symmetricEncrypt({
              key: context.context.secretConfig,
              data: client.secret,
            })
            const request = context.request
            const usesFormCredentials =
              request?.method === "POST" &&
              new URL(request.url).pathname === `${authPath}/oauth2/token` &&
              !request.headers.has("authorization")
            return {
              clientDiscoveryId: "dalis-tasks-chatgpt",
              clientId: client.id,
              clientSecret: await encryptedSecret,
              redirectUris: [client.redirectUri],
              scopes,
              grantTypes: ["authorization_code", "refresh_token"],
              responseTypes: ["code"],
              applicationType: "web",
              tokenEndpointAuthMethod: usesFormCredentials
                ? "client_secret_post"
                : "client_secret_basic",
              requirePKCE: true,
              skipConsent: false,
              enableEndSession: false,
            }
          },
        },
      },
    ],
  })
}
