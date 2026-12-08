"use client"

import { Button, type ButtonSize, type ButtonVariant } from "@damaca/ui/button"
import { type ChangeEvent, useCallback, useState } from "react"

import { CodeExample } from "@/components/code-example"

const variants = [
  { value: "primary", name: "Primario", action: "Guardar cambios" },
  { value: "secondary", name: "Secundario", action: "Ver detalles" },
  { value: "danger", name: "Destructivo", action: "Eliminar elemento" },
] as const

export function ButtonPlayground() {
  const [variant, setVariant] = useState<ButtonVariant>("primary")
  const [size, setSize] = useState<ButtonSize>("medium")
  const [disabled, setDisabled] = useState(false)
  const [activationCount, setActivationCount] = useState(0)
  const action =
    variants.find((option) => option.value === variant)?.action ??
    variants[0].action

  const props = [
    variant !== "primary" ? `variant="${variant}"` : "",
    size !== "medium" ? `size="${size}"` : "",
    disabled ? "disabled" : "",
  ].filter(Boolean)
  const openingTag = ["<Button", ...props].join(" ")
  const example = `import { Button } from "@damaca/ui/button"
import "@damaca/ui/styles.css"

export function Example() {
  return (
    <div data-damaca-theme="light">
      ${openingTag}>
        ${action}
      </Button>
    </div>
  )
}`

  const activateButton = useCallback(() => {
    setActivationCount((count) => count + 1)
  }, [])

  const changeVariant = useCallback((event: ChangeEvent<HTMLSelectElement>) => {
    const selected = variants.find(
      (option) => option.value === event.target.value
    )
    if (selected) {
      setVariant(selected.value)
      setActivationCount(0)
    }
  }, [])

  const changeSize = useCallback((event: ChangeEvent<HTMLSelectElement>) => {
    setSize(event.target.value === "small" ? "small" : "medium")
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
        <div className="preview">
          <Button
            disabled={disabled}
            onClick={activateButton}
            size={size}
            variant={variant}
          >
            {action}
          </Button>
          <output className="preview-status">
            {activationCount === 0
              ? "Pulsa el botón para probarlo."
              : `Activaciones: ${activationCount}`}
          </output>
        </div>
        <fieldset className="controls">
          <legend className="visually-hidden">
            Controles de la vista previa
          </legend>
          <label>
            Variante
            <select onChange={changeVariant} value={variant}>
              {variants.map(({ value, name }) => (
                <option key={value} value={value}>
                  {name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Tamaño
            <select onChange={changeSize} value={size}>
              <option value="medium">Mediano</option>
              <option value="small">Pequeño</option>
            </select>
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
