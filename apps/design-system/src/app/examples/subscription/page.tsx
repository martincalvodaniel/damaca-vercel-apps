import type { Metadata } from "next"
import { SubscriptionForm } from "@/components/subscription-form"

// biome-ignore lint/style/useComponentExportOnlyModules: Next.js reads metadata from the page module.
export const metadata: Metadata = {
  title: "Suscripción a avisos · Damaca Design System",
}

export default function SubscriptionExamplePage() {
  return (
    <div className="component-section">
      <div className="section-intro">
        <p className="section-category">Ejemplos / Formularios</p>
        <h1>Suscripción a avisos</h1>
        <p>Usa datos ficticios. El envío se simula en esta página.</p>
      </div>
      <SubscriptionForm />
    </div>
  )
}
