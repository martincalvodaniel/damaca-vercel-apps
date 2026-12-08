import { expect, test as it } from "@playwright/test"

it("submits a subscription with the keyboard after correcting field errors", async ({
  page,
}) => {
  await page.goto("/")
  await page.getByRole("link", { name: /Suscripción a avisos/ }).click()
  await expect(page).toHaveURL("/examples/subscription/")

  const name = page.getByRole("textbox", { name: "Nombre", exact: true })
  const email = page.getByRole("textbox", { name: "Correo electrónico" })
  const feedback = page.getByRole("status")

  await email.press("Enter")
  await expect(name).toBeFocused()
  await expect(name).toHaveAttribute("aria-invalid", "true")
  await expect(name).toHaveAccessibleDescription("Escribe tu nombre.")
  await expect(email).toHaveAccessibleDescription(
    /Escribe un correo electrónico/
  )
  await expect(feedback).toHaveText("Revisa los campos indicados.")

  await name.fill("Alex")
  await name.press("Tab")
  await expect(email).toBeFocused()
  await email.fill("nombre@")
  await email.press("Enter")
  await expect(email).toBeFocused()
  await expect(email).toHaveAttribute("aria-invalid", "true")
  await expect(email).toHaveAccessibleDescription(/Escribe un correo válido/)

  await email.fill("nombre@ejemplo.com")
  await email.press("Enter")
  await expect(email).not.toHaveAttribute("aria-invalid", "true")
  await expect(feedback).toHaveText("Suscripción simulada completada.")
})

it("copies the complete example with the keyboard", async ({
  context,
  page,
}) => {
  await page.goto("/examples/subscription/")
  await context.grantPermissions(["clipboard-read", "clipboard-write"], {
    origin: new URL(page.url()).origin,
  })

  await page.getByText("Ver código", { exact: true }).press("Enter")
  await page.keyboard.press("Tab")

  const copy = page.getByRole("button", { name: "Copiar código" })
  await expect(copy).toBeFocused()
  await copy.press("Enter")
  await expect(page.getByText("Código copiado.", { exact: true })).toBeVisible()

  const example = page.getByRole("code")
  await expect(example).toBeVisible()
  const clipboard = await page.evaluate(() => navigator.clipboard.readText())
  expect(clipboard).toBe(await example.textContent())
  expect(clipboard).toContain('from "@damaca/ui/text-field"')
  expect(clipboard).toContain('from "@damaca/ui/button"')
  expect(clipboard).toContain("export function SubscriptionForm()")
})
