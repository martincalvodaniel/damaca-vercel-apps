import { Button } from "@damaca/ui/button"
import type { Meta, StoryObj } from "@storybook/react-vite"

const meta = {
  title: "Components/Button",
  component: Button,
  args: { children: "Save changes" },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Primary: Story = {}
export const Secondary: Story = { args: { variant: "secondary" } }
export const Danger: Story = { args: { variant: "danger" } }
export const Disabled: Story = { args: { disabled: true } }
export const Compact: Story = { args: { size: "small" } }
