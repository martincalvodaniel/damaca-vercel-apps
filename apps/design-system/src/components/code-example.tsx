"use client"

import { Button } from "@damaca/ui/button"
import { useCallback, useState } from "react"

export function CodeExample({ code }: { code: string }) {
  const [feedback, setFeedback] = useState<{ code: string; message: string }>()

  const copyCode = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(code)
      setFeedback({ code, message: "Código copiado." })
    } catch {
      setFeedback({
        code,
        message: "Selecciona el código para copiarlo manualmente.",
      })
    }
  }, [code])

  return (
    <details className="example-code">
      <summary>Ver código</summary>
      <div className="example-actions">
        <Button onClick={copyCode} size="small" variant="secondary">
          Copiar código
        </Button>
        <output>{feedback?.code === code ? feedback.message : ""}</output>
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </details>
  )
}
