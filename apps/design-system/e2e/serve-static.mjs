import { resolve, sep } from "node:path"
import { file, serve } from "bun"

const root = resolve("out")

serve({
  hostname: "127.0.0.1",
  port: 3910,
  async fetch(request) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response(null, { status: 405 })
    }

    const url = new URL(request.url)
    let pathname
    try {
      pathname = decodeURIComponent(url.pathname)
    } catch {
      return new Response(null, { status: 400 })
    }

    const path = resolve(
      root,
      `.${pathname}`,
      pathname.endsWith("/") ? "index.html" : ""
    )
    if (!path.startsWith(`${root}${sep}`)) {
      return new Response(null, { status: 404 })
    }

    const requested = file(path)
    const exists = await requested.exists()
    const asset = exists ? requested : file(resolve(root, "404.html"))

    return new Response(request.method === "HEAD" ? null : asset, {
      status: exists ? 200 : 404,
      headers: { "Content-Type": asset.type },
    })
  },
})
