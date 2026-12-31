import { z } from "zod"

export const accessTokenClaimsSchema = z.object({
  active: z.literal(true),
  iss: z.string(),
  aud: z.union([z.string(), z.array(z.string())]),
  client_id: z.string(),
  sub: z.string().min(1),
  exp: z.number(),
  scope: z.string(),
  cnf: z.undefined().optional(),
})

export const mcpConnectionIdSchema = z.string().regex(/^[A-Za-z0-9_-]{43}$/)

export const mcpConnectionsAccountSchema = z.string().min(1)

export const disconnectChatGptSchema = z.object({
  userId: mcpConnectionsAccountSchema,
  connectionId: mcpConnectionIdSchema,
})
