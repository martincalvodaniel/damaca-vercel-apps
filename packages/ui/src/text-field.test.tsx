import { describe, expect, test as it } from "bun:test"
import { renderToStaticMarkup } from "react-dom/server"
import { TextField } from "./text-field"

describe("TextField", () => {
  it("associates the label, help, and error with the input", () => {
    const fieldId = "work-email"
    const markup = renderToStaticMarkup(
      <TextField
        aria-describedby="external-help"
        description="Use a work address."
        error="Enter a valid address."
        id={fieldId}
        label="Work email"
      />
    )
    const descriptionId = markup.match(/<p id="([^"]+)">Use/)?.[1]
    const errorId = markup.match(
      /<p class="damaca-text-field-error" id="([^"]+)">Enter/
    )?.[1]

    expect(markup).toContain('<label for="work-email">Work email</label>')
    expect(markup).toContain('id="work-email"')
    expect(descriptionId).toBeDefined()
    expect(errorId).toBeDefined()
    expect(markup).toContain(
      `aria-describedby="external-help ${descriptionId} ${errorId}"`
    )
    expect(markup).toContain('aria-invalid="true"')
  })

  it("generates distinct IDs and preserves native input attributes", () => {
    const markup = renderToStaticMarkup(
      <form>
        <TextField disabled label="Work email" name="email" type="email" />
        <TextField label="Name" required />
      </form>
    )
    const ids = [...markup.matchAll(/<input[^>]+ id="([^"]+)"/g)].map(
      (match) => match[1]
    )

    expect(ids).toHaveLength(2)
    expect(ids[0]).not.toBe(ids[1])
    expect(markup).toContain(`<label for="${ids[0]}">Work email</label>`)
    expect(markup).toContain('type="email"')
    expect(markup).toContain('name="email"')
    expect(markup).toContain('disabled=""')
    expect(markup).toContain('required=""')
    expect(markup).not.toContain("aria-invalid")
    expect(markup).not.toContain("aria-describedby")
  })
})

it("supports a compact design size alongside the native character width", () => {
  const compact = renderToStaticMarkup(<TextField label="Name" size="small" />)
  const native = renderToStaticMarkup(<TextField label="Name" size={20} />)

  expect(compact).toContain('data-size="small"')
  expect(native).toContain('data-size="medium"')
  expect(native).toContain(' size="20"')
})
