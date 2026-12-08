import type { Metadata } from "next"
import { ComponentDocumentation } from "@/components/component-documentation"
import { TextFieldPlayground } from "@/components/text-field-playground"

// biome-ignore lint/style/useComponentExportOnlyModules: Next.js reads metadata from the page module.
export const metadata: Metadata = { title: "TextField · Damaca Design System" }

export default function TextFieldPage() {
  return (
    <ComponentDocumentation component="textField">
      <TextFieldPlayground />
    </ComponentDocumentation>
  )
}
