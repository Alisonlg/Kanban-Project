import { http } from "@/lib/http"
import { User, UserPayload } from "@/types"

export async function updateUser(id: number, payload: UserPayload): Promise<User> {
  try {
    const { data } = await http.put<User>(`/users/${id}`, payload)
    return data
  } catch (err: any) {
    if (err.response?.data?.message) {
      throw new Error(err.response.data.errors?.[0] ?? err.response.data.message)
    }
    throw new Error("Erro ao atualizar usuário.")
  }
}

export async function deleteUser(id: number): Promise<void> {
  try {
    await http.delete(`/users/${id}`)
  } catch (err: any){
    if (err.response?.data?.message) {
      throw new Error(err.response.data.errors?.[0] ?? err.response.data.message)
    }
    throw new Error("Erro ao apagar usuário.")
  }
}

/** Lista usuários (usado para transferir backlog). */
export async function getUsers(): Promise<User[]> {
  const { data } = await http.get<User[]>("/users")
  return data
}