import { useEffect, useState } from "react"
import { Modal } from "@/components/ui/Modal"
import { Button } from "@/components/ui/Button"
import { Field, Input, Textarea, Select } from "@/components/ui/Input"
import { STATUS } from "@/config"
import type { Board, BacklogPayload } from "@/types"

interface BacklogFormModalProps {
  open: boolean
  /** Boards disponíveis para vincular o backlog. */
  boards: Board[]
  /** Board pré-selecionado. */
  defaultBoardId?: number
  onClose: () => void
  onSubmit: (payload: BacklogPayload) => Promise<void>
}

export function BacklogFormModal({
  open,
  boards,
  defaultBoardId,
  onClose,
  onSubmit,
}: BacklogFormModalProps) {
  const [titulo, setTitulo] = useState("")
  const [descricao, setDescricao] = useState("")
  const [boardId, setBoardId] = useState<number | undefined>(defaultBoardId)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (open) {
      setTitulo("")
      setDescricao("")
      setBoardId(defaultBoardId ?? boards[0]?.id)
    }
  }, [open, defaultBoardId, boards])

  const handleSubmit = async () => {
    if (!boardId) return
    setSaving(true)
    try {
      // Novo backlog sempre nasce com status Backlog.
      await onSubmit({
        board_id: boardId,
        titulo,
        descricao,
        status: STATUS.BACKLOG,
        ordem: 0,
      })
      onClose()
    } finally {
      setSaving(false)
    }
  }

  return (
    <Modal
      open={open}
      title="Novo backlog"
      onClose={onClose}
      footer={
        <>
          <Button variant="outline" onClick={onClose} disabled={saving}>
            Cancelar
          </Button>
          <Button onClick={handleSubmit} disabled={saving || !titulo.trim() || !boardId}>
            {saving ? "Criando..." : "Criar backlog"}
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <Field label="Board" htmlFor="bk-board">
          <Select
            id="bk-board"
            value={boardId ?? ""}
            onChange={(e) => setBoardId(Number(e.target.value))}
          >
            {boards.map((b) => (
              <option key={b.id} value={b.id}>
                {b.nome}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Título" htmlFor="bk-titulo">
          <Input
            id="bk-titulo"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            placeholder="Resumo da tarefa"
          />
        </Field>
        <Field label="Descrição" htmlFor="bk-desc">
          <Textarea
            id="bk-desc"
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
            placeholder="Detalhes do atendimento..."
          />
        </Field>
      </div>
    </Modal>
  )
}
