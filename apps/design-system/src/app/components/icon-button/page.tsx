import type { Metadata } from "next"
import { IconButtonDocumentation } from "@/components/icon-button-documentation"

// biome-ignore lint/style/useComponentExportOnlyModules: Next.js reads metadata from the page module.
export const metadata: Metadata = { title: "IconButton · Damaca Design System" }

export default function IconButtonPage() {
  return <IconButtonDocumentation />
}
