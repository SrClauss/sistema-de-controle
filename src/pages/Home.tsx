import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { UserGear, UserCircle } from '@phosphor-icons/react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary via-background to-primary/5 flex items-center justify-center p-6">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-primary mb-3">Samba Canção</h1>
          <p className="text-xl text-muted-foreground">Sistema de Controle de Produção</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link to="/admin/login" className="group">
            <Card className="h-full hover:shadow-2xl transition-all hover:scale-105 border-2 hover:border-primary">
              <CardHeader>
                <div className="flex items-center gap-4 mb-2">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <UserGear size={40} className="text-primary" weight="duotone" />
                  </div>
                  <CardTitle className="text-2xl">Painel Administrativo</CardTitle>
                </div>
                <CardDescription className="text-base">
                  Dashboard com métricas, gestão de cortes, cadastro de funcionárias e relatórios completos
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button size="lg" className="w-full group-hover:bg-primary/90">
                  Acessar como Admin
                </Button>
              </CardContent>
            </Card>
          </Link>

          <Link to="/funcionario/login" className="group">
            <Card className="h-full hover:shadow-2xl transition-all hover:scale-105 border-2 hover:border-accent">
              <CardHeader>
                <div className="flex items-center gap-4 mb-2">
                  <div className="p-3 bg-accent/10 rounded-lg">
                    <UserCircle size={40} className="text-accent" weight="duotone" />
                  </div>
                  <CardTitle className="text-2xl">Módulo Funcionária</CardTitle>
                </div>
                <CardDescription className="text-base">
                  Interface mobile-first para lançamento rápido de produção com wizard intuitivo
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button size="lg" variant="outline" className="w-full group-hover:bg-accent group-hover:text-accent-foreground group-hover:border-accent">
                  Lançar Produção
                </Button>
              </CardContent>
            </Card>
          </Link>
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            Sistema desenvolvido para digitalizar o controle de produção • v1.0.0
          </p>
        </div>
      </div>
    </div>
  )
}
