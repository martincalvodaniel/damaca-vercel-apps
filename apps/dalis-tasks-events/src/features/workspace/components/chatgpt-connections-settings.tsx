"use client"

import { type ToggleEvent, useCallback, useRef, useState } from "react"
import useSWR from "swr"
import { DisconnectChatGptButton } from "@/features/auth/components/disconnect-chatgpt-button"
import {
  disconnectChatGpt,
  readChatGptConnections,
} from "@/features/auth/mcp-connection-actions"

const dateFormat = new Intl.DateTimeFormat("es", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "UTC",
})

export function ChatGptConnectionsSettings({
  userId,
  epoch,
}: {
  userId: string
  epoch: string
}) {
  const summary = useRef<HTMLElement>(null)
  const [open, setOpen] = useState(false)
  const {
    data: connections,
    error,
    mutate,
  } = useSWR(
    open ? ["dalis:chatgpt-connections", userId, epoch] : null,
    ([, userId]) => readChatGptConnections(userId),
    { shouldRetryOnError: false }
  )

  const disconnect = useCallback(
    async (connectionId: string) => {
      await disconnectChatGpt({ userId, connectionId })
      await mutate(
        (current) => current?.filter(({ id }) => id !== connectionId),
        { revalidate: false }
      )
      requestAnimationFrame(() => summary.current?.focus())
    },
    [mutate, userId]
  )
  const toggle = useCallback((event: ToggleEvent<HTMLDetailsElement>) => {
    setOpen(event.currentTarget.open)
  }, [])
  const retry = useCallback(() => {
    void mutate().catch(() => undefined)
  }, [mutate])

  return (
    <details
      className="mt-3 rounded-lg border border-zinc-200 px-3 text-sm dark:border-zinc-800"
      onToggle={toggle}
    >
      <summary
        ref={summary}
        className="min-h-11 cursor-pointer py-3 font-medium"
      >
        Conexiones de ChatGPT
      </summary>
      {open ? (
        <div className="space-y-2 pb-3">
          {error ? (
            <>
              <p
                role="alert"
                className="text-xs text-red-700 dark:text-red-300"
              >
                No se pudieron consultar las conexiones.
              </p>
              <button
                type="button"
                onClick={retry}
                className="min-h-11 rounded-lg border border-zinc-300 px-3 font-medium dark:border-zinc-700"
              >
                Volver a intentarlo
              </button>
            </>
          ) : !connections ? (
            <p
              role="status"
              className="text-xs text-zinc-600 dark:text-zinc-400"
            >
              Cargando conexiones…
            </p>
          ) : connections.length === 0 ? (
            <p
              role="status"
              className="text-xs text-zinc-600 dark:text-zinc-400"
            >
              No hay conexiones activas.
            </p>
          ) : (
            <ul className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {connections.map(({ id, createdAt, canCreate }) => (
                <li
                  key={id}
                  className="flex flex-wrap items-center justify-between gap-2 py-2 first:pt-0 last:pb-0"
                >
                  <div>
                    <p className="font-medium">
                      {canCreate ? "Lectura y creación" : "Solo lectura"}
                    </p>
                    <time
                      dateTime={createdAt}
                      className="text-xs text-zinc-600 dark:text-zinc-400"
                    >
                      {dateFormat.format(new Date(createdAt))} UTC
                    </time>
                  </div>
                  <DisconnectChatGptButton
                    connectionId={id}
                    onDisconnect={disconnect}
                  />
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}
    </details>
  )
}
