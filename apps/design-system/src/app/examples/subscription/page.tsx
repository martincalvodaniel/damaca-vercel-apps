import { readFile } from "node:fs/promises"
import { join } from "node:path"
import type { Metadata } from "next"
import { CodeExample } from "@/components/code-example"
import { SubscriptionForm } from "@/components/subscription-form"

// biome-ignore lint/style/useComponentExportOnlyModules: Next.js reads metadata from the page module.
export const metadata: Metadata = {
  title: "Suscripción a avisos · Damaca Design System",
}

export default async function SubscriptionExamplePage() {
  const source = await readFile(
    join(process.cwd(), "src/components/subscription-form.tsx"),
    "utf8"
  )
  const code = `${source.trimEnd()}

export default function Example() {
  return (
    <div data-damaca-theme="light">
      <SubscriptionForm />
    </div>
  )
}
`
  return (
    <div className="component-section">
      <div className="section-intro">
        <p className="section-category">Ejemplos / Formularios</p>
        <h1>Suscripción a avisos</h1>
        <p>Usa datos ficticios. El envío se simula en esta página.</p>
      </div>
      <div className="subscription-example panel">
        <SubscriptionForm />
        <CodeExample code={code} />
      </div>
    </div>
  )
}
