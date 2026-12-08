"use client"

import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { catalogSections } from "@/config/catalog-sections"

export function LegacyIconButtonRedirect() {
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

  return null
}
