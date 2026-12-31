"use client"

import { useCallback, useRef, useState } from "react"
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog"

export function DisconnectChatGptButton({
  connectionId,
  onDisconnect,
}: {
  connectionId: string
  onDisconnect: (connectionId: string) => Promise<void>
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
    setBusy(true)
    try {
      await onDisconnect(connectionId)
    } finally {
      setBusy(false)
    }
  }, [connectionId, onDisconnect])

  return (
    <>
      <button
        ref={trigger}
        type="button"
        onClick={open}
        className="min-h-11 rounded-lg border border-zinc-300 px-3 font-medium dark:border-zinc-700"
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
