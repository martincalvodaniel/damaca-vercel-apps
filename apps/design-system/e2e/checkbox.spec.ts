import { expect, test as it } from "@playwright/test"

it("toggles the shared Checkbox by label or keyboard and respects disabled state", async ({
  page,
}, testInfo) => {
  await page.goto("/")
  await page
    .getByRole("main")
    .getByRole("link", { name: /Checkbox/ })
    .click()
  await expect(page.getByRole("heading", { name: "Checkbox" })).toBeVisible()

  const alerts = page.getByRole("checkbox", { name: "Recibir avisos" })
  const label = page.getByText("Recibir avisos", { exact: true })
  await expect(alerts).not.toBeChecked()
  if (testInfo.project.use.hasTouch) await label.tap()
  else await label.click()
  await expect(alerts).toBeChecked()

  await alerts.press("Space")
  await expect(alerts).not.toBeChecked()
  await expect(alerts).toBeFocused()
  await expect(alerts).toHaveCSS("outline-width", "2px")

  await page.getByRole("checkbox", { name: "Desactivado" }).check()
  await expect(alerts).toBeDisabled()
  await label.click({ force: true })
  await expect(alerts).not.toBeChecked()

  await page.getByRole("button", { name: /Cambiar a inglés/ }).click()
  await expect(
    page.getByRole("checkbox", { name: "Receive alerts" })
  ).toBeDisabled()
  await page.getByText("View code", { exact: true }).click()
  await expect(
    page.getByRole("code").filter({ hasText: "@damaca/ui/checkbox" })
  ).toContainText('label={"Receive alerts"}')
})
