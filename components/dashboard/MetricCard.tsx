import { LucideIcon } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'

interface MetricCardProps {
  title: string
  value: number
  subtitle?: string
  icon: LucideIcon
  trend?: {
    value: number
    isPositive: boolean
  }
  format?: 'currency' | 'number' | 'percentage'
}

export function MetricCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  format = 'currency',
}: MetricCardProps) {
  const formatValue = () => {
    switch (format) {
      case 'currency':
        return formatCurrency(value)
      case 'percentage':
        return `${value}%`
      default:
        return value.toLocaleString('pt-BR')
    }
  }

  return (
    <div className="bg-dark-card border border-dark-border rounded-xl p-6 hover:border-primary/50 transition-colors animate-slide-up">
      <div className="flex items-start justify-between mb-4">
        <div className="p-3 bg-primary/10 rounded-lg">
          <Icon className="w-6 h-6 text-primary" />
        </div>
        {trend && (
          <div
            className={`text-sm font-medium ${
              trend.isPositive ? 'text-green-400' : 'text-red-400'
            }`}
          >
            {trend.isPositive ? '+' : ''}
            {trend.value}%
          </div>
        )}
      </div>

      <h3 className="text-sm text-gray-400 mb-1">{title}</h3>
      <p className="text-2xl font-bold text-white mb-1">{formatValue()}</p>
      {subtitle && <p className="text-xs text-gray-500">{subtitle}</p>}
    </div>
  )
}
