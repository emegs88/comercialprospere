export type UserRole = 'admin' | 'diretor' | 'gestor' | 'vendedor' | 'parceiro'

export type LeadStatus = 
  | 'lead_entrou'
  | 'contato_feito'
  | 'perfil_levantado'
  | 'proposta_enviada'
  | 'negociacao'
  | 'fechamento'
  | 'pos_venda'

export type Objetivo = 'imovel' | 'carro' | 'investimento' | 'quitar_divida'

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  created_at: string
  updated_at: string
}

export interface Lead {
  id: string
  nome: string
  telefone: string
  email?: string
  cidade: string
  renda: number
  profissao: string
  objetivo: Objetivo
  credito_desejado: number
  entrada_disponivel: number
  parcela_ideal: number
  urgencia: number
  probabilidade_fechamento: number
  origem_lead: string
  observacoes?: string
  responsavel_id: string
  status: LeadStatus
  temperatura: 'quente' | 'morno' | 'frio'
  valor_potencial: number
  created_at: string
  updated_at: string
}

export interface Proposta {
  id: string
  lead_id: string
  credito: number
  prazo: number
  taxa: number
  lance: number
  parcela: number
  valor_total_pago: number
  custo_efetivo: number
  comissao_vendedor: number
  comissao_gestor: number
  comissao_empresa: number
  created_at: string
  updated_at: string
}

export interface Venda {
  id: string
  lead_id: string
  proposta_id: string
  vendedor_id: string
  gestor_id?: string
  valor: number
  comissao_vendedor: number
  comissao_gestor: number
  comissao_empresa: number
  status: 'pendente' | 'confirmada' | 'cancelada'
  data_fechamento: string
  created_at: string
  updated_at: string
}

export interface Comissao {
  id: string
  venda_id: string
  vendedor_id: string
  gestor_id?: string
  valor: number
  tipo: 'parcelada' | 'futura' | 'recebida'
  parcela_atual?: number
  total_parcelas?: number
  data_vencimento: string
  status: 'pendente' | 'paga' | 'cancelada'
  created_at: string
  updated_at: string
}

export interface Meta {
  id: string
  user_id: string
  mes: number
  ano: number
  valor: number
  atingido: number
  created_at: string
  updated_at: string
}

export interface FollowUp {
  id: string
  lead_id: string
  user_id: string
  tipo: 'ligacao' | 'whatsapp' | 'email' | 'presencial'
  data_agendada: string
  realizado: boolean
  observacoes?: string
  created_at: string
  updated_at: string
}

export interface Carta {
  id: string
  contemplada: boolean
  valor_compra: number
  valor_venda: number
  lucro: number
  roi: number
  created_at: string
  updated_at: string
}
