import { webUrl } from "@/schemas/article"

type SharedLinkInput = {
  url?: string | string[]
  text?: string | string[]
}

function validUrl(input: string) {
  if (/\s/.test(input.trim())) return null
  const result = webUrl.safeParse(input)
  return result.success ? new URL(result.data).href : null
}

export function resolveSharedLink({ url, text }: SharedLinkInput) {
  if (typeof url === "string" && url.trim()) return validUrl(url)
  if (Array.isArray(url) || typeof text !== "string" || text.length > 8192)
    return null

  const completeUrl = validUrl(text)
  if (completeUrl) return completeUrl

  const matches = text.match(/https?:\/\/[^\s<>"']+/gi) ?? []
  const urls = new Set(
    matches.map((match) => validUrl(match.replace(/[),.;!?]+$/, "")))
  )
  if (urls.size !== 1) return null
  return urls.values().next().value ?? null
}

export function capturePrompt(url: string, connector: string) {
  return `Use @${connector} to read this article and save it in my library. If web reading fails or is partial, try fetch_article if available. If fetch_article offers external fallback, show the URL and providers and wait for my explicit permission before sharing the URL or saving. Include the links mentioned in the article as source references and report any access limitations.\n\nBefore saving, search list_topics for existing labels and aliases. Include at least one topic in save_article. If the available evidence does not support a topic, ask me for one, wait for my answer, and check it against the catalog before saving. Tell me which topics were saved.\n\n${url}`
}
