import { AdminSidebar } from '@/components/AdminSidebar'
import { AdminBottomNav } from '@/components/AdminBottomNav'
import { AdminHeader } from '@/components/AdminHeader'
import { MetricCard } from '@/components/MetricCard'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Scissors, Package, TrendUp, Users } from '@phosphor-icons/react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

const COLORS = ['oklch(0.45 0.15 250)', 'oklch(0.65 0.18 140)', 'oklch(0.75 0.18 60)', 'oklch(0.55 0.22 25)', 'oklch(0.60 0.15 200)']

export default function Dashboard() {
  const producaoPorFuncionaria = [
    { nome: 'Maria Silva', total: 245 },
    { nome: 'Ana Costa', total: 198 },
    { nome: 'Joana Souza', total: 187 },
    { nome: 'Paula Santos', total: 156 },
    { nome: 'Carla Lima', total: 142 },
  ]

  const producaoPorOperacao = [
    { operacao: 'Costura Lateral', total: 428, fill: COLORS[0] },
    { operacao: 'Elástico Cint.', total: 312, fill: COLORS[1] },
    { operacao: 'Colarete Cint.', total: 298, fill: COLORS[2] },
    { operacao: 'Embutir', total: 267, fill: COLORS[3] },
    { operacao: 'Limpeza', total: 223, fill: COLORS[4] },
  ]

  const cortesAbertos = [
    { numero: 156, tamanho: 'G' as const, total_pecas: 480, produzido: 428, percentual: 89 },
    { numero: 155, tamanho: 'M' as const, total_pecas: 360, produzido: 287, percentual: 80 },
    { numero: 154, tamanho: 'GG' as const, total_pecas: 420, percentual: 213, produzido: 51 },
  ]

  return (
    <div className="flex min-h-screen bg-background">
      <AdminSidebar />
      
      <div className="flex-1 flex flex-col md:ml-60">
        <AdminHeader />
        
        <main className="flex-1 overflow-y-auto p-4 md:p-6 pb-20 md:pb-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-muted-foreground mt-1">Acompanhamento em tempo real da produção</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <MetricCard
              title="Peças Cortadas"
              value="1.260"
              icon={Scissors}
              trend="Últimos 7 dias"
            />
            <MetricCard
              title="Peças Produzidas"
              value="928"
              icon={Package}
              trend="73% concluído"
            />
            <MetricCard
              title="Taxa de Conclusão"
              value="73%"
              icon={TrendUp}
              trend="+5% vs. semana anterior"
            />
            <MetricCard
              title="Funcionárias Ativas"
              value="5"
              icon={Users}
              trend="Hoje"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <Card>
              <CardHeader>
                <CardTitle>Produção por Funcionária</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={producaoPorFuncionaria}>
                    <XAxis 
                      dataKey="nome" 
                      fontSize={12}
                      tickFormatter={(value) => value.split(' ')[0]}
                    />
                    <YAxis fontSize={12} />
                    <Tooltip />
                    <Bar dataKey="total" fill="oklch(0.45 0.15 250)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Produção por Operação</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={producaoPorOperacao}
                      dataKey="total"
                      nameKey="operacao"
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      label={(entry) => entry.operacao.split(' ')[0]}
                      labelLine={false}
                    >
                      {producaoPorOperacao.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Cortes em Aberto</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {cortesAbertos.map((corte) => (
                  <div key={corte.numero} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <div className="font-medium">
                        Corte #{corte.numero} - Tamanho {corte.tamanho}
                      </div>
                      <div className="text-muted-foreground">
                        {corte.produzido} / {corte.total_pecas} peças
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Progress value={corte.percentual} className="flex-1" />
                      <span className="text-sm font-mono font-semibold min-w-[3rem] text-right">
                        {corte.percentual}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>

      <AdminBottomNav />
    </div>
  )
}
