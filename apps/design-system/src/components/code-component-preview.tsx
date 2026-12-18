"use client"

import { CodeBlock } from "@damaca/ui/code-block"
import { Collapsible } from "@damaca/ui/collapsible"
import { useCatalogMessages } from "@/config/catalog-locale"

export function CodeComponentPreview({
  component,
}: {
  component: "collapsible" | "codeBlock"
}) {
  const { home, preview, code } = useCatalogMessages()
  const title = component === "collapsible" ? "Collapsible" : "CodeBlock"

  return (
    <div className="component-section">
      <div className="section-intro">
        <p className="section-category">{home.actions}</p>
        <h1>{title}</h1>
        <p>{home[component]}</p>
      </div>
      <section className="panel">
        <div className="panel-title">
          <h2>{preview.title}</h2>
        </div>
        {component === "collapsible" ? (
          <Collapsible className="example-code" label={code.show}>
            <CodeBlock
              code={'<Collapsible label="View code">…</Collapsible>'}
              labels={code}
            />
          </Collapsible>
        ) : (
          <CodeBlock
            code={'import { CodeBlock } from "@damaca/ui/code-block"'}
            labels={code}
          />
        )}
      </section>
    </div>
  )
}
