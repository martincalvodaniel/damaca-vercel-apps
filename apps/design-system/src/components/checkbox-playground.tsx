"use client"

import { Checkbox } from "@damaca/ui/checkbox"
import { type ChangeEvent, useCallback, useState } from "react"
import { CodeExample } from "@/components/code-example"
import { useCatalogMessages } from "@/config/catalog-locale"

export function CheckboxPlayground() {
  const { checkbox, preview } = useCatalogMessages()
  const [checked, setChecked] = useState(false)
  const [disabled, setDisabled] = useState(false)

  const changeChecked = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setChecked(event.currentTarget.checked)
  }, [])

  const changeDisabled = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setDisabled(event.currentTarget.checked)
  }, [])

  const code = `import { Checkbox } from "@damaca/ui/checkbox"
import "@damaca/ui/styles.css"

export function Example() {
  return (
    <div data-damaca-theme="light">
      <Checkbox label={${JSON.stringify(checkbox.label)}} name="alerts"${checked ? " defaultChecked" : ""}${disabled ? " disabled" : ""} />
    </div>
  )
}`

  return (
    <div className="playground panel">
      <div className="panel-title">
        <h2>{preview.title}</h2>
      </div>
      <div className="playground-grid">
        <div className="preview">
          <Checkbox
            checked={checked}
            disabled={disabled}
            label={checkbox.label}
            onChange={changeChecked}
          />
        </div>
        <fieldset className="controls">
          <legend className="visually-hidden">{preview.controls}</legend>
          <Checkbox
            checked={disabled}
            label={preview.disabled}
            onChange={changeDisabled}
          />
        </fieldset>
      </div>
      <CodeExample code={code} />
    </div>
  )
}
