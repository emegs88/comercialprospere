import OpenAI from 'openai'
import { Lead } from './supabase/database.types'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export interface LeadAnalysis {
  chanceFechar: number
  melhorAbordagem: string
  objecaoProvavel: string
  proximaAcao: string
}

export async function analyzeLead(lead: Lead): Promise<LeadAnalysis> {
  try {
    const objetivoTexto = {
      imovel: 'imóvel próprio',
      carro: 'carro',
      investimento: 'investimento',
      quitar_divida: 'quitar dívidas',
    }[lead.objetivo] || lead.objetivo

    // Calcular indicadores financeiros
    const percentualEntrada = (lead.entrada_disponivel / lead.credito_desejado) * 100
    const percentualParcela = (lead.parcela_ideal / lead.renda) * 100
    const capacidadePagamento = percentualParcela <= 30 ? 'Boa' : percentualParcela <= 50 ? 'Moderada' : 'Atenção'

    const prompt = `
Você é um especialista em vendas de consórcio com mais de 10 anos de experiência. Analise este lead e forneça insights estratégicos profundos.

DADOS DO LEAD:
- Nome: ${lead.nome}
- Cidade: ${lead.cidade}
- Profissão: ${lead.profissao}
- Renda Mensal: R$ ${lead.renda.toLocaleString('pt-BR')}
- Objetivo: ${objetivoTexto}
- Crédito Desejado: R$ ${lead.credito_desejado.toLocaleString('pt-BR')}
- Entrada Disponível: R$ ${lead.entrada_disponivel.toLocaleString('pt-BR')} (${percentualEntrada.toFixed(1)}% do crédito)
- Parcela Ideal: R$ ${lead.parcela_ideal.toLocaleString('pt-BR')} (${percentualParcela.toFixed(1)}% da renda)
- Capacidade de Pagamento: ${capacidadePagamento}
- Urgência: ${lead.urgencia}/5
- Probabilidade Atual: ${lead.probabilidade_fechamento}%
- Temperatura: ${lead.temperatura}
- Observações: ${lead.observacoes || 'Nenhuma'}

ANÁLISE NECESSÁRIA:
Considere:
1. Perfil financeiro (renda vs crédito desejado)
2. Capacidade de pagamento (parcela vs renda)
3. Urgência e motivação
4. Temperatura do lead
5. Objetivo específico (cada um tem gatilhos diferentes)
6. Profissão (pode indicar estabilidade e perfil)

Forneça uma análise detalhada em JSON com:
1. chanceFechar: número de 0 a 100 (baseado em análise realista)
2. melhorAbordagem: texto específico e estratégico (ex: "Abordagem consultiva focada em segurança financeira" ou "Abordagem direta focada em urgência")
3. objecaoProvavel: a objeção mais provável baseada no perfil (ex: "Preço das parcelas", "Tempo de espera", "Desconfiança no consórcio", "Preferência por financiamento tradicional")
4. proximaAcao: ação concreta e específica (ex: "Enviar simulação personalizada mostrando economia vs financiamento" ou "Agendar reunião presencial para apresentar proposta")

Seja específico e estratégico, não genérico.
`

    const completion = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        {
          role: 'system',
          content: 'Você é um especialista em vendas de consórcio com expertise em análise de perfil de cliente, psicologia de vendas e técnicas de fechamento. Suas análises são sempre precisas, estratégicas e acionáveis. Você sempre responde em formato JSON válido.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      response_format: { type: 'json_object' },
      temperature: 0.7,
    })

    const response = JSON.parse(completion.choices[0].message.content || '{}')
    
    // Validação e ajuste dos valores
    let chanceFechar = Math.min(100, Math.max(0, response.chanceFechar || lead.probabilidade_fechamento))
    
    // Ajustar chance baseado em indicadores financeiros
    if (percentualParcela > 50) chanceFechar = Math.max(0, chanceFechar - 15)
    if (percentualEntrada < 10) chanceFechar = Math.max(0, chanceFechar - 10)
    if (lead.urgencia >= 4) chanceFechar = Math.min(100, chanceFechar + 10)
    if (lead.temperatura === 'quente') chanceFechar = Math.min(100, chanceFechar + 15)

    return {
      chanceFechar: Math.round(chanceFechar),
      melhorAbordagem: response.melhorAbordagem || 'Abordagem consultiva personalizada',
      objecaoProvavel: response.objecaoProvavel || 'Preço/valor das parcelas',
      proximaAcao: response.proximaAcao || 'Agendar reunião para apresentar proposta personalizada',
    }
  } catch (error) {
    console.error('Error analyzing lead:', error)
    return {
      chanceFechar: lead.probabilidade_fechamento,
      melhorAbordagem: 'Abordagem consultiva focada em benefícios do consórcio',
      objecaoProvavel: 'Preço/valor das parcelas',
      proximaAcao: 'Agendar contato para apresentar proposta personalizada',
    }
  }
}

export async function generateWhatsAppScript(lead: Lead, analise: LeadAnalysis): Promise<string> {
  try {
    const objetivoTexto = {
      imovel: 'imóvel próprio',
      carro: 'seu carro dos sonhos',
      investimento: 'investimento inteligente',
      quitar_divida: 'quitar suas dívidas',
    }[lead.objetivo] || lead.objetivo

    const prompt = `
Você é um especialista em vendas de consórcio pela Prospere Consórcios, uma empresa premium do mercado.

PERFIL DO LEAD:
- Nome: ${lead.nome}
- Cidade: ${lead.cidade}
- Profissão: ${lead.profissao}
- Renda: R$ ${lead.renda.toLocaleString('pt-BR')}
- Objetivo: ${objetivoTexto}
- Crédito Desejado: R$ ${lead.credito_desejado.toLocaleString('pt-BR')}
- Entrada Disponível: R$ ${lead.entrada_disponivel.toLocaleString('pt-BR')}
- Parcela Ideal: R$ ${lead.parcela_ideal.toLocaleString('pt-BR')}
- Urgência: ${lead.urgencia}/5
- Temperatura: ${lead.temperatura}
- Melhor Abordagem: ${analise.melhorAbordagem}
- Objeção Provável: ${analise.objecaoProvavel}

REGRAS PARA O SCRIPT:
1. Use linguagem natural, calorosa e profissional
2. Máximo 3 mensagens curtas (WhatsApp)
3. Primeira mensagem: Apresentação + Conexão pessoal
4. Segunda mensagem: Valor e benefício específico para o objetivo dele
5. Terceira mensagem: Chamada para ação clara (agendar conversa)
6. Use emojis moderadamente (1-2 por mensagem)
7. Personalize baseado na profissão e objetivo
8. Se temperatura for "quente", seja mais direto
9. Se temperatura for "fria", seja mais consultivo
10. Mencione benefícios específicos do consórcio (sem juros abusivos, contemplação, lance opcional)

Gere o script agora:
`

    const completion = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        {
          role: 'system',
          content: 'Você é um especialista em vendas de consórcio por WhatsApp. Você domina técnicas de persuasão, gatilhos mentais e comunicação persuasiva. Seus scripts são sempre profissionais, calorosos e geram altas taxas de resposta.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.85,
      max_tokens: 500,
    })

    const script = completion.choices[0].message.content || ''
    return script.trim()
  } catch (error) {
    console.error('Error generating WhatsApp script:', error)
    // Script de fallback melhorado
    const objetivoTexto = {
      imovel: 'seu imóvel próprio',
      carro: 'seu carro dos sonhos',
      investimento: 'um investimento inteligente',
      quitar_divida: 'quitar suas dívidas',
    }[lead.objetivo] || lead.objetivo

    return `Olá ${lead.nome}! 👋

Tudo bem? Sou da Prospere Consórcios e vi que você tem interesse em ${objetivoTexto}.

O consórcio é uma forma inteligente de realizar seus sonhos sem juros abusivos e com a possibilidade de contemplação antecipada.

Gostaria de apresentar uma proposta personalizada para você? Podemos conversar? 📞`
  }
}

export async function generateCallScript(lead: Lead, analise: LeadAnalysis): Promise<string> {
  try {
    const objetivoTexto = {
      imovel: 'imóvel próprio',
      carro: 'seu carro dos sonhos',
      investimento: 'investimento inteligente',
      quitar_divida: 'quitar suas dívidas',
    }[lead.objetivo] || lead.objetivo

    const prompt = `
Você é um especialista em vendas de consórcio pela Prospere Consórcios, uma empresa premium do mercado.

PERFIL DO LEAD:
- Nome: ${lead.nome}
- Cidade: ${lead.cidade}
- Profissão: ${lead.profissao}
- Renda: R$ ${lead.renda.toLocaleString('pt-BR')}
- Objetivo: ${objetivoTexto}
- Crédito Desejado: R$ ${lead.credito_desejado.toLocaleString('pt-BR')}
- Entrada Disponível: R$ ${lead.entrada_disponivel.toLocaleString('pt-BR')}
- Parcela Ideal: R$ ${lead.parcela_ideal.toLocaleString('pt-BR')}
- Urgência: ${lead.urgencia}/5
- Temperatura: ${lead.temperatura}
- Melhor Abordagem: ${analise.melhorAbordagem}
- Objeção Provável: ${analise.objecaoProvavel}

ESTRUTURA DO SCRIPT (ligação telefônica):

1. ABERTURA (15-30 segundos):
   - Apresentação calorosa
   - Verificar disponibilidade
   - Criar conexão pessoal

2. LEVANTAMENTO DE NECESSIDADES (2-3 minutos):
   - Perguntas abertas sobre o objetivo
   - Entender motivação e urgência
   - Identificar dores e desejos

3. APRESENTAÇÃO DA SOLUÇÃO (3-4 minutos):
   - Apresentar consórcio como solução
   - Destacar benefícios específicos para o objetivo dele
   - Explicar diferenciais da Prospere
   - Mencionar possibilidade de contemplação

4. TRATAMENTO DE OBJEÇÕES (2-3 minutos):
   - Antecipar a objeção provável: "${analise.objecaoProvavel}"
   - Responder com empatia e dados
   - Usar técnicas de reenquadramento

5. FECHAMENTO (1-2 minutos):
   - Propor próxima ação (agendar reunião, enviar proposta)
   - Criar urgência se aplicável
   - Confirmar interesse

REGRAS:
- Use linguagem natural e conversacional
- Seja consultivo, não vendedor
- Faça perguntas para engajar
- Escute mais do que fale
- Personalize baseado na profissão e objetivo
- Se temperatura "quente", seja mais direto
- Se temperatura "fria", seja mais consultivo e educacional

Gere o script completo agora:
`

    const completion = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        {
          role: 'system',
          content: 'Você é um especialista em vendas de consórcio por telefone. Você domina técnicas de SPIN Selling, fechamento consultivo e tratamento de objeções. Seus scripts são sempre profissionais, empáticos e geram altas taxas de conversão.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.85,
      max_tokens: 1200,
    })

    const script = completion.choices[0].message.content || ''
    return script.trim()
  } catch (error) {
    console.error('Error generating call script:', error)
    // Script de fallback melhorado
    const objetivoTexto = {
      imovel: 'seu imóvel próprio',
      carro: 'seu carro dos sonhos',
      investimento: 'um investimento inteligente',
      quitar_divida: 'quitar suas dívidas',
    }[lead.objetivo] || lead.objetivo

    return `ABERTURA:
Olá ${lead.nome}, tudo bem? Sou [SEU NOME] da Prospere Consórcios. Você tem alguns minutos para conversarmos?

LEVANTAMENTO:
Vi que você tem interesse em ${objetivoTexto}. Me conta, qual é o seu maior sonho relacionado a isso? O que te motivou a buscar essa solução?

APRESENTAÇÃO:
Entendo perfeitamente. O consórcio é uma forma inteligente de realizar seus sonhos sem juros abusivos. Na Prospere, trabalhamos com as melhores administradoras do mercado e oferecemos suporte completo durante todo o processo.

BENEFÍCIOS:
- Sem juros abusivos como empréstimos
- Possibilidade de contemplação antecipada
- Parcelas que cabem no seu bolso
- Flexibilidade para dar lances e antecipar

FECHAMENTO:
Gostaria de agendar uma conversa para apresentar uma proposta personalizada para você? Posso enviar uma simulação que mostra exatamente como funciona para o seu caso.`
  }
}
