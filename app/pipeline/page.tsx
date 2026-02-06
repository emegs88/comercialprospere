'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { DragDropContext, DropResult } from 'react-beautiful-dnd'
import { supabaseClient } from '@/lib/supabase/client'
import { MainLayout } from '@/components/layout/MainLayout'
import { KanbanColumn } from '@/components/pipeline/KanbanColumn'
import { LeadModal } from '@/components/pipeline/LeadModal'
import { Lead, LeadStatus } from '@/lib/supabase/database.types'
import { Plus } from 'lucide-react'

const columns: { status: LeadStatus; title: string }[] = [
  { status: 'lead_entrou', title: 'Lead Entrou' },
  { status: 'contato_feito', title: 'Contato Feito' },
  { status: 'perfil_levantado', title: 'Perfil Levantado' },
  { status: 'proposta_enviada', title: 'Proposta Enviada' },
  { status: 'negociacao', title: 'Negociação' },
  { status: 'fechamento', title: 'Fechamento' },
  { status: 'pos_venda', title: 'Pós-Venda' },
]

export default function PipelinePage() {
  const router = useRouter()
  const [leads, setLeads] = useState<Lead[]>([])
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    checkAuth()
    loadLeads()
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

  const loadLeads = async () => {
    try {
      const supabase = supabaseClient()
      if (!supabase) {
        // Dados mockados para desenvolvimento
        setLeads([
          {
            id: '1',
            nome: 'João Silva',
            telefone: '(11) 99999-9999',
            cidade: 'São Paulo',
            renda: 10000,
            profissao: 'Engenheiro',
            objetivo: 'imovel',
            credito_desejado: 500000,
            entrada_disponivel: 50000,
            parcela_ideal: 3000,
            urgencia: 4,
            probabilidade_fechamento: 75,
            origem_lead: 'Site',
            responsavel_id: '1',
            status: 'contato_feito',
            temperatura: 'quente',
            valor_potencial: 500000,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
        ])
        return
      }
      const { data, error } = await supabase
        .from('leads')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setLeads(data || [])
    } catch (error) {
      console.error('Error loading leads:', error)
      // Dados mockados para desenvolvimento
      setLeads([
        {
          id: '1',
          nome: 'João Silva',
          telefone: '(11) 99999-9999',
          cidade: 'São Paulo',
          renda: 10000,
          profissao: 'Engenheiro',
          objetivo: 'imovel',
          credito_desejado: 500000,
          entrada_disponivel: 50000,
          parcela_ideal: 3000,
          urgencia: 4,
          probabilidade_fechamento: 75,
          origem_lead: 'Site',
          responsavel_id: '1',
          status: 'contato_feito',
          temperatura: 'quente',
          valor_potencial: 500000,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleDragEnd = async (result: DropResult) => {
    if (!result.destination) return

    const { draggableId, destination } = result
    const newStatus = destination.droppableId as LeadStatus

    // Atualizar status do lead
    try {
      const supabase = supabaseClient()
      if (!supabase) return
      const { error } = await supabase
        .from('leads')
        .update({ status: newStatus, updated_at: new Date().toISOString() })
        .eq('id', draggableId)

      if (error) throw error

      // Atualizar estado local
      setLeads((prev) =>
        prev.map((lead) =>
          lead.id === draggableId ? { ...lead, status: newStatus } : lead
        )
      )
    } catch (error) {
      console.error('Error updating lead status:', error)
    }
  }

  const getLeadsByStatus = (status: LeadStatus) => {
    return leads.filter((lead) => lead.status === status)
  }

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
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Pipeline</h1>
            <p className="text-gray-400">Gerencie seus leads no funil de vendas</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-lg transition-colors">
            <Plus className="w-5 h-5" />
            Novo Lead
          </button>
        </div>

        <DragDropContext onDragEnd={handleDragEnd}>
          <div className="flex gap-4 overflow-x-auto pb-4">
            {columns.map((column) => (
              <KanbanColumn
                key={column.status}
                status={column.status}
                title={column.title}
                leads={getLeadsByStatus(column.status)}
                onLeadClick={setSelectedLead}
              />
            ))}
          </div>
        </DragDropContext>

        {selectedLead && (
          <LeadModal
            lead={selectedLead}
            onClose={() => setSelectedLead(null)}
            onUpdate={loadLeads}
          />
        )}
      </div>
    </MainLayout>
  )
}
