import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function AdminOnly({ children }) {
  const { user } = useAuth()
  if (!user?.is_superuser) return <Navigate to="/admin/applications" replace />
  return children
}
