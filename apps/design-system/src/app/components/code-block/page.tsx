import type { Metadata } from "next"
import { CodeComponentPreview } from "@/components/code-component-preview"

// biome-ignore lint/style/useComponentExportOnlyModules: Next.js reads metadata from the page module.
export const metadata: Metadata = { title: "CodeBlock · Damaca Design System" }

export default function Page() {
  return <CodeComponentPreview component="codeBlock" />
}
