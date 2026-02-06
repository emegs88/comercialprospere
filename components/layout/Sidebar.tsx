'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useRouter } from 'next/navigation'
import { supabaseClient } from '@/lib/supabase/client'
import {
  LayoutDashboard,
  Workflow,
  Users,
  Target,
  DollarSign,
  FileText,
  TrendingUp,
  Settings,
  LogOut,
  Calculator,
  BarChart3,
  Briefcase,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
  { icon: Workflow, label: 'Pipeline', href: '/pipeline' },
  { icon: Users, label: 'Leads', href: '/leads' },
  { icon: Target, label: 'Metas', href: '/metas' },
  { icon: DollarSign, label: 'Comissões', href: '/comissoes' },
  { icon: Calculator, label: 'Simulador', href: '/simulador' },
  { icon: Briefcase, label: 'BidCon', href: '/bidcon' },
  { icon: BarChart3, label: 'Relatórios', href: '/relatorios' },
  { icon: Settings, label: 'Configurações', href: '/configuracoes' },
]

export function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()

  const handleLogout = async () => {
    const supabase = supabaseClient()
    if (supabase) {
      await supabase.auth.signOut()
    }
    router.push('/login')
  }

  return (
    <div className="w-64 bg-dark-card border-r border-dark-border h-screen flex flex-col">
      <div className="p-6 border-b border-dark-border">
        <h1 className="text-2xl font-bold text-white">PROSPERE OS</h1>
        <p className="text-sm text-gray-400 mt-1">Sistema Operacional</p>
      </div>

      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-4 py-3 rounded-lg transition-colors',
                isActive
                  ? 'bg-primary text-white'
                  : 'text-gray-400 hover:bg-dark-bg hover:text-white'
              )}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-dark-border">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-gray-400 hover:bg-dark-bg hover:text-white transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Sair</span>
        </button>
      </div>
    </div>
  )
}
