import { http } from "@/lib/http"
import type {
  Backlog,
  BacklogPayload,
  BacklogUpdatePayload,
  Comment,
  Attachment,
} from "@/types"

/** Cria um novo backlog (sempre nasce como status Backlog). */
export async function createBacklog(payload: BacklogPayload): Promise<Backlog> {
  const { data } = await http.post<Backlog>("/backlogs", payload)
  return data
}

/** Atualiza um backlog (status, título, ordem, board, usuário...). */
export async function updateBacklog(
  id: number,
  payload: BacklogUpdatePayload,
): Promise<Backlog> {
  const { data } = await http.put<Backlog>(`/backlogs/${id}`, payload)
  return data
}

/** Remove um backlog. */
export async function deleteBacklog(id: number): Promise<void> {
  await http.delete(`/backlogs/${id}`)
}

/**
 * Transfere um backlog para outro usuário.
 * Rota ainda não existente no backend — ajuste a URL quando criar.
 */
export async function transferBacklog(id: number, userId: number): Promise<Backlog> {
  const { data } = await http.put<Backlog>(`/backlogs/${id}/transfer`, {
    user_id: userId,
  })
  return data
}

/* ------------------------------------------------------------------ */
/* Comentários e anexos — rotas previstas, ainda não no backend.       */
/* Ajuste as URLs quando as rotas forem criadas.                       */
/* ------------------------------------------------------------------ */

/** Lista os comentários de um backlog. */
export async function getComments(backlogId: number): Promise<Comment[]> {
  const { data } = await http.get<Comment[]>(`/backlogs/${backlogId}/comments`)
  return data
}

/** Adiciona um comentário a um backlog. */
export async function addComment(backlogId: number, body: string): Promise<Comment> {
  const { data } = await http.post<Comment>(`/backlogs/${backlogId}/comments`, {
    body,
  })
  return data
}

/** Lista os anexos de um backlog. */
export async function getAttachments(backlogId: number): Promise<Attachment[]> {
  const { data } = await http.get<Attachment[]>(`/backlogs/${backlogId}/attachments`)
  return data
}

/** Envia uma foto/anexo para um backlog. */
export async function uploadAttachment(
  backlogId: number,
  file: File,
): Promise<Attachment> {
  const formData = new FormData()
  formData.append("file", file)
  const { data } = await http.post<Attachment>(
    `/backlogs/${backlogId}/attachments`,
    formData,
    { headers: { "Content-Type": "multipart/form-data" } },
  )
  return data
}
