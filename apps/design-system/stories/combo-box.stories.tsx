import { ComboBox } from "@damaca/ui/combo-box"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { useState } from "react"

const options = [
  { value: "primary", label: "Primary" },
  { value: "secondary", label: "Secondary" },
  { value: "danger", label: "Danger" },
]

const meta = {
  title: "Components/ComboBox",
  component: ComboBox<string>,
  args: {
    label: "Variant",
    options,
    value: "primary",
    onValueChange: () => {},
  },
} satisfies Meta<typeof ComboBox<string>>

export default meta
type Story = StoryObj<typeof meta>

export const Interactive: Story = {
  render: function Render(args) {
    const [value, setValue] = useState(args.value)
    return <ComboBox {...args} value={value} onValueChange={setValue} />
  },
}

export const Disabled: Story = { args: { disabled: true } }
