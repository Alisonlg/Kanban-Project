import { useState } from "react"
import type { Backlog, Board } from "@/types"
import { STATUS_COLUMNS } from "@/config"
import { KanbanColumn } from "./KanbanColumn"
import { BacklogCard } from "./BacklogCard"

interface KanbanBoardProps {
  backlogs: Backlog[]
  /** Mapa id->nome dos boards, para rotular cada card. */
  boardsById?: Record<number, Board>
  /** Mapa id->nome dos usuários, para rotular cada card. */
  userLabelById?: Record<number, string>
  onCardClick?: (backlog: Backlog) => void
  /** Move um backlog para outro status (drag and drop). */
  onStatusChange?: (backlog: Backlog, newStatus: number) => void
}

export function KanbanBoard({
  backlogs,
  boardsById,
  userLabelById,
  onCardClick,
  onStatusChange,
}: KanbanBoardProps) {
  const [dragged, setDragged] = useState<Backlog | null>(null)

  const handleDrop = (statusId: number) => {
    if (dragged && dragged.status !== statusId) {
      onStatusChange?.(dragged, statusId)
    }
    setDragged(null)
  }

  return (
    <div className="flex h-full gap-4 overflow-x-auto pb-2">
      {STATUS_COLUMNS.map((status) => {
        const items = backlogs.filter((b) => b.status === status.id)
        return (
          <KanbanColumn
            key={status.id}
            status={status}
            count={items.length}
            onDrop={onStatusChange ? handleDrop : undefined}
          >
            {items.map((backlog) => (
              <BacklogCard
                key={backlog.id}
                backlog={backlog}
                boardLabel={boardsById?.[backlog.board_id]?.nome}
                userLabel={
                  backlog.user_id != null ? userLabelById?.[backlog.user_id] : undefined
                }
                onClick={onCardClick}
                draggable={Boolean(onStatusChange)}
                onDragStart={setDragged}
              />
            ))}
            {items.length === 0 && (
              <p className="px-1 py-6 text-center text-xs text-muted-foreground">
                Nenhum item
              </p>
            )}
          </KanbanColumn>
        )
      })}
    </div>
  )
}
