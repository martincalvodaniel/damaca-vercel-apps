"use client"

import { Button, type ButtonSize, type ButtonVariant } from "@damaca/ui/button"
import { ComboBox } from "@damaca/ui/combo-box"
import { type ChangeEvent, useCallback, useState } from "react"

import { CodeExample } from "@/components/code-example"

import { useCatalogMessages } from "@/config/catalog-locale"

const variants = ["primary", "secondary", "danger"] as const

export function ButtonPlayground() {
  const { preview } = useCatalogMessages()
  const [variant, setVariant] = useState<ButtonVariant>("primary")
  const [size, setSize] = useState<ButtonSize>("medium")
  const [disabled, setDisabled] = useState(false)
  const [activationCount, setActivationCount] = useState(0)
  const action = preview.variants[variant].action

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

  const changeVariant = useCallback((value: ButtonVariant) => {
    setVariant(value)
    setActivationCount(0)
  }, [])

  const changeDisabled = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setDisabled(event.target.checked)
  }, [])

  return (
    <div className="playground panel button-playground">
      <div className="panel-title">
        <h2>{preview.title}</h2>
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
              ? preview.activationPrompt
              : `${preview.activations}: ${activationCount}`}
          </output>
        </div>
        <fieldset className="controls">
          <legend className="visually-hidden">{preview.controls}</legend>
          <ComboBox
            label={preview.variant}
            onValueChange={changeVariant}
            size={size}
            options={variants.map((value) => ({
              value,
              label: preview.variants[value].name,
            }))}
            value={variant}
          />
          <ComboBox<ButtonSize>
            label={preview.size}
            onValueChange={setSize}
            size={size}
            options={[
              { value: "medium", label: preview.medium },
              { value: "small", label: preview.small },
            ]}
            value={size}
          />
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
