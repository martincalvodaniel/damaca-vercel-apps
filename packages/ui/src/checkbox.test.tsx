import { expect, test as it } from "bun:test"
import { renderToStaticMarkup } from "react-dom/server"
import { Checkbox } from "./checkbox"

it("wraps a native checkbox with its label and keeps form attributes", () => {
  const markup = renderToStaticMarkup(
    <Checkbox
      defaultChecked
      disabled
      label="Alerts"
      name="alerts"
      value="email"
    />
  )

  expect(markup).toContain(
    '<label class="damaca-checkbox" data-disabled="true">'
  )
  expect(markup).toContain('type="checkbox"')
  expect(markup).toContain('checked=""')
  expect(markup).toContain('disabled=""')
  expect(markup).toContain('name="alerts"')
  expect(markup).toContain('value="email"')
  expect(markup).toContain("<span>Alerts</span></label>")
})
