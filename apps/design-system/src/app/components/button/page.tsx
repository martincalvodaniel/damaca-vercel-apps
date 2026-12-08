import type { Metadata } from "next"
import { ButtonPlayground } from "@/components/button-playground"
import { ComponentDocumentation } from "@/components/component-documentation"
import { LegacyIconButtonLink } from "@/components/legacy-icon-button-link"

// biome-ignore lint/style/useComponentExportOnlyModules: Next.js reads metadata from the page module.
export const metadata: Metadata = { title: "Button · Damaca Design System" }

export default function ButtonPage() {
  return (
    <ComponentDocumentation
      component="button"
      footer={<LegacyIconButtonLink />}
    >
      <ButtonPlayground />
    </ComponentDocumentation>
  )
}
