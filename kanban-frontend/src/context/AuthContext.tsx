import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from "react"
import { getToken, clearToken, setUnauthorizedHandler } from "@/lib/http"
import * as authService from "@/services/authService"
import { getProfile } from "@/services/profileService"
import type { User, LoginPayload } from "@/types"

interface AuthContextValue {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  loading: boolean
  signIn: (payload: LoginPayload) => Promise<void>
  signOut: () => Promise<void>
  refreshProfile: () => Promise<void>
  setUser: (user: User | null) => void
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setTokenState] = useState<string | null>(() => getToken())
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  /** Carrega o perfil; tolera ausência da rota /me. */
  const loadProfile = useCallback(async () => {
    try {
      const profile = await getProfile()
      setUser(profile)
    } catch {
      setUser(null)
    }
  }, [])

  const handleUnauthorized = useCallback(() => {
    setTokenState(null)
    setUser(null)
  }, [])

  // Registra o handler global de 401 (deslogar)
  useEffect(() => {
    setUnauthorizedHandler(handleUnauthorized)
  }, [handleUnauthorized])

  // Verifica token existente ao iniciar; do contrário, desloga.
  useEffect(() => {
    const existing = getToken()
    if (!existing) {
      clearToken()
      setTokenState(null)
      setUser(null)
      setLoading(false)
      return
    }
    setTokenState(existing)
    loadProfile().finally(() => setLoading(false))
  }, [loadProfile])

  const signIn = useCallback(
    async (payload: LoginPayload) => {
      const newToken = await authService.login(payload)
      setTokenState(newToken)
      await loadProfile()
    },
    [loadProfile],
  )

  const signOut = useCallback(async () => {
    await authService.logout()
    setTokenState(null)
    setUser(null)
  }, [])

  const value: AuthContextValue = {
    user,
    token,
    isAuthenticated: Boolean(token),
    loading,
    signIn,
    signOut,
    refreshProfile: loadProfile,
    setUser,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error("useAuth deve ser usado dentro de <AuthProvider>")
  }
  return ctx
}
