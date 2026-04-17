import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { User as UserIcon, ArrowRight, Backspace } from '@phosphor-icons/react'
import { toast } from 'sonner'
import { motion } from 'framer-motion'
import { useKV } from '@github/spark/hooks'

const funcionariasMock = [
  { id: 1, nome: 'Maria Silva', pin: '1111' },
  { id: 2, nome: 'Ana Santos', pin: '1111' },
  { id: 3, nome: 'Joana Oliveira', pin: '1111' },
  { id: 4, nome: 'Carla Souza', pin: '1111' },
]

type Funcionaria = typeof funcionariasMock[0]

export default function Login() {
  const navigate = useNavigate()
  const [etapa, setEtapa] = useState<'selecionar' | 'pin'>('selecionar')
  const [funcionariaSelecionada, setFuncionariaSelecionada] = useState<Funcionaria | null>(null)
  const [pin, setPin] = useState('')
  const [, setFuncionariaLogada] = useKV<Funcionaria | null>('funcionaria_logada', null)

  const handleSelecionarFuncionaria = (funcionaria: Funcionaria) => {
    setFuncionariaSelecionada(funcionaria)
    setEtapa('pin')
    setPin('')
  }

  const handleVoltar = () => {
    setEtapa('selecionar')
    setFuncionariaSelecionada(null)
    setPin('')
  }

  const handleDigitarPin = (digito: string) => {
    if (pin.length < 4) {
      const novoPin = pin + digito
      setPin(novoPin)

      if (novoPin.length === 4) {
        setTimeout(() => {
          if (novoPin === funcionariaSelecionada?.pin) {
            setFuncionariaLogada(funcionariaSelecionada)
            toast.success(`Bem-vinda, ${funcionariaSelecionada.nome}!`)
            navigate('/funcionario/lancar')
          } else {
            toast.error('PIN incorreto')
            setPin('')
          }
        }, 200)
      }
    }
  }

  const handleApagarPin = () => {
    setPin(pin.slice(0, -1))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary mb-2">Samba Canção</h1>
          <p className="text-muted-foreground">Sistema de Produção</p>
        </div>

        {etapa === 'selecionar' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <h2 className="text-2xl font-bold text-center mb-6">Selecione seu nome</h2>
            
            <div className="space-y-3">
              {funcionariasMock.map((funcionaria) => (
                <Card
                  key={funcionaria.id}
                  className="cursor-pointer hover:shadow-lg transition-all border-2 hover:border-primary"
                  onClick={() => handleSelecionarFuncionaria(funcionaria)}
                >
                  <CardContent className="flex items-center gap-4 p-6">
                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                      <UserIcon className="w-7 h-7 text-primary" weight="fill" />
                    </div>
                    <span className="text-xl font-semibold flex-1">{funcionaria.nome}</span>
                    <ArrowRight className="w-6 h-6 text-muted-foreground" />
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>
        )}

        {etapa === 'pin' && funcionariaSelecionada && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <Button
              variant="ghost"
              onClick={handleVoltar}
              className="mb-4"
            >
              <ArrowRight className="w-5 h-5 rotate-180" />
              <span className="ml-2">Voltar</span>
            </Button>

            <div className="text-center mb-8">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <UserIcon className="w-10 h-10 text-primary" weight="fill" />
              </div>
              <h2 className="text-2xl font-bold mb-2">{funcionariaSelecionada.nome}</h2>
              <p className="text-muted-foreground">Digite seu PIN de 4 dígitos</p>
            </div>

            <div className="flex justify-center gap-3 mb-8">
              {[0, 1, 2, 3].map((index) => (
                <div
                  key={index}
                  className={`w-14 h-14 rounded-lg border-2 flex items-center justify-center text-2xl font-mono font-bold transition-all ${
                    pin.length > index
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-muted bg-muted/20'
                  }`}
                >
                  {pin.length > index ? '•' : ''}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                <Button
                  key={num}
                  variant="outline"
                  size="lg"
                  className="h-20 text-3xl font-bold"
                  onClick={() => handleDigitarPin(num.toString())}
                >
                  {num}
                </Button>
              ))}
              <Button
                variant="outline"
                size="lg"
                className="h-20"
                onClick={handleApagarPin}
                disabled={pin.length === 0}
              >
                <Backspace className="w-6 h-6" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="h-20 text-3xl font-bold"
                onClick={() => handleDigitarPin('0')}
              >
                0
              </Button>
              <div className="h-20" />
            </div>

            <p className="text-xs text-center text-muted-foreground mt-6">
              <strong>PIN para todas as funcionárias: 1111</strong>
            </p>
          </motion.div>
        )}
      </div>
    </div>
  )
}
