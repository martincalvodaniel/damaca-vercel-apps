import type { ComponentProps, ReactNode } from "react"

export function Collapsible({
  label,
  children,
  ...props
}: Omit<ComponentProps<"details">, "children"> & {
  label: string
  children: ReactNode
}) {
  return (
    <details {...props}>
      <summary>{label}</summary>
      {children}
    </details>
  )
}
