import { describe, expect, test as it } from "bun:test"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import Providers from "@/components/shared/Providers"
import UserSettingsLink from "@/components/shared/UserSettingsLink"
import type { ThemeId } from "@/lib/domain/entities/user-preferences"
import ThemeSettings from "./ThemeSettings"
import { UserThemeProvider } from "./UserThemeProvider"

describe("user theme rendering", () => {
  it.each(["original", "olive", "orange"] as ThemeId[])(
    "renders the persisted %s palette and selected sample card in the initial HTML",
    (theme) => {
      const html = renderToStaticMarkup(
        createElement(
          Providers,
          null,
          createElement(
            UserThemeProvider,
            {
              userKey: `${theme}@example.com`,
              initialPreferences: { theme },
            },
            createElement(ThemeSettings)
          )
        )
      )
      expect(html).toContain(`data-palette="${theme}"`)
      expect(html).toMatch(
        new RegExp(`<input[^>]+checked=""[^>]+value="${theme}"`)
      )
      expect(html.match(/type="radio"/g)).toHaveLength(3)
      expect(html).toContain('data-theme-sample="original"')
      expect(html).toContain('data-theme-sample="olive"')
      expect(html).toContain('data-theme-sample="orange"')
      expect(html).toContain("Original")
      expect(html).toContain("Oliva y terracota")
      expect(html).toContain("Naranja")
      expect(html).toContain("aria-describedby=")
    }
  )

  it("links an accessible fallback icon to settings", () => {
    const html = renderToStaticMarkup(
      createElement(UserSettingsLink, {
        user: {},
        active: true,
      })
    )
    expect(html).toContain('href="/settings"')
    expect(html).toContain('aria-current="page"')
    expect(html).toContain('aria-label="Configuración de usuario"')
    expect(html).toContain("<svg")
  })
})
