import { redirect } from 'next/navigation'
import { createServerSupabaseClient } from '@/lib/supabase/server'

export default async function Home() {
  // Verificar se Supabase está configurado
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const isConfigured = supabaseUrl && supabaseUrl !== 'https://seu-projeto.supabase.co'

  if (!isConfigured) {
    redirect('/config-supabase')
    return
  }

  const supabase = createServerSupabaseClient()
  if (!supabase) {
    redirect('/config-supabase')
    return
  }

  const {
    data: { session },
  } = await supabase.auth.getSession()

  if (session) {
    redirect('/dashboard')
  } else {
    redirect('/login')
  }
}
