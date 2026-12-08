import type { ComponentProps } from "react"

export type ButtonVariant = "primary" | "secondary" | "danger"
export type ButtonSize = "small" | "medium"

export type ButtonProps = ComponentProps<"button"> & {
  variant?: ButtonVariant
  size?: ButtonSize
}

export function Button({
  variant = "primary",
  size = "medium",
  type = "button",
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      className={className ? `damaca-button ${className}` : "damaca-button"}
      data-variant={variant}
      data-size={size}
    />
  )
}
