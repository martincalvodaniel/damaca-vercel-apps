import type { Metadata } from "next"
import { CheckboxPlayground } from "@/components/checkbox-playground"
import { ComponentDocumentation } from "@/components/component-documentation"

// biome-ignore lint/style/useComponentExportOnlyModules: Next.js reads metadata from the page module.
export const metadata: Metadata = { title: "Checkbox · Damaca Design System" }

export default function CheckboxPage() {
  return (
    <ComponentDocumentation component="checkbox">
      <CheckboxPlayground />
    </ComponentDocumentation>
  )
}
