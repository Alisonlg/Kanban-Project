import type { ReactNode } from "react"
import { Navigate } from "react-router-dom"
import { useAuth } from "@/context/AuthContext"
import { FullSpinner } from "@/components/ui/Spinner"

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated, loading } = useAuth()

  if (loading) return <FullSpinner label="Verificando sessão..." />
  if (!isAuthenticated) return <Navigate to="/login" replace />

  return <>{children}</>
}
