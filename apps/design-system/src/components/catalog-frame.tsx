"use client"

import { Button } from "@damaca/ui/button"
import { IconButton } from "@damaca/ui/icon-button"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  type ReactNode,
  useCallback,
  useEffect,
  useSyncExternalStore,
} from "react"
import { CatalogLanguage } from "@/config/catalog-locale"
import { catalogMessages } from "@/config/catalog-messages"
import { catalogSections } from "@/config/catalog-sections"

const preferenceEvent = "damaca-design-system:preferences"
const preferences = { locale: "es", theme: "light" }

function readPreference(key: keyof typeof preferences) {
  try {
    return (
      localStorage.getItem(`damaca-design-system:${key}`) ?? preferences[key]
    )
  } catch {
    return preferences[key]
  }
}

function writePreference(key: keyof typeof preferences, value: string) {
  preferences[key] = value
  try {
    localStorage.setItem(`damaca-design-system:${key}`, value)
  } catch {
    // The preference remains available for this session.
  }
  window.dispatchEvent(new Event(preferenceEvent))
}

function subscribeToPreferences(listener: () => void) {
  window.addEventListener("storage", listener)
  window.addEventListener(preferenceEvent, listener)
  return () => {
    window.removeEventListener("storage", listener)
    window.removeEventListener(preferenceEvent, listener)
  }
}

function getLocale() {
  return readPreference("locale") === "en" ? "en" : "es"
}

function getDark() {
  return readPreference("theme") === "dark"
}

const initialLocale = () => "es" as const
const initialDark = () => false

export function CatalogFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const route = pathname.endsWith("/") ? pathname : `${pathname}/`
  const locale = useSyncExternalStore(
    subscribeToPreferences,
    getLocale,
    initialLocale
  )
  const dark = useSyncExternalStore(
    subscribeToPreferences,
    getDark,
    initialDark
  )
  const messages = catalogMessages[locale]
  const destinations = [
    { href: catalogSections.buttonPath, label: "Button" },
    { href: catalogSections.textFieldPath, label: "TextField" },
    {
      href: `/#${catalogSections.foundations}`,
      label: messages.shell.foundations,
    },
  ]

  useEffect(() => {
    const titles: Record<string, string> = {
      "/": "",
      [catalogSections.buttonPath]: "Button",
      [catalogSections.textFieldPath]: "TextField",
      [catalogSections.subscriptionPath]: messages.subscription.title,
    }
    const title = titles[route] ?? messages.notFound.title
    document.documentElement.lang = locale
    document.title = title
      ? `${title} · Damaca Design System`
      : "Damaca Design System"
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", messages.shell.description)
  }, [locale, messages, route])

  const toggleTheme = useCallback(() => {
    writePreference("theme", dark ? "light" : "dark")
  }, [dark])

  const toggleLanguage = useCallback(() => {
    writePreference("locale", locale === "es" ? "en" : "es")
  }, [locale])

  const themeAction = dark ? messages.shell.light : messages.shell.dark

  return (
    <CatalogLanguage value={locale}>
      <div className="catalog" data-damaca-theme={dark ? "dark" : "light"}>
        <a className="skip-link" href={`#${catalogSections.content}`}>
          {messages.shell.skip}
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
            <div className="catalog-actions">
              <IconButton
                icon={<span className="theme-icon">{dark ? "☀︎" : "☾"}</span>}
                label={themeAction}
                onClick={toggleTheme}
                size="small"
                title={themeAction}
                variant="secondary"
              />
              <Button
                aria-label={messages.shell.language}
                className="language-toggle"
                onClick={toggleLanguage}
                size="small"
                title={messages.shell.language}
                variant="secondary"
              >
                {locale === "es" ? "EN" : "ES"}
              </Button>
            </div>
          </div>
        </header>
        <div className="catalog-layout">
          <nav aria-label={messages.shell.catalog} className="catalog-nav">
            <p>{messages.shell.catalog}</p>
            {destinations.map(({ href, label }) => (
              <Link
                aria-current={route === href ? "page" : undefined}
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
    </CatalogLanguage>
  )
}
