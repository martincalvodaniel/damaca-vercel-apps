import { SearchField, type SearchFieldProps } from "@damaca/ui/search-field"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { useState } from "react"

const options = [
  "Button",
  "Checkbox",
  "CodeBlock",
  "Collapsible",
  "ComboBox",
  "IconButton",
  "SearchField",
  "TextField",
].map((label) => ({ label, value: label }))

const meta = {
  title: "Components/SearchField",
  component: SearchField,
  args: {
    label: "Search components",
    clearLabel: "Clear search",
    value: "",
    onValueChange: () => {},
  },
  render: function Render(args: SearchFieldProps) {
    const [value, setValue] = useState(args.value)
    const suggestions = args.suggestions && {
      ...args.suggestions,
      options: options.filter((option) =>
        option.label.toLowerCase().includes(value.toLowerCase())
      ),
    }

    return (
      <SearchField
        {...args}
        value={value}
        onValueChange={setValue}
        suggestions={suggestions}
      />
    )
  },
} satisfies Meta<typeof SearchField>

export default meta
type Story = StoryObj<typeof meta>

export const Suggestions: Story = {
  args: { suggestions: { options, onSelect: () => {} } },
}
export const WithoutSuggestions: Story = { args: { value: "Button" } }
