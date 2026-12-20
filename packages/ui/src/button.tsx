"use client"

import { Button as SdkButton } from "@ui-sdk/react/button"
import { type ComponentProps, type MouseEvent, useCallback } from "react"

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
  onClick,
  ...props
}: ButtonProps) {
  const handleClick = useCallback(
    (event: MouseEvent<HTMLElement>) =>
      onClick?.(event as MouseEvent<HTMLButtonElement>),
    [onClick]
  )
  return (
    <SdkButton
      {...props}
      type={type}
      onClick={handleClick}
      className={className ? `damaca-button ${className}` : "damaca-button"}
      data-variant={variant}
      data-size={size}
    />
  )
}
