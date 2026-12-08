"use client"

import { Button } from "@damaca/ui/button"
import { useCallback, useState } from "react"

import { useCatalogMessages } from "@/config/catalog-locale"

export function CodeExample({ code }: { code: string }) {
  const messages = useCatalogMessages().code
  const [feedback, setFeedback] = useState<{
    code: string
    status: "copied" | "failed"
  }>()

  const copyCode = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(code)
      setFeedback({ code, status: "copied" })
    } catch {
      setFeedback({ code, status: "failed" })
    }
  }, [code])

  return (
    <details className="example-code">
      <summary>{messages.show}</summary>
      <div className="example-actions">
        <Button onClick={copyCode} size="small" variant="secondary">
          {messages.copy}
        </Button>
        <output>
          {feedback?.code === code ? messages[feedback.status] : ""}
        </output>
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </details>
  )
}
