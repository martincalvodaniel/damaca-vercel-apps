"use client"

import { useCallback, useState } from "react"
import { IconButton } from "./icon-button"

const copyIcon = (
  <svg
    aria-hidden="true"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M8 8h12v12H8V8ZM4 16V4h12" />
  </svg>
)

export function CodeBlock({
  code,
  labels,
}: {
  code: string
  labels: { copy: string; copied: string; failed: string }
}) {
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
    <div className="damaca-code-block">
      <div className="damaca-code-toolbar">
        <output>
          {feedback?.code === code ? labels[feedback.status] : ""}
        </output>
        <IconButton
          icon={copyIcon}
          label={labels.copy}
          onClick={copyCode}
          size="small"
          title={labels.copy}
          variant="secondary"
        />
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  )
}
