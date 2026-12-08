import { expect, test as it } from "bun:test"
import { renderToStaticMarkup } from "react-dom/server"
import { IconButton } from "./icon-button"

it("gives the native icon button an accessible name and hides its glyph", () => {
  const markup = renderToStaticMarkup(
    <IconButton
      icon="☾"
      label="Switch to dark theme"
      size="small"
      variant="secondary"
    />
  )

  expect(markup).toContain('aria-label="Switch to dark theme"')
  expect(markup).toContain('<span aria-hidden="true">☾</span>')
  expect(markup).toContain('type="button"')
  expect(markup).toContain('data-size="small"')
  expect(markup).toContain('data-variant="secondary"')
})
