import { House, ClipboardText, Users, FileText } from '@phosphor-icons/react'
import { Link, useLocation } from 'react-router-dom'
import { cn } from '@/lib/utils'

const navItems = [
  { to: '/admin', icon: House, label: 'Dashboard' },
  { to: '/admin/cortes', icon: ClipboardText, label: 'Cortes' },
  { to: '/admin/funcionarias', icon: Users, label: 'Funcionárias' },
  { to: '/admin/relatorios', icon: FileText, label: 'Relatórios' },
]

export function AdminSidebar() {
  const location = useLocation()

  return (
    <aside className="hidden md:flex md:flex-col w-60 border-r bg-card fixed left-0 top-0 bottom-0">
      <div className="p-6 border-b">
        <h1 className="text-xl font-bold text-primary">Samba Canção</h1>
        <p className="text-xs text-muted-foreground mt-1">Sistema de Produção</p>
      </div>
      
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.to || 
            (item.to !== '/admin' && location.pathname.startsWith(item.to))
          
          return (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                'flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors',
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-foreground hover:bg-secondary'
              )}
            >
              <Icon size={20} weight={isActive ? 'fill' : 'regular'} />
              {item.label}
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t text-xs text-muted-foreground">
        <p>v1.0.0 - Admin</p>
      </div>
    </aside>
  )
}
