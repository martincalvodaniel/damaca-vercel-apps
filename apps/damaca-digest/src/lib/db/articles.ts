import "server-only"

import { type ClientSession, type Filter, ObjectId, type Sort } from "mongodb"
import type { z } from "zod"
import { normalizeSourceLinks } from "@/features/articles/mentioned-links"
import {
  isYoutubeShortUrl,
  normalizeArticleUrl,
} from "@/features/articles/normalize-url"
import { withTopicTransaction } from "@/lib/db/client"
import { COLLECTION_NAMES, getCollection } from "@/lib/db/collections"
import {
  articleTopicLabels,
  findTopicReferences,
  registerTopics,
  type TopicMatches,
} from "@/lib/db/topics"
import type {
  ArticleCapture,
  ArticleEdit,
  readingStatus,
} from "@/schemas/article"
import type { LibraryQuery, McpLibraryQuery } from "@/schemas/library"

type ArticleDetails = Omit<
  ArticleCapture,
  | "url"
  | "canonicalUrl"
  | "publishedAt"
  | "topics"
  | "restoreTopics"
  | "fetchDiagnostics"
> & {
  publishedAt?: Date
  suggestedCanonicalUrl?: string
  proposedTopics?: string[]
  topicIds?: ObjectId[]
  sourceDomain: string
}

type ArticleDocument = ArticleDetails & {
  ownerId: string
  url: string
  canonicalUrl: string
  capturedAt: Date
  updatedAt: Date
  provenance: {
    method: "chatgpt"
    processedAt: Date
    fetchDiagnostics?: ArticleCapture["fetchDiagnostics"]
  }
  readingStatus: z.infer<typeof readingStatus>
  favorite: boolean
  personalNotes?: string
  editedFields?: (keyof ArticleDetails)[]
  revision: number
}

export type Article = Omit<ArticleDocument, "ownerId" | "topicIds"> & {
  id: string
  topicIds: string[]
}

function serialize({
  _id,
  ownerId: _,
  topicIds,
  ...article
}: ArticleDocument & { _id: ObjectId }): Article {
  return {
    ...article,
    id: _id.toHexString(),
    topicIds: (topicIds ?? []).map((id) => id.toHexString()),
  }
}

const accessRank = { unavailable: 0, partial: 1, full: 2 }

async function articles() {
  return getCollection<ArticleDocument>(COLLECTION_NAMES.articles)
}

async function findCapture(
  collection: Awaited<ReturnType<typeof articles>>,
  identity: Pick<ArticleDocument, "ownerId" | "canonicalUrl">,
  session?: ClientSession
) {
  const existing = await collection.findOne(identity, { session })
  const url = new URL(identity.canonicalUrl)
  if (existing || !isYoutubeShortUrl(url)) return existing

  // Older Shorts used the same URL prefix but retained sharing parameters.
  url.search = ""
  url.hash = ""
  const prefix = escapeRegex(url.href)
  const candidates = collection
    .find(
      { ownerId: identity.ownerId, canonicalUrl: new RegExp(`^${prefix}\\?`) },
      { session }
    )
    .sort({ canonicalUrl: 1 })
  for await (const candidate of candidates) {
    if (normalizeArticleUrl(candidate.canonicalUrl) === identity.canonicalUrl)
      return candidate
  }
  return null
}

export async function saveArticle(ownerId: string, input: ArticleCapture) {
  return withTopicTransaction((session) =>
    persistArticle(ownerId, input, session)
  )
}

async function persistArticle(
  ownerId: string,
  input: ArticleCapture,
  session: ClientSession
) {
  const {
    url,
    canonicalUrl: suggested,
    publishedAt,
    topics,
    restoreTopics,
    fetchDiagnostics,
    relatedLinks,
    ...content
  } = input
  const canonicalUrl = normalizeArticleUrl(url)
  const collection = await articles()
  const now = new Date()
  const provenance = {
    method: "chatgpt" as const,
    processedAt: now,
    ...(fetchDiagnostics && { fetchDiagnostics }),
  }
  const details: ArticleDetails = {
    ...content,
    ...(suggested && normalizeArticleUrl(suggested) !== canonicalUrl
      ? { suggestedCanonicalUrl: suggested }
      : {}),
    ...(publishedAt ? { publishedAt: new Date(publishedAt) } : {}),
    sourceDomain: new URL(url).hostname,
  }
  const identity = { ownerId, canonicalUrl }
  const existing = await findCapture(collection, identity, session)
  const existingTopics = existing
    ? await articleTopicLabels(
        ownerId,
        existing.topicIds?.map((id) => id.toHexString()) ?? [],
        existing.proposedTopics ?? [],
        session
      )
    : []
  if (
    existing &&
    !existingTopics.length &&
    existing.editedFields?.includes("topicIds") &&
    !restoreTopics
  ) {
    return {
      articleId: existing._id.toHexString(),
      status: "topics_cleared" as const,
      canonicalUrl,
    }
  }

  const registered = existingTopics.length
    ? []
    : await registerTopics(ownerId, topics, session)
  const topicReport = existingTopics.length
    ? existingTopics.map((label) => ({ label, status: "preserved" as const }))
    : registered.map(({ label, status }) => ({ label, status }))
  if (!topicReport.length) throw new Error("Article capture requires a topic")
  const topicIds = registered.map(({ id }) => id)

  if (!existing) {
    const result = await collection.insertOne(
      {
        ...identity,
        ...details,
        topicIds,
        ...(relatedLinks && {
          relatedLinks: [
            ...normalizeSourceLinks(
              relatedLinks,
              url,
              ...(suggested ? [suggested] : [])
            ),
            ...relatedLinks.filter((link) => link.origin === "ai_suggested"),
          ],
        }),
        url,
        capturedAt: now,
        updatedAt: now,
        provenance,
        readingStatus: "unread",
        favorite: false,
        revision: 0,
      },
      { session }
    )
    return {
      articleId: result.insertedId.toHexString(),
      status: "created" as const,
      canonicalUrl,
      topics: topicReport,
    }
  }

  const enrich =
    accessRank[input.accessStatus] > accessRank[existing.accessStatus]
  const assignTopics = topicIds.length > 0
  const updated = enrich || assignTopics
  if (updated || existing.canonicalUrl !== canonicalUrl) {
    const enrichment = enrich
      ? Object.fromEntries(
          Object.entries(details).filter(
            ([key]) => !existing.editedFields?.some((field) => field === key)
          )
        )
      : {}
    const clearAccessNote =
      enrich &&
      input.accessStatus === "full" &&
      !input.accessNotes &&
      !existing.editedFields?.includes("accessNotes")
    const result = await collection.updateOne(
      { ownerId, _id: existing._id, revision: existing.revision },
      {
        $set: {
          canonicalUrl,
          ...(updated && { updatedAt: now }),
          ...(enrich && { ...enrichment, provenance }),
          ...(assignTopics && { topicIds }),
        },
        $unset: {
          ...(clearAccessNote && { accessNotes: "" }),
          ...(assignTopics && { proposedTopics: "" }),
        },
        $inc: { revision: 1 },
      },
      { session }
    )
    if (!result.matchedCount) throw new Error("Article changed during capture")
  }
  return {
    articleId: existing._id.toHexString(),
    status: updated ? ("updated" as const) : ("already_exists" as const),
    canonicalUrl,
    topics: topicReport,
  }
}

export async function findArticle(ownerId: string, id: string) {
  const document = await (await articles()).findOne({
    ownerId,
    _id: new ObjectId(id),
  })
  return document ? serialize(document) : null
}

export async function findArticleByUrl(ownerId: string, url: string) {
  const canonicalUrl = normalizeArticleUrl(url)
  const document = await findCapture(await articles(), {
    ownerId,
    canonicalUrl,
  })
  return document ? serialize({ ...document, canonicalUrl }) : null
}

export async function editArticle(
  ownerId: string,
  id: string,
  revision: number,
  input: ArticleEdit
) {
  return input.topics
    ? withTopicTransaction((session) =>
        persistArticleEdit(ownerId, id, revision, input, session)
      )
    : persistArticleEdit(ownerId, id, revision, input)
}

async function persistArticleEdit(
  ownerId: string,
  id: string,
  revision: number,
  input: ArticleEdit,
  session?: ClientSession
) {
  const collection = await articles()
  const identity = { ownerId, _id: new ObjectId(id), revision }
  const existing = await collection.findOne(identity, { session })
  if (!existing) return false

  const {
    favorite,
    readingStatus,
    personalNotes,
    publishedAt,
    topics,
    ...metadata
  } = input
  const set: Partial<ArticleDocument> = {
    favorite,
    readingStatus,
    updatedAt: new Date(),
  }
  const unset: Partial<Record<keyof ArticleDocument, "">> = {}
  if (personalNotes) set.personalNotes = personalNotes
  else unset.personalNotes = ""

  const values = {
    ...metadata,
    publishedAt:
      publishedAt === existing.publishedAt?.toISOString().slice(0, 10)
        ? existing.publishedAt
        : publishedAt
          ? new Date(`${publishedAt}T00:00:00.000Z`)
          : undefined,
  }
  const edited: (keyof ArticleDetails)[] = []
  for (const field of Object.keys(values) as (keyof typeof values)[]) {
    const value = values[field]
    const normalized =
      value && (!Array.isArray(value) || value.length) ? value : undefined
    if (JSON.stringify(existing[field]) === JSON.stringify(normalized)) continue
    edited.push(field)
    if (normalized === undefined) unset[field] = ""
    else Object.assign(set, { [field]: normalized })
  }
  if (topics && session) {
    const previousLabels = await articleTopicLabels(
      ownerId,
      existing.topicIds?.map((id) => id.toHexString()) ?? [],
      existing.proposedTopics ?? [],
      session
    )
    if (JSON.stringify(topics) !== JSON.stringify(previousLabels)) {
      set.topicIds = (await registerTopics(ownerId, topics, session)).map(
        ({ id }) => id
      )
      unset.proposedTopics = ""
      edited.push("topicIds")
    }
  }
  const result = await collection.updateOne(
    identity,
    {
      $set: set,
      $unset: unset,
      $inc: { revision: 1 },
      ...(edited.length && { $addToSet: { editedFields: { $each: edited } } }),
    },
    { session }
  )
  return result.matchedCount === 1
}

export async function updateArticleReading(
  ownerId: string,
  id: string,
  revision: number,
  change: { favorite: boolean } | { readingStatus: Article["readingStatus"] }
) {
  const result = await (await articles()).updateOne(
    { ownerId, _id: new ObjectId(id), revision },
    { $set: { ...change, updatedAt: new Date() }, $inc: { revision: 1 } }
  )
  return result.matchedCount === 1
}

export async function deleteArticle(
  ownerId: string,
  id: string,
  revision: number
) {
  const result = await (await articles()).deleteOne({
    ownerId,
    _id: new ObjectId(id),
    revision,
  })
  return result.deletedCount === 1
}

const librarySorts = {
  capture: { capturedAt: -1, _id: -1 },
  publication: { publishedAt: -1, _id: -1 },
  title: { title: 1, _id: 1 },
  relevance: { score: { $meta: "textScore" }, _id: -1 },
} as const satisfies Record<LibraryQuery["sort"], Sort>

function escapeRegex(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

function exactText(text: string) {
  return new RegExp(`^${escapeRegex(text)}$`, "i")
}

function dateRange(from?: string, to?: string) {
  const exclusiveEnd = to && new Date(`${to}T00:00:00.000Z`)
  if (exclusiveEnd) exclusiveEnd.setUTCDate(exclusiveEnd.getUTCDate() + 1)
  return {
    ...(from && { $gte: new Date(`${from}T00:00:00.000Z`) }),
    ...(exclusiveEnd && { $lt: exclusiveEnd }),
  }
}

function topicFilters({
  ids,
  legacyLabels,
}: TopicMatches): Filter<ArticleDocument>[] {
  return [
    { topicIds: { $in: ids } },
    { "topicIds.0": { $exists: false }, proposedTopics: { $in: legacyLabels } },
  ]
}

export type RelatedArticle = { id: string; title: string; source: string }

export async function listRelatedArticles(
  ownerId: string,
  id: string,
  matches: TopicMatches
): Promise<RelatedArticle[]> {
  if (!matches.ids.length && !matches.legacyLabels.length) return []
  const documents = await (await articles())
    .find({
      ownerId,
      _id: { $ne: new ObjectId(id) },
      $or: topicFilters(matches),
    })
    .project<{
      _id: ObjectId
      title?: string
      source?: string
      sourceDomain: string
    }>({ title: 1, source: 1, sourceDomain: 1 })
    .sort(librarySorts.capture)
    .limit(3)
    .toArray()
  return documents.map((article) => ({
    id: article._id.toHexString(),
    title: article.title ?? article.sourceDomain,
    source: article.source ?? article.sourceDomain,
  }))
}

export async function* iterateLibraryArticles(ownerId: string) {
  const cursor = (await articles()).find({ ownerId }).sort(librarySorts.capture)
  try {
    for await (const document of cursor) yield serialize(document)
  } finally {
    await cursor.close()
  }
}

export async function listArticles(
  ownerId: string,
  query: LibraryQuery | McpLibraryQuery
) {
  const filter: Filter<ArticleDocument> = { ownerId }
  if (query.q) filter.$text = { $search: query.q }
  if (query.author) filter.authors = exactText(query.author)
  if (query.source) {
    const source = exactText(query.source)
    filter.$or = [{ source }, { sourceDomain: source }]
  }
  if (query.topic)
    filter.$and = [
      { $or: topicFilters(await findTopicReferences(ownerId, query.topic)) },
    ]
  if (query.language)
    filter.language = { $in: [query.language].flat().map(exactText) }
  if (query.type) filter.contentType = { $in: [query.type].flat() }
  if (query.access) filter.accessStatus = { $in: [query.access].flat() }
  if (query.reading) filter.readingStatus = { $in: [query.reading].flat() }
  if (query.favorite) filter.favorite = true
  if (query.capturedFrom || query.capturedTo)
    filter.capturedAt = dateRange(query.capturedFrom, query.capturedTo)
  if (query.publishedFrom || query.publishedTo)
    filter.publishedAt = dateRange(query.publishedFrom, query.publishedTo)

  const sort = query.sort === "relevance" && !query.q ? "capture" : query.sort
  const pageSize = 20
  const documents = await (await articles())
    .find(filter)
    .sort(librarySorts[sort])
    .skip((query.page - 1) * pageSize)
    .limit(pageSize + 1)
    .toArray()
  return {
    items: documents.slice(0, pageSize).map(serialize),
    hasNext: documents.length > pageSize && query.page < 99_999,
  }
}

export async function listArticleLanguages(ownerId: string) {
  const languages = await (await articles()).distinct("language", { ownerId })
  return languages
    .filter(
      (language): language is string =>
        typeof language === "string" &&
        language.trim().length > 0 &&
        language.length <= 35
    )
    .sort((a, b) => a.localeCompare(b))
}
