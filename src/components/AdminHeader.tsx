import { User, SignOut } from '@phosphor-icons/react'
import { useAuthStore } from '@/store/auth'
import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router-dom'

interface AdminHeaderProps {
  title?: string
}

export function AdminHeader({ title }: AdminHeaderProps) {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/admin/login')
  }

  return (
    <header className="border-b bg-card px-6 py-4 flex items-center justify-between">
      <div className="md:hidden">
        <h1 className="text-lg font-bold text-primary">{title || 'Samba Canção'}</h1>
      </div>
      
      {title && (
        <div className="hidden md:block">
          <h1 className="text-2xl font-bold">{title}</h1>
        </div>
      )}
      
      <div className="flex items-center gap-4 ml-auto">
        <div className="flex items-center gap-2">
          <User size={20} className="text-muted-foreground" />
          <span className="text-sm font-medium">{user?.nome}</span>
        </div>
        
        <Button variant="ghost" size="sm" onClick={handleLogout}>
          <SignOut size={20} />
          <span className="ml-2 hidden sm:inline">Sair</span>
        </Button>
      </div>
    </header>
  )
}
