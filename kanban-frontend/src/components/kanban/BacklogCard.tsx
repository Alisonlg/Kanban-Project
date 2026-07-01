import type { Backlog } from "@/types"
import { Badge } from "@/components/ui/Badge"
import { GripVertical } from "lucide-react"

interface BacklogCardProps {
  backlog: Backlog
  /** Rótulo do board ao qual o backlog pertence (exibido no card). */
  boardLabel?: string
  /** Rótulo do usuário responsável (exibido no card). */
  userLabel?: string
  onClick?: (backlog: Backlog) => void
  /** Handlers de drag para movimentação entre colunas. */
  onDragStart?: (backlog: Backlog) => void
  draggable?: boolean
}

export function BacklogCard({
  backlog,
  boardLabel,
  userLabel,
  onClick,
  onDragStart,
  draggable = false,
}: BacklogCardProps) {
  return (
    <article
      draggable={draggable}
      onDragStart={() => onDragStart?.(backlog)}
      onClick={() => onClick?.(backlog)}
      className="group cursor-pointer rounded-lg border border-border bg-card p-3 shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="flex items-start gap-2">
        {draggable && (
          <GripVertical className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
        )}
        <div className="min-w-0 flex-1">
          <h4 className="truncate text-sm font-semibold text-card-foreground">
            {backlog.titulo}
          </h4>
          {backlog.descricao && (
            <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
              {backlog.descricao}
            </p>
          )}
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            {boardLabel && <Badge>{boardLabel}</Badge>}
            {userLabel && (
              <Badge className="bg-accent text-accent-foreground">{userLabel}</Badge>
            )}
            <span className="ml-auto text-[10px] text-muted-foreground">
              #{backlog.id}
            </span>
          </div>
        </div>
      </div>
    </article>
  )
}
