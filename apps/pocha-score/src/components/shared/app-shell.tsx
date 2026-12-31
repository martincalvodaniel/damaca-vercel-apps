import type { ReactNode } from "react"
import { AppNavigation } from "@/components/shared/app-navigation"

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <>
      <AppNavigation />
      <div className="pb-[var(--navigation-height)] md:pb-0">{children}</div>
    </>
  )
}
