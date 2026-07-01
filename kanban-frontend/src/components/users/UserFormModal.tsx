import { useEffect, useState } from "react"
import { Modal } from "@/components/ui/Modal"
import { Button } from "@/components/ui/Button"
import { Avatar } from "@/components/ui/Avatar"
import { Field, Input, Select } from "@/components/ui/Input"
import { ROLE_LABELS, RoleId, ROLES } from "@/config"
import type { User, UserPayload } from "@/types"

interface UserFormModalProps {
  open: boolean
  /** Board em edição; ausente = criação. */
  user?: User | null
  onClose: () => void
  onSubmit: (payload: UserPayload) => Promise<void>
  message?: string | null
}

export function UserFormModal({ open, user, onClose, onSubmit, message }: UserFormModalProps) {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [roleId, setRoleId] = useState<RoleId>(ROLES.SAT)
  const [password, setPassword] = useState("")
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (open) {
      setName(user?.name ?? "")
      setEmail(user?.email ?? "")
      setRoleId(user?.role_id ?? ROLES.SAT)
    }
  }, [open, user])

  const handleSubmit = async () => {
    setSaving(true)
    try {
      await onSubmit({ name, email, password, role_id: roleId })
      onClose()
    } catch (err: any) {
      
    } finally {
      setSaving(false)
    }
  }

  return (
    <Modal
      open={open}
      title={user ? "Editar usuário" : "Novo usuário"}
      onClose={onClose}
      footer={
        <>
          <Button variant="outline" onClick={onClose} disabled={saving}>
            Cancelar
          </Button>
          <Button onClick={handleSubmit} disabled={saving || !name.trim()}>
            {saving ? "Salvando..." : "Salvar"}
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <Field label="Nome" htmlFor="user-nome">
          <Input
            id="user-nome"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ex: João Santos"
          />
        </Field>
        <Field label="Email" htmlFor="email-nome">
          <Input
            id="email-nome"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Ex: joao@gmail.com"
          />
        </Field>
        <Field label="Setor" htmlFor="user-role">
          <Select
            id="user-role"
            value={roleId}
            onChange={(e) => setRoleId(Number(e.target.value) as RoleId)}
          >
            {Object.values(ROLES).map((id) => (
              <option key={id} value={id}>
                {ROLE_LABELS[id]}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Nova Senha" htmlFor="user-password">
          <Input
            id="user-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Deixe em branco para manter a mesma"
          />
        </Field>
        {message && <p className="text-sm text-muted-foreground">{message}</p>}
      </div>
    </Modal>
  )
}
