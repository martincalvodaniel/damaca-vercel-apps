import { expect, test as it } from "@playwright/test"

it("renders an interactive IconButton at its catalog link", async ({
  page,
}) => {
  await page.goto("/#components")
  await page
    .getByRole("link", { name: /^IconButton / })
    .first()
    .click()
  await expect(page).toHaveURL("/components/icon-button/")
  await expect(
    page.getByRole("heading", { name: "IconButton", level: 1 })
  ).toBeVisible()
  await expect(page).toHaveTitle("IconButton · Damaca Design System")

  const preview = page.locator("#icon-button .preview")
  const dark = preview.getByRole("button", { name: "Activar tema oscuro" })
  await expect(dark).toHaveText("☾")
  await dark.press("Enter")
  await expect(preview).toHaveAttribute("data-damaca-theme", "dark")
  await expect(page.locator("html")).toHaveAttribute(
    "data-damaca-theme",
    "light"
  )

  await page.getByRole("button", { name: /Cambiar a inglés/ }).click()
  const light = preview.getByRole("button", { name: "Switch to light theme" })
  await expect(light).toHaveText("☀︎")
  await light.click()
  await expect(preview).toHaveAttribute("data-damaca-theme", "light")
})

it("finds components by name and category through the fixed navigation", async ({
  page,
}, testInfo) => {
  await page.goto("/components/text-field/")
  const nav = page.getByRole("navigation", { name: "Catálogo" })
  const components = nav.getByRole("link", { name: "Componentes", exact: true })
  const examples = nav.getByRole("link", { name: "Ejemplos", exact: true })
  const foundations = nav.getByRole("link", {
    name: "Fundamentos",
    exact: true,
  })

  const componentLinks = nav.getByRole("link").filter({
    hasNotText: /^(Componentes|Ejemplos|Fundamentos)$/,
  })
  expect((await componentLinks.count()) === 0).toBe(
    Boolean(testInfo.project.use.hasTouch)
  )
  await expect(components).toHaveAttribute("aria-current", "location")

  await components.click()
  await expect(page).toHaveURL("/#components")
  const main = page.getByRole("main")
  const search = main.getByRole("combobox", { name: "Buscar componentes" })
  await expect(
    main.getByRole("heading", { name: "Acciones", exact: true })
  ).toBeVisible()
  await expect(
    main.getByRole("heading", { name: "Formularios", exact: true })
  ).toBeVisible()

  await search.fill("icon")
  await expect(main.getByRole("link", { name: /^IconButton / })).toBeVisible()
  await expect(main.getByRole("link", { name: /^Checkbox / })).toHaveCount(0)

  await search.press("Escape")
  await main.getByRole("button", { name: "Formularios", exact: true }).click()
  await expect(
    main.getByText("No hay componentes que coincidan con la búsqueda.")
  ).toBeVisible()
  await search.fill("checkbox")
  await search.press("Escape")
  await main.getByRole("link", { name: /^Checkbox / }).click()
  await expect(
    page.getByRole("heading", { name: "Checkbox", exact: true })
  ).toBeVisible()

  await examples.click()
  await expect(page).toHaveURL("/#examples")
  await expect(
    page.getByRole("heading", { name: "Ejemplos", exact: true })
  ).toBeVisible()

  await foundations.click()
  await expect(page).toHaveURL("/#foundations")
  await expect(
    page.getByRole("heading", { name: "Fundamentos", exact: true })
  ).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    page.viewportSize()?.width
  )
})

it("keeps a danger-colored clear button visible after blur and offers suggestions", async ({
  page,
}, testInfo) => {
  await page.goto("/#components")
  const search = page.getByRole("combobox", { name: "Buscar componentes" })
  const clear = page.getByRole("button", { name: "Limpiar búsqueda" })
  await expect(clear).toHaveCount(0)

  await search.fill("button")
  const suggestions = page.getByRole("listbox", { name: "Buscar componentes" })
  await expect(suggestions.getByRole("option")).toHaveText([
    "Button",
    "IconButton",
  ])
  await expect(search).toHaveAttribute("aria-expanded", "true")
  await page.getByRole("heading", { name: "Componentes", level: 1 }).click()
  await expect(search).not.toBeFocused()
  await expect(suggestions).toHaveCount(0)
  await expect(clear).toBeVisible()
  expect(
    await clear.evaluate((button) => {
      const probe = document.createElement("span")
      probe.style.color = "var(--damaca-danger)"
      button.append(probe)
      const expected = getComputedStyle(probe).color
      probe.remove()
      return getComputedStyle(button).color === expected
    })
  ).toBe(true)

  await clear.click()
  await expect(search).toHaveValue("")
  await expect(search).toBeFocused()
  await expect(clear).toHaveCount(0)

  await search.fill("button")
  await search.press("ArrowDown")
  await search.press("ArrowDown")
  await expect(
    suggestions.getByRole("option", { name: "IconButton" })
  ).toHaveAttribute("aria-selected", "true")
  await search.press("Enter")
  await expect(page).toHaveURL("/components/icon-button/")

  await page.goto("/#components")
  await page.getByRole("button", { name: "Formularios", exact: true }).click()
  await search.fill("box")
  await expect(suggestions.getByRole("option")).toHaveText([
    "Checkbox",
    "ComboBox",
  ])
  const comboBox = suggestions.getByRole("option", { name: "ComboBox" })
  if (testInfo.project.use.hasTouch) await comboBox.tap()
  else await comboBox.click()
  await expect(page).toHaveURL("/components/combo-box/")
})

it("moves the old IconButton anchor to the standalone page", async ({
  page,
}) => {
  await page.goto("/components/button/")
  await expect(
    page.getByRole("heading", { name: "Button", level: 1 })
  ).toBeVisible()
  await expect(
    page.getByRole("region", { name: "Galería de iconos" })
  ).toHaveCount(0)

  await page.goto("/components/button/#icon-button")
  await expect(page).toHaveURL("/components/icon-button/")
  await expect(
    page.getByRole("region", { name: "Galería de iconos" })
  ).toBeVisible()
})
