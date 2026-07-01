import type { ReactNode } from "react"
import type { StatusConfig } from "@/config"

interface KanbanColumnProps {
  status: StatusConfig
  count: number
  children: ReactNode
  /** Disparado ao soltar um card nesta coluna. */
  onDrop?: (statusId: number) => void
}

export function KanbanColumn({ status, count, children, onDrop }: KanbanColumnProps) {
  return (
    <section
      className="flex w-80 shrink-0 flex-col rounded-lg bg-muted"
      onDragOver={(e) => {
        if (onDrop) e.preventDefault()
      }}
      onDrop={() => onDrop?.(status.id)}
      aria-label={status.label}
    >
      <header className="flex items-center justify-between gap-2 px-3 py-3">
        <div className="flex items-center gap-2">
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: status.colorVar }}
          />
          <h3 className="text-sm font-semibold text-foreground">{status.label}</h3>
        </div>
        <span className="rounded-full bg-card px-2 py-0.5 text-xs font-medium text-muted-foreground">
          {count}
        </span>
      </header>
      <div className="flex flex-1 flex-col gap-2 overflow-y-auto px-3 pb-3">
        {children}
      </div>
    </section>
  )
}
