import { http, setToken, clearToken } from "@/lib/http"
import type { LoginPayload, RegisterPayload, User, UserPayload } from "@/types"

interface LoginResponse {
  token?: string
  access_token?: string
  [key: string]: unknown
}

/** Registra um novo usuário. */
export async function register(payload: RegisterPayload): Promise<void> {
  try{ 
    await http.post("/register", payload)
  } catch (err: any) {
    if (err.response?.data?.message) {
      throw new Error(err.response.data.errors?.[0] ?? err.response.data.message)
    }
    throw new Error("Não foi possível concluir o cadastro.")
  }
}

/** Faz login e armazena o token. Retorna o token. */
export async function login(payload: LoginPayload): Promise<string> {
  const { data } = await http.post<LoginResponse>("/login", payload)
  const token = data.token ?? data.access_token
  if (!token) {
    throw new Error("Token não retornado pela API.")
  }
  setToken(token)
  return token
}

/** Faz logout no backend e limpa o token local. */
export async function logout(): Promise<void> {
  try {
    await http.post("/logout")
  } finally {
    clearToken()
  }
}
