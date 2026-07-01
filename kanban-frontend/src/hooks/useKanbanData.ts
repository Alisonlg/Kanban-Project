import { useCallback, useEffect, useState } from "react"
import { getBoards, getBoard } from "@/services/boardService"
import type { Backlog, Board } from "@/types"

interface KanbanData {
  boards: Board[]
  boardsById: Record<number, Board>
  backlogs: Backlog[]
  loading: boolean
  error: string | null
  reload: () => Promise<void>
  /** Atualiza um backlog localmente (otimista). */
  patchBacklog: (id: number, patch: Partial<Backlog>) => void
  removeBacklog: (id: number) => void
}

/**
 * Carrega todos os boards acessíveis e agrega os backlogs de cada um.
 * Com acesso total (admin), todos os backlogs aparecem no mesmo Kanban.
 */
export function useKanbanData(): KanbanData {
  const [boards, setBoards] = useState<Board[]>([])
  const [backlogs, setBacklogs] = useState<Backlog[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const list = await getBoards()
      setBoards(list)

      // Busca o detalhe (com backlogs) de cada board em paralelo.
      const details = await Promise.all(list.map((b) => getBoard(b.id)))
      const allBacklogs = details.flatMap((d) => d.backlogs ?? [])
      setBacklogs(allBacklogs)
    } catch {
      setError("Não foi possível carregar os dados do Kanban.")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const boardsById = boards.reduce<Record<number, Board>>((acc, b) => {
    acc[b.id] = b
    return acc
  }, {})

  const patchBacklog = useCallback((id: number, patch: Partial<Backlog>) => {
    setBacklogs((prev) => prev.map((b) => (b.id === id ? { ...b, ...patch } : b)))
  }, [])

  const removeBacklog = useCallback((id: number) => {
    setBacklogs((prev) => prev.filter((b) => b.id !== id))
  }, [])

  return {
    boards,
    boardsById,
    backlogs,
    loading,
    error,
    reload: load,
    patchBacklog,
    removeBacklog,
  }
}
