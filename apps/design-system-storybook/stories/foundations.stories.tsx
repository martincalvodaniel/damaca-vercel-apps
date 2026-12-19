import type { Meta, StoryObj } from "@storybook/react-vite"

const colors = [
  "bg",
  "surface",
  "subtle",
  "text",
  "muted",
  "line",
  "border",
  "action",
  "danger",
  "focus",
]

const meta = { title: "Foundations/Theme" } satisfies Meta
export default meta

export const Colors: StoryObj<typeof meta> = {
  render: () => (
    <dl className="damaca-story-stack">
      {colors.map((color) => (
        <div key={color}>
          <dt>
            <code>--damaca-{color}</code>
          </dt>
          <dd
            style={{
              margin: 0,
              border: "1px solid var(--damaca-border)",
              borderRadius: "var(--damaca-radius)",
              blockSize: "2rem",
              background: `var(--damaca-${color})`,
            }}
          />
        </div>
      ))}
    </dl>
  ),
}
