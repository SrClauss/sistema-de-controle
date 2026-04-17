import { useState } from 'react'
import { Plus, Trash, User as UserIcon, CheckCircle, XCircle } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'
import { AdminHeader } from '@/components/AdminHeader'
import { AdminSidebar } from '@/components/AdminSidebar'
import { AdminBottomNav } from '@/components/AdminBottomNav'
import { useIsMobile } from '@/hooks/use-mobile'
import { Usuario } from '@/types'

const funcionariasMock: (Usuario & { producao_hoje: number; ativo: boolean })[] = [
  { id: 1, nome: 'Maria Silva', cargo: 'funcionaria', producao_hoje: 156, ativo: true },
  { id: 2, nome: 'Ana Santos', cargo: 'funcionaria', producao_hoje: 142, ativo: true },
  { id: 3, nome: 'Joana Oliveira', cargo: 'funcionaria', producao_hoje: 98, ativo: true },
  { id: 4, nome: 'Carla Souza', cargo: 'funcionaria', producao_hoje: 134, ativo: true },
  { id: 5, nome: 'Rita Costa', cargo: 'funcionaria', producao_hoje: 0, ativo: false },
]

export default function Funcionarias() {
  const isMobile = useIsMobile()
  const [funcionarias, setFuncionarias] = useState(funcionariasMock)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [novoNome, setNovoNome] = useState('')
  const [novoPin, setNovoPin] = useState('')
  const [novoCargo, setNovoCargo] = useState<'funcionaria' | 'admin'>('funcionaria')

  const adicionarFuncionaria = () => {
    if (!novoNome || !novoPin) {
      toast.error('Preencha todos os campos')
      return
    }

    if (novoPin.length !== 4 || !/^\d{4}$/.test(novoPin)) {
      toast.error('O PIN deve ter 4 dígitos')
      return
    }

    const novaFuncionaria = {
      id: funcionarias.length + 1,
      nome: novoNome,
      cargo: novoCargo,
      producao_hoje: 0,
      ativo: true
    }

    setFuncionarias([...funcionarias, novaFuncionaria])
    toast.success(`${novoNome} adicionada com sucesso!`)
    setDialogOpen(false)
    setNovoNome('')
    setNovoPin('')
    setNovoCargo('funcionaria')
  }

  const removerFuncionaria = (id: number) => {
    const funcionaria = funcionarias.find(f => f.id === id)
    if (window.confirm(`Deseja realmente remover ${funcionaria?.nome}?`)) {
      setFuncionarias(funcionarias.filter(f => f.id !== id))
      toast.success('Funcionária removida')
    }
  }

  const toggleStatus = (id: number) => {
    setFuncionarias(funcionarias.map(f =>
      f.id === id ? { ...f, ativo: !f.ativo } : f
    ))
  }

  const funcionariasAtivas = funcionarias.filter(f => f.ativo)
  const totalProducao = funcionarias.reduce((acc, f) => acc + f.producao_hoje, 0)

  return (
    <div className="flex min-h-screen bg-background">
      {!isMobile && <AdminSidebar />}
      
      <div className="flex-1 flex flex-col">
        <AdminHeader title="Funcionárias" />
        
        <main className={`flex-1 overflow-y-auto p-4 md:p-6 ${isMobile ? 'pb-20' : ''}`}>
          <div className="max-w-6xl mx-auto space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Total</p>
                      <p className="text-2xl font-bold">{funcionarias.length}</p>
                    </div>
                    <UserIcon className="w-8 h-8 text-primary" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Ativas Hoje</p>
                      <p className="text-2xl font-bold">{funcionariasAtivas.length}</p>
                    </div>
                    <CheckCircle className="w-8 h-8 text-accent" weight="fill" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Produção Hoje</p>
                      <p className="text-2xl font-bold">{totalProducao}</p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-accent-foreground font-mono font-bold">
                      Σ
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Lista de Funcionárias</CardTitle>
                  <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                    <DialogTrigger asChild>
                      <Button>
                        <Plus className="w-4 h-4 mr-2" />
                        Nova Funcionária
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Adicionar Funcionária</DialogTitle>
                        <DialogDescription>
                          Preencha os dados da nova funcionária
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div className="space-y-2">
                          <Label htmlFor="nome">Nome Completo *</Label>
                          <Input
                            id="nome"
                            value={novoNome}
                            onChange={(e) => setNovoNome(e.target.value)}
                            placeholder="Ex: Maria Silva"
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="pin">PIN (4 dígitos) *</Label>
                          <Input
                            id="pin"
                            type="password"
                            maxLength={4}
                            value={novoPin}
                            onChange={(e) => setNovoPin(e.target.value.replace(/\D/g, ''))}
                            placeholder="0000"
                          />
                          <p className="text-xs text-muted-foreground">
                            PIN para login da funcionária
                          </p>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="cargo">Cargo</Label>
                          <Select value={novoCargo} onValueChange={(v) => setNovoCargo(v as 'funcionaria' | 'admin')}>
                            <SelectTrigger id="cargo">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="funcionaria">Funcionária</SelectItem>
                              <SelectItem value="admin">Administrador</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <DialogFooter>
                        <Button variant="outline" onClick={() => setDialogOpen(false)}>
                          Cancelar
                        </Button>
                        <Button onClick={adicionarFuncionaria}>
                          Adicionar
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b text-left">
                        <th className="p-3 font-semibold">Nome</th>
                        <th className="p-3 font-semibold">Cargo</th>
                        <th className="p-3 font-semibold text-center">Status</th>
                        <th className="p-3 font-semibold text-right">Produção Hoje</th>
                        <th className="p-3 font-semibold text-center">Ações</th>
                      </tr>
                    </thead>
                    <tbody>
                      {funcionarias.map((funcionaria) => (
                        <tr key={funcionaria.id} className="border-b hover:bg-muted/50">
                          <td className="p-3">
                            <div className="flex items-center gap-2">
                              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                <UserIcon className="w-4 h-4 text-primary" />
                              </div>
                              <span className="font-medium">{funcionaria.nome}</span>
                            </div>
                          </td>
                          <td className="p-3">
                            <Badge variant={funcionaria.cargo === 'admin' ? 'default' : 'secondary'}>
                              {funcionaria.cargo === 'admin' ? 'Admin' : 'Funcionária'}
                            </Badge>
                          </td>
                          <td className="p-3 text-center">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => toggleStatus(funcionaria.id)}
                              className="gap-2"
                            >
                              {funcionaria.ativo ? (
                                <>
                                  <CheckCircle className="w-4 h-4 text-accent" weight="fill" />
                                  <span className="text-accent">Ativa</span>
                                </>
                              ) : (
                                <>
                                  <XCircle className="w-4 h-4 text-muted-foreground" weight="fill" />
                                  <span className="text-muted-foreground">Inativa</span>
                                </>
                              )}
                            </Button>
                          </td>
                          <td className="p-3 text-right">
                            <span className="font-mono font-semibold">
                              {funcionaria.producao_hoje} peças
                            </span>
                          </td>
                          <td className="p-3 text-center">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => removerFuncionaria(funcionaria.id)}
                              className="text-destructive hover:text-destructive"
                            >
                              <Trash className="w-4 h-4" />
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>

        {isMobile && <AdminBottomNav />}
      </div>
    </div>
  )
}
