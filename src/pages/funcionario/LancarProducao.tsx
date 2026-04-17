import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Check } from '@phosphor-icons/react'
import { OPERACOES, type Operacao } from '@/types'
import { toast } from 'sonner'
import { useKV } from '@github/spark/hooks'
import { motion, AnimatePresence } from 'framer-motion'

const cores = ['Preto', 'Branco', 'Rosa', 'Azul', 'Vermelho', 'Nude']

export default function LancarProducao() {
  const [corSelecionada, setCorSelecionada] = useState<string | null>(null)
  const [operacaoSelecionada, setOperacaoSelecionada] = useState<Operacao | null>(null)
  const [quantidade, setQuantidade] = useState('')
  const [totalDia, setTotalDia] = useKV<number>('total_dia_funcionaria', 0)

  const resetarFluxo = () => {
    setCorSelecionada(null)
    setOperacaoSelecionada(null)
    setQuantidade('')
  }

  const handleConfirmar = () => {
    const qtd = parseInt(quantidade)
    if (!qtd || qtd <= 0) {
      toast.error('Quantidade inválida')
      return
    }

    setTotalDia((currentTotal) => {
      const current = typeof currentTotal === 'number' ? currentTotal : 0
      return current + qtd
    })
    toast.success(`${qtd} peças lançadas com sucesso!`)
    resetarFluxo()
  }

  const renderEtapa1 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-4"
    >
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Selecione a Cor</h2>
        <p className="text-muted-foreground mt-1">Escolha a cor do pacote que você está produzindo</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {cores.map((cor) => (
          <Card
            key={cor}
            className="cursor-pointer hover:shadow-lg transition-all border-2 hover:border-primary"
            onClick={() => setCorSelecionada(cor)}
          >
            <CardContent className="flex items-center justify-center p-8">
              <span className="text-xl font-semibold">{cor}</span>
            </CardContent>
          </Card>
        ))}
      </div>
    </motion.div>
  )

  const renderEtapa2 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-4"
    >
      <Button
        variant="ghost"
        onClick={() => setCorSelecionada(null)}
        className="mb-2"
      >
        <ArrowLeft size={20} />
        <span className="ml-2">Voltar</span>
      </Button>

      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <h2 className="text-2xl font-bold">Selecione a Operação</h2>
          <Badge variant="secondary">{corSelecionada}</Badge>
        </div>
        <p className="text-muted-foreground">Qual operação você realizou?</p>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {OPERACOES.map((operacao) => (
          <Button
            key={operacao}
            variant="outline"
            size="lg"
            className="h-16 text-lg justify-start"
            onClick={() => setOperacaoSelecionada(operacao)}
          >
            {operacao}
          </Button>
        ))}
      </div>
    </motion.div>
  )

  const renderEtapa3 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <Button
        variant="ghost"
        onClick={() => setOperacaoSelecionada(null)}
        className="mb-2"
      >
        <ArrowLeft size={20} />
        <span className="ml-2">Voltar</span>
      </Button>

      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-2">Informe a Quantidade</h2>
        <div className="flex items-center gap-2">
          <Badge variant="secondary">{corSelecionada}</Badge>
          <Badge variant="secondary">{operacaoSelecionada}</Badge>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <label htmlFor="quantidade-input" className="text-sm font-medium mb-2 block">
            Quantas peças você produziu?
          </label>
          <input
            id="quantidade-input"
            type="number"
            inputMode="numeric"
            className="w-full h-20 text-4xl text-center font-mono font-bold border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="0"
            value={quantidade}
            onChange={(e) => setQuantidade(e.target.value)}
            autoFocus
          />
        </div>

        <div className="grid grid-cols-3 gap-3">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
            <Button
              key={num}
              variant="outline"
              size="lg"
              className="h-16 text-2xl"
              onClick={() => setQuantidade((prev) => prev + num.toString())}
            >
              {num}
            </Button>
          ))}
          <Button
            variant="outline"
            size="lg"
            className="h-16 text-2xl"
            onClick={() => setQuantidade('')}
          >
            C
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="h-16 text-2xl"
            onClick={() => setQuantidade((prev) => prev + '0')}
          >
            0
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="h-16 text-2xl"
            onClick={() => setQuantidade((prev) => prev.slice(0, -1))}
          >
            ←
          </Button>
        </div>

        <Button
          size="lg"
          className="w-full h-16 text-lg"
          onClick={handleConfirmar}
          disabled={!quantidade || parseInt(quantidade) <= 0}
        >
          <Check size={24} weight="bold" />
          <span className="ml-2">Confirmar Lançamento</span>
        </Button>
      </div>
    </motion.div>
  )

  return (
    <div className="min-h-screen bg-background pb-20">
      <header className="bg-card border-b px-6 py-4 sticky top-0 z-10">
        <h1 className="text-xl font-bold text-primary">Lançar Produção</h1>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-sm text-muted-foreground">Hoje você lançou:</span>
          <span className="text-2xl font-mono font-bold text-accent">{totalDia}</span>
          <span className="text-sm text-muted-foreground">peças</span>
        </div>
      </header>

      <main className="p-6">
        <AnimatePresence mode="wait">
          {!corSelecionada && renderEtapa1()}
          {corSelecionada && !operacaoSelecionada && renderEtapa2()}
          {corSelecionada && operacaoSelecionada && renderEtapa3()}
        </AnimatePresence>
      </main>
    </div>
  )
}
