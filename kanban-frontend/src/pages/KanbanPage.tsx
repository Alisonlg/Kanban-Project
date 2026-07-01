import { useEffect, useState } from "react"
import { Plus } from "lucide-react"
import { useKanbanData } from "@/hooks/useKanbanData"
import { KanbanBoard } from "@/components/kanban/KanbanBoard"
import { BacklogFormModal } from "@/components/backlogs/BacklogFormModal"
import { BacklogDetailModal } from "@/components/backlogs/BacklogDetailModal"
import { Button } from "@/components/ui/Button"
import { FullSpinner } from "@/components/ui/Spinner"
import { Select } from "@/components/ui/Input"
import * as backlogService from "@/services/backlogService"
import { getUsers } from "@/services/userService"
import type { Backlog, BacklogPayload, Comment, Attachment, User } from "@/types"

export function KanbanPage() {
  const {
    boards,
    boardsById,
    backlogs,
    loading,
    error,
    reload,
    patchBacklog,
    removeBacklog,
  } = useKanbanData()

  const [boardFilter, setBoardFilter] = useState<number | "all">("all")
  const [createOpen, setCreateOpen] = useState(false)
  const [selected, setSelected] = useState<Backlog | null>(null)

  // Dados auxiliares (rotas previstas; toleram ausência no backend)
  const [users, setUsers] = useState<User[]>([])
  const [comments, setComments] = useState<Comment[]>([])
  const [attachments, setAttachments] = useState<Attachment[]>([])
  const [loadingExtras, setLoadingExtras] = useState(false)

  useEffect(() => {
    getUsers()
      .then(setUsers)
      .catch(() => setUsers([]))
  }, [])

  const userLabelById = users.reduce<Record<number, string>>((acc, u) => {
    acc[u.id] = u.name
    return acc
  }, {})

  const visibleBacklogs =
    boardFilter === "all"
      ? backlogs
      : backlogs.filter((b) => b.board_id === boardFilter)

  /** Abre detalhe e carrega comentários/anexos. */
  const openDetail = async (backlog: Backlog) => {
    setSelected(backlog)
    setComments([])
    setAttachments([])
    setLoadingExtras(true)
    try {
      const [c, a] = await Promise.all([
        backlogService.getComments(backlog.id).catch(() => []),
        backlogService.getAttachments(backlog.id).catch(() => []),
      ])
      setComments(c)
      setAttachments(a)
    } finally {
      setLoadingExtras(false)
    }
  }

  const handleCreate = async (payload: BacklogPayload) => {
    await backlogService.createBacklog(payload)
    await reload()
  }

  const handleStatusChange = async (backlog: Backlog, status: number) => {
    patchBacklog(backlog.id, { status: status as Backlog["status"] })
    setSelected((s) => (s && s.id === backlog.id ? { ...s, status: status as Backlog["status"] } : s))
    try {
      await backlogService.updateBacklog(backlog.id, { status })
    } catch {
      reload()
    }
  }

  const handleDelete = async (backlog: Backlog) => {
    removeBacklog(backlog.id)
    setSelected(null)
    try {
      await backlogService.deleteBacklog(backlog.id)
    } catch {
      reload()
    }
  }

  const handleTransfer = async (backlog: Backlog, userId: number) => {
    patchBacklog(backlog.id, { user_id: userId })
    try {
      await backlogService.transferBacklog(backlog.id, userId)
    } catch {
      reload()
    }
  }

  const handleAddComment = async (backlog: Backlog, body: string) => {
    try {
      const comment = await backlogService.addComment(backlog.id, body)
      setComments((prev) => [...prev, comment])
    } catch {
      // rota ainda não disponível
    }
  }

  const handleUpload = async (backlog: Backlog, file: File) => {
    try {
      const att = await backlogService.uploadAttachment(backlog.id, file)
      setAttachments((prev) => [...prev, att])
    } catch {
      // rota ainda não disponível
    }
  }

  if (loading) return <FullSpinner label="Carregando Kanban..." />

  return (
    <div className="flex h-full flex-col gap-4 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h1 className="text-lg font-semibold text-foreground">Kanban</h1>
          <Select
            value={boardFilter}
            onChange={(e) =>
              setBoardFilter(e.target.value === "all" ? "all" : Number(e.target.value))
            }
            className="w-52"
          >
            <option value="all">Todos os boards</option>
            {boards.map((b) => (
              <option key={b.id} value={b.id}>
                {b.nome}
              </option>
            ))}
          </Select>
        </div>
        <Button onClick={() => setCreateOpen(true)} disabled={boards.length === 0}>
          <Plus className="h-4 w-4" /> Novo backlog
        </Button>
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      <div className="min-h-0 flex-1">
        <KanbanBoard
          backlogs={visibleBacklogs}
          boardsById={boardsById}
          userLabelById={userLabelById}
          onCardClick={openDetail}
          onStatusChange={handleStatusChange}
        />
      </div>

      <BacklogFormModal
        open={createOpen}
        boards={boards}
        defaultBoardId={boardFilter === "all" ? undefined : boardFilter}
        onClose={() => setCreateOpen(false)}
        onSubmit={handleCreate}
      />

      <BacklogDetailModal
        open={Boolean(selected)}
        backlog={selected}
        board={selected ? boardsById[selected.board_id] : undefined}
        users={users}
        comments={comments}
        attachments={attachments}
        loadingExtras={loadingExtras}
        onClose={() => setSelected(null)}
        onStatusChange={handleStatusChange}
        onDelete={handleDelete}
        onTransfer={handleTransfer}
        onAddComment={handleAddComment}
        onUploadAttachment={handleUpload}
      />
    </div>
  )
}
