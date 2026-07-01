import { useEffect, useState } from "react"
import { Modal } from "@/components/ui/Modal"
import { Button } from "@/components/ui/Button"
import { Field, Input, Select } from "@/components/ui/Input"
import { ROLE_LABELS, ROLES } from "@/config"
import type { Board, BoardPayload } from "@/types"
import { useAuth } from "@/context/AuthContext"

interface BoardFormModalProps {
  open: boolean
  /** Board em edição; ausente = criação. */
  board?: Board | null
  onClose: () => void
  onSubmit: (payload: BoardPayload) => Promise<void>
  message?: string | null
}

export function BoardFormModal({ open, board, onClose, onSubmit, message }: BoardFormModalProps) {
  const [nome, setNome] = useState("")
  const [roleId, setRoleId] = useState<number>(ROLES.SAT)
  const [saving, setSaving] = useState(false)
  const { user } = useAuth()

  useEffect(() => {
    if (open) {
      setNome(board?.nome ?? "")
      if (user?.role_id !== ROLES.ADMIN) {
        setRoleId(board?.role_id ?? user?.role_id ?? ROLES.SAT)
      } else {
        setRoleId(board?.role_id ?? ROLES.SAT)
      }
    }
  }, [open, board])

  const handleSubmit = async () => {
    setSaving(true)
    try {
      await onSubmit({ nome, role_id: roleId })
      onClose()
    } catch (err: any) {
      
    } finally {
      setSaving(false)
    }
  }

  return (
    <Modal
      open={open}
      title={board ? "Editar board" : "Novo board"}
      onClose={onClose}
      footer={
        <>
          <Button variant="outline" onClick={onClose} disabled={saving}>
            Cancelar
          </Button>
          <Button onClick={handleSubmit} disabled={saving || !nome.trim()}>
            {saving ? "Salvando..." : "Salvar"}
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <Field label="Nome do board" htmlFor="board-nome">
          <Input
            id="board-nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Ex: Board do SAT"
          />
        </Field>
        <Field label="Setor" htmlFor="board-role">
          <Select
            id="board-role"
            value={roleId}
            disabled={user?.role_id !== ROLES.ADMIN}
            onChange={(e) => setRoleId(Number(e.target.value))}
          >
            {Object.values(ROLES).map((id) => (
              <option key={id} value={id}>
                {ROLE_LABELS[id]}
              </option>
            ))}
          </Select>
        </Field>
        {message && <p className="text-sm text-muted-foreground">{message}</p>}
      </div>
    </Modal>
  )
}
