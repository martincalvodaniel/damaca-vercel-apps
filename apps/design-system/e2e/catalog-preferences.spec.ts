import { expect, test as it } from "@playwright/test"

it("switches the language and theme without losing the current example", async ({
  page,
}) => {
  await page.goto("/components/text-field/")
  await page.getByRole("checkbox", { name: "Mostrar error" }).check()
  await page.getByRole("textbox", { name: "Correo electrónico" }).fill("saved@")
  const theme = page.getByRole("button", { name: "Activar tema oscuro" })
  const english = page.getByRole("button", { name: /Cambiar a inglés/ })

  await expect(theme).toHaveText("☾", { useInnerText: true })
  await theme.press("Enter")
  await expect(
    page.getByRole("button", { name: "Activar tema claro" })
  ).toHaveText("☀︎", { useInnerText: true })
  await english.press("Enter")
  await expect(page.locator("html")).toHaveAttribute("lang", "en")
  await expect(page).toHaveURL("/components/text-field/")
  await expect(page.getByRole("heading", { name: "Preview" })).toBeVisible()
  await expect(page.getByRole("checkbox", { name: "Show error" })).toBeChecked()
  await expect(
    page.getByRole("textbox", { name: "Email address" })
  ).toHaveValue("saved@")
  await expect(
    page.getByRole("textbox", { name: "Email address" })
  ).toHaveAccessibleDescription(/Enter a valid email address/)
  await expect(
    page.getByRole("button", { name: "Switch to light theme" })
  ).toBeVisible()
  await expect(page.getByRole("navigation", { name: "Catalog" })).toBeVisible()
  await expect(page.locator("html")).toHaveAttribute(
    "data-damaca-theme",
    "dark"
  )

  await page.reload()
  await expect(
    page.getByRole("link", { name: "Skip to content" })
  ).toBeAttached()
  await expect(page.locator("html")).toHaveAttribute("lang", "en")
  await expect(
    page.getByRole("textbox", { name: "Email address" })
  ).toHaveValue("name@example.com")
  await expect(page.locator("html")).toHaveAttribute(
    "data-damaca-theme",
    "dark"
  )
  await page.getByRole("button", { name: /Switch to Spanish/ }).click()
  await expect(page.locator("html")).toHaveAttribute("lang", "es")
  await expect(
    page.getByRole("heading", { name: "Vista previa" })
  ).toBeVisible()
})

it("translates the catalog, form validation, and copied code", async ({
  context,
  page,
}) => {
  await page.goto("/")
  await page.getByRole("button", { name: /Cambiar a inglés/ }).click()
  await expect(page.getByRole("heading", { name: "Components" })).toBeVisible()
  await expect(page.getByRole("heading", { name: "Foundations" })).toBeVisible()
  await page
    .getByRole("main")
    .getByRole("link", { name: /^Button / })
    .click()
  await expect(page.getByRole("button", { name: "Save changes" })).toBeVisible()
  await expect(
    page.getByRole("heading", { name: "When to use it" })
  ).toBeVisible()
  await page.getByRole("link", { name: "Damaca Design System" }).click()
  await page.getByRole("link", { name: /Alert subscription/ }).click()
  await expect(page).toHaveTitle("Alert subscription · Damaca Design System")

  const email = page.getByRole("textbox", { name: "Email address" })
  await email.press("Enter")
  await expect(
    page.getByRole("textbox", { name: "Name", exact: true })
  ).toBeFocused()
  await expect(email).toHaveAccessibleDescription(/Enter an email address/)
  await expect(page.getByRole("status")).toHaveText(
    "Review the highlighted fields."
  )

  await context.grantPermissions(["clipboard-read", "clipboard-write"], {
    origin: new URL(page.url()).origin,
  })
  await page.getByText("View code", { exact: true }).click()
  await page.getByRole("button", { name: "Copy code" }).click()
  await expect(page.getByText("Code copied.")).toBeVisible()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    '"success": "Simulated subscription complete."'
  )

  await page.getByRole("button", { name: /Switch to Spanish/ }).click()
  await expect(
    page.getByRole("textbox", { name: "Correo electrónico" })
  ).toHaveAccessibleDescription(/Escribe un correo electrónico/)
  await expect(page).toHaveTitle("Suscripción a avisos · Damaca Design System")
})

it("keeps the saved dark theme before React loads on normal and missing pages", async ({
  page,
}) => {
  await page.goto("/")
  await page.getByRole("button", { name: "Activar tema oscuro" }).click()
  await expect(
    page.getByRole("button", { name: "Activar tema claro" })
  ).toBeVisible()

  await page.route("**/_next/static/**", (route) =>
    route.request().resourceType() === "script"
      ? route.abort()
      : route.continue()
  )
  const missing = await page.goto("/missing-catalog-page/")
  expect(missing?.status()).toBe(404)
  await expect(
    page.getByRole("heading", { name: "Página no encontrada" })
  ).toBeVisible()
  await expect(page.locator(".catalog")).toHaveCSS("color-scheme", "dark")
  await expect(page.locator("html")).toHaveCSS(
    "background-color",
    "rgb(18, 27, 23)"
  )

  await page.goto("/components/text-field/")
  await expect(page.getByRole("heading", { name: "TextField" })).toBeVisible()
  await expect(page.locator(".catalog")).toHaveCSS("color-scheme", "dark")
  await expect(page.locator("html")).toHaveCSS(
    "background-color",
    "rgb(18, 27, 23)"
  )
})
