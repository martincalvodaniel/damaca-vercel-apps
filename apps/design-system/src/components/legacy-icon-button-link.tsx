"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { useCatalogMessages } from "@/config/catalog-locale"
import { catalogSections } from "@/config/catalog-sections"

export function LegacyIconButtonLink() {
  const { home } = useCatalogMessages()
  const router = useRouter()

  useEffect(() => {
    function redirectLegacyAnchor() {
      if (window.location.hash === `#${catalogSections.iconButton}`) {
        router.replace(catalogSections.iconButtonPath)
      }
    }

    redirectLegacyAnchor()
    window.addEventListener("hashchange", redirectLegacyAnchor)
    return () => window.removeEventListener("hashchange", redirectLegacyAnchor)
  }, [router])

  return (
    <div id={catalogSections.iconButton}>
      <Link href={catalogSections.iconButtonPath}>{home.iconButtonMoved}</Link>
    </div>
  )
}
