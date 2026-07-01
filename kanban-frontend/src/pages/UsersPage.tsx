import { useEffect, useState } from "react"
import { Plus, Pencil, Trash2, LayoutGrid } from "lucide-react"
import { register } from "@/services/authService"
import { deleteUser, getUsers, updateUser } from "@/services/userService"
import { ROLE_LABELS } from "@/config"
import { Button } from "@/components/ui/Button"
import { Badge } from "@/components/ui/Badge"
import { FullSpinner } from "@/components/ui/Spinner"
import { Avatar } from "@/components/ui/Avatar"
import { UserFormModal } from "@/components/users/UserFormModal"
import type { User, UserPayload } from "@/types"
import { useAuth } from "@/context/AuthContext"

export function UsersPage() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<User | null>(null)
  const [message, setMessage] = useState<string | null>(null)
  const { user } = useAuth()

  const load = async () => {
    setLoading(true)
    try {
      setUsers(await getUsers())
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const handleSubmit = async (payload: UserPayload) => {
    try {
      if (editing) {
        const { password, ...rest } = payload
        const updatePayload = password ? payload : rest

        await updateUser(editing.id, updatePayload)
      } else {

        if (!payload.password) {
          throw new Error("Senha é obrigatória")
        }

        await register({
          ...payload,
          password: payload.password
        })
      }

      setMessage(null)
      await load()
    } catch (err: any) {
      setMessage(err.message)
      throw err
    }
  }

  const handleDelete = async (user: User) => {
    if (!confirm(`Excluir o usuário "${user.name}"?`)) return
    await deleteUser(user.id)
    await load()
  }

  if (loading) return <FullSpinner label="Carregando usuários..." />

  return (
    <div className="mx-auto flex h-full w-full max-w-3xl flex-col gap-4 p-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold text-foreground">Usuários</h1>
        <Button
          onClick={() => {
            setMessage(null)
            setEditing(null)
            setFormOpen(true)
          }}
        >
          <Plus className="h-4 w-4" /> Novo usuário
        </Button>
      </div>

      <ul className="flex flex-col gap-2">
        {users.map((user) => (
          <li
            key={user.id}
            className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card p-4"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-secondary">
                <Avatar name={user?.name} src={user?.avatar_url} size={50} />
              </div>
              <div>
                <p className="font-medium text-card-foreground">{user.name}</p>
                <Badge>{ROLE_LABELS[user.role_id] ?? `Role ${user.role_id}`}</Badge>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                aria-label="Editar"
                onClick={() => {
                  setMessage(null)
                  setEditing(user)
                  setFormOpen(true)
                }}
              >
                <Pencil className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Excluir"
                onClick={() => handleDelete(user)}
              >
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            </div>
          </li>
        ))}
        {users.length === 0 && (
          <p className="py-10 text-center text-sm text-muted-foreground">
            Nenhum usuário cadastrado.
          </p>
        )}
      </ul>

      <UserFormModal
        open={formOpen}
        user={editing}
        onClose={() => setFormOpen(false)}
        onSubmit={handleSubmit}
        message={message}
      />
    </div>
  )
}
