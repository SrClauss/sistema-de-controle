import { useState } from 'react'
import { Download, MagnifyingGlass, FileText } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { toast } from 'sonner'
import { AdminHeader } from '@/components/AdminHeader'
import { AdminSidebar } from '@/components/AdminSidebar'
import { AdminBottomNav } from '@/components/AdminBottomNav'
import { useIsMobile } from '@/hooks/use-mobile'
import { Producao, OPERACOES } from '@/types'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'

const producoesMock: Producao[] = [
  { id: 1, funcionaria_id: 1, funcionaria_nome: 'Maria Silva', corte_id: 13, linha_corte_id: 1, cor: 'Preto', operacao: 'Costura Lateral', quantidade: 45, data_hora: '2025-01-15T08:30:00' },
  { id: 2, funcionaria_id: 1, funcionaria_nome: 'Maria Silva', corte_id: 13, linha_corte_id: 1, cor: 'Preto', operacao: 'Costura Fundo', quantidade: 42, data_hora: '2025-01-15T10:15:00' },
  { id: 3, funcionaria_id: 2, funcionaria_nome: 'Ana Santos', corte_id: 13, linha_corte_id: 2, cor: 'Branco', operacao: 'Elástico Cint.', quantidade: 38, data_hora: '2025-01-15T09:00:00' },
  { id: 4, funcionaria_id: 2, funcionaria_nome: 'Ana Santos', corte_id: 13, linha_corte_id: 2, cor: 'Branco', operacao: 'Elástico Perna', quantidade: 35, data_hora: '2025-01-15T11:20:00' },
  { id: 5, funcionaria_id: 3, funcionaria_nome: 'Joana Oliveira', corte_id: 12, linha_corte_id: 5, cor: 'Rosa', operacao: 'Colarete Cint.', quantidade: 28, data_hora: '2025-01-15T08:45:00' },
  { id: 6, funcionaria_id: 3, funcionaria_nome: 'Joana Oliveira', corte_id: 12, linha_corte_id: 5, cor: 'Rosa', operacao: 'Embutir', quantidade: 30, data_hora: '2025-01-15T13:00:00' },
  { id: 7, funcionaria_id: 4, funcionaria_nome: 'Carla Souza', corte_id: 13, linha_corte_id: 3, cor: 'Azul', operacao: 'Limpeza', quantidade: 50, data_hora: '2025-01-15T14:30:00' },
]

const producaoPor30Dias = [
  { data: '15/12', total: 520 },
  { data: '16/12', total: 485 },
  { data: '17/12', total: 510 },
  { data: '18/12', total: 495 },
  { data: '19/12', total: 530 },
  { data: '20/12', total: 505 },
  { data: '21/12', total: 0 },
  { data: '22/12', total: 0 },
  { data: '23/12', total: 498 },
  { data: '24/12', total: 475 },
  { data: '25/12', total: 0 },
  { data: '26/12', total: 520 },
  { data: '27/12', total: 540 },
  { data: '28/12', total: 0 },
  { data: '29/12', total: 0 },
  { data: '30/12', total: 515 },
  { data: '31/12', total: 490 },
  { data: '01/01', total: 0 },
  { data: '02/01', total: 505 },
  { data: '03/01', total: 525 },
  { data: '04/01', total: 0 },
  { data: '05/01', total: 0 },
  { data: '06/01', total: 510 },
  { data: '07/01', total: 520 },
  { data: '08/01', total: 535 },
  { data: '09/01', total: 518 },
  { data: '10/01', total: 505 },
  { data: '11/01', total: 0 },
  { data: '12/01', total: 0 },
  { data: '13/01', total: 530 },
  { data: '14/01', total: 545 },
  { data: '15/01', total: 556 },
]

export default function Relatorios() {
  const isMobile = useIsMobile()
  const [dataInicio, setDataInicio] = useState('')
  const [dataFim, setDataFim] = useState('')
  const [tamanho, setTamanho] = useState('todos')
  const [cor, setCor] = useState('')
  const [operacao, setOperacao] = useState('todas')
  const [producoes, setProducoes] = useState(producoesMock)

  const aplicarFiltros = () => {
    let filtradas = [...producoesMock]

    if (cor) {
      filtradas = filtradas.filter(p => p.cor.toLowerCase().includes(cor.toLowerCase()))
    }

    if (operacao !== 'todas') {
      filtradas = filtradas.filter(p => p.operacao === operacao)
    }

    setProducoes(filtradas)
    toast.success(`${filtradas.length} registros encontrados`)
  }

  const limparFiltros = () => {
    setDataInicio('')
    setDataFim('')
    setTamanho('todos')
    setCor('')
    setOperacao('todas')
    setProducoes(producoesMock)
  }

  const exportarCSV = () => {
    const headers = ['Data/Hora', 'Funcionária', 'Corte', 'Cor', 'Operação', 'Quantidade']
    const rows = producoes.map(p => [
      new Date(p.data_hora).toLocaleString('pt-BR'),
      p.funcionaria_nome,
      `#${p.corte_id}`,
      p.cor,
      p.operacao,
      p.quantidade
    ])

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = `relatorio-producao-${new Date().toISOString().split('T')[0]}.csv`
    link.click()

    toast.success('Relatório exportado com sucesso!')
  }

  const totalPecas = producoes.reduce((acc, p) => acc + p.quantidade, 0)

  const producaoPorOperacao = OPERACOES.map(op => ({
    operacao: op.replace('Costura ', '').replace('Elástico ', 'El. ').replace('Colarete ', 'Col. '),
    total: producoes.filter(p => p.operacao === op).reduce((acc, p) => acc + p.quantidade, 0)
  })).filter(item => item.total > 0)

  return (
    <div className="flex min-h-screen bg-background">
      {!isMobile && <AdminSidebar />}
      
      <div className="flex-1 flex flex-col">
        <AdminHeader title="Relatórios" />
        
        <main className={`flex-1 overflow-y-auto p-4 md:p-6 ${isMobile ? 'pb-20' : ''}`}>
          <div className="max-w-7xl mx-auto space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MagnifyingGlass className="w-5 h-5" />
                  Filtros
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="data-inicio">Data Início</Label>
                    <Input
                      id="data-inicio"
                      type="date"
                      value={dataInicio}
                      onChange={(e) => setDataInicio(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="data-fim">Data Fim</Label>
                    <Input
                      id="data-fim"
                      type="date"
                      value={dataFim}
                      onChange={(e) => setDataFim(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="tamanho">Tamanho</Label>
                    <Select value={tamanho} onValueChange={setTamanho}>
                      <SelectTrigger id="tamanho">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="todos">Todos</SelectItem>
                        <SelectItem value="P">P</SelectItem>
                        <SelectItem value="M">M</SelectItem>
                        <SelectItem value="G">G</SelectItem>
                        <SelectItem value="GG">GG</SelectItem>
                        <SelectItem value="EXG">EXG</SelectItem>
                        <SelectItem value="EXGG">EXGG</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cor">Cor</Label>
                    <Input
                      id="cor"
                      value={cor}
                      onChange={(e) => setCor(e.target.value)}
                      placeholder="Digite a cor"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="operacao">Operação</Label>
                    <Select value={operacao} onValueChange={setOperacao}>
                      <SelectTrigger id="operacao">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="todas">Todas</SelectItem>
                        {OPERACOES.map(op => (
                          <SelectItem key={op} value={op}>{op}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-end gap-2">
                    <Button onClick={aplicarFiltros} className="flex-1 gap-2">
                      <MagnifyingGlass className="w-4 h-4" />
                      Filtrar
                    </Button>
                    <Button variant="outline" onClick={limparFiltros}>
                      Limpar
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Total de Registros</p>
                      <p className="text-2xl font-bold">{producoes.length}</p>
                    </div>
                    <FileText className="w-8 h-8 text-primary" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-muted-foreground">Total de Peças</p>
                      <p className="text-2xl font-bold">{totalPecas}</p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-accent-foreground font-mono font-bold">
                      Σ
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <Button onClick={exportarCSV} className="w-full gap-2" size="lg">
                    <Download className="w-5 h-5" />
                    Exportar CSV
                  </Button>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Produção por Operação</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={producaoPorOperacao}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="operacao" angle={-45} textAnchor="end" height={100} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="total" fill="oklch(0.65 0.18 140)" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Produção Últimos 30 Dias</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={producaoPor30Dias}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="data" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="total" stroke="oklch(0.45 0.15 250)" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Lançamentos Filtrados</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-3 font-semibold">Data/Hora</th>
                        <th className="text-left p-3 font-semibold">Funcionária</th>
                        <th className="text-left p-3 font-semibold">Corte</th>
                        <th className="text-left p-3 font-semibold">Cor</th>
                        <th className="text-left p-3 font-semibold">Operação</th>
                        <th className="text-right p-3 font-semibold">Quantidade</th>
                      </tr>
                    </thead>
                    <tbody>
                      {producoes.map((producao) => (
                        <tr key={producao.id} className="border-b hover:bg-muted/50">
                          <td className="p-3 font-mono text-xs">
                            {new Date(producao.data_hora).toLocaleString('pt-BR', {
                              day: '2-digit',
                              month: '2-digit',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </td>
                          <td className="p-3">{producao.funcionaria_nome}</td>
                          <td className="p-3 font-mono">#{producao.corte_id}</td>
                          <td className="p-3">
                            <div className="flex items-center gap-2">
                              <div className="w-3 h-3 rounded-full border" style={{
                                backgroundColor: producao.cor.toLowerCase() === 'preto' ? '#000' :
                                  producao.cor.toLowerCase() === 'branco' ? '#fff' :
                                  producao.cor.toLowerCase() === 'rosa' ? '#ffc0cb' :
                                  producao.cor.toLowerCase() === 'azul' ? '#0000ff' : '#ccc'
                              }} />
                              {producao.cor}
                            </div>
                          </td>
                          <td className="p-3">{producao.operacao}</td>
                          <td className="p-3 text-right font-mono font-semibold">{producao.quantidade}</td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="border-t-2 border-primary">
                        <td colSpan={5} className="p-3 text-right font-semibold">TOTAL:</td>
                        <td className="p-3 text-right font-mono text-lg font-bold text-primary">{totalPecas}</td>
                      </tr>
                    </tfoot>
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
