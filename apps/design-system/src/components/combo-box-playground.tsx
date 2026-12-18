"use client"

import { ComboBox } from "@damaca/ui/combo-box"
import { useState } from "react"
import { CodeExample } from "@/components/code-example"
import { useCatalogMessages } from "@/config/catalog-locale"

const frequencies = ["daily", "weekly", "monthly"] as const

export function ComboBoxPlayground() {
  const { comboBox, preview } = useCatalogMessages()
  const [frequency, setFrequency] =
    useState<(typeof frequencies)[number]>("weekly")
  const options = frequencies.map((value) => ({
    value,
    label: comboBox[value],
  }))
  const example = `"use client"

import { ComboBox } from "@damaca/ui/combo-box"
import "@damaca/ui/styles.css"
import { useState } from "react"

const options = ${JSON.stringify(options, null, 2)} as const

export function Example() {
  const [value, setValue] = useState<(typeof options)[number]["value"]>(${JSON.stringify(frequency)})

  return (
    <div data-damaca-theme="light">
      <ComboBox label={${JSON.stringify(comboBox.label)}} options={options} value={value} onValueChange={setValue} />
    </div>
  )
}`

  return (
    <div className="playground panel">
      <div className="panel-title">
        <h2>{preview.title}</h2>
      </div>
      <div className="preview combo-box-preview">
        <ComboBox
          label={comboBox.label}
          options={options}
          value={frequency}
          onValueChange={setFrequency}
        />
      </div>
      <CodeExample code={example} />
    </div>
  )
}
