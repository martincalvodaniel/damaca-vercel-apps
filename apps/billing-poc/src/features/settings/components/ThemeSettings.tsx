"use client"

import { type ChangeEvent, useCallback, useId, useState } from "react"
import Toast from "@/components/ui/Toast"
import { THEME_IDS, type ThemeId } from "@/lib/domain/entities/user-preferences"
import { useUpdateUserPreferences } from "../hooks/useUserPreferences"
import { useUserTheme } from "./UserThemeProvider"

const THEME_LABELS: Record<ThemeId, string> = {
  original: "Original",
  olive: "Oliva y terracota",
  orange: "Naranja",
}

export default function ThemeSettings() {
  const groupName = useId()
  const descriptionId = useId()
  const { theme, userKey } = useUserTheme()
  const { trigger, isMutating } = useUpdateUserPreferences(userKey)
  const [error, setError] = useState("")
  const [saved, setSaved] = useState(false)

  const closeToast = useCallback(() => setSaved(false), [])
  const handleThemeChange = useCallback(
    async (event: ChangeEvent<HTMLInputElement>) => {
      const nextTheme = THEME_IDS.find(
        (option) => option === event.target.value
      )
      if (!nextTheme || nextTheme === theme || isMutating) return
      setError("")
      setSaved(false)
      try {
        await trigger({ theme: nextTheme })
        setSaved(true)
      } catch {
        setError("No se pudo guardar el tema. Inténtalo de nuevo.")
      }
    },
    [isMutating, theme, trigger]
  )

  return (
    <section className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm sm:p-6 dark:border-zinc-800 dark:bg-zinc-900">
      <fieldset aria-describedby={descriptionId} disabled={isMutating}>
        <legend className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          Tema
        </legend>
        <div className="mt-3 grid max-w-xl grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
          {THEME_IDS.map((option) => (
            <label
              key={option}
              className="flex min-w-0 cursor-pointer flex-col gap-2 rounded-lg border border-zinc-300 p-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 has-checked:border-blue-600 has-checked:bg-blue-50 has-focus-visible:ring-2 has-focus-visible:ring-blue-500 has-focus-visible:ring-offset-2 has-disabled:cursor-wait last:odd:col-span-2 sm:p-3 sm:last:odd:col-span-1 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800 dark:has-checked:border-blue-400 dark:has-checked:bg-blue-950"
            >
              <span
                aria-hidden="true"
                data-theme-sample={option}
                className="grid h-10 grid-cols-4 overflow-hidden rounded-md border border-[var(--palette-neutral-300)] dark:border-[var(--palette-neutral-700)]"
              >
                <span className="bg-[var(--palette-neutral-50)] dark:bg-[var(--palette-neutral-950)]" />
                <span className="bg-[var(--palette-primary-600)]" />
                <span className="bg-[var(--palette-success-600)]" />
                <span className="bg-[var(--palette-danger-600)]" />
              </span>
              <span className="flex items-start gap-2">
                <input
                  type="radio"
                  name={groupName}
                  value={option}
                  checked={theme === option}
                  onChange={handleThemeChange}
                  className="mt-0.5 size-4 shrink-0"
                />
                {THEME_LABELS[option]}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-3 space-y-2">
        <p
          id={descriptionId}
          className="text-sm text-zinc-500 dark:text-zinc-400"
        >
          Se guarda en tu cuenta y se aplica en todos tus dispositivos. El modo
          claro u oscuro sigue la configuración del sistema.
        </p>
        <p
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="text-sm text-zinc-600 empty:sr-only dark:text-zinc-300"
        >
          {isMutating ? "Guardando tema…" : ""}
        </p>
        {error ? (
          <p role="alert" className="text-sm text-red-600 dark:text-red-400">
            {error}
          </p>
        ) : null}
      </div>
      {saved ? <Toast message="Tema guardado" onClose={closeToast} /> : null}
    </section>
  )
}
