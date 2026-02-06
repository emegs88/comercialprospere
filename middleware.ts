import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(req: NextRequest) {
  const res = NextResponse.next()
  
  // Permitir acesso a páginas estáticas e API
  if (req.nextUrl.pathname.startsWith('/api') || 
      req.nextUrl.pathname.startsWith('/_next') ||
      req.nextUrl.pathname.startsWith('/config-supabase')) {
    return res
  }

  // Verificar se Supabase está configurado
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const isConfigured = supabaseUrl && supabaseUrl !== 'https://seu-projeto.supabase.co'

  if (!isConfigured && req.nextUrl.pathname !== '/config-supabase' && req.nextUrl.pathname !== '/login') {
    // Redirecionar para página de configuração se não estiver configurado
    return NextResponse.redirect(new URL('/config-supabase', req.url))
  }

  if (!isConfigured) {
    return res
  }

  try {
    const supabase = createMiddlewareClient({ req, res })

    const {
      data: { session },
    } = await supabase.auth.getSession()

    // Proteger rotas que não sejam login ou config
    if (!session && !req.nextUrl.pathname.startsWith('/login') && !req.nextUrl.pathname.startsWith('/config-supabase')) {
      return NextResponse.redirect(new URL('/login', req.url))
    }

    // Redirecionar para dashboard se já estiver logado e tentar acessar login
    if (session && req.nextUrl.pathname === '/login') {
      return NextResponse.redirect(new URL('/dashboard', req.url))
    }
  } catch (error) {
    // Se houver erro, permitir acesso (para desenvolvimento)
    console.error('Middleware error:', error)
  }

  return res
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
