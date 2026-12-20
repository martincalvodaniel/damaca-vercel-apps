import "server-only"

import { ObjectId } from "mongodb"
import { COLLECTION_NAMES, getCollection } from "@/lib/db/collections"

interface ConnectionToken {
  token: string
  authorizationCodeId?: string
  userId: string | ObjectId
  clientId: string
  resources?: string[]
  scopes: string[]
  createdAt: Date
  expiresAt: Date
  revoked?: Date | null
}

interface RevokedConnection {
  _id: string
  revokedAt: Date
}

function oauthUserIds(userId: string) {
  // Better Auth uses BSON IDs for supported references and preserves custom string IDs.
  return ObjectId.isValid(userId) ? [userId, new ObjectId(userId)] : [userId]
}

function revokedConnections() {
  return getCollection<RevokedConnection>(
    COLLECTION_NAMES.revokedMcpConnections
  )
}

export async function getActiveMcpConnection(
  tokenHash: string,
  userId: string,
  clientId: string,
  resource: string
) {
  const tokens = await getCollection<ConnectionToken>(
    COLLECTION_NAMES.oauthAccessToken
  )
  const token = await tokens.findOne(
    {
      token: tokenHash,
      userId: { $in: oauthUserIds(userId) },
      clientId,
      resources: resource,
      expiresAt: { $gt: new Date() },
      revoked: null,
    },
    { projection: { authorizationCodeId: 1 } }
  )
  const connectionId = token?.authorizationCodeId
  if (!connectionId) return null

  const revoked = await (await revokedConnections()).findOne(
    { _id: connectionId },
    { projection: { _id: 1 } }
  )
  return revoked ? null : connectionId
}

async function findConnectionTokens(
  userId: string,
  clientId: string,
  resource: string
) {
  const [access, refresh] = await Promise.all([
    getCollection<ConnectionToken>(COLLECTION_NAMES.oauthAccessToken),
    getCollection<ConnectionToken>(COLLECTION_NAMES.oauthRefreshToken),
  ])
  const query = {
    userId: { $in: oauthUserIds(userId) },
    clientId,
    resources: resource,
    expiresAt: { $gt: new Date() },
    revoked: null,
  }
  const projection = { authorizationCodeId: 1, createdAt: 1, scopes: 1 }
  const [accessTokens, refreshTokens] = await Promise.all([
    access.find(query, { projection }).toArray(),
    refresh.find(query, { projection }).toArray(),
  ])
  return [...accessTokens, ...refreshTokens]
}

export async function listMcpConnections(
  userId: string,
  clientId: string,
  resource: string
) {
  const tokens = await findConnectionTokens(userId, clientId, resource)
  const connections = new Map<
    string,
    { id: string; createdAt: Date; scopes: string[] }
  >()
  for (const token of tokens) {
    if (!token.authorizationCodeId) continue
    const id = token.authorizationCodeId
    const existing = connections.get(id)
    if (!existing || token.createdAt < existing.createdAt) {
      connections.set(id, {
        id,
        createdAt: token.createdAt,
        scopes: token.scopes,
      })
    }
  }

  if (connections.size === 0) return []
  const revoked = await (await revokedConnections())
    .find({ _id: { $in: [...connections.keys()] } }, { projection: { _id: 1 } })
    .toArray()
  for (const { _id } of revoked) connections.delete(_id)

  return [...connections.values()].sort(
    (first, second) =>
      second.createdAt.getTime() - first.createdAt.getTime() ||
      first.id.localeCompare(second.id)
  )
}

export async function revokeMcpConnection(
  userId: string,
  clientId: string,
  resource: string,
  connectionId: string
) {
  const [access, refresh] = await Promise.all([
    getCollection<ConnectionToken>(COLLECTION_NAMES.oauthAccessToken),
    getCollection<ConnectionToken>(COLLECTION_NAMES.oauthRefreshToken),
  ])
  const owned = {
    userId: { $in: oauthUserIds(userId) },
    clientId,
    resources: resource,
    authorizationCodeId: connectionId,
  }
  const projection = { _id: 1 }
  const token =
    (await access.findOne(owned, { projection })) ??
    (await refresh.findOne(owned, { projection }))
  if (!token) return
  await (await revokedConnections()).updateOne(
    { _id: connectionId },
    { $setOnInsert: { revokedAt: new Date() } },
    { upsert: true }
  )
}
