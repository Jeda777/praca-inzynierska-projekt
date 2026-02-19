import { useUserStore } from '@/stores/user-store'
import { Navigate, Outlet } from 'react-router-dom'

const ProtectedRoute = () => {
  const { userData } = useUserStore()
  return userData ? <Outlet /> : <Navigate to='/' replace />
}

export default ProtectedRoute
