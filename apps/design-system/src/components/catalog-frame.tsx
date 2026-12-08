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
import { preferencePrefix, themeStorageKey } from "@/config/catalog-preferences"
import { catalogComponents, catalogSections } from "@/config/catalog-sections"

const preferenceEvent = "damaca-design-system:preferences"
const preferences = { locale: "es", theme: "light" }

function readPreference(key: keyof typeof preferences) {
  try {
    return localStorage.getItem(`${preferencePrefix}${key}`) ?? preferences[key]
  } catch {
    return preferences[key]
  }
}

function writePreference(key: keyof typeof preferences, value: string) {
  preferences[key] = value
  try {
    localStorage.setItem(`${preferencePrefix}${key}`, value)
  } catch {
    // The preference remains available for this session.
  }
  if (key === "theme") document.documentElement.dataset.damacaTheme = value
  window.dispatchEvent(new Event(preferenceEvent))
}

function subscribeToPreferences(listener: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key === themeStorageKey || event.key === null) {
      document.documentElement.dataset.damacaTheme =
        event.newValue === "dark" ? "dark" : "light"
    }
    listener()
  }

  window.addEventListener("storage", onStorage)
  window.addEventListener(preferenceEvent, listener)
  return () => {
    window.removeEventListener("storage", onStorage)
    window.removeEventListener(preferenceEvent, listener)
  }
}

function getLocale() {
  return readPreference("locale") === "en" ? "en" : "es"
}

function getDark() {
  return document.documentElement.dataset.damacaTheme === "dark"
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
    { section: catalogSections.components, label: messages.home.title },
    { section: catalogSections.examples, label: messages.home.examples },
    { section: catalogSections.foundations, label: messages.shell.foundations },
  ]
  const activeSection = route.startsWith("/components/")
    ? catalogSections.components
    : route.startsWith("/examples/")
      ? catalogSections.examples
      : undefined

  useEffect(() => {
    const titles: Record<string, string> = {
      "/": "",
      [catalogSections.buttonPath]: "Button",
      [catalogSections.iconButtonPath]: "IconButton",
      [catalogSections.comboBoxPath]: "ComboBox",
      [catalogSections.checkboxPath]: "Checkbox",
      [catalogSections.textFieldPath]: "TextField",
      [catalogSections.subscriptionPath]: messages.subscription.title,
    }
    const pageTitle = titles[route] ?? messages.notFound.title
    const title = pageTitle
      ? `${pageTitle} · Damaca Design System`
      : "Damaca Design System"
    document.documentElement.lang = locale

    function updateMetadata() {
      if (document.title !== title) document.title = title
      const description = document.querySelector('meta[name="description"]')
      if (
        description &&
        description.getAttribute("content") !== messages.shell.description
      ) {
        description.setAttribute("content", messages.shell.description)
      }
    }

    updateMetadata()
    // Next.js can replace prerendered metadata after a client navigation.
    const observer = new MutationObserver(updateMetadata)
    observer.observe(document.head, {
      attributes: true,
      attributeFilter: ["content"],
      characterData: true,
      childList: true,
      subtree: true,
    })
    return () => observer.disconnect()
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
      <div className="catalog">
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
                icon={
                  <span className="theme-icon">
                    <span className="theme-moon">☾</span>
                    <span className="theme-sun">☀︎</span>
                  </span>
                }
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
            {destinations.map(({ section, label }) => (
              <Link
                aria-current={
                  activeSection === section ? "location" : undefined
                }
                href={`/#${section}`}
                key={section}
              >
                {label}
              </Link>
            ))}
            <div className="catalog-component-links">
              {catalogComponents.map(({ href, title }) => (
                <Link
                  aria-current={route === href ? "page" : undefined}
                  href={href}
                  key={title}
                >
                  {title}
                </Link>
              ))}
            </div>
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
