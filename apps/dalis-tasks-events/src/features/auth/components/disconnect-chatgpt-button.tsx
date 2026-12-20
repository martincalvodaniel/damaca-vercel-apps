"use client"

import { useCallback, useRef, useState } from "react"
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog"
import { disconnectChatGpt } from "@/features/auth/mcp-connection-actions"

export function DisconnectChatGptButton({
  connectionId,
}: {
  connectionId: string
}) {
  const trigger = useRef<HTMLButtonElement>(null)
  const [confirming, setConfirming] = useState(false)
  const [busy, setBusy] = useState(false)

  const open = useCallback(() => setConfirming(true), [])
  const close = useCallback(() => {
    setConfirming(false)
    trigger.current?.focus()
  }, [])
  const confirm = useCallback(async () => {
    const form = new FormData()
    form.set("connection", connectionId)
    setBusy(true)
    try {
      await disconnectChatGpt(form)
      close()
    } finally {
      setBusy(false)
    }
  }, [close, connectionId])

  return (
    <>
      <button
        ref={trigger}
        type="button"
        onClick={open}
        className="min-h-11 rounded-xl border border-zinc-300 px-3 text-sm font-medium dark:border-zinc-700"
      >
        Desconectar
      </button>
      {confirming ? (
        <ConfirmationDialog
          heading="¿Desconectar ChatGPT?"
          confirmLabel="Desconectar"
          pendingLabel="Desconectando…"
          failureMessage="No se pudo desconectar. Inténtalo de nuevo."
          busy={busy}
          onClose={close}
          onConfirm={confirm}
        >
          <p className="mt-2 text-sm">
            Esta conexión perderá acceso a tus tareas.
          </p>
        </ConfirmationDialog>
      ) : null}
    </>
  )
}
