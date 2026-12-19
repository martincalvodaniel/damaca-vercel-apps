"use client"

import { Input } from "@ui-sdk/react/input"
import { type ComponentProps, useId } from "react"
import type { ButtonSize } from "./button"

type TextFieldType = "text" | "email" | "password" | "search" | "tel" | "url"

export type TextFieldProps = Omit<
  ComponentProps<"input">,
  "children" | "size" | "type"
> & {
  label: string
  description?: string
  error?: string
  type?: TextFieldType
  size?: ButtonSize | number
}

export function TextField({
  label,
  description,
  error,
  id,
  type = "text",
  size = "medium",
  className,
  value,
  defaultValue,
  "aria-describedby": describedBy,
  "aria-invalid": invalid,
  ...props
}: TextFieldProps) {
  const instanceId = useId()
  const inputId = id ?? instanceId
  const descriptionId = description ? `${instanceId}-description` : undefined
  const errorId = error ? `${instanceId}-error` : undefined
  const descriptionIds = [describedBy, descriptionId, errorId]
    .filter(Boolean)
    .join(" ")

  return (
    <div className="damaca-text-field">
      <label htmlFor={inputId}>{label}</label>
      <Input
        {...props}
        aria-describedby={descriptionIds || undefined}
        aria-invalid={error ? true : invalid}
        className={
          className ? `damaca-text-input ${className}` : "damaca-text-input"
        }
        data-size={typeof size === "string" ? size : "medium"}
        id={inputId}
        size={typeof size === "number" ? size : undefined}
        type={type}
        value={value === undefined ? undefined : String(value)}
        defaultValue={
          defaultValue === undefined ? undefined : String(defaultValue)
        }
      />
      {descriptionId ? <p id={descriptionId}>{description}</p> : null}
      {errorId ? (
        <p className="damaca-text-field-error" id={errorId}>
          {error}
        </p>
      ) : null}
    </div>
  )
}
