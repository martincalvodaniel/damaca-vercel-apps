import { expect, test as it } from "@playwright/test"

const expectedPositions = new Map([
  [1, [1, 2]],
  [2, [5]],
  [3, [1, 2]],
  [4, [5]],
  [7, [4]],
  [8, [2]],
  [13, [3]],
  [17, [1, 2]],
  [28, [1, 2]],
  [29, [1, 2, 3]],
  [30, [1, 2]],
  [31, [2]],
  [35, [1, 2]],
  [37, [1, 2, 3, 4, 5, 6, 7]],
  [38, [1, 2]],
  [41, [1, 2]],
  [42, [1, 2]],
  [47, [1, 2]],
  [49, [1, 2]],
  [50, [1, 2]],
])

it("renders exactly the chosen variants in order and previews their pressed state", async ({
  page,
}) => {
  await page.goto("/components/button/#icon-button")
  const gallery = page.getByRole("region", { name: "Galería de iconos" })
  const groups = await gallery.getByRole("listitem").evaluateAll((items) =>
    items.map((item) => ({
      number: Number(item.dataset.group),
      positions: Array.from(item.querySelectorAll("button"), (button) =>
        Number(button.dataset.position)
      ),
    }))
  )
  expect(groups).toEqual(
    Array.from({ length: 52 }, (_, index) => {
      const number = index + 1
      return { number, positions: expectedPositions.get(number) ?? [1] }
    })
  )
  await expect(gallery.getByRole("button")).toHaveCount(72)
  await expect(
    gallery.getByRole("button", { name: "", exact: true })
  ).toHaveCount(0)
  await expect(
    gallery
      .getByRole("button", { name: "Copiar y abrir ChatGPT" })
      .locator("svg")
  ).toBeVisible()

  const favorite = gallery.getByRole("button", { name: "Marcar como favorito" })
  const unfavorite = gallery.getByRole("button", {
    name: "Quitar de favoritos",
  })
  await favorite.press("Space")
  await expect(favorite).toHaveAttribute("aria-pressed", "true")
  await favorite.press("Tab")
  await expect(unfavorite).toBeFocused()
  await unfavorite.press("Enter")
  await expect(favorite).toHaveAttribute("aria-pressed", "false")
  await expect(unfavorite).toHaveAttribute("aria-pressed", "true")

  await page.getByRole("button", { name: /Cambiar a inglés/ }).click()
  const englishGallery = page.getByRole("region", { name: "Icon gallery" })
  const remove = englishGallery.getByRole("button", {
    name: "Remove from favorites",
  })
  await expect(remove).toHaveAttribute("aria-pressed", "true")
  await remove.click()
  await expect(remove).toHaveAttribute("aria-pressed", "false")
  expect(
    await englishGallery.evaluate(
      (element) => element.scrollWidth <= element.clientWidth
    )
  ).toBe(true)
})
