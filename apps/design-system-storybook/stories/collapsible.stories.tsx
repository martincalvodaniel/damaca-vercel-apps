import { Collapsible } from "@damaca/ui/collapsible"
import type { Meta, StoryObj } from "@storybook/react-vite"

const meta = {
  title: "Components/Collapsible",
  component: Collapsible,
  args: { label: "View code", children: "Content revealed when expanded." },
} satisfies Meta<typeof Collapsible>

export default meta
type Story = StoryObj<typeof meta>

export const Closed: Story = {}
export const Open: Story = { args: { open: true } }
