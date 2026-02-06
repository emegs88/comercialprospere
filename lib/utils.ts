import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value)
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date(date))
}

export function formatDateTime(date: string | Date): string {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date))
}

export function calculateROI(valorCompra: number, valorVenda: number): number {
  if (valorCompra === 0) return 0
  return ((valorVenda - valorCompra) / valorCompra) * 100
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    lead_entrou: 'bg-gray-500',
    contato_feito: 'bg-blue-500',
    perfil_levantado: 'bg-yellow-500',
    proposta_enviada: 'bg-orange-500',
    negociacao: 'bg-purple-500',
    fechamento: 'bg-green-500',
    pos_venda: 'bg-emerald-500',
  }
  return colors[status] || 'bg-gray-500'
}

export function getTemperaturaColor(temperatura: string): string {
  const colors: Record<string, string> = {
    quente: 'text-red-500',
    morno: 'text-yellow-500',
    frio: 'text-blue-500',
  }
  return colors[temperatura] || 'text-gray-500'
}
