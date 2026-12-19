import { CodeBlock } from "@damaca/ui/code-block"
import type { Meta, StoryObj } from "@storybook/react-vite"

const meta = {
  title: "Components/CodeBlock",
  component: CodeBlock,
  args: {
    code: 'import { Button } from "@damaca/ui/button"\n\n<Button>Save changes</Button>',
    labels: {
      copy: "Copy code",
      copied: "Code copied.",
      failed: "Could not copy code.",
    },
  },
} satisfies Meta<typeof CodeBlock>

export default meta
type Story = StoryObj<typeof meta>

export const Copyable: Story = {}
