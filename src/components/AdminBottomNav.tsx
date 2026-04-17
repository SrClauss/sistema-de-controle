import { House, ClipboardText, Users, FileText } from '@phosphor-icons/react'
import { Link, useLocation } from 'react-router-dom'
import { cn } from '@/lib/utils'

const navItems = [
  { to: '/admin', icon: House, label: 'Dashboard' },
  { to: '/admin/cortes', icon: ClipboardText, label: 'Cortes' },
  { to: '/admin/funcionarias', icon: Users, label: 'Funcionárias' },
  { to: '/admin/relatorios', icon: FileText, label: 'Relatórios' },
]

export function AdminBottomNav() {
  const location = useLocation()

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t flex items-center justify-around h-16 z-50">
      {navItems.map((item) => {
        const Icon = item.icon
        const isActive = location.pathname === item.to || 
          (item.to !== '/admin' && location.pathname.startsWith(item.to))
        
        return (
          <Link
            key={item.to}
            to={item.to}
            className={cn(
              'flex flex-col items-center justify-center flex-1 h-full gap-1 transition-colors',
              isActive ? 'text-primary' : 'text-muted-foreground'
            )}
          >
            <Icon size={24} weight={isActive ? 'fill' : 'regular'} />
            <span className="text-xs">{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
