"use client"

import { type ReactNode, useId } from "react"
import { CodeExample } from "@/components/code-example"
import { useCatalogMessages } from "@/config/catalog-locale"
import { catalogSections } from "@/config/catalog-sections"

const componentNames = {
  button: "Button",
  checkbox: "Checkbox",
  comboBox: "ComboBox",
  textField: "TextField",
}

export function ComponentDocumentation({
  component,
  children,
}: {
  component: keyof typeof componentNames
  children: ReactNode
}) {
  const { docs, shell } = useCatalogMessages()
  const usageId = useId()
  const componentDocs = docs[component]

  return (
    <div className="component-section">
      <div className="section-intro">
        <p className="section-category">{componentDocs.category}</p>
        <h1>{componentNames[component]}</h1>
        <p>{componentDocs.introduction}</p>
      </div>
      {children}
      <section aria-labelledby={usageId} className="usage panel">
        <h2 id={usageId}>{componentDocs.usageTitle}</h2>
        <dl className="usage-grid">
          {componentDocs.usage.map(([prop, description]) => (
            <div key={prop}>
              <dt>
                <code>{prop}</code>
              </dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
        <details className="button-api">
          <summary>{docs.apiTitle}</summary>
          <dl className="api-list">
            {componentDocs.api.map(([label, description]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
        </details>
      </section>
      {component === "button" ? (
        <div className="panel icon-button-docs" id={catalogSections.iconButton}>
          <div className="panel-title">
            <h2>IconButton</h2>
            <p>{docs.iconButton}</p>
          </div>
          <CodeExample
            code={`import { IconButton } from "@damaca/ui/icon-button"
import "@damaca/ui/styles.css"

export function Example() {
  return (
    <div data-damaca-theme="light">
      <IconButton icon="☾" label={${JSON.stringify(shell.dark)}} variant="secondary" />
    </div>
  )
}`}
          />
        </div>
      ) : null}
    </div>
  )
}
