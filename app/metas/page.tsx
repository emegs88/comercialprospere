'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabaseClient } from '@/lib/supabase/client'
import { MainLayout } from '@/components/layout/MainLayout'
import { formatCurrency } from '@/lib/utils'
import { calcularMetaDiaria } from '@/lib/simulador'
import { Target, TrendingUp, Calendar } from 'lucide-react'
import { Meta } from '@/lib/supabase/database.types'

export default function MetasPage() {
  const router = useRouter()
  const [metas, setMetas] = useState<Meta[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    checkAuth()
    loadMetas()
  }, [])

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

  const loadMetas = async () => {
    try {
      const supabase = supabaseClient()
      if (!supabase) {
        // Dados mockados
        setMetas([
          {
            id: '1',
            user_id: '1',
            mes: new Date().getMonth() + 1,
            ano: new Date().getFullYear(),
            valor: 2000000,
            atingido: 1250000,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
        ])
        return
      }
      const hoje = new Date()
      const mesAtual = hoje.getMonth() + 1
      const anoAtual = hoje.getFullYear()

      const { data, error } = await supabase
        .from('metas')
        .select('*')
        .eq('mes', mesAtual)
        .eq('ano', anoAtual)

      if (error) throw error
      setMetas(data || [])
    } catch (error) {
      console.error('Error loading metas:', error)
      // Dados mockados
      setMetas([
        {
          id: '1',
          user_id: '1',
          mes: new Date().getMonth() + 1,
          ano: new Date().getFullYear(),
          valor: 2000000,
          atingido: 1250000,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  const metaAtual = metas[0]
  const percentualAtingido = metaAtual
    ? (metaAtual.atingido / metaAtual.valor) * 100
    : 0
  const falta = metaAtual ? metaAtual.valor - metaAtual.atingido : 0
  const diasRestantes = new Date(
    new Date().getFullYear(),
    new Date().getMonth() + 1,
    0
  ).getDate() - new Date().getDate()
  const metaDiaria = metaAtual
    ? calcularMetaDiaria(metaAtual.valor, diasRestantes, metaAtual.atingido)
    : 0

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
          <h1 className="text-3xl font-bold text-white mb-2">Metas</h1>
          <p className="text-gray-400">Acompanhe suas metas mensais e anuais</p>
        </div>

        {metaAtual ? (
          <>
            {/* Card Principal */}
            <div className="bg-dark-card border border-dark-border rounded-xl p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Target className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold text-white">Meta do Mês</h2>
                    <p className="text-sm text-gray-400">
                      {new Date().toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-primary">{percentualAtingido.toFixed(1)}%</p>
                  <p className="text-sm text-gray-400">Atingido</p>
                </div>
              </div>

              {/* Barra de Progresso */}
              <div className="mb-6">
                <div className="w-full bg-dark-bg rounded-full h-4 overflow-hidden">
                  <div
                    className="bg-primary h-full transition-all duration-500"
                    style={{ width: `${Math.min(percentualAtingido, 100)}%` }}
                  />
                </div>
                <div className="flex justify-between mt-2 text-sm text-gray-400">
                  <span>{formatCurrency(metaAtual.atingido)}</span>
                  <span>{formatCurrency(metaAtual.valor)}</span>
                </div>
              </div>

              {/* Métricas */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-dark-bg border border-dark-border rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingUp className="w-4 h-4 text-gray-400" />
                    <label className="text-xs text-gray-500">Falta para Meta</label>
                  </div>
                  <p className="text-xl font-bold text-white">{formatCurrency(falta)}</p>
                </div>

                <div className="bg-dark-bg border border-dark-border rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <label className="text-xs text-gray-500">Dias Restantes</label>
                  </div>
                  <p className="text-xl font-bold text-white">{diasRestantes} dias</p>
                </div>

                <div className="bg-dark-bg border border-dark-border rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="w-4 h-4 text-gray-400" />
                    <label className="text-xs text-gray-500">Meta Diária</label>
                  </div>
                  <p className="text-xl font-bold text-primary">
                    {formatCurrency(metaDiaria)}
                  </p>
                </div>
              </div>
            </div>

            {/* Rotina Diária */}
            <div className="bg-dark-card border border-dark-border rounded-xl p-6">
              <h2 className="text-xl font-semibold text-white mb-4">Rotina Diária</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-dark-bg border border-dark-border rounded-lg p-4">
                  <h3 className="text-sm font-medium text-gray-400 mb-2">Leads do Dia</h3>
                  <p className="text-2xl font-bold text-white">12</p>
                </div>
                <div className="bg-dark-bg border border-dark-border rounded-lg p-4">
                  <h3 className="text-sm font-medium text-gray-400 mb-2">Follow-ups</h3>
                  <p className="text-2xl font-bold text-white">8</p>
                </div>
                <div className="bg-dark-bg border border-dark-border rounded-lg p-4">
                  <h3 className="text-sm font-medium text-gray-400 mb-2">Propostas Abertas</h3>
                  <p className="text-2xl font-bold text-white">5</p>
                </div>
                <div className="bg-dark-bg border border-dark-border rounded-lg p-4">
                  <h3 className="text-sm font-medium text-gray-400 mb-2">Tarefas</h3>
                  <p className="text-2xl font-bold text-white">3</p>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="bg-dark-card border border-dark-border rounded-xl p-6 text-center">
            <p className="text-gray-400">Nenhuma meta definida para este mês</p>
          </div>
        )}
      </div>
    </MainLayout>
  )
}
