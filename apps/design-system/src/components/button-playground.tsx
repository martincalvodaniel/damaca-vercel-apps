"use client"

import { Button, type ButtonSize, type ButtonVariant } from "@damaca/ui/button"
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

  const changeVariant = useCallback((event: ChangeEvent<HTMLSelectElement>) => {
    const selected = variants.find((variant) => variant === event.target.value)
    if (selected) {
      setVariant(selected)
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
          <label>
            {preview.variant}
            <select onChange={changeVariant} value={variant}>
              {variants.map((value) => (
                <option key={value} value={value}>
                  {preview.variants[value].name}
                </option>
              ))}
            </select>
          </label>
          <label>
            {preview.size}
            <select onChange={changeSize} value={size}>
              <option value="medium">{preview.medium}</option>
              <option value="small">{preview.small}</option>
            </select>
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
