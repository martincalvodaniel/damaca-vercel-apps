import { readFile } from "node:fs/promises"
import { join } from "node:path"
import type { Metadata } from "next"
import { SubscriptionExample } from "@/components/subscription-example"
import { catalogMessages } from "@/config/catalog-messages"

// biome-ignore lint/style/useComponentExportOnlyModules: Next.js reads metadata from the page module.
export const metadata: Metadata = {
  title: `${catalogMessages.es.subscription.title} · Damaca Design System`,
}

export default async function SubscriptionExamplePage() {
  const source = await readFile(
    join(process.cwd(), "src/components/subscription-form.tsx"),
    "utf8"
  )
  return <SubscriptionExample source={source.trimEnd()} />
}
