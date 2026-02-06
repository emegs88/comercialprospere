'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabaseClient } from '@/lib/supabase/client'
import { MainLayout } from '@/components/layout/MainLayout'
import { MetricCard } from '@/components/dashboard/MetricCard'
import {
  DollarSign,
  Target,
  TrendingUp,
  Users,
  Percent,
  Award,
  Calendar,
  BarChart3,
} from 'lucide-react'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

export default function DashboardPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [metrics, setMetrics] = useState({
    vendasMes: 0,
    vendasPrevistas: 0,
    metaMes: 0,
    metaAnual: 0,
    ticketMedio: 0,
    comissaoFutura: 0,
    leadsNovos: 0,
    taxaConversao: 0,
  })

  useEffect(() => {
    checkAuth()
    loadMetrics()
  }, [])

  const checkAuth = async () => {
    const supabase = supabaseClient()
    if (!supabase) {
      // Supabase não configurado - permitir acesso para desenvolvimento
      return
    }
    const {
      data: { session },
    } = await supabase.auth.getSession()
    if (!session) {
      router.push('/login')
    }
  }

  const loadMetrics = async () => {
    try {
      // Simulação de dados - substituir por queries reais
      const hoje = new Date()
      const mesAtual = hoje.getMonth() + 1
      const anoAtual = hoje.getFullYear()

      // Aqui você faria as queries reais ao Supabase
      // Por enquanto, dados mockados
      setMetrics({
        vendasMes: 1250000,
        vendasPrevistas: 2500000,
        metaMes: 2000000,
        metaAnual: 24000000,
        ticketMedio: 125000,
        comissaoFutura: 450000,
        leadsNovos: 45,
        taxaConversao: 12.5,
      })
    } catch (error) {
      console.error('Error loading metrics:', error)
    } finally {
      setLoading(false)
    }
  }

  // Dados mockados para gráficos
  const vendasPorVendedor = [
    { name: 'João Silva', vendas: 450000 },
    { name: 'Maria Santos', vendas: 380000 },
    { name: 'Pedro Costa', vendas: 320000 },
    { name: 'Ana Lima', vendas: 280000 },
  ]

  const funilVendas = [
    { etapa: 'Leads', quantidade: 100 },
    { etapa: 'Contato', quantidade: 75 },
    { etapa: 'Proposta', quantidade: 50 },
    { etapa: 'Negociação', quantidade: 30 },
    { etapa: 'Fechamento', quantidade: 15 },
  ]

  const comissaoFutura = [
    { mes: 'Jan', valor: 120000 },
    { mes: 'Fev', valor: 135000 },
    { mes: 'Mar', valor: 150000 },
    { mes: 'Abr', valor: 145000 },
    { mes: 'Mai', valor: 160000 },
    { mes: 'Jun', valor: 175000 },
  ]

  const pipelineFinanceiro = [
    { mes: 'Jan', valor: 2000000 },
    { mes: 'Fev', valor: 2200000 },
    { mes: 'Mar', valor: 2400000 },
    { mes: 'Abr', valor: 2300000 },
    { mes: 'Mai', valor: 2500000 },
    { mes: 'Jun', valor: 2700000 },
    { mes: 'Jul', valor: 2800000 },
    { mes: 'Ago', valor: 2900000 },
    { mes: 'Set', valor: 3000000 },
    { mes: 'Out', valor: 3100000 },
    { mes: 'Nov', valor: 3200000 },
    { mes: 'Dez', valor: 3300000 },
  ]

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
          <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
          <p className="text-gray-400">Visão geral do seu negócio</p>
        </div>

        {/* Métricas Principais */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard
            title="Vendas do Mês"
            value={metrics.vendasMes}
            subtitle={`Meta: ${metrics.metaMes.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}`}
            icon={DollarSign}
            trend={{ value: 15, isPositive: true }}
          />
          <MetricCard
            title="Vendas Previstas"
            value={metrics.vendasPrevistas}
            subtitle="Próximos 30 dias"
            icon={TrendingUp}
            trend={{ value: 25, isPositive: true }}
          />
          <MetricCard
            title="Meta do Mês"
            value={(metrics.vendasMes / metrics.metaMes) * 100}
            subtitle={`${((metrics.vendasMes / metrics.metaMes) * 100).toFixed(1)}% atingido`}
            icon={Target}
            format="percentage"
          />
          <MetricCard
            title="Meta Anual"
            value={(metrics.vendasMes * 12 / metrics.metaAnual) * 100}
            subtitle={`${((metrics.vendasMes * 12 / metrics.metaAnual) * 100).toFixed(1)}% do ano`}
            icon={Calendar}
            format="percentage"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard
            title="Ticket Médio"
            value={metrics.ticketMedio}
            icon={BarChart3}
          />
          <MetricCard
            title="Comissão Futura"
            value={metrics.comissaoFutura}
            subtitle="Próximos 24 meses"
            icon={Award}
          />
          <MetricCard
            title="Leads Novos"
            value={metrics.leadsNovos}
            subtitle="Este mês"
            icon={Users}
          />
          <MetricCard
            title="Taxa de Conversão"
            value={metrics.taxaConversao}
            icon={Percent}
            format="percentage"
          />
        </div>

        {/* Gráficos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Funil de Vendas */}
          <div className="bg-dark-card border border-dark-border rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-4">Funil de Vendas</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={funilVendas}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                <XAxis dataKey="etapa" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1a1a1a',
                    border: '1px solid #2a2a2a',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="quantidade" fill="#d90000" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Vendas por Vendedor */}
          <div className="bg-dark-card border border-dark-border rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-4">Vendas por Vendedor</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={vendasPorVendedor} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                <XAxis type="number" stroke="#888" />
                <YAxis dataKey="name" type="category" stroke="#888" width={100} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1a1a1a',
                    border: '1px solid #2a2a2a',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="vendas" fill="#d90000" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Comissão Futura */}
          <div className="bg-dark-card border border-dark-border rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-4">Comissão Futura (24 meses)</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={comissaoFutura}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                <XAxis dataKey="mes" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1a1a1a',
                    border: '1px solid #2a2a2a',
                    borderRadius: '8px',
                  }}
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

          {/* Pipeline Financeiro 12 Meses */}
          <div className="bg-dark-card border border-dark-border rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-4">Pipeline Financeiro (12 meses)</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={pipelineFinanceiro}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                <XAxis dataKey="mes" stroke="#888" />
                <YAxis stroke="#888" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1a1a1a',
                    border: '1px solid #2a2a2a',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="valor"
                  stroke="#d90000"
                  strokeWidth={2}
                  name="Faturamento"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
