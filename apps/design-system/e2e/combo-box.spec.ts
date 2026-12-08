import { expect, test as it, type Locator } from "@playwright/test"

it("sets the button variant and size with compact custom selectors", async ({
  page,
}) => {
  await page.goto("/components/button/")
  const variant = page.getByRole("combobox", { name: "Variante" })
  const size = page.getByRole("combobox", { name: "Tamaño" })
  const primary = page.getByRole("button", { name: "Guardar cambios" })

  await expect(primary).toHaveCSS("min-block-size", "40px")
  await expect(variant).toHaveCSS("min-block-size", "40px")
  await expect(size).toHaveCSS("min-block-size", "40px")
  await expect(variant).toHaveAttribute("aria-expanded", "false")

  await variant.press("ArrowDown")
  await expect(page.getByRole("listbox", { name: "Variante" })).toBeVisible()
  await variant.press("End")
  await variant.press("Escape")
  await expect(variant).toBeFocused()
  await expect(variant).toHaveText("Primario")
  await expect(variant).toHaveAttribute("aria-expanded", "false")

  await variant.press("d")
  await expect(variant).toHaveAttribute("aria-expanded", "true")
  await expect(variant).toHaveText("Primario")
  await variant.press("Enter")
  await expect(variant).toHaveText("Destructivo")
  const dangerous = page.getByRole("button", { name: "Eliminar elemento" })
  await expect(dangerous).toBeVisible()

  await size.click()
  await page.getByRole("option", { name: "Pequeño" }).click()
  await expect(size).toHaveText("Pequeño")
  await expect(dangerous).toHaveCSS("min-block-size", "34px")
  await expect(variant).toHaveCSS("min-block-size", "34px")
  await expect(size).toHaveCSS("min-block-size", "34px")
  await expect(size).toBeFocused()

  await size.press("Space")
  await expect(size).toHaveAttribute("aria-expanded", "true")
  await page.getByRole("heading", { name: "Vista previa" }).click()
  await expect(size).toHaveAttribute("aria-expanded", "false")
  await page.getByRole("checkbox", { name: "Desactivado" }).check()
  await expect(dangerous).toBeDisabled()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    page.viewportSize()?.width
  )
})

it("offers the reusable ComboBox in the catalog", async ({
  page,
}, testInfo) => {
  await page.goto("/")
  await page
    .getByRole("main")
    .getByRole("link", { name: /ComboBox/ })
    .click()
  await expect(page.getByRole("heading", { name: "ComboBox" })).toBeVisible()
  await page.getByRole("button", { name: /Cambiar a inglés/ }).click()
  const frequency = page.getByRole("combobox", { name: "Frequency" })
  await expect(frequency).toHaveText("Weekly")
  await frequency.click()

  const option = page.getByRole("option", { name: "Monthly" })
  if (testInfo.project.use.hasTouch) await option.tap()
  else await option.click()

  await expect(frequency).toHaveText("Monthly")
  await expect(frequency).toHaveAttribute("aria-expanded", "false")
})

function controlMeasurements(control: Locator) {
  return control.evaluate((element) => {
    const { width, height } = element.getBoundingClientRect()
    const { fontSize, lineHeight, padding, margin } = getComputedStyle(element)

    return { width, height, fontSize, lineHeight, padding, margin }
  })
}

it("matches control dimensions across the catalog and opens ComboBox from the index", async ({
  page,
}) => {
  await page.goto("/components/button/")
  const button = page.getByRole("button", { name: "Guardar cambios" })
  const navigation = page.getByRole("navigation", { name: "Catálogo" })
  const components = navigation.getByRole("link", { name: "Componentes" })
  const main = page.getByRole("main")
  const measures = await controlMeasurements(button)
  expect(measures).toMatchObject({
    height: 40,
    fontSize: "16px",
    lineHeight: "20px",
    padding: "4px 12px",
    margin: "0px",
  })

  await components.click()
  await main.getByRole("link", { name: /^TextField / }).click()
  const input = page.getByRole("textbox", { name: "Correo electrónico" })
  expect(await controlMeasurements(input)).toEqual(measures)

  await components.click()
  await main.getByRole("link", { name: /^ComboBox / }).click()
  await expect(page).toHaveURL("/components/combo-box/")
  const combo = page.getByRole("combobox", { name: "Frecuencia" })
  expect(await controlMeasurements(combo)).toEqual(measures)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    page.viewportSize()?.width
  )
})
