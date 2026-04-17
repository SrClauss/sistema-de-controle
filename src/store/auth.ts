import { useKV } from '@github/spark/hooks'
import { Usuario } from '@/types'

export function useAuthStore() {
  const [user, setUser] = useKV<Usuario | null>('auth_user', null)
  const [token, setToken] = useKV<string | null>('auth_token', null)

  const login = async (userData: Usuario, authToken: string) => {
    setUser((current) => userData)
    setToken((current) => authToken)
    await new Promise(resolve => setTimeout(resolve, 50))
  }

  const logout = () => {
    setUser((current) => null)
    setToken((current) => null)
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
