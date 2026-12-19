import type { Meta, StoryObj } from "@storybook/react-vite"
import { SubscriptionForm } from "../../design-system/src/components/subscription-form"
import { catalogMessages } from "../../design-system/src/config/catalog-messages"

const meta = {
  title: "Examples/Subscription",
  component: SubscriptionForm,
  args: { messages: catalogMessages.en.subscription.form },
} satisfies Meta<typeof SubscriptionForm>

export default meta
type Story = StoryObj<typeof meta>

export const English: Story = {}
export const Spanish: Story = {
  args: { messages: catalogMessages.es.subscription.form },
}
