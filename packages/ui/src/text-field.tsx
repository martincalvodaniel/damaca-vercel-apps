import { type ComponentProps, useId } from "react"

type TextFieldType = "text" | "email" | "password" | "search" | "tel" | "url"

export type TextFieldProps = Omit<
  ComponentProps<"input">,
  "children" | "type"
> & {
  label: string
  description?: string
  error?: string
  type?: TextFieldType
}

export function TextField({
  label,
  description,
  error,
  id,
  type = "text",
  className,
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
      <input
        {...props}
        aria-describedby={descriptionIds || undefined}
        aria-invalid={error ? true : invalid}
        className={
          className ? `damaca-text-input ${className}` : "damaca-text-input"
        }
        id={inputId}
        type={type}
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
