import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ShieldCheck, Eye, EyeSlash } from '@phosphor-icons/react'
import { toast } from 'sonner'
import { motion } from 'framer-motion'
import { useAuthStore } from '@/store/auth'

const adminMock = {
  email: 'admin@sambacancao.com',
  senha: 'admin123',
  nome: 'Administrador',
  id: 1,
  cargo: 'admin' as const
}

export default function LoginAdmin() {
  const navigate = useNavigate()
  const { login } = useAuthStore()
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [mostrarSenha, setMostrarSenha] = useState(false)
  const [carregando, setCarregando] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setCarregando(true)

    setTimeout(async () => {
      if (email === adminMock.email && senha === adminMock.senha) {
        await login(
          { id: adminMock.id, nome: adminMock.nome, cargo: adminMock.cargo },
          'mock-admin-token-12345'
        )
        toast.success('Login realizado com sucesso!')
        setTimeout(() => {
          navigate('/admin')
        }, 100)
      } else {
        toast.error('Email ou senha incorretos')
        setCarregando(false)
      }
    }, 800)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-primary/5 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <ShieldCheck className="w-10 h-10 text-primary" weight="fill" />
          </div>
          <h1 className="text-4xl font-bold text-primary mb-2">Painel Administrativo</h1>
          <p className="text-muted-foreground">Sistema de Produção - Samba Canção</p>
        </div>

        <Card className="border-2">
          <CardHeader>
            <CardTitle className="text-2xl">Acesso Restrito</CardTitle>
            <CardDescription>
              Entre com suas credenciais de administrador
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-base">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-12 text-base"
                  autoComplete="email"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="senha" className="text-base">Senha</Label>
                <div className="relative">
                  <Input
                    id="senha"
                    type={mostrarSenha ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                    required
                    className="h-12 text-base pr-12"
                    autoComplete="current-password"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-1 top-1 h-10 w-10"
                    onClick={() => setMostrarSenha(!mostrarSenha)}
                  >
                    {mostrarSenha ? (
                      <EyeSlash className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </Button>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full h-12 text-base font-semibold"
                disabled={carregando}
              >
                {carregando ? 'Entrando...' : 'Entrar no Painel'}
              </Button>

              <div className="pt-4 border-t">
                <p className="text-sm text-muted-foreground text-center">
                  Credenciais de demonstração:
                </p>
                <div className="mt-2 p-3 bg-muted/50 rounded-lg text-sm font-mono">
                  <p><strong>Email:</strong> admin@sambacancao.com</p>
                  <p><strong>Senha:</strong> admin123</p>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>

        <div className="mt-6 text-center">
          <Button
            variant="ghost"
            onClick={() => navigate('/funcionario/login')}
          >
            Acessar como Funcionária
          </Button>
        </div>
      </motion.div>
    </div>
  )
}
