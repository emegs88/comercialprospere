'use client'

import { Droppable } from 'react-beautiful-dnd'
import { LeadCard } from './LeadCard'
import { Lead, LeadStatus } from '@/lib/supabase/database.types'
import { formatCurrency } from '@/lib/utils'

interface KanbanColumnProps {
  status: LeadStatus
  title: string
  leads: Lead[]
  onLeadClick: (lead: Lead) => void
}

const statusLabels: Record<LeadStatus, string> = {
  lead_entrou: 'Lead Entrou',
  contato_feito: 'Contato Feito',
  perfil_levantado: 'Perfil Levantado',
  proposta_enviada: 'Proposta Enviada',
  negociacao: 'Negociação',
  fechamento: 'Fechamento',
  pos_venda: 'Pós-Venda',
}

export function KanbanColumn({ status, title, leads, onLeadClick }: KanbanColumnProps) {
  const totalValue = leads.reduce((sum, lead) => sum + lead.valor_potencial, 0)

  return (
    <div className="flex-1 min-w-[300px] bg-dark-card border border-dark-border rounded-xl p-4">
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-white">{title}</h3>
          <span className="text-sm text-gray-400 bg-dark-bg px-2 py-1 rounded">
            {leads.length}
          </span>
        </div>
        <p className="text-xs text-gray-500">
          {formatCurrency(totalValue)}
        </p>
      </div>

      <Droppable droppableId={status}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`min-h-[400px] space-y-3 transition-colors ${
              snapshot.isDraggingOver ? 'bg-primary/5 rounded-lg p-2' : ''
            }`}
          >
            {leads.map((lead, index) => (
              <LeadCard
                key={lead.id}
                lead={lead}
                index={index}
                onClick={() => onLeadClick(lead)}
              />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  )
}
