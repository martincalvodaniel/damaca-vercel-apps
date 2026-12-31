"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { HomeIcon } from "@/components/ui/home-icon"
import { SettingsIcon } from "@/components/ui/settings-icon"
import { navigationDestinations } from "@/config/navigation"

export function AppNavigation() {
  const pathname = usePathname()
  return (
    <nav
      aria-label="Navegación principal"
      className="fixed inset-x-0 bottom-0 z-30 bg-linear-to-br from-[#0c302c] to-[#101e2c] px-1.5 pt-1 pb-[calc(0.25rem+env(safe-area-inset-bottom))] shadow-sm md:sticky md:top-0 md:pb-1"
    >
      <ul className="mx-auto flex max-w-4xl gap-1">
        {navigationDestinations.map((destination) => {
          const active =
            pathname === destination.href ||
            (destination.href !== "/" &&
              pathname.startsWith(`${destination.href}/`))
          return (
            <li key={destination.id} className="flex-1">
              <Link
                href={destination.href}
                onClick={
                  destination.id === "home"
                    ? () => window.dispatchEvent(new Event("pocha:home"))
                    : undefined
                }
                aria-current={active ? "page" : undefined}
                className="flex min-h-10 items-center justify-center gap-2 rounded-lg text-sm font-semibold text-slate-200 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-emerald-300 aria-[current=page]:bg-emerald-300/15 aria-[current=page]:text-emerald-300"
              >
                {destination.id === "settings" ? (
                  <SettingsIcon />
                ) : (
                  <HomeIcon />
                )}
                {destination.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
