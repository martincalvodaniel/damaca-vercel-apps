"use client"

import { oauthProviderClient } from "@better-auth/oauth-provider/client"
import { createAuthClient } from "better-auth/react"
import { useCallback, useState } from "react"
import { ErrorBanner } from "@/components/ui/error-banner"

const client = createAuthClient({ plugins: [oauthProviderClient()] })

type ConnectCardProps =
  | { step: "sign-in" }
  | {
      step: "consent"
      email: string
      requestedScopes: string[]
      createScope: string
    }

export function ChatGptConnectCard(props: ConnectCardProps) {
  const [pending, setPending] = useState(false)
  const [failed, setFailed] = useState(false)
  const canChooseCreation =
    props.step === "consent" &&
    props.requestedScopes.includes(props.createScope)

  const submit = useCallback(
    async (decision: "read" | "create" | "deny") => {
      setPending(true)
      setFailed(false)
      try {
        const result =
          props.step === "sign-in"
            ? await client.signIn.social({
                provider: "google",
                callbackURL: "/workspace",
              })
            : await client.oauth2.consent({
                accept: decision !== "deny",
                ...(decision === "read" && {
                  scope: props.requestedScopes
                    .filter((scope) => scope !== props.createScope)
                    .join(" "),
                }),
              })
        if (result.error || !result.data?.url)
          throw new Error("OAuth could not continue")
        window.location.assign(result.data.url)
      } catch {
        setPending(false)
        setFailed(true)
      }
    },
    [props]
  )
  const allowRead = useCallback(() => void submit("read"), [submit])
  const allowCreate = useCallback(() => void submit("create"), [submit])
  const deny = useCallback(() => void submit("deny"), [submit])

  return (
    <main className="mx-auto grid min-h-dvh max-w-md place-items-center px-3 py-6">
      <section className="w-full space-y-3 rounded-xl border border-zinc-200 p-4 dark:border-zinc-800">
        <h1 className="text-xl font-semibold">Conectar ChatGPT</h1>
        {props.step === "sign-in" ? (
          <p className="text-sm">Inicia sesión con tu cuenta de Dalis.</p>
        ) : (
          <p className="text-sm wrap-anywhere">
            Elige qué puede hacer ChatGPT con las tareas de {props.email}.
          </p>
        )}
        {failed ? (
          <ErrorBanner>
            No se pudo conectar. Vuelve a intentarlo desde ChatGPT.
          </ErrorBanner>
        ) : null}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            disabled={pending}
            onClick={allowRead}
            className="min-h-11 rounded-xl bg-emerald-700 px-3 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-60"
          >
            {props.step === "sign-in"
              ? "Continuar con Google"
              : "Permitir solo lectura"}
          </button>
          {canChooseCreation ? (
            <button
              type="button"
              disabled={pending}
              onClick={allowCreate}
              className="min-h-11 rounded-xl border border-zinc-300 px-3 text-sm font-medium disabled:opacity-60 dark:border-zinc-700"
            >
              Permitir leer y crear
            </button>
          ) : null}
          {props.step === "consent" ? (
            <button
              type="button"
              disabled={pending}
              onClick={deny}
              className="min-h-11 rounded-xl border border-zinc-300 px-3 text-sm font-medium disabled:opacity-60 dark:border-zinc-700"
            >
              Cancelar
            </button>
          ) : null}
        </div>
      </section>
    </main>
  )
}
