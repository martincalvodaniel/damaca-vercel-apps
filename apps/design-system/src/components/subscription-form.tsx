"use client"

import "@damaca/ui/styles.css"
import { Button } from "@damaca/ui/button"
import { TextField } from "@damaca/ui/text-field"
import {
  type ChangeEvent,
  type SubmitEvent,
  useCallback,
  useRef,
  useState,
} from "react"
import { flushSync } from "react-dom"

type FieldError = "missingName" | "missingEmail" | "invalidEmail"
type Errors = { name?: FieldError; email?: FieldError }
type SubscriptionMessages = Record<
  | FieldError
  | "name"
  | "email"
  | "emailHelp"
  | "submit"
  | "invalid"
  | "success",
  string
>

function getFieldError(field: HTMLInputElement): FieldError | undefined {
  if (!field.value.trim()) {
    return field.type === "email" ? "missingEmail" : "missingName"
  }

  return field.validity.typeMismatch ? "invalidEmail" : undefined
}

export function SubscriptionForm({
  messages,
}: {
  messages: SubscriptionMessages
}) {
  const nameInput = useRef<HTMLInputElement>(null)
  const emailInput = useRef<HTMLInputElement>(null)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<"invalid" | "success">()

  const submit = useCallback((event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()

    const name = nameInput.current
    const email = emailInput.current
    if (!name || !email) return

    const nextErrors = {
      name: getFieldError(name),
      email: getFieldError(email),
    }
    const firstInvalid = nextErrors.name
      ? name
      : nextErrors.email
        ? email
        : null

    if (firstInvalid) {
      // Render the error descriptions before moving focus to the invalid field.
      flushSync(() => {
        setErrors(nextErrors)
        setStatus("invalid")
      })
      firstInvalid.focus()
      return
    }

    setErrors({})
    setStatus("success")
  }, [])

  const edit = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    const field = event.currentTarget
    const key = field.type === "email" ? "email" : "name"
    const error = getFieldError(field)

    setErrors((previous) =>
      previous[key] ? { ...previous, [key]: error } : previous
    )
    setStatus(undefined)
  }, [])

  return (
    <form
      method="post"
      noValidate
      onSubmit={submit}
      style={{
        display: "grid",
        gap: "var(--damaca-space-4)",
        color: "var(--damaca-text)",
        fontFamily: "var(--damaca-font)",
      }}
    >
      <TextField
        error={errors.name ? messages[errors.name] : undefined}
        label={messages.name}
        name="name"
        onChange={edit}
        ref={nameInput}
        required
      />
      <TextField
        description={messages.emailHelp}
        error={errors.email ? messages[errors.email] : undefined}
        label={messages.email}
        name="email"
        onChange={edit}
        ref={emailInput}
        required
        type="email"
      />
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "var(--damaca-space-2) var(--damaca-space-3)",
          fontSize: "0.875rem",
        }}
      >
        <Button type="submit">{messages.submit}</Button>
        <output>{status ? messages[status] : ""}</output>
      </div>
    </form>
  )
}
