import { createClientComponentClient } from '@supabase/auth-helpers-nextjs'
import { createClient } from '@supabase/supabase-js'

// Verificar se as variáveis de ambiente estão configuradas
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

const isConfigured = supabaseUrl && supabaseAnonKey && supabaseUrl !== 'https://seu-projeto.supabase.co'

// Cliente para uso no servidor (quando necessário)
export const supabase = typeof window !== 'undefined' && isConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null

// Cliente para uso no cliente (recomendado)
export const supabaseClient = () => {
  if (typeof window === 'undefined') {
    return null as any
  }
  
  if (!isConfigured) {
    console.warn('⚠️ Supabase não configurado. Configure NEXT_PUBLIC_SUPABASE_URL e NEXT_PUBLIC_SUPABASE_ANON_KEY no arquivo .env.local')
    return null as any
  }
  
  try {
    return createClientComponentClient()
  } catch (error) {
    console.error('Erro ao criar cliente Supabase:', error)
    return null as any
  }
}
