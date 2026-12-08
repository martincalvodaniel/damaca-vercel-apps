import type { ReactNode } from "react"
import { Button, type ButtonProps } from "./button"

export type IconButtonProps = Omit<
  ButtonProps,
  "children" | "aria-label" | "aria-labelledby"
> & {
  icon: ReactNode
  label: string
}

export function IconButton({
  icon,
  label,
  className,
  ...props
}: IconButtonProps) {
  return (
    <Button
      {...props}
      aria-label={label}
      className={
        className ? `damaca-icon-button ${className}` : "damaca-icon-button"
      }
    >
      <span aria-hidden="true">{icon}</span>
    </Button>
  )
}
