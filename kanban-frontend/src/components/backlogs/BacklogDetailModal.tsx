import { useEffect, useRef, useState } from "react"
import { Modal } from "@/components/ui/Modal"
import { Button } from "@/components/ui/Button"
import { Field, Select, Input } from "@/components/ui/Input"
import { Badge } from "@/components/ui/Badge"
import { Spinner } from "@/components/ui/Spinner"
import { STATUS_COLUMNS } from "@/config"
import { Trash2, Send, Paperclip, ArrowRightLeft } from "lucide-react"
import type { Backlog, Board, Comment, Attachment, User } from "@/types"

interface BacklogDetailModalProps {
  open: boolean
  backlog: Backlog | null
  board?: Board
  users?: User[]
  comments?: Comment[]
  attachments?: Attachment[]
  loadingExtras?: boolean
  onClose: () => void
  onStatusChange: (backlog: Backlog, status: number) => Promise<void> | void
  onDelete: (backlog: Backlog) => Promise<void> | void
  onTransfer: (backlog: Backlog, userId: number) => Promise<void> | void
  onAddComment: (backlog: Backlog, body: string) => Promise<void> | void
  onUploadAttachment: (backlog: Backlog, file: File) => Promise<void> | void
}

export function BacklogDetailModal({
  open,
  backlog,
  board,
  users = [],
  comments = [],
  attachments = [],
  loadingExtras = false,
  onClose,
  onStatusChange,
  onDelete,
  onTransfer,
  onAddComment,
  onUploadAttachment,
}: BacklogDetailModalProps) {
  const [commentText, setCommentText] = useState("")
  const [transferTo, setTransferTo] = useState<number | "">("")
  const fileRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) {
      setCommentText("")
      setTransferTo("")
    }
  }, [open, backlog?.id])

  if (!backlog) return null

  const handleComment = async () => {
    if (!commentText.trim()) return
    await onAddComment(backlog, commentText.trim())
    setCommentText("")
  }

  return (
    <Modal
      open={open}
      title={backlog.titulo}
      onClose={onClose}
      footer={
        <Button variant="destructive" onClick={() => onDelete(backlog)}>
          <Trash2 className="h-4 w-4" /> Excluir backlog
        </Button>
      }
    >
      <div className="flex flex-col gap-5">
        {/* Metadados */}
        <div className="flex flex-wrap items-center gap-2">
          {board && <Badge>{board.nome}</Badge>}
          <Badge className="bg-accent text-accent-foreground">#{backlog.id}</Badge>
        </div>

        {backlog.descricao && (
          <p className="whitespace-pre-wrap text-sm text-foreground">{backlog.descricao}</p>
        )}

        
        {/* Status 
        <Field label="Status" htmlFor="detail-status">
          <Select
            id="detail-status"
            value={backlog.status}
            onChange={(e) => onStatusChange(backlog, Number(e.target.value))}
          >
            {STATUS_COLUMNS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </Select>
        </Field> */}

        {/* Transferir entre usuários */}
        <Field label="Transferir para usuário" htmlFor="detail-transfer">
          <div className="flex gap-2">
            <Select
              id="detail-transfer"
              value={transferTo}
              onChange={(e) => setTransferTo(Number(e.target.value))}
            >
              <option value="">Selecione um usuário</option>
              {users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.name}
                </option>
              ))}
            </Select>
            <Button
              variant="secondary"
              disabled={!transferTo}
              onClick={() => transferTo && onTransfer(backlog, Number(transferTo))}
            >
              <ArrowRightLeft className="h-4 w-4" /> Transferir
            </Button>
          </div>
        </Field>

        {/* Anexos 
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-foreground">Anexos</h3>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (file) onUploadAttachment(backlog, file)
                e.target.value = ""
              }}
            />
            <Button variant="outline" size="sm" onClick={() => fileRef.current?.click()}>
              <Paperclip className="h-4 w-4" /> Anexar foto
            </Button>
          </div>
          {attachments.length > 0 ? (
            <div className="grid grid-cols-3 gap-2">
              {attachments.map((a) => (
                <a
                  key={a.id}
                  href={a.url}
                  target="_blank"
                  rel="noreferrer"
                  className="overflow-hidden rounded-md border border-border"
                >
                  <img
                    src={a.url || "/placeholder.svg"}
                    alt={a.filename ?? "Anexo"}
                    className="h-20 w-full object-cover"
                  />
                </a>
              ))}
            </div>
          ) : (
            <p className="text-xs text-muted-foreground">Nenhum anexo.</p>
          )}
        </div>*/}

        {/* Comentários */}
        <div className="flex flex-col gap-2">
          <h3 className="text-sm font-medium text-foreground">Comentários</h3>
          {loadingExtras ? (
            <Spinner />
          ) : comments.length > 0 ? (
            <ul className="flex flex-col gap-2">
              {comments.map((c) => (
                <li key={c.id} className="rounded-md bg-muted p-3">
                  <p className="text-xs font-medium text-foreground">
                    {c.user_name ?? `Usuário #${c.user_id}`}
                  </p>
                  <p className="mt-0.5 text-sm text-foreground">{c.body}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-muted-foreground">Nenhum comentário ainda.</p>
          )}
          <div className="flex gap-2">
            <Input
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Escreva um comentário..."
              onKeyDown={(e) => e.key === "Enter" && handleComment()}
            />
            <Button variant="outline" size="sm" onClick={() => fileRef.current?.click()}>
              <Paperclip className="h-4 w-4" />
            </Button>
            <Button size="sm" onClick={handleComment} disabled={!commentText.trim()}>
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  )
}
