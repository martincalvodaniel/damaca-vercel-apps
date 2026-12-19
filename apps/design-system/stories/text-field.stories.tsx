import { TextField } from "@damaca/ui/text-field"
import type { Meta, StoryObj } from "@storybook/react-vite"

const meta = {
  title: "Components/TextField",
  component: TextField,
  args: { label: "Email", type: "email", placeholder: "you@example.com" },
} satisfies Meta<typeof TextField>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Invalid: Story = {
  args: { error: "Enter a valid email address." },
}
export const Help: Story = {
  args: { description: "We will use this address for updates." },
}
export const Disabled: Story = { args: { disabled: true } }
