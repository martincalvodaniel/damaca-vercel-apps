"use client"

import { CodeBlock } from "@damaca/ui/code-block"
import { Collapsible } from "@damaca/ui/collapsible"
import { useCatalogMessages } from "@/config/catalog-locale"

export function CodeExample({ code }: { code: string }) {
  const messages = useCatalogMessages().code

  return (
    <Collapsible className="example-code" label={messages.show}>
      <CodeBlock code={code} labels={messages} />
    </Collapsible>
  )
}
