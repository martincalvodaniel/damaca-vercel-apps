import type { StorybookConfig } from "@storybook/react-vite"

export default {
  core: { disableTelemetry: true },
  stories: ["../stories/**/*.stories.tsx"],
  addons: ["@storybook/addon-docs"],
  framework: {
    name: "@storybook/react-vite",
    options: { docgen: false },
  },
  staticDirs: [{ from: "../../design-system/public/icons", to: "/icons" }],
} satisfies StorybookConfig
