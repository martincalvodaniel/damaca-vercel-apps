"use client"

import { useRouter } from "next/navigation"
import { useId, useState } from "react"
import { signOut, useSession } from "@/lib/auth/auth-client"

export default function AccountSettings() {
  const titleId = useId()
  const router = useRouter()
  const { data: session } = useSession()
  const [isSigningOut, setIsSigningOut] = useState(false)
  const [signOutFailed, setSignOutFailed] = useState(false)
  const user = session?.user

  if (!user) return null

  async function handleSignOut() {
    setIsSigningOut(true)
    setSignOutFailed(false)

    try {
      const result = await signOut()
      if (!result.error) {
        router.push("/auth/signin")
        return
      }
    } catch {
      // Allow retry after transport failures.
    }

    setSignOutFailed(true)
    setIsSigningOut(false)
  }

  return (
    <section
      aria-labelledby={titleId}
      className="rounded-lg border border-zinc-200 bg-white p-4 shadow-sm sm:p-6 dark:border-zinc-800 dark:bg-zinc-900"
    >
      <h2
        id={titleId}
        className="text-lg font-semibold text-zinc-900 dark:text-zinc-100"
      >
        Cuenta
      </h2>
      <p className="mt-2 wrap-anywhere text-sm font-medium text-zinc-900 dark:text-zinc-100">
        {user.name}
      </p>
      <p className="wrap-anywhere text-sm text-zinc-500 dark:text-zinc-400">
        {user.email}
      </p>
      <button
        type="button"
        onClick={handleSignOut}
        disabled={isSigningOut}
        className="mt-3 min-h-11 rounded-md border border-zinc-300 px-3 text-sm font-medium text-zinc-700 hover:bg-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-60 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800 dark:focus:ring-offset-zinc-900"
      >
        {isSigningOut ? "Cerrando sesión…" : "Cerrar sesión"}
      </button>
      {signOutFailed ? (
        <p role="alert" className="mt-2 text-sm text-red-600 dark:text-red-400">
          No se pudo cerrar la sesión. Inténtalo de nuevo.
        </p>
      ) : null}
    </section>
  )
}
