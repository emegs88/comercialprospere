'use client'

import { useState } from 'react'
import { MainLayout } from '@/components/layout/MainLayout'
import { calcularSimulacao, SimulacaoInput } from '@/lib/simulador'
import { formatCurrency } from '@/lib/utils'
import { Calculator, FileText, Download } from 'lucide-react'
import jsPDF from 'jspdf'
import 'jspdf-autotable'

export default function SimuladorPage() {
  const [input, setInput] = useState<SimulacaoInput>({
    credito: 0,
    prazo: 180,
    taxa: 0.8,
    lance: 0,
  })
  const [resultado, setResultado] = useState<ReturnType<typeof calcularSimulacao> | null>(null)

  const handleCalculate = () => {
    if (input.credito > 0 && input.prazo > 0) {
      const result = calcularSimulacao(input)
      setResultado(result)
    }
  }

  const handleGeneratePDF = () => {
    if (!resultado) return

    const doc = new jsPDF()
    
    // Título
    doc.setFontSize(20)
    doc.text('Proposta de Consórcio', 105, 20, { align: 'center' })
    
    // Dados da simulação
    doc.setFontSize(12)
    let y = 40
    
    doc.text('Dados da Proposta:', 20, y)
    y += 10
    
    const dados = [
      ['Crédito:', formatCurrency(input.credito)],
      ['Prazo:', `${input.prazo} meses`],
      ['Taxa:', `${input.taxa}% a.m.`],
      ['Lance:', formatCurrency(input.lance)],
    ]
    
    dados.forEach(([label, value]) => {
      doc.text(`${label} ${value}`, 20, y)
      y += 8
    })
    
    y += 5
    doc.text('Resultado da Simulação:', 20, y)
    y += 10
    
    const resultados = [
      ['Parcela:', formatCurrency(resultado.parcela)],
      ['Valor Total Pago:', formatCurrency(resultado.valorTotalPago)],
      ['Custo Efetivo:', `${resultado.custoEfetivo.toFixed(2)}%`],
    ]
    
    resultados.forEach(([label, value]) => {
      doc.text(`${label} ${value}`, 20, y)
      y += 8
    })
    
    y += 5
    doc.text('Comissões:', 20, y)
    y += 10
    
    const comissoes = [
      ['Vendedor:', formatCurrency(resultado.comissaoVendedor)],
      ['Gestor:', formatCurrency(resultado.comissaoGestor)],
      ['Empresa:', formatCurrency(resultado.comissaoEmpresa)],
    ]
    
    comissoes.forEach(([label, value]) => {
      doc.text(`${label} ${value}`, 20, y)
      y += 8
    })
    
    // Rodapé
    doc.setFontSize(10)
    doc.text('Prospere Consórcios & BidCon', 105, 280, { align: 'center' })
    doc.text(new Date().toLocaleDateString('pt-BR'), 105, 285, { align: 'center' })
    
    doc.save('proposta-consorcio.pdf')
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Simulador de Consórcio</h1>
          <p className="text-gray-400">Calcule propostas e gere PDFs automaticamente</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Formulário */}
          <div className="bg-dark-card border border-dark-border rounded-xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <Calculator className="w-6 h-6 text-primary" />
              <h2 className="text-xl font-semibold text-white">Dados da Simulação</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Crédito (R$)
                </label>
                <input
                  type="number"
                  value={input.credito || ''}
                  onChange={(e) =>
                    setInput({ ...input, credito: parseFloat(e.target.value) || 0 })
                  }
                  className="w-full px-4 py-3 bg-dark-bg border border-dark-border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="0,00"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Prazo (meses)
                </label>
                <input
                  type="number"
                  value={input.prazo}
                  onChange={(e) =>
                    setInput({ ...input, prazo: parseInt(e.target.value) || 0 })
                  }
                  className="w-full px-4 py-3 bg-dark-bg border border-dark-border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="180"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Taxa (% a.m.)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={input.taxa}
                  onChange={(e) =>
                    setInput({ ...input, taxa: parseFloat(e.target.value) || 0 })
                  }
                  className="w-full px-4 py-3 bg-dark-bg border border-dark-border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="0,80"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Lance Inicial (R$)
                </label>
                <input
                  type="number"
                  value={input.lance || ''}
                  onChange={(e) =>
                    setInput({ ...input, lance: parseFloat(e.target.value) || 0 })
                  }
                  className="w-full px-4 py-3 bg-dark-bg border border-dark-border rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="0,00"
                />
              </div>

              <button
                onClick={handleCalculate}
                className="w-full py-3 bg-primary hover:bg-primary-dark text-white font-semibold rounded-lg transition-colors"
              >
                Calcular
              </button>
            </div>
          </div>

          {/* Resultado */}
          <div className="bg-dark-card border border-dark-border rounded-xl p-6">
            <div className="flex items-center gap-3 mb-6">
              <FileText className="w-6 h-6 text-primary" />
              <h2 className="text-xl font-semibold text-white">Resultado</h2>
            </div>

            {resultado ? (
              <div className="space-y-4">
                <div className="bg-dark-bg border border-dark-border rounded-lg p-4">
                  <label className="text-xs text-gray-500">Parcela Mensal</label>
                  <p className="text-2xl font-bold text-primary mt-1">
                    {formatCurrency(resultado.parcela)}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-dark-bg border border-dark-border rounded-lg p-4">
                    <label className="text-xs text-gray-500">Valor Total Pago</label>
                    <p className="text-lg font-semibold text-white mt-1">
                      {formatCurrency(resultado.valorTotalPago)}
                    </p>
                  </div>

                  <div className="bg-dark-bg border border-dark-border rounded-lg p-4">
                    <label className="text-xs text-gray-500">Custo Efetivo</label>
                    <p className="text-lg font-semibold text-white mt-1">
                      {resultado.custoEfetivo.toFixed(2)}%
                    </p>
                  </div>
                </div>

                <div className="border-t border-dark-border pt-4">
                  <h3 className="text-sm font-medium text-gray-400 mb-3">Comissões</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Vendedor:</span>
                      <span className="text-white font-medium">
                        {formatCurrency(resultado.comissaoVendedor)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Gestor:</span>
                      <span className="text-white font-medium">
                        {formatCurrency(resultado.comissaoGestor)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Empresa:</span>
                      <span className="text-white font-medium">
                        {formatCurrency(resultado.comissaoEmpresa)}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleGeneratePDF}
                  className="w-full py-3 bg-primary hover:bg-primary-dark text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  Gerar Proposta PDF
                </button>
              </div>
            ) : (
              <div className="text-center py-12 text-gray-400">
                <p>Preencha os dados e clique em "Calcular"</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </MainLayout>
  )
}
