'use client'

import { useState } from 'react'
import { MainLayout } from '@/components/layout/MainLayout'
import { formatCurrency, calculateROI } from '@/lib/utils'
import { Briefcase, TrendingUp, Plus } from 'lucide-react'

interface Carta {
  id: string
  contemplada: boolean
  valor_compra: number
  valor_venda: number
  lucro: number
  roi: number
}

export default function BidConPage() {
  const [cartas, setCartas] = useState<Carta[]>([])
  const [formData, setFormData] = useState({
    contemplada: false,
    valor_compra: 0,
    valor_venda: 0,
  })
  const [showForm, setShowForm] = useState(false)

  const handleCalculate = () => {
    if (formData.valor_compra > 0 && formData.valor_venda > 0) {
      const lucro = formData.valor_venda - formData.valor_compra
      const roi = calculateROI(formData.valor_compra, formData.valor_venda)

      const novaCarta: Carta = {
        id: Date.now().toString(),
        contemplada: formData.contemplada,
        valor_compra: formData.valor_compra,
        valor_venda: formData.valor_venda,
        lucro,
        roi,
      }

      setCartas([...cartas, novaCarta])
      setFormData({ contemplada: false, valor_compra: 0, valor_venda: 0 })
      setShowForm(false)
    }
  }

  const totalLucro = cartas.reduce((sum, c) => sum + c.lucro, 0)
  const totalROI = cartas.length > 0
    ? cartas.reduce((sum, c) => sum + c.roi, 0) / cartas.length
    : 0

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">BidCon</h1>
            <p className="text-gray-400">Gestão de cartas contempladas</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg transition-colors"
          >
            <Plus className="w-5 h-5" />
            Nova Carta
          </button>
        </div>

        {/* Cards de Resumo */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-dark-card border border-dark-border rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-primary/10 rounded-lg">
                <Briefcase className="w-6 h-6 text-primary" />
              </div>
            </div>
            <h3 className="text-sm text-gray-400 mb-1">Total de Cartas</h3>
            <p className="text-2xl font-bold text-white">{cartas.length}</p>
          </div>

          <div className="bg-dark-card border border-dark-border rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-500/10 rounded-lg">
                <TrendingUp className="w-6 h-6 text-green-400" />
              </div>
            </div>
            <h3 className="text-sm text-gray-400 mb-1">Lucro Total</h3>
            <p className="text-2xl font-bold text-white">{formatCurrency(totalLucro)}</p>
          </div>

          <div className="bg-dark-card border border-dark-border rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-500/10 rounded-lg">
                <TrendingUp className="w-6 h-6 text-blue-400" />
              </div>
            </div>
            <h3 className="text-sm text-gray-400 mb-1">ROI Médio</h3>
            <p className="text-2xl font-bold text-white">{totalROI.toFixed(2)}%</p>
          </div>
        </div>

        {/* Formulário */}
        {showForm && (
          <div className="bg-dark-card border border-dark-border rounded-xl p-6">
            <h2 className="text-xl font-semibold text-white mb-4">Nova Carta</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Contemplada
                </label>
                <input
                  type="checkbox"
                  checked={formData.contemplada}
                  onChange={(e) =>
                    setFormData({ ...formData, contemplada: e.target.checked })
                  }
                  className="w-5 h-5 text-primary rounded"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Valor de Compra (R$)
                </label>
                <input
                  type="number"
                  value={formData.valor_compra || ''}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      valor_compra: parseFloat(e.target.value) || 0,
                    })
                  }
                  className="w-full px-4 py-3 bg-dark-bg border border-dark-border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Valor de Venda (R$)
                </label>
                <input
                  type="number"
                  value={formData.valor_venda || ''}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      valor_venda: parseFloat(e.target.value) || 0,
                    })
                  }
                  className="w-full px-4 py-3 bg-dark-bg border border-dark-border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <button
                onClick={handleCalculate}
                className="px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg transition-colors"
              >
                Calcular e Adicionar
              </button>
              <button
                onClick={() => setShowForm(false)}
                className="px-4 py-2 bg-dark-bg border border-dark-border text-gray-400 hover:text-white rounded-lg transition-colors"
              >
                Cancelar
              </button>
            </div>
          </div>
        )}

        {/* Tabela */}
        {cartas.length > 0 && (
          <div className="bg-dark-card border border-dark-border rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-dark-bg border-b border-dark-border">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">
                      Contemplada
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">
                      Valor Compra
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">
                      Valor Venda
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">
                      Lucro
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">
                      ROI
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-dark-border">
                  {cartas.map((carta) => (
                    <tr key={carta.id} className="hover:bg-dark-bg transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-2 py-1 rounded text-xs font-medium ${
                            carta.contemplada
                              ? 'bg-green-500/10 text-green-400'
                              : 'bg-gray-500/10 text-gray-400'
                          }`}
                        >
                          {carta.contemplada ? 'Sim' : 'Não'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-white">{formatCurrency(carta.valor_compra)}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-white">{formatCurrency(carta.valor_venda)}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`font-medium ${
                            carta.lucro >= 0 ? 'text-green-400' : 'text-red-400'
                          }`}
                        >
                          {formatCurrency(carta.lucro)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`font-medium ${
                            carta.roi >= 0 ? 'text-green-400' : 'text-red-400'
                          }`}
                        >
                          {carta.roi.toFixed(2)}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  )
}
