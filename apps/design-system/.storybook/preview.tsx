import "@damaca/ui/styles.css"
import "./preview.css"

import type { Preview } from "@storybook/react-vite"

export default {
  tags: ["autodocs"],
  globalTypes: {
    theme: {
      description: "Damaca theme",
      toolbar: {
        icon: "contrast",
        items: ["light", "dark"],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: "light" },
  decorators: [
    (Story, { globals }) => (
      <div className="damaca-story" data-damaca-theme={globals.theme}>
        <Story />
      </div>
    ),
  ],
  parameters: { layout: "fullscreen" },
} satisfies Preview
