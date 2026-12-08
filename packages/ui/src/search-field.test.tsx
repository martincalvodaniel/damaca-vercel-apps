import { expect, test as it } from "bun:test"
import { renderToStaticMarkup } from "react-dom/server"
import { SearchField } from "./search-field"

function noop() {}

it("renders a plain search input with a labeled clear button when suggestions are omitted", () => {
  const id = "search"
  const markup = renderToStaticMarkup(
    <SearchField
      clearLabel="Clear search"
      id={id}
      label="Search components"
      onValueChange={noop}
      value="Button"
    />
  )

  expect(markup).toContain('<label for="search">Search components</label>')
  expect(markup).toContain('type="search"')
  expect(markup).toContain('aria-label="Clear search"')
  expect(markup).not.toContain('role="combobox"')
  expect(markup).not.toContain('role="listbox"')
})

it("exposes autocomplete semantics only when enabled and hides clear for an empty value", () => {
  const markup = renderToStaticMarkup(
    <SearchField
      clearLabel="Clear search"
      label="Search components"
      onValueChange={noop}
      suggestions={{ options: [], onSelect: noop }}
      value=""
    />
  )

  expect(markup).toContain('role="combobox"')
  expect(markup).toContain('aria-expanded="false"')
  expect(markup).not.toContain('aria-label="Clear search"')
})
