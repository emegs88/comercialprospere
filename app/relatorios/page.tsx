'use client'

import { MainLayout } from '@/components/layout/MainLayout'
import { formatCurrency } from '@/lib/utils'
import { BarChart3, TrendingUp, Users, DollarSign } from 'lucide-react'
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

const rankingVendedores = [
  { name: 'João Silva', vendas: 450000, comissao: 13500 },
  { name: 'Maria Santos', vendas: 380000, comissao: 11400 },
  { name: 'Pedro Costa', vendas: 320000, comissao: 9600 },
  { name: 'Ana Lima', vendas: 280000, comissao: 8400 },
  { name: 'Carlos Souza', vendas: 250000, comissao: 7500 },
]

const vendasPorProduto = [
  { name: 'Imóvel', valor: 1200000 },
  { name: 'Carro', valor: 800000 },
  { name: 'Investimento', valor: 500000 },
  { name: 'Quitar Dívida', valor: 300000 },
]

const vendasPorCanal = [
  { name: 'Site', valor: 800000 },
  { name: 'Indicação', valor: 600000 },
  { name: 'Facebook', valor: 400000 },
  { name: 'Instagram', valor: 300000 },
  { name: 'Outros', valor: 200000 },
]

const COLORS = ['#d90000', '#ff1a1a', '#ff4d4d', '#ff8080', '#ffb3b3']

export default function RelatoriosPage() {
  const totalVendas = rankingVendedores.reduce((sum, v) => sum + v.vendas, 0)
  const totalComissao = rankingVendedores.reduce((sum, v) => sum + v.comissao, 0)
  const cancelamentos = 5
  const lucroTotal = totalVendas * 0.1 // 10% de margem estimada

  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Relatórios Admin</h1>
          <p className="text-gray-400">Visão completa do negócio</p>
        </div>

        {/* Cards de Resumo */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-dark-card border border-dark-border rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <DollarSign className="w-6 h-6 text-primary" />
              </div>
            </div>
            <h3 className="text-sm text-gray-400 mb-1">Total de Vendas</h3>
            <p className="text-2xl font-bold text-white">{formatCurrency(totalVendas)}</p>
          </div>

          <div className="bg-dark-card border border-dark-border rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-500/10 rounded-lg">
                <TrendingUp className="w-6 h-6 text-green-400" />
              </div>
            </div>
            <h3 className="text-sm text-gray-400 mb-1">Lucro Total</h3>
            <p className="text-2xl font-bold text-white">{formatCurrency(lucroTotal)}</p>
          </div>

          <div className="bg-dark-card border border-dark-border rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-500/10 rounded-lg">
                <BarChart3 className="w-6 h-6 text-blue-400" />
              </div>
            </div>
            <h3 className="text-sm text-gray-400 mb-1">Comissão Total</h3>
            <p className="text-2xl font-bold text-white">{formatCurrency(totalComissao)}</p>
          </div>

          <div className="bg-dark-card border border-dark-border rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-red-500/10 rounded-lg">
                <Users className="w-6 h-6 text-red-400" />
              </div>
            </div>
            <h3 className="text-sm text-gray-400 mb-1">Cancelamentos</h3>
            <p className="text-2xl font-bold text-white">{cancelamentos}</p>
          </div>
        </div>

        {/* Gráficos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Ranking Vendedores */}
          <div className="bg-dark-card border border-dark-border rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-4">Ranking de Vendedores</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={rankingVendedores}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                <XAxis dataKey="name" stroke="#888" />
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
                <Bar dataKey="vendas" fill="#d90000" name="Vendas" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Vendas por Produto */}
          <div className="bg-dark-card border border-dark-border rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-4">Vendas por Produto</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={vendasPorProduto}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="valor"
                >
                  {vendasPorProduto.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1a1a1a',
                    border: '1px solid #2a2a2a',
                    borderRadius: '8px',
                  }}
                  formatter={(value: number) => formatCurrency(value)}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Vendas por Canal */}
          <div className="bg-dark-card border border-dark-border rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-4">Vendas por Canal</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={vendasPorCanal}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
                <XAxis dataKey="name" stroke="#888" />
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
                <Bar dataKey="valor" fill="#d90000" name="Vendas" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Tabela Ranking */}
        <div className="bg-dark-card border border-dark-border rounded-xl overflow-hidden">
          <h2 className="text-xl font-bold text-white p-6 border-b border-dark-border">
            Ranking Detalhado
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-dark-bg border-b border-dark-border">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">
                    Posição
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">
                    Vendedor
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">
                    Vendas
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">
                    Comissão
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dark-border">
                {rankingVendedores.map((vendedor, index) => (
                  <tr key={index} className="hover:bg-dark-bg transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-white font-bold">#{index + 1}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-white">{vendedor.name}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-white font-medium">
                        {formatCurrency(vendedor.vendas)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-primary font-medium">
                        {formatCurrency(vendedor.comissao)}
                      </span>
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
