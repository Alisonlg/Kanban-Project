import { http } from "@/lib/http"
import type { User } from "@/types"

/* ------------------------------------------------------------------ */
/* Perfil — rotas previstas, ainda não implementadas no backend.       */
/* Ajuste as URLs quando as rotas forem criadas.                       */
/* ------------------------------------------------------------------ */

/** Busca os dados do usuário logado. */
export async function getProfile(): Promise<User> {
  const { data } = await http.get<User>("/me")
  return data
}

/** Atualiza dados pessoais do usuário logado. */
export async function updateProfile(payload: Partial<User>): Promise<User> {
  try {
    const { data } = await http.put<User>("/profile", payload)
    return data
  } catch (err: any) {
    if (err.response?.data?.message) {
      throw new Error(err.response.data.errors?.[0] ?? err.response.data.message)
    }
    throw new Error("Erro ao atualizar perfil.")
  }
}

/** Define/atualiza a foto de perfil. */
export async function updateAvatar(file: File): Promise<User> {
  try {
    const formData = new FormData()
    formData.append("avatar", file)

    const { data } = await http.post<User>("/profile/avatar", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    })

    return data
  } catch (err: any) {
    if (err.response?.data?.message) {
      throw new Error(err.response.data.errors?.[0] ?? err.response.data.message)
    }
    throw new Error("Não foi possível atualizar a foto de perfil.")
  }
}
