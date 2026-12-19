import type { ReactNode } from "react"
import { Navigate } from "react-router-dom"
import { Skeleton } from "../../../components/ui/Skeleton"
import { useAuth } from "../AuthProvider"

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth()
  if (loading) return <div className="mx-auto w-full max-w-3xl p-6"><Skeleton className="h-48" /></div>
  return user ? children : <Navigate to="/login" replace />
}
