'use client'

import { useState } from 'react'
import { Lead } from '@/lib/supabase/database.types'
import { formatCurrency, formatDate } from '@/lib/utils'
import { X, Brain, MessageSquare, Phone, FileText } from 'lucide-react'
import { LeadAnalysis } from '@/lib/openai'

interface LeadModalProps {
  lead: Lead
  onClose: () => void
  onUpdate: () => void
}

export function LeadModal({ lead, onClose, onUpdate }: LeadModalProps) {
  const [activeTab, setActiveTab] = useState<'dados' | 'metodo' | 'ia'>('dados')
  const [analysis, setAnalysis] = useState<LeadAnalysis | null>(null)
  const [loadingAnalysis, setLoadingAnalysis] = useState(false)
  const [whatsappScript, setWhatsappScript] = useState('')
  const [callScript, setCallScript] = useState('')

  const handleAnalyze = async () => {
    setLoadingAnalysis(true)
    try {
      const response = await fetch('/api/analyze-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'analyze', lead }),
      })
      if (!response.ok) throw new Error('Erro ao analisar lead')
      const result = await response.json()
      setAnalysis(result)
    } catch (error) {
      console.error('Error analyzing lead:', error)
      // Fallback para análise básica
      setAnalysis({
        chanceFechar: lead.probabilidade_fechamento,
        melhorAbordagem: 'Abordagem padrão de consórcio',
        objecaoProvavel: 'Preço/valor',
        proximaAcao: 'Agendar contato para apresentação',
      })
    } finally {
      setLoadingAnalysis(false)
    }
  }

  const handleGenerateWhatsApp = async () => {
    if (!analysis) {
      await handleAnalyze()
      // Aguardar análise
      await new Promise(resolve => setTimeout(resolve, 500))
    }
    try {
      const response = await fetch('/api/analyze-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'whatsapp', lead }),
      })
      if (!response.ok) throw new Error('Erro ao gerar script')
      const data = await response.json()
      setWhatsappScript(data.script)
    } catch (error) {
      console.error('Error generating WhatsApp script:', error)
      setWhatsappScript(`Olá ${lead.nome}, tudo bem?\n\nVi que você tem interesse em ${lead.objetivo}.\n\nGostaria de apresentar uma proposta de consórcio que pode te ajudar a realizar esse objetivo.\n\nPodemos conversar?`)
    }
  }

  const handleGenerateCall = async () => {
    if (!analysis) {
      await handleAnalyze()
      // Aguardar análise
      await new Promise(resolve => setTimeout(resolve, 500))
    }
    try {
      const response = await fetch('/api/analyze-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'call', lead }),
      })
      if (!response.ok) throw new Error('Erro ao gerar script')
      const data = await response.json()
      setCallScript(data.script)
    } catch (error) {
      console.error('Error generating call script:', error)
      setCallScript(`Olá ${lead.nome}, tudo bem?\n\nSou da Prospere Consórcios e gostaria de apresentar uma proposta de consórcio para ${lead.objetivo}.\n\nVocê tem alguns minutos para conversarmos?`)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-dark-card border border-dark-border rounded-xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-dark-border">
          <div>
            <h2 className="text-2xl font-bold text-white">{lead.nome}</h2>
            <p className="text-sm text-gray-400 mt-1">{lead.cidade}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-dark-bg rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-dark-border">
          <button
            onClick={() => setActiveTab('dados')}
            className={`px-6 py-3 font-medium transition-colors ${
              activeTab === 'dados'
                ? 'text-primary border-b-2 border-primary'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Dados do Cliente
          </button>
          <button
            onClick={() => setActiveTab('metodo')}
            className={`px-6 py-3 font-medium transition-colors ${
              activeTab === 'metodo'
                ? 'text-primary border-b-2 border-primary'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Método Prospere
          </button>
          <button
            onClick={() => setActiveTab('ia')}
            className={`px-6 py-3 font-medium transition-colors ${
              activeTab === 'ia'
                ? 'text-primary border-b-2 border-primary'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            IA Comercial
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'dados' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-medium text-gray-400 mb-4">Informações Pessoais</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-gray-500">Nome</label>
                    <p className="text-white">{lead.nome}</p>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500">Telefone</label>
                    <p className="text-white">{lead.telefone}</p>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500">Email</label>
                    <p className="text-white">{lead.email || 'Não informado'}</p>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500">Cidade</label>
                    <p className="text-white">{lead.cidade}</p>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500">Renda</label>
                    <p className="text-white">{formatCurrency(lead.renda)}</p>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500">Profissão</label>
                    <p className="text-white">{lead.profissao}</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium text-gray-400 mb-4">Objetivo e Financeiro</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-gray-500">Objetivo</label>
                    <p className="text-white capitalize">{lead.objetivo.replace('_', ' ')}</p>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500">Crédito Desejado</label>
                    <p className="text-white">{formatCurrency(lead.credito_desejado)}</p>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500">Entrada Disponível</label>
                    <p className="text-white">{formatCurrency(lead.entrada_disponivel)}</p>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500">Parcela Ideal</label>
                    <p className="text-white">{formatCurrency(lead.parcela_ideal)}</p>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500">Urgência</label>
                    <p className="text-white">{lead.urgencia}/5</p>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500">Probabilidade de Fechamento</label>
                    <p className="text-white">{lead.probabilidade_fechamento}%</p>
                  </div>
                  <div>
                    <label className="text-xs text-gray-500">Valor Potencial</label>
                    <p className="text-primary font-semibold">{formatCurrency(lead.valor_potencial)}</p>
                  </div>
                </div>
              </div>

              {lead.observacoes && (
                <div className="md:col-span-2">
                  <label className="text-xs text-gray-500">Observações</label>
                  <p className="text-white mt-1">{lead.observacoes}</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'metodo' && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white mb-4">Guia Método Prospere</h3>
              {[
                { step: 1, title: 'Abordagem', description: 'Primeiro contato e apresentação' },
                { step: 2, title: 'Levantamento', description: 'Coleta de informações do perfil' },
                { step: 3, title: 'Apresentação', description: 'Apresentar proposta de consórcio' },
                { step: 4, title: 'Objeções', description: 'Tratar objeções do cliente' },
                { step: 5, title: 'Valorização', description: 'Destacar benefícios e valor' },
                { step: 6, title: 'Fechamento', description: 'Finalizar a venda' },
                { step: 7, title: 'Pós-venda', description: 'Acompanhamento e relacionamento' },
              ].map((item) => (
                <div
                  key={item.step}
                  className="bg-dark-bg border border-dark-border rounded-lg p-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                      {item.step}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-white">{item.title}</h4>
                      <p className="text-sm text-gray-400">{item.description}</p>
                    </div>
                    <input
                      type="checkbox"
                      className="w-5 h-5 text-primary rounded"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'ia' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">Análise de IA</h3>
                <button
                  onClick={handleAnalyze}
                  disabled={loadingAnalysis}
                  className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg transition-colors disabled:opacity-50"
                >
                  <Brain className="w-4 h-4" />
                  {loadingAnalysis ? 'Analisando...' : 'Analisar Lead'}
                </button>
              </div>

              {analysis && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-dark-bg border border-dark-border rounded-lg p-4">
                    <label className="text-xs text-gray-500">Chance de Fechar</label>
                    <p className="text-2xl font-bold text-primary mt-1">{analysis.chanceFechar}%</p>
                  </div>
                  <div className="bg-dark-bg border border-dark-border rounded-lg p-4">
                    <label className="text-xs text-gray-500">Melhor Abordagem</label>
                    <p className="text-white mt-1">{analysis.melhorAbordagem}</p>
                  </div>
                  <div className="bg-dark-bg border border-dark-border rounded-lg p-4">
                    <label className="text-xs text-gray-500">Objeção Provável</label>
                    <p className="text-white mt-1">{analysis.objecaoProvavel}</p>
                  </div>
                  <div className="bg-dark-bg border border-dark-border rounded-lg p-4">
                    <label className="text-xs text-gray-500">Próxima Ação</label>
                    <p className="text-white mt-1">{analysis.proximaAcao}</p>
                  </div>
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-white">Script WhatsApp</h4>
                    <button
                      onClick={handleGenerateWhatsApp}
                      className="flex items-center gap-2 px-3 py-1 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg transition-colors text-sm"
                    >
                      <MessageSquare className="w-4 h-4" />
                      Gerar Script
                    </button>
                  </div>
                  {whatsappScript && (
                    <div className="bg-dark-bg border border-dark-border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs text-gray-400">Script personalizado para {lead.nome}</span>
                        <button
                          onClick={() => navigator.clipboard.writeText(whatsappScript)}
                          className="text-xs text-primary hover:text-primary-light"
                        >
                          Copiar
                        </button>
                      </div>
                      <p className="text-white whitespace-pre-line leading-relaxed">{whatsappScript}</p>
                    </div>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-white">Script Ligação</h4>
                    <button
                      onClick={handleGenerateCall}
                      className="flex items-center gap-2 px-3 py-1 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg transition-colors text-sm"
                    >
                      <Phone className="w-4 h-4" />
                      Gerar Script
                    </button>
                  </div>
                  {callScript && (
                    <div className="bg-dark-bg border border-dark-border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs text-gray-400">Script completo para ligação</span>
                        <button
                          onClick={() => navigator.clipboard.writeText(callScript)}
                          className="text-xs text-primary hover:text-primary-light"
                        >
                          Copiar
                        </button>
                      </div>
                      <p className="text-white whitespace-pre-line leading-relaxed font-mono text-sm">{callScript}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
