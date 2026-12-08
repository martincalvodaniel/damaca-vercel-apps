"use client"

import { type ReactNode, useCallback, useState } from "react"
import { catalogSections } from "@/config/catalog-sections"

export function CatalogFrame({ children }: { children: ReactNode }) {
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
          <a className="brand" href="/">
            <span aria-hidden="true" className="brand-mark">
              D
            </span>
            <span>
              Damaca <span className="brand-subtitle">Design System</span>
            </span>
          </a>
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
          <a href={`#${catalogSections.button}`}>Button</a>
          <a href={`#${catalogSections.foundations}`}>Fundamentos</a>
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
