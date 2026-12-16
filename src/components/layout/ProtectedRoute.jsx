import { useSelector } from 'react-redux'
import { Navigate, useLocation } from 'react-router-dom'

export default function ProtectedRoute({ children }) {
  const isAuth = useSelector((s) => s.auth.isAuthenticated)
  const location = useLocation()

  // `state.from` remembers the page the user wanted, so Login can send them back
  return isAuth ? children : <Navigate to="/login" replace state={{ from: location }} />
}