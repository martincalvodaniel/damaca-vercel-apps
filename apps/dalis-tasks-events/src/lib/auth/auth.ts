import "server-only"

import { betterAuth } from "better-auth"
import {
  APIError,
  createAuthMiddleware,
  getSessionFromCtx,
} from "better-auth/api"
import { nextCookies } from "better-auth/next-js"
import { getAuthEnv, getChatGptClient } from "@/config/env"
import { isEmailAllowed, parseAllowedEmails } from "@/lib/auth/allowed-emails"
import { createTasksOAuthProvider } from "@/lib/auth/chatgpt-oauth"
import { createScope, getMcpUrls, readScope } from "@/lib/auth/mcp-config"
import { createAuthDatabaseAdapter } from "@/lib/db/auth-adapter"
import { AUTH_MODEL_NAMES } from "@/lib/db/auth-models"
import { listMcpConnections } from "@/lib/db/mcp-connections"

const authEnv = getAuthEnv()
const mcpClient = getChatGptClient()
const allowedEmails = parseAllowedEmails(authEnv.allowedEmails)

export const auth = betterAuth({
  baseURL: authEnv.baseUrl,
  secret: authEnv.secret,
  trustedOrigins: [authEnv.baseUrl],
  database: createAuthDatabaseAdapter(),
  user: {
    modelName: AUTH_MODEL_NAMES.user,
  },
  verification: {
    modelName: AUTH_MODEL_NAMES.verification,
  },
  socialProviders: {
    google: {
      clientId: authEnv.googleClientId,
      clientSecret: authEnv.googleClientSecret,
    },
  },
  session: {
    modelName: AUTH_MODEL_NAMES.session,
    cookieCache: {
      enabled: false,
    },
  },
  account: {
    modelName: AUTH_MODEL_NAMES.account,
    storeStateStrategy: "cookie",
    storeAccountCookie: false,
  },
  hooks: {
    before: createAuthMiddleware(async (context) => {
      if (
        !mcpClient ||
        !["/oauth2/authorize", "/oauth2/consent", "/oauth2/continue"].includes(
          context.path
        )
      )
        return

      if (context.path === "/oauth2/authorize" && context.query) {
        context.query.scope ??= `${readScope} offline_access`
      }

      const session = await getSessionFromCtx(context)
      if (
        session &&
        (!session.user.emailVerified ||
          !isEmailAllowed(session.user.email, allowedEmails))
      ) {
        throw new APIError("FORBIDDEN", {
          message: "Dalis access is required.",
        })
      }
      if (
        context.path !== "/oauth2/consent" ||
        !session ||
        !context.body?.accept
      )
        return

      const query = new URLSearchParams(context.body.oauth_query)
      const accepted = String(
        context.body.scope ?? query.get("scope") ?? ""
      ).split(/\s+/)
      if (!accepted.includes(createScope)) return

      const connections = await listMcpConnections(
        session.user.id,
        mcpClient.id,
        getMcpUrls().resource
      )
      if (!connections.some(({ scopes }) => scopes.includes(readScope))) {
        context.body.scope = accepted
          .filter((scope) => scope !== createScope)
          .join(" ")
      }
    }),
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          if (!isEmailAllowed(user.email, allowedEmails)) {
            return false
          }
        },
      },
    },
  },
  plugins: [...(mcpClient ? [createTasksOAuthProvider()] : []), nextCookies()],
})
