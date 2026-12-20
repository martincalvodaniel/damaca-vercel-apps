const trackingParameters = new Set([
  "utm",
  "fbclid",
  "gclid",
  "msclkid",
  "mc_cid",
  "mc_eid",
])

const youtubeHosts = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
])

export function isYoutubeShortUrl(url: URL): boolean {
  return (
    (url.protocol === "https:" || url.protocol === "http:") &&
    youtubeHosts.has(url.hostname) &&
    /^\/shorts\/[A-Za-z0-9_-]{11}\/?$/.test(url.pathname)
  )
}

export function normalizeArticleUrl(input: string): string {
  const url = new URL(input)
  const isShort = isYoutubeShortUrl(url)
  const tracking = [...url.searchParams.keys()].filter((name) => {
    const lower = name.toLowerCase()
    return (
      lower.startsWith("utm_") ||
      trackingParameters.has(lower) ||
      (isShort && (name === "is" || name === "si"))
    )
  })
  if (!tracking.length) return url.href

  const functional = url.search
    .slice(1)
    .split("&")
    .filter((part) => {
      const [name] = new URLSearchParams(part).keys()
      return name === undefined || !tracking.includes(name)
    })
  url.search = functional.join("&")
  return url.href
}
