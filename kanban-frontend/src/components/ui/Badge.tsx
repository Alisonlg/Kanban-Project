import type { ReactNode } from "react"
import { cn } from "@/lib/cn"

interface BadgeProps {
  children: ReactNode
  className?: string
  /** Cor de fundo via CSS var ou hex. Padrão: secundário. */
  color?: string
}

export function Badge({ children, className, color }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        !color && "bg-secondary text-secondary-foreground",
        className,
      )}
      style={color ? { backgroundColor: color, color: "#fff" } : undefined}
    >
      {children}
    </span>
  )
}
