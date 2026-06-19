import { Navigate } from 'react-router-dom'

const KEY = 'fc-auth'
export const loginUser = (pw) => { if (pw === 'fit123') { sessionStorage.setItem(KEY, 'true'); return true } return false }
export const logoutUser = () => sessionStorage.removeItem(KEY)
export const isLoggedIn = () => sessionStorage.getItem(KEY) === 'true'

export default function ProtectedRoute({ children }) {
  return isLoggedIn() ? children : <Navigate to="/login" replace />
}
