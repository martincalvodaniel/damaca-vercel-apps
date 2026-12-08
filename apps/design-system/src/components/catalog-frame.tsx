"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { type ReactNode, useCallback, useState } from "react"
import { catalogSections } from "@/config/catalog-sections"

const destinations = [
  { href: catalogSections.buttonPath, label: "Button" },
  { href: catalogSections.textFieldPath, label: "TextField" },
  { href: `/#${catalogSections.foundations}`, label: "Fundamentos" },
] as const

export function CatalogFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname().replace(/\/$/, "")
  const [dark, setDark] = useState(false)

  const toggleTheme = useCallback(() => {
    setDark((current) => !current)
  }, [])

  return (
    <div className="catalog" data-damaca-theme={dark ? "dark" : "light"}>
      <a className="skip-link" href={`#${catalogSections.content}`}>
        Saltar al contenido
      </a>
      <header className="topbar">
        <div className="topbar-inner">
          <Link className="brand" href="/">
            <span aria-hidden="true" className="brand-mark">
              D
            </span>
            <span>
              Damaca <span className="brand-subtitle">Design System</span>
            </span>
          </Link>
          <button
            aria-pressed={dark}
            className="theme-toggle"
            onClick={toggleTheme}
            type="button"
          >
            <span aria-hidden="true" className="theme-icon" />
            Tema oscuro
          </button>
        </div>
      </header>
      <div className="catalog-layout">
        <nav aria-label="Catálogo" className="catalog-nav">
          <p>Catálogo</p>
          {destinations.map(({ href, label }) => (
            <Link
              aria-current={
                pathname === href.replace(/\/$/, "") ? "page" : undefined
              }
              href={href}
              key={href}
            >
              {label}
            </Link>
          ))}
        </nav>
        <main
          className="catalog-content"
          id={catalogSections.content}
          tabIndex={-1}
        >
          {children}
        </main>
      </div>
    </div>
  )
}
