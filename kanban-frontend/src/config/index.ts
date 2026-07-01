/**
 * Configurações globais da aplicação.
 * Ajuste a URL base da API conforme o ambiente.
 */

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://127.0.0.1:8000/api"

export const TOKEN_STORAGE_KEY = "kanban_token"

/** Permissões (role_id) usadas no sistema. */
export const ROLES = {
  SAT: 1,
  AUXILIARES: 2,
  ADMIN: 3,
} as const

export type RoleId = (typeof ROLES)[keyof typeof ROLES]

export const ROLE_LABELS: Record<number, string> = {
  [ROLES.SAT]: "SAT",
  [ROLES.AUXILIARES]: "Auxiliares",
  [ROLES.ADMIN]: "Admin",
}

/** Status possíveis de um backlog. */
export const STATUS = {
  BACKLOG: 1,
  EM_ANDAMENTO: 2,
  FINALIZADO: 3,
} as const

export type StatusId = (typeof STATUS)[keyof typeof STATUS]

export interface StatusConfig {
  id: StatusId
  label: string
  /** classe de cor de fundo do cabeçalho da coluna */
  colorVar: string
}

/** Configuração das colunas do Kanban, dirigida por dados. */
export const STATUS_COLUMNS: StatusConfig[] = [
  { id: STATUS.BACKLOG, label: "Backlog", colorVar: "var(--color-status-backlog)" },
  { id: STATUS.EM_ANDAMENTO, label: "Em andamento", colorVar: "var(--color-status-progress)" },
  { id: STATUS.FINALIZADO, label: "Finalizado", colorVar: "var(--color-status-done)" },
]
