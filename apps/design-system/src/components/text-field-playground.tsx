"use client"

import { TextField } from "@damaca/ui/text-field"
import { type ChangeEvent, useCallback, useState } from "react"
import { CodeExample } from "@/components/code-example"

const label = "Correo electrónico"
const description = "Usa la dirección donde quieres recibir avisos."
const error = "Escribe un correo válido, como nombre@ejemplo.com."

export function TextFieldPlayground() {
  const [showError, setShowError] = useState(false)
  const [disabled, setDisabled] = useState(false)
  const [email, setEmail] = useState("nombre@ejemplo.com")
  const example = `import { TextField } from "@damaca/ui/text-field"
import "@damaca/ui/styles.css"

export function Example() {
  return (
    <div data-damaca-theme="light">
      <TextField
        label="${label}"
        description="${description}"
        type="email"
        name="email"
        defaultValue={${JSON.stringify(email)}}${showError ? `\n        error="${error}"` : ""}${disabled ? "\n        disabled" : ""}
      />
    </div>
  )
}`

  const changeError = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setShowError(event.target.checked)
  }, [])

  const changeEmail = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value)
  }, [])

  const changeDisabled = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setDisabled(event.target.checked)
  }, [])

  return (
    <div className="playground panel">
      <div className="panel-title">
        <h2>Vista previa</h2>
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
          <legend className="visually-hidden">
            Controles de la vista previa
          </legend>
          <label className="disabled-control">
            <input checked={showError} onChange={changeError} type="checkbox" />
            Mostrar error
          </label>
          <label className="disabled-control">
            <input
              checked={disabled}
              onChange={changeDisabled}
              type="checkbox"
            />
            Desactivado
          </label>
        </fieldset>
      </div>
      <CodeExample code={example} />
    </div>
  )
}
