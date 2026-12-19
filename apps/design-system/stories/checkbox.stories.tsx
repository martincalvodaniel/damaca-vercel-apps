import { Checkbox } from "@damaca/ui/checkbox"
import type { Meta, StoryObj } from "@storybook/react-vite"

const meta = {
  title: "Components/Checkbox",
  component: Checkbox,
  args: { label: "Send me updates" },
} satisfies Meta<typeof Checkbox>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Checked: Story = { args: { defaultChecked: true } }
export const Disabled: Story = { args: { disabled: true } }
