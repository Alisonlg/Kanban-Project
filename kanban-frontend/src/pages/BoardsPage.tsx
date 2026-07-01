import { useEffect, useState } from "react"
import { Plus, Pencil, Trash2, LayoutGrid } from "lucide-react"
import {
  getBoards,
  createBoard,
  updateBoard,
  deleteBoard,
} from "@/services/boardService"
import { ROLE_LABELS } from "@/config"
import { Button } from "@/components/ui/Button"
import { Badge } from "@/components/ui/Badge"
import { FullSpinner } from "@/components/ui/Spinner"
import { BoardFormModal } from "@/components/boards/BoardFormModal"
import type { Board, BoardPayload } from "@/types"
import { useAuth } from "@/context/AuthContext"

export function BoardsPage() {
  const [boards, setBoards] = useState<Board[]>([])
  const [loading, setLoading] = useState(true)
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<Board | null>(null)
  const [message, setMessage] = useState<string | null>(null)
  const { user } = useAuth()

  const load = async () => {
    setLoading(true)
    try {
      setBoards(await getBoards())
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const handleSubmit = async (payload: BoardPayload) => {
    try {
      if (editing) {
        await updateBoard(editing.id, payload)
      } else {
        await createBoard(payload)
      }

      setMessage(null)
      await load()
    } catch (err: any) {
      setMessage(err.message)
      throw err
    }
  }

  const handleDelete = async (board: Board) => {
    if (!confirm(`Excluir o board "${board.nome}"?`)) return
    await deleteBoard(board.id)
    await load()
  }

  if (loading) return <FullSpinner label="Carregando boards..." />

  return (
    <div className="mx-auto flex h-full w-full max-w-3xl flex-col gap-4 p-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold text-foreground">Boards</h1>
        <Button
          onClick={() => {
            setMessage(null)
            setEditing(null)
            setFormOpen(true)
          }}
        >
          <Plus className="h-4 w-4" /> Novo board
        </Button>
      </div>

      <ul className="flex flex-col gap-2">
        {boards.map((board) => (
          <li
            key={board.id}
            className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card p-4"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-secondary">
                <LayoutGrid className="h-5 w-5 text-secondary-foreground" />
              </div>
              <div>
                <p className="font-medium text-card-foreground">{board.nome}</p>
                <Badge>{ROLE_LABELS[board.role_id] ?? `Role ${board.role_id}`}</Badge>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                aria-label="Editar"
                onClick={() => {
                  setMessage(null)
                  setEditing(board)
                  setFormOpen(true)
                }}
              >
                <Pencil className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Excluir"
                onClick={() => handleDelete(board)}
              >
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            </div>
          </li>
        ))}
        {boards.length === 0 && (
          <p className="py-10 text-center text-sm text-muted-foreground">
            Nenhum board cadastrado.
          </p>
        )}
      </ul>

      <BoardFormModal
        open={formOpen}
        board={editing}
        onClose={() => setFormOpen(false)}
        onSubmit={handleSubmit}
        message={message}
      />
    </div>
  )
}
