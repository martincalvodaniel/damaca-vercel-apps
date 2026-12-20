import { expect, test as it } from "bun:test"
import { Client } from "@modelcontextprotocol/sdk/client/index.js"
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js"
import { createArticleServer } from "@/features/articles/mcp-server"
import { normalizeArticleUrl } from "@/features/articles/normalize-url"
import { captureArticle } from "@/schemas/article"

it("strips only known tracking parameters and preserves functional encoding and fragments", () => {
  expect(
    normalizeArticleUrl(
      "https://example.com/?q=a%20b&UTM_Source=a&q=c&fbclid=foo#section"
    )
  ).toBe("https://example.com/?q=a%20b&q=c#section")
})

it("treats the bare utm parameter as tracking", () => {
  expect(
    normalizeArticleUrl("https://proton.me/blog/ai-manifesto?utm=fake")
  ).toBe("https://proton.me/blog/ai-manifesto")
})

it("removes sharing parameters only from recognized YouTube Shorts", () => {
  const path = "/shorts/FcZpHKOXvWQ"
  for (const host of ["youtube.com", "www.youtube.com", "m.youtube.com"]) {
    const url = `https://${host}${path}`
    expect(normalizeArticleUrl(`${url}?%69s=one&si=two&si=three`)).toBe(url)
    expect(normalizeArticleUrl(`${url}?si=test&q=a%20b#chapter`)).toBe(
      `${url}?q=a%20b#chapter`
    )
  }
  for (const url of [
    `https://not-youtube.com${path}`,
    `https://www.youtube.com.example.org${path}`,
    `https://www.youtube.com${path}/extra`,
    "https://www.youtube.com/shorts/invalid",
    "https://www.youtube.com/watch",
  ]) {
    const shared = `${url}?is=one&si=two`
    expect(normalizeArticleUrl(shared)).toBe(shared)
  }
})

it("validates access limitations, references, URLs and ownership", () => {
  const link = { url: "https://example.com" }
  const unavailable = {
    ...link,
    accessStatus: "unavailable",
    topics: ["Engineering"],
  }
  expect(captureArticle.safeParse(unavailable).success).toBe(true)
  expect(
    captureArticle.safeParse({ ...unavailable, summary: "Made up" }).success
  ).toBe(false)
  expect(
    captureArticle.safeParse({
      ...unavailable,
      relatedLinks: [{ ...link, origin: "source" }],
    }).success
  ).toBe(false)
  expect(
    captureArticle.safeParse({
      ...unavailable,
      relatedLinks: [{ ...link, origin: "ai_suggested" }],
    }).success
  ).toBe(true)
  expect(
    captureArticle.safeParse({ ...unavailable, ownerId: "other" }).success
  ).toBe(false)
  expect(
    captureArticle.safeParse({
      ...unavailable,
      url: "https://user:pass@example.com",
    }).success
  ).toBe(false)
  expect(
    captureArticle.safeParse({ ...unavailable, url: "javascript:alert(1)" })
      .success
  ).toBe(false)
  expect(
    captureArticle.safeParse({ ...unavailable, accessStatus: "partial" })
      .success
  ).toBe(false)
  expect(
    captureArticle.safeParse({
      ...unavailable,
      accessStatus: "partial",
      accessNotes: "Preview only",
    }).success
  ).toBe(true)
})

it("registers the capture schema and returns structured results over MCP", async () => {
  const [clientTransport, serverTransport] =
    InMemoryTransport.createLinkedPair()
  const client = new Client({ name: "Digest contract test", version: "1.0.0" })
  const result = {
    articleId: "0123456789abcdef01234567",
    status: "created" as const,
    canonicalUrl: "https://example.com/",
    detailUrl: "https://digest.example.com/articles/0123456789abcdef01234567",
    topics: [{ label: "Engineering", status: "reused" as const }],
    warnings: [],
  }
  let saves = 0
  const server = createArticleServer(
    async () => {
      saves += 1
      return result
    },
    async () => [{ id: "fixture", label: "Engineering", aliases: [] }],
    { canCapture: true, canRead: false }
  )
  await server.connect(serverTransport)
  await client.connect(clientTransport)
  try {
    const tools = (await client.listTools()).tools
    expect(tools.map((tool) => tool.name)).toEqual([
      "save_article",
      "list_topics",
    ])
    expect(tools[0].inputSchema.required).toContain("topics")
    expect(tools[0].description).toContain(
      "ask the user and wait before saving"
    )
    const topics = await client.callTool({
      name: "list_topics",
      arguments: { query: "engine" },
    })
    expect(topics.structuredContent).toEqual({
      topics: [{ id: "fixture", label: "Engineering", aliases: [] }],
      nextPage: null,
    })
    const save = (args: Record<string, unknown>) =>
      client.callTool({ name: "save_article", arguments: args })
    const entry = { url: result.canonicalUrl, accessStatus: "full" }
    for (const invalid of [
      entry,
      { ...entry, topics: [] },
      { ...entry, topics: [" "] },
    ]) {
      const response = await save(invalid)
      expect(response.isError).toBe(true)
      expect(JSON.stringify(response.content)).toContain("Search list_topics")
    }
    expect(saves).toBe(0)
    expect(
      (await save({ ...entry, topics: ["Engineering"] })).structuredContent
    ).toEqual(result)
    expect(
      (
        await save({
          ...entry,
          accessStatus: "partial",
          topics: ["Engineering"],
        })
      ).isError
    ).toBe(true)
    expect(saves).toBe(1)
  } finally {
    await client.close()
    await server.close()
  }
})

it("allows either library scope to list topics and denies requests without either", async () => {
  const permissions = [
    { canRead: true, canCapture: false },
    { canRead: false, canCapture: true },
    { canRead: false, canCapture: false },
  ]
  for (const access of permissions) {
    const [clientTransport, serverTransport] =
      InMemoryTransport.createLinkedPair()
    const client = new Client({ name: "Digest scope test", version: "1.0.0" })
    let calls = 0
    const server = createArticleServer(
      async () => null,
      async () => {
        calls += 1
        return []
      },
      access
    )
    await server.connect(serverTransport)
    await client.connect(clientTransport)
    try {
      const response = await client.callTool({
        name: "list_topics",
        arguments: {},
      })
      const allowed = access.canRead || access.canCapture
      expect(response.isError ?? false).toBe(!allowed)
      expect(response.structuredContent).toEqual(
        allowed ? { topics: [], nextPage: null } : undefined
      )
      expect(
        JSON.stringify(response._meta ?? {}).includes("articles:read")
      ).toBe(!allowed)
      expect(calls).toBe(allowed ? 1 : 0)
    } finally {
      await client.close()
      await server.close()
    }
  }
})
