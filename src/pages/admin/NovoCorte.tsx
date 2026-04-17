import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Trash, FloppyDisk, Calculator } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'
import { AdminHeader } from '@/components/AdminHeader'
import { AdminSidebar } from '@/components/AdminSidebar'
import { AdminBottomNav } from '@/components/AdminBottomNav'
import { useIsMobile } from '@/hooks/use-mobile'

interface LinhaCorteForm {
  num: number
  n_folhas: number
  a_mais: number
  cor: string
  total: number
  soma_a_g: number
  total_geral: number
}

export default function NovoCorte() {
  const navigate = useNavigate()
  const isMobile = useIsMobile()
  const [numero, setNumero] = useState('')
  const [data, setData] = useState(new Date().toISOString().split('T')[0])
  const [tamanho, setTamanho] = useState<string>('')
  const [rendimento, setRendimento] = useState('')
  const [divisor, setDivisor] = useState('')
  const [observacao, setObservacao] = useState('')
  const [linhas, setLinhas] = useState<LinhaCorteForm[]>([])

  const calcularLinha = (n_folhas: number, a_mais: number): { total: number; soma_a_g: number; total_geral: number } => {
    const rend = parseFloat(rendimento) || 0
    const div = parseFloat(divisor) || 1
    
    const total = Math.floor(n_folhas * rend)
    const soma_a_g = Math.floor(a_mais / div)
    const total_geral = total + soma_a_g
    
    return { total, soma_a_g, total_geral }
  }

  const adicionarLinha = () => {
    const novaLinha: LinhaCorteForm = {
      num: linhas.length + 1,
      n_folhas: 0,
      a_mais: 0,
      cor: '',
      total: 0,
      soma_a_g: 0,
      total_geral: 0
    }
    setLinhas([...linhas, novaLinha])
  }

  const removerLinha = (index: number) => {
    const novasLinhas = linhas.filter((_, i) => i !== index)
    const reordenadas = novasLinhas.map((linha, i) => ({ ...linha, num: i + 1 }))
    setLinhas(reordenadas)
  }

  const atualizarLinha = (index: number, campo: keyof LinhaCorteForm, valor: string | number) => {
    const novasLinhas = [...linhas]
    novasLinhas[index] = { ...novasLinhas[index], [campo]: valor }
    
    if (campo === 'n_folhas' || campo === 'a_mais') {
      const calculado = calcularLinha(
        parseFloat(String(novasLinhas[index].n_folhas)) || 0,
        parseFloat(String(novasLinhas[index].a_mais)) || 0
      )
      novasLinhas[index] = { ...novasLinhas[index], ...calculado }
    }
    
    setLinhas(novasLinhas)
  }

  const totalCorte = linhas.reduce((acc, linha) => acc + linha.total_geral, 0)

  const salvarCorte = () => {
    if (!numero || !tamanho || !rendimento || !divisor) {
      toast.error('Preencha todos os campos obrigatórios')
      return
    }

    if (linhas.length === 0) {
      toast.error('Adicione pelo menos uma linha ao corte')
      return
    }

    const linhasIncompletas = linhas.filter(l => !l.cor || l.n_folhas <= 0)
    if (linhasIncompletas.length > 0) {
      toast.error('Complete todas as linhas antes de salvar')
      return
    }

    toast.success(`Corte #${numero} salvo com sucesso! Total: ${totalCorte} peças`)
    setTimeout(() => navigate('/admin'), 1500)
  }

  return (
    <div className="flex min-h-screen bg-background">
      {!isMobile && <AdminSidebar />}
      
      <div className="flex-1 flex flex-col">
        <AdminHeader title="Novo Corte" />
        
        <main className={`flex-1 overflow-y-auto p-4 md:p-6 ${isMobile ? 'pb-20' : ''}`}>
          <div className="max-w-6xl mx-auto space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="w-5 h-5" />
                  Dados do Corte
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="numero">Número do Corte *</Label>
                    <Input
                      id="numero"
                      type="number"
                      value={numero}
                      onChange={(e) => setNumero(e.target.value)}
                      placeholder="Ex: 13"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="data">Data *</Label>
                    <Input
                      id="data"
                      type="date"
                      value={data}
                      onChange={(e) => setData(e.target.value)}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="tamanho">Tamanho *</Label>
                    <Select value={tamanho} onValueChange={setTamanho}>
                      <SelectTrigger id="tamanho">
                        <SelectValue placeholder="Selecione" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="P">P</SelectItem>
                        <SelectItem value="M">M</SelectItem>
                        <SelectItem value="G">G</SelectItem>
                        <SelectItem value="GG">GG</SelectItem>
                        <SelectItem value="EXG">EXG</SelectItem>
                        <SelectItem value="EXGG">EXGG</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="rendimento">Rendimento (C1) *</Label>
                    <Input
                      id="rendimento"
                      type="number"
                      step="0.01"
                      value={rendimento}
                      onChange={(e) => setRendimento(e.target.value)}
                      placeholder="Peças por folha (ex: 12)"
                    />
                    <p className="text-xs text-muted-foreground">Quantas peças saem de cada folha enfestada</p>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="divisor">Divisor (G4) *</Label>
                    <Input
                      id="divisor"
                      type="number"
                      step="0.01"
                      value={divisor}
                      onChange={(e) => setDivisor(e.target.value)}
                      placeholder="Metros por peça (ex: 0.8)"
                    />
                    <p className="text-xs text-muted-foreground">Metros de tecido consumidos por peça (para sobras)</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="observacao">Observações</Label>
                  <Textarea
                    id="observacao"
                    value={observacao}
                    onChange={(e) => setObservacao(e.target.value)}
                    placeholder="Anotações opcionais sobre este corte..."
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Linhas do Corte</CardTitle>
                  <Button onClick={adicionarLinha} size="sm">
                    <Plus className="w-4 h-4 mr-2" />
                    Adicionar Linha
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                {linhas.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <p>Nenhuma linha adicionada ainda.</p>
                    <p className="text-sm mt-2">Clique em "Adicionar Linha" para começar.</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left p-2 font-semibold">NUM</th>
                          <th className="text-left p-2 font-semibold">N FOLHAS</th>
                          <th className="text-left p-2 font-semibold">A MAIS (m)</th>
                          <th className="text-left p-2 font-semibold">COR</th>
                          <th className="text-right p-2 font-semibold">TOTAL</th>
                          <th className="text-right p-2 font-semibold">SOMA A+G</th>
                          <th className="text-right p-2 font-semibold">TOTAL GERAL</th>
                          <th className="text-center p-2 font-semibold w-16"></th>
                        </tr>
                      </thead>
                      <tbody>
                        {linhas.map((linha, index) => (
                          <tr key={index} className="border-b hover:bg-muted/50">
                            <td className="p-2 font-mono text-muted-foreground">{linha.num}</td>
                            <td className="p-2">
                              <Input
                                type="number"
                                step="0.1"
                                value={linha.n_folhas || ''}
                                onChange={(e) => atualizarLinha(index, 'n_folhas', e.target.value)}
                                className="w-24"
                                placeholder="0"
                              />
                            </td>
                            <td className="p-2">
                              <Input
                                type="number"
                                step="0.1"
                                value={linha.a_mais || ''}
                                onChange={(e) => atualizarLinha(index, 'a_mais', e.target.value)}
                                className="w-24"
                                placeholder="0"
                              />
                            </td>
                            <td className="p-2">
                              <Input
                                type="text"
                                value={linha.cor}
                                onChange={(e) => atualizarLinha(index, 'cor', e.target.value)}
                                className="w-32"
                                placeholder="Ex: Preto"
                              />
                            </td>
                            <td className="p-2 text-right font-mono font-semibold">{linha.total}</td>
                            <td className="p-2 text-right font-mono font-semibold">{linha.soma_a_g}</td>
                            <td className="p-2 text-right font-mono font-semibold text-primary">{linha.total_geral}</td>
                            <td className="p-2 text-center">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => removerLinha(index)}
                                className="h-8 w-8 text-destructive hover:text-destructive"
                              >
                                <Trash className="w-4 h-4" />
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot>
                        <tr className="border-t-2 border-primary">
                          <td colSpan={6} className="p-2 text-right font-semibold">TOTAL DO CORTE:</td>
                          <td className="p-2 text-right font-mono text-lg font-bold text-primary">{totalCorte}</td>
                          <td></td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="flex gap-3 justify-end">
              <Button variant="outline" onClick={() => navigate('/admin')}>
                Cancelar
              </Button>
              <Button onClick={salvarCorte} className="gap-2">
                <FloppyDisk className="w-4 h-4" />
                Salvar Corte
              </Button>
            </div>
          </div>
        </main>

        {isMobile && <AdminBottomNav />}
      </div>
    </div>
  )
}
