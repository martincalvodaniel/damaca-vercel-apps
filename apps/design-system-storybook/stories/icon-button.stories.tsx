import { IconButton } from "@damaca/ui/icon-button"
import type { Meta, StoryObj } from "@storybook/react-vite"
import { iconButtonGalleryGroups } from "../../design-system/src/components/icon-button-gallery-icons"

const meta = {
  title: "Components/IconButton",
  component: IconButton,
  args: { icon: "☀︎", label: "Switch theme", variant: "secondary" },
} satisfies Meta<typeof IconButton>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Disabled: Story = { args: { disabled: true } }
export const Gallery: Story = {
  render: () => (
    <div className="damaca-story-icons">
      {iconButtonGalleryGroups.map(({ number, label, variants }) => (
        <section key={number}>
          <strong>{label.en}</strong>
          <div>
            {variants.map(({ position, label: variantLabel, icon }) => (
              <IconButton
                key={position}
                icon={icon}
                label={variantLabel?.en ?? label.en}
                size="small"
                variant="secondary"
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  ),
}
