import { Navigate } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'

interface AdminRouteProps {
  children: React.ReactNode
}

export function AdminRoute({ children }: AdminRouteProps) {
  const { user } = useAuth()

  if (!user || user.role !== 'admin') {
    return <Navigate to="/dashboard" replace />
  }

  return <>{children}</>
}

interface UserRouteProps {
  children: React.ReactNode
}

export function UserRoute({ children }: UserRouteProps) {
  const { user } = useAuth()

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return <>{children}</>
}

interface PublicRouteProps {
  children: React.ReactNode
}

export function PublicRoute({ children }: PublicRouteProps) {
  const { user } = useAuth()

  if (user) {
    // If user is logged in, redirect based on role
    return user.role === 'admin' ? 
      <Navigate to="/admin" replace /> : 
      <Navigate to="/dashboard" replace />
  }

  return <>{children}</>
}
