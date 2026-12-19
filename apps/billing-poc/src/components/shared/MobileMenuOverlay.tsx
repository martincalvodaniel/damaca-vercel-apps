"use client"
import Link from "next/link"
import { useRef } from "react"
import { useFocusTrap } from "@/hooks/useFocusTrap"
import UserSettingsLink from "./UserSettingsLink"
export interface NavItem {
  href: string
  label: string
  matches: (pathname: string) => boolean
}
interface MobileMenuOverlayProps {
  items: readonly NavItem[]
  pathname: string
  user: { image?: string | null } | null | undefined
  buildLinkClass: (isActive: boolean) => string
  onClose: () => void
}
export default function MobileMenuOverlay({
  items,
  pathname,
  user,
  buildLinkClass,
  onClose,
}: MobileMenuOverlayProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  useFocusTrap(panelRef, true)
  return (
    <div className="fixed inset-0 z-50 xl:hidden">
      <button
        type="button"
        onClick={onClose}
        aria-label="Cerrar menú de navegación"
        className="absolute inset-0 bg-black/50"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menú de navegación"
        className="absolute bottom-0 right-0 top-0 w-64 overflow-y-auto bg-white p-6 shadow-xl dark:bg-zinc-900"
      >
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            Billing
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar menú de navegación"
            className="min-h-11 min-w-11 rounded-md p-2 text-zinc-700 hover:bg-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="space-y-1">
          {items.map((item) => {
            const isActive = item.matches(pathname)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={buildLinkClass(isActive)}
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
              </Link>
            )
          })}
        </div>

        {user ? (
          <div className="mt-4 flex border-t border-zinc-200 pt-2 dark:border-zinc-700">
            <UserSettingsLink
              user={user}
              onNavigate={onClose}
              active={pathname === "/settings"}
            />
          </div>
        ) : null}
      </div>
    </div>
  )
}
