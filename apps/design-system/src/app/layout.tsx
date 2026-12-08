import "@damaca/ui/styles.css"
import "./globals.css"
import type { Metadata, Viewport } from "next"
import type { ReactNode } from "react"
import { CatalogFrame } from "@/components/catalog-frame"
import { catalogMessages } from "@/config/catalog-messages"
import { themeBootstrapScript } from "@/config/catalog-preferences"
import { installName } from "@/config/install-name"

// biome-ignore lint/style/useComponentExportOnlyModules: Next.js reads metadata from the layout module.
export const metadata: Metadata = {
  title: "Damaca Design System",
  description: catalogMessages.es.shell.description,
  applicationName: installName,
  manifest: "/manifest.webmanifest",
  appleWebApp: { title: installName, capable: true },
  icons: {
    icon: "/icons/icon-192.png",
    apple: "/icons/icon-192.png",
  },
}

// biome-ignore lint/style/useComponentExportOnlyModules: Next.js reads viewport options from the layout module.
export const viewport: Viewport = {
  viewportFit: "cover",
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html data-damaca-theme="light" lang="es" suppressHydrationWarning>
      <head>
        <script>{themeBootstrapScript}</script>
      </head>
      <body>
        <CatalogFrame>{children}</CatalogFrame>
      </body>
    </html>
  )
}
