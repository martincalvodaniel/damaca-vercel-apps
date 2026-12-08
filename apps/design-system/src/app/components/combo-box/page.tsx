import type { Metadata } from "next"
import { ComboBoxPlayground } from "@/components/combo-box-playground"
import { ComponentDocumentation } from "@/components/component-documentation"

// biome-ignore lint/style/useComponentExportOnlyModules: Next.js reads metadata from the page module.
export const metadata: Metadata = { title: "ComboBox · Damaca Design System" }

export default function ComboBoxPage() {
  return (
    <ComponentDocumentation component="comboBox">
      <ComboBoxPlayground />
    </ComponentDocumentation>
  )
}
