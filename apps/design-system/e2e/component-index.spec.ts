import { expect, test as it } from "@playwright/test"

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
  const search = main.getByRole("searchbox", { name: "Buscar componentes" })
  await expect(
    main.getByRole("heading", { name: "Acciones", exact: true })
  ).toBeVisible()
  await expect(
    main.getByRole("heading", { name: "Formularios", exact: true })
  ).toBeVisible()

  await search.fill("icon")
  await expect(main.getByRole("link", { name: /^IconButton / })).toBeVisible()
  await expect(main.getByRole("link", { name: /^Checkbox / })).toHaveCount(0)

  await main.getByRole("button", { name: "Formularios", exact: true }).click()
  await expect(
    main.getByText("No hay componentes que coincidan con la búsqueda.")
  ).toBeVisible()
  await search.fill("checkbox")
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
