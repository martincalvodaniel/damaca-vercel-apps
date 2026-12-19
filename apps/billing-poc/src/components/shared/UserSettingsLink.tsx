import Image from "next/image"
import Link from "next/link"

interface UserSettingsLinkProps {
  user: {
    image?: string | null
  }
  onNavigate?: () => void
  active?: boolean
}

export default function UserSettingsLink({
  user,
  onNavigate,
  active = false,
}: UserSettingsLinkProps) {
  return (
    <Link
      href="/settings"
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      aria-label="Configuración de usuario"
      className="flex size-11 shrink-0 items-center justify-center rounded-md text-zinc-700 hover:bg-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:text-zinc-200 dark:hover:bg-zinc-800 dark:focus:ring-offset-zinc-900"
    >
      {user.image ? (
        <Image
          src={user.image}
          alt=""
          width={32}
          height={32}
          className="size-8 rounded-full"
          referrerPolicy="no-referrer"
        />
      ) : (
        <svg
          aria-hidden="true"
          className="size-6"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <circle cx="12" cy="8" r="4" />
          <path strokeLinecap="round" d="M4 21a8 8 0 0 1 16 0" />
        </svg>
      )}
    </Link>
  )
}
