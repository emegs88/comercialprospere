'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabaseClient } from '@/lib/supabase/client'
import { MainLayout } from '@/components/layout/MainLayout'
import { formatCurrency, formatDate } from '@/lib/utils'
import { DollarSign, TrendingUp } from 'lucide-react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { Comissao } from '@/lib/supabase/database.types'

export default function ComissoesPage() {
  const router = useRouter()
  const [comissoes, setComissoes] = useState<Comissao[]>([])
  const [loading, setLoading] = useState(true)
  const [filtro, setFiltro] = useState<'todas' | 'pendentes' | 'pagas'>('todas')

  useEffect(() => {
    checkAuth()
    loadComissoes()
  }, [filtro])

  const checkAuth = async () => {
    const supabase = supabaseClient()
    if (!supabase) return
    const {
      data: { session },
    } = await supabase.auth.getSession()
    if (!session) {
      router.push('/login')
    }
  }

  const loadComissoes = async () => {
    try {
      const supabase = supabaseClient()
      if (!supabase) {
        // Dados mockados
        setComissoes([
          {
            id: '1',
            venda_id: '1',
            vendedor_id: '1',
            valor: 15000,
            tipo: 'futura',
            data_vencimento: new Date(2024, 2, 15).toISOString(),
            status: 'pendente',
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
        ])
        return
      }
      let query = supabase.from('comissoes').select('*')

      if (filtro === 'pendentes') {
        query = query.eq('status', 'pendente')
      } else if (filtro === 'pagas') {
        query = query.eq('status', 'paga')
      }

      const { data, error } = await query.order('data_vencimento', { ascending: true })

      if (error) throw error
      setComissoes(data || [])
    } catch (error) {
      console.error('Error loading comissoes:', error)
      // Dados mockados
      setComissoes([
        {
          id: '1',
          venda_id: '1',
          vendedor_id: '1',
          valor: 15000,
          tipo: 'futura',
          data_vencimento: new Date(2024, 2, 15).toISOString(),
          status: 'pendente',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  const totalPendente = comissoes
    .filter((c) => c.status === 'pendente')
    .reduce((sum, c) => sum + c.valor, 0)

  const totalPaga = comissoes
    .filter((c) => c.status === 'paga')
    .reduce((sum, c) => sum + c.valor, 0)

  // Dados para gráfico de comissão futura (24 meses)
  const comissaoFuturaData = Array.from({ length: 24 }, (_, i) => {
    const date = new Date()
    date.setMonth(date.getMonth() + i)
    return {
      mes: date.toLocaleDateString('pt-BR', { month: 'short' }),
      valor: Math.random() * 50000 + 10000, // Mock data
    }
  })

  if (loading) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center h-full">
          <div className="text-white">Carregando...</div>
        </div>
      </MainLayout>
    )
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Comissões</h1>
          <p className="text-gray-400">Acompanhe suas comissões parceladas e futuras</p>
        </div>

        {/* Cards de Resumo */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-dark-card border border-dark-border rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <DollarSign className="w-6 h-6 text-primary" />
              </div>
            </div>
            <h3 className="text-sm text-gray-400 mb-1">Total Pendente</h3>
            <p className="text-2xl font-bold text-white">{formatCurrency(totalPendente)}</p>
          </div>

          <div className="bg-dark-card border border-dark-border rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-500/10 rounded-lg">
                <TrendingUp className="w-6 h-6 text-green-400" />
              </div>
            </div>
            <h3 className="text-sm text-gray-400 mb-1">Total Paga</h3>
            <p className="text-2xl font-bold text-white">{formatCurrency(totalPaga)}</p>
          </div>

          <div className="bg-dark-card border border-dark-border rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-500/10 rounded-lg">
                <TrendingUp className="w-6 h-6 text-blue-400" />
              </div>
            </div>
            <h3 className="text-sm text-gray-400 mb-1">Total Futura (24m)</h3>
            <p className="text-2xl font-bold text-white">
              {formatCurrency(comissaoFuturaData.reduce((sum, d) => sum + d.valor, 0))}
            </p>
          </div>
        </div>

        {/* Gráfico */}
        <div className="bg-dark-card border border-dark-border rounded-xl p-6">
          <h2 className="text-xl font-bold text-white mb-4">Comissão Futura (24 meses)</h2>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={comissaoFuturaData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
              <XAxis dataKey="mes" stroke="#888" />
              <YAxis stroke="#888" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1a1a1a',
                  border: '1px solid #2a2a2a',
                  borderRadius: '8px',
                }}
                formatter={(value: number) => formatCurrency(value)}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="valor"
                stroke="#d90000"
                strokeWidth={2}
                name="Comissão"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Filtros */}
        <div className="flex gap-2">
          <button
            onClick={() => setFiltro('todas')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filtro === 'todas'
                ? 'bg-primary text-white'
                : 'bg-dark-card border border-dark-border text-gray-400 hover:text-white'
            }`}
          >
            Todas
          </button>
          <button
            onClick={() => setFiltro('pendentes')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filtro === 'pendentes'
                ? 'bg-primary text-white'
                : 'bg-dark-card border border-dark-border text-gray-400 hover:text-white'
            }`}
          >
            Pendentes
          </button>
          <button
            onClick={() => setFiltro('pagas')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filtro === 'pagas'
                ? 'bg-primary text-white'
                : 'bg-dark-card border border-dark-border text-gray-400 hover:text-white'
            }`}
          >
            Pagas
          </button>
        </div>

        {/* Tabela */}
        <div className="bg-dark-card border border-dark-border rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-dark-bg border-b border-dark-border">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">
                    Tipo
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">
                    Valor
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">
                    Vencimento
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">
                    Parcela
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-border">
                {comissoes.map((comissao) => (
                  <tr key={comissao.id} className="hover:bg-dark-bg transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-white capitalize">{comissao.tipo}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-white font-medium">
                        {formatCurrency(comissao.valor)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-gray-400">{formatDate(comissao.data_vencimento)}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2 py-1 rounded text-xs font-medium ${
                          comissao.status === 'paga'
                            ? 'bg-green-500/10 text-green-400'
                            : comissao.status === 'pendente'
                            ? 'bg-yellow-500/10 text-yellow-400'
                            : 'bg-red-500/10 text-red-400'
                        }`}
                      >
                        {comissao.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {comissao.parcela_atual && comissao.total_parcelas ? (
                        <span className="text-gray-400">
                          {comissao.parcela_atual}/{comissao.total_parcelas}
                        </span>
                      ) : (
                        <span className="text-gray-500">-</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
