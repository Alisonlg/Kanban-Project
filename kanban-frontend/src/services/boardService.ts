import { http } from "@/lib/http"
import type { Board, BoardPayload } from "@/types"

/** Lista todos os boards aos quais o usuário tem acesso. */
export async function getBoards(): Promise<Board[]> {
  const { data } = await http.get<Board[]>("/boards/")
  return data
}

/** Busca um board específico com seus backlogs. */
export async function getBoard(id: number): Promise<Board> {
  const { data } = await http.get<Board>(`/boards/${id}`)
  return data
}

/** Cria um novo board. */
export async function createBoard(payload: BoardPayload): Promise<Board> {
  const { data } = await http.post<Board>("/boards", payload)
  return data
}

/** Atualiza um board existente. */
export async function updateBoard(id: number, payload: BoardPayload): Promise<Board> {
  try {
    const { data } = await http.put<Board>(`/boards/${id}`, payload)
    return data
  } catch (err: any) {
    if (err.response?.data?.message) {
      throw new Error(err.response.data.errors?.[0] ?? err.response.data.message)
    }
    throw new Error("Erro ao atualizar board.")
  }
}

/** Remove um board. */
export async function deleteBoard(id: number): Promise<void> {
  await http.delete(`/boards/${id}`)
}
