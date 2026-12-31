import type { ReactNode } from "react"
import { AppNavigation } from "@/components/shared/app-navigation"

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <>
      <AppNavigation />
      <div className="pt-[calc(0.5rem+env(safe-area-inset-top,0px))] pb-[var(--navigation-height)] md:py-0">
        {children}
      </div>
    </>
  )
}
