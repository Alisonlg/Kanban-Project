import type { RoleId, StatusId } from "@/config"

export interface User {
  id: number
  name: string
  email: string
  password: string
  role_id: RoleId
  avatar_url?: string | null
}

export interface Board {
  id: number
  nome: string
  role_id: RoleId
  created_at?: string
  updated_at?: string
  backlogs?: Backlog[]
}

export interface Backlog {
  id: number
  board_id: number
  titulo: string
  descricao: string
  status: StatusId
  ordem: number
  user_id?: number | null
  created_at?: string
  updated_at?: string
}

export interface Comment {
  id: number
  backlog_id: number
  user_id: number
  user_name?: string
  body: string
  created_at?: string
}

export interface Attachment {
  id: number
  backlog_id: number
  url: string
  filename?: string
  created_at?: string
}

/** Payloads das requisições */
export interface LoginPayload {
  email: string
  password: string
}

export interface RegisterPayload {
  name: string
  email: string
  password: string
  role_id: number
}

export interface BoardPayload {
  nome: string
  role_id: number
}

export interface UserPayload {
  name: string
  email: string
  password?: string
  role_id: RoleId
  avatar_url?: string | null
}

export interface BacklogPayload {
  board_id: number
  titulo: string
  descricao: string
  ordem?: number | string
  status?: number | string
}

export interface BacklogUpdatePayload {
  titulo?: string
  descricao?: string
  status?: number | string
  ordem?: number | string
  board_id?: number
  user_id?: number
}
