import { describe, expect, test as it } from "bun:test"
import { renderToStaticMarkup } from "react-dom/server"
import { Button } from "./button"

describe("Button", () => {
  it("renders a native button that does not submit forms by default", () => {
    const markup = renderToStaticMarkup(<Button>Save changes</Button>)

    expect(markup).toMatch(/<button\b[^>]*\btype="button"/)
    expect(markup).toContain('data-variant="primary"')
    expect(markup).toContain('data-size="medium"')
    expect(markup).toContain(">Save changes</button>")
  })

  it("preserves native attributes and applies explicit variants", () => {
    const markup = renderToStaticMarkup(
      <Button
        className="form-action"
        disabled
        name="action"
        size="small"
        type="submit"
        value="delete"
        variant="danger"
      >
        Delete
      </Button>
    )

    expect(markup).toContain('class="damaca-button form-action"')
    expect(markup).toContain('disabled=""')
    expect(markup).toContain('type="submit"')
    expect(markup).toContain('name="action"')
    expect(markup).toContain('value="delete"')
    expect(markup).toContain('data-size="small"')
    expect(markup).toContain('data-variant="danger"')
  })
})
