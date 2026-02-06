'use client'

import { Draggable } from 'react-beautiful-dnd'
import { Lead } from '@/lib/supabase/database.types'
import { formatCurrency, getTemperaturaColor } from '@/lib/utils'
import { Flame, Snowflake, Droplets } from 'lucide-react'

interface LeadCardProps {
  lead: Lead
  index: number
  onClick: () => void
}

export function LeadCard({ lead, index, onClick }: LeadCardProps) {
  const getTemperaturaIcon = () => {
    switch (lead.temperatura) {
      case 'quente':
        return <Flame className="w-4 h-4 text-red-500" />
      case 'morno':
        return <Droplets className="w-4 h-4 text-yellow-500" />
      default:
        return <Snowflake className="w-4 h-4 text-blue-500" />
    }
  }

  return (
    <Draggable draggableId={lead.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          onClick={onClick}
          className={`bg-dark-bg border border-dark-border rounded-lg p-4 cursor-pointer hover:border-primary transition-all ${
            snapshot.isDragging ? 'shadow-2xl scale-105' : ''
          }`}
        >
          <div className="flex items-start justify-between mb-2">
            <h4 className="font-semibold text-white text-sm">{lead.nome}</h4>
            {getTemperaturaIcon()}
          </div>

          <div className="space-y-1 text-xs">
            <p className="text-gray-400">{lead.cidade}</p>
            <p className="text-primary font-semibold">
              {formatCurrency(lead.valor_potencial)}
            </p>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-gray-500">Probabilidade:</span>
              <span className="text-white font-medium">{lead.probabilidade_fechamento}%</span>
            </div>
          </div>
        </div>
      )}
    </Draggable>
  )
}
