export interface Usuario {
  id: number
  nome: string
  cargo: 'funcionaria' | 'admin'
}

export interface Corte {
  id: number
  numero: number
  data: string
  tamanho: 'P' | 'M' | 'G' | 'GG' | 'EXG' | 'EXGG'
  rendimento: number
  divisor: number
  total_pecas: number
  observacao?: string
}

export interface LinhaCorte {
  id: number
  corte_id: number
  num: number
  n_folhas: number
  a_mais: number
  cor: string
  total: number
  soma_a_g: number
  total_geral: number
}

export interface Producao {
  id: number
  funcionaria_id: number
  funcionaria_nome: string
  corte_id: number
  linha_corte_id: number
  cor: string
  operacao: string
  quantidade: number
  data_hora: string
}

export interface ResumoCorte {
  cor: string
  total_geral: number
  produzido: number
  pendente: number
  percentual: number
}

export interface ResumoDashboard {
  total_pecas_cortadas: number
  total_produzido: number
  percentual_conclusao: number
  funcionarias_ativas: number
  producao_por_funcionaria: { nome: string; total: number }[]
  producao_por_operacao: { operacao: string; total: number }[]
  cortes_abertos: (Corte & { percentual: number })[]
}

export type Operacao = 
  | 'Costura Lateral'
  | 'Costura Fundo'
  | 'Elástico Cint.'
  | 'Elástico Perna'
  | 'Colarete Cint.'
  | 'Colarete Perna'
  | 'Embutir'
  | 'Limpeza'

export const OPERACOES: Operacao[] = [
  'Costura Lateral',
  'Costura Fundo',
  'Elástico Cint.',
  'Elástico Perna',
  'Colarete Cint.',
  'Colarete Perna',
  'Embutir',
  'Limpeza'
]
