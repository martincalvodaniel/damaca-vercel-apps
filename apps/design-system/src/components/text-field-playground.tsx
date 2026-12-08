"use client"

import { TextField } from "@damaca/ui/text-field"
import { type ChangeEvent, useCallback, useState } from "react"
import { CodeExample } from "@/components/code-example"

import { useCatalogMessages } from "@/config/catalog-locale"

export function TextFieldPlayground() {
  const { preview, subscription } = useCatalogMessages()
  const label = preview.email
  const description = preview.emailHelp
  const error = subscription.form.invalidEmail
  const [showError, setShowError] = useState(false)
  const [disabled, setDisabled] = useState(false)
  const [editedEmail, setEditedEmail] = useState<string>()
  const email = editedEmail ?? preview.emailExample
  const example = `import { TextField } from "@damaca/ui/text-field"
import "@damaca/ui/styles.css"

export function Example() {
  return (
    <div data-damaca-theme="light">
      <TextField
        label={${JSON.stringify(label)}}
        description={${JSON.stringify(description)}}
        type="email"
        name="email"
        defaultValue={${JSON.stringify(email)}}${showError ? `\n        error={${JSON.stringify(error)}}` : ""}${disabled ? "\n        disabled" : ""}
      />
    </div>
  )
}`

  const changeError = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setShowError(event.target.checked)
  }, [])

  const changeEmail = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setEditedEmail(event.target.value)
  }, [])

  const changeDisabled = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setDisabled(event.target.checked)
  }, [])

  return (
    <div className="playground panel">
      <div className="panel-title">
        <h2>{preview.title}</h2>
      </div>
      <div className="playground-grid">
        <div className="preview text-field-preview">
          <TextField
            description={description}
            disabled={disabled}
            error={showError ? error : undefined}
            label={label}
            name="email"
            onChange={changeEmail}
            type="email"
            value={email}
          />
        </div>
        <fieldset className="controls">
          <legend className="visually-hidden">{preview.controls}</legend>
          <label className="disabled-control">
            <input checked={showError} onChange={changeError} type="checkbox" />
            {preview.showError}
          </label>
          <label className="disabled-control">
            <input
              checked={disabled}
              onChange={changeDisabled}
              type="checkbox"
            />
            {preview.disabled}
          </label>
        </fieldset>
      </div>
      <CodeExample code={example} />
    </div>
  )
}
