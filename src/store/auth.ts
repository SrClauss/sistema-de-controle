import { useKV } from '@github/spark/hooks'
import { Usuario } from '@/types'

export function useAuthStore() {
  const [user, setUser] = useKV<Usuario | null>('auth_user', null)
  const [token, setToken] = useKV<string | null>('auth_token', null)

  const login = (userData: Usuario, authToken: string) => {
    setUser(userData)
    setToken(authToken)
  }

  const logout = () => {
    setUser(null)
    setToken(null)
  }

  const isAuthenticated = !!user && !!token
  const isAdmin = user?.cargo === 'admin'

  return {
    user,
    token,
    isAuthenticated,
    isAdmin,
    login,
    logout
  }
}
