import { useEffect, useRef, useState } from "react"
import { Camera } from "lucide-react"
import { useAuth } from "@/context/AuthContext"
import { updateProfile, updateAvatar } from "@/services/profileService"
import { ROLE_LABELS, RoleId, ROLES } from "@/config"
import { Avatar } from "@/components/ui/Avatar"
import { Button } from "@/components/ui/Button"
import { Field, Input, Select } from "@/components/ui/Input"
import { Badge } from "@/components/ui/Badge"

export function ProfilePage() {
  const { user, setUser, refreshProfile } = useAuth()
  const fileRef = useRef<HTMLInputElement>(null)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [roleId, setRoleId] = useState<RoleId>(ROLES.SAT)
  const [password, setPassword] = useState("")
  const [passwordConfirm, setPasswordConfirm] = useState("")
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  useEffect(() => {
    setName(user?.name ?? "")
    setEmail(user?.email ?? "")
    setRoleId(user?.role_id ?? ROLES.SAT)
  }, [user])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setMessage(null)

    if (password && password !== passwordConfirm) {
      setMessage("As senhas não conferem.")
      setSaving(false)
      return
    }

    try {
      const payload: any = { name, email }
      
      if (password) {
        payload.password = password
      }
      
      if (roleId !== user?.role_id) {
        payload.role_id = roleId
      }

      const updated = await updateProfile(payload)
      setUser(updated)
      await refreshProfile()
      setMessage("Dados atualizados com sucesso.")
    } catch (err: any) {
      setMessage(err.message)
    } finally {
      setSaving(false)
    }
  }

  const handleAvatar = async (file: File) => {
    try {
      const updated = await updateAvatar(file)
      setUser(updated)
      await refreshProfile()
    } catch (err: any) {
      setMessage(err.message)
    }
  }

  return (
    <div className="mx-auto flex h-full w-full max-w-xl flex-col gap-6 p-4">
      <h1 className="text-lg font-semibold text-foreground">Meu perfil</h1>

      <div className="flex items-center gap-4 rounded-lg border border-border bg-card p-5">
        <div className="relative">
          <Avatar name={user?.name} src={user?.avatar_url} size={72} />
          <button
            onClick={() => fileRef.current?.click()}
            className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground shadow"
            aria-label="Alterar foto"
          >
            <Camera className="h-4 w-4" />
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) handleAvatar(file)
              e.target.value = ""
            }}
          />
        </div>
        <div>
          <p className="font-medium text-card-foreground">{user?.name ?? "—"}</p>
          {user?.role_id != null && (
            <Badge>{ROLE_LABELS[user.role_id] ?? `Role ${user.role_id}`}</Badge>
          )}
        </div>
      </div>

      <form className="flex flex-col gap-4 rounded-lg border border-border bg-card p-5">
        <Field label="Nome" htmlFor="p-name">
          <Input id="p-name" value={name} onChange={(e) => setName(e.target.value)} />
        </Field>
        <Field label="E-mail" htmlFor="p-email">
          <Input
            id="p-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Field>

        <Field label="Setor" htmlFor="board-role">
          <Select
            id="board-role"
            value={roleId}
            disabled={user?.role_id !== ROLES.ADMIN}
            onChange={(e) => setRoleId(Number(e.target.value) as RoleId)}
          >
            {Object.values(ROLES).map((id) => (
              <option key={id} value={id}>
                {ROLE_LABELS[id]}
              </option>
            ))}
          </Select>
        </Field>
      </form>
      <form
        onSubmit={handleSave}
        className="flex flex-col gap-4 rounded-lg border border-border bg-card p-5"
      > 
        <Field label="Nova Senha" htmlFor="p-password">
          <Input
            id="p-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Deixe em branco para manter a mesma"
          />
        </Field>
        <Field label="Confirmar Nova Senha" htmlFor="p-password-confirm">
          <Input
            id="p-password-confirm"
            type="password"
            value={passwordConfirm}
            onChange={(e) => setPasswordConfirm(e.target.value)}
            placeholder="Deixe em branco para manter a mesma"
          />
        </Field>

        {message && <p className="text-sm text-muted-foreground">{message}</p>}

        <div className="flex justify-end">
          <Button type="submit" disabled={saving}>
            {saving ? "Salvando..." : "Salvar alterações"}
          </Button>
        </div>
      </form>
    </div>
  )
}
