import { NextRequest, NextResponse } from 'next/server'
import { analyzeLead, generateWhatsAppScript, generateCallScript } from '@/lib/openai'
import { Lead } from '@/lib/supabase/database.types'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, lead } = body

    if (!lead) {
      return NextResponse.json({ error: 'Lead não fornecido' }, { status: 400 })
    }

    switch (action) {
      case 'analyze':
        const analysis = await analyzeLead(lead as Lead)
        return NextResponse.json(analysis)

      case 'whatsapp':
        const analysisForWhatsApp = await analyzeLead(lead as Lead)
        const whatsappScript = await generateWhatsAppScript(lead as Lead, analysisForWhatsApp)
        return NextResponse.json({ script: whatsappScript })

      case 'call':
        const analysisForCall = await analyzeLead(lead as Lead)
        const callScript = await generateCallScript(lead as Lead, analysisForCall)
        return NextResponse.json({ script: callScript })

      default:
        return NextResponse.json({ error: 'Ação inválida' }, { status: 400 })
    }
  } catch (error: any) {
    console.error('Error in analyze-lead API:', error)
    return NextResponse.json(
      { error: error.message || 'Erro ao processar requisição' },
      { status: 500 }
    )
  }
}
