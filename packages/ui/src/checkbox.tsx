import type { ComponentProps } from "react"

export type CheckboxProps = Omit<
  ComponentProps<"input">,
  "type" | "children"
> & {
  label: string
}

export function Checkbox({ label, disabled, ...props }: CheckboxProps) {
  return (
    <label className="damaca-checkbox" data-disabled={disabled || undefined}>
      <input {...props} disabled={disabled} type="checkbox" />
      <span>{label}</span>
    </label>
  )
}
