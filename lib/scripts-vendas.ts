import { Lead } from './supabase/database.types'

/**
 * Templates profissionais de scripts de vendas
 * Usados como fallback quando a IA não está disponível
 */

export function getWhatsAppTemplate(lead: Lead): string {
  const objetivoTexto = {
    imovel: 'seu imóvel próprio',
    carro: 'seu carro dos sonhos',
    investimento: 'um investimento inteligente',
    quitar_divida: 'quitar suas dívidas',
  }[lead.objetivo] || lead.objetivo

  const templates = {
    quente: `Olá ${lead.nome}! 👋

Tudo bem? Sou da Prospere Consórcios e vi que você tem interesse em ${objetivoTexto}.

Tenho uma proposta especial que pode te ajudar a realizar esse sonho de forma inteligente, sem juros abusivos.

Posso te enviar uma simulação personalizada agora? 📊`,

    morno: `Olá ${lead.nome}! 👋

Tudo bem? Sou da Prospere Consórcios, uma empresa especializada em consórcios.

Vi que você tem interesse em ${objetivoTexto}. O consórcio é uma forma muito mais inteligente que financiamento tradicional - sem juros abusivos e com possibilidade de contemplação antecipada.

Gostaria de conhecer melhor? Posso te mostrar como funciona para o seu caso específico. 💼`,

    frio: `Olá ${lead.nome}! 👋

Tudo bem? Sou da Prospere Consórcios.

O consórcio é uma alternativa inteligente para realizar seus objetivos financeiros, seja ${objetivoTexto}.

Diferente de empréstimos, o consórcio não cobra juros abusivos e você pode ser contemplado antes do prazo.

Gostaria de entender melhor como funciona? Posso te enviar material explicativo. 📚`,
  }

  return templates[lead.temperatura] || templates.morno
}

export function getCallTemplate(lead: Lead): string {
  const objetivoTexto = {
    imovel: 'imóvel próprio',
    carro: 'carro',
    investimento: 'investimento',
    quitar_divida: 'quitar dívidas',
  }[lead.objetivo] || lead.objetivo

  return `ABERTURA (15-30 segundos):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
"Olá ${lead.nome}, tudo bem? 

Sou [SEU NOME] da Prospere Consórcios. Você tem alguns minutos para conversarmos?

Vi que você tem interesse em ${objetivoTexto} e gostaria de apresentar uma solução que pode te ajudar."

LEVANTAMENTO DE NECESSIDADES (2-3 minutos):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Perguntas-chave:
• "Me conta, qual é o seu maior sonho relacionado a ${objetivoTexto}?"
• "O que te motivou a buscar essa solução agora?"
• "Você já pesquisou outras alternativas? O que achou?"
• "Qual seria o prazo ideal para você realizar isso?"

APRESENTAÇÃO DA SOLUÇÃO (3-4 minutos):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
"Entendo perfeitamente. O consórcio é uma forma muito mais inteligente de realizar seus sonhos.

Diferente de empréstimos ou financiamentos tradicionais, o consórcio:
✓ Não cobra juros abusivos
✓ Permite contemplação antecipada
✓ Parcelas que cabem no seu bolso
✓ Flexibilidade para dar lances

Na Prospere, trabalhamos com as melhores administradoras do mercado e oferecemos suporte completo durante todo o processo."

TRATAMENTO DE OBJEÇÕES:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Se objeção sobre "tempo de espera":
"Entendo sua preocupação. Mas pense: enquanto você espera, está economizando sem juros. E você pode ser contemplado antes do prazo através de lances. Muitos clientes são contemplados em menos de 50% do prazo."

Se objeção sobre "preço das parcelas":
"Perfeito! Por isso vou te enviar uma simulação personalizada mostrando exatamente quanto você pagaria. E o melhor: sem juros abusivos como empréstimos. Vou te mostrar a economia real."

FECHAMENTO (1-2 minutos):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
"${lead.nome}, gostaria de agendar uma conversa para apresentar uma proposta 100% personalizada para você?

Posso enviar uma simulação agora mesmo que mostra:
• Valor da parcela
• Prazo estimado
• Economia vs financiamento tradicional
• Possibilidade de contemplação

Qual horário funciona melhor para você? Posso ligar hoje à tarde ou amanhã pela manhã?"`
}

export function getObjeçõesComuns(): Record<string, string> {
  return {
    'Preço das parcelas': `Entendo perfeitamente sua preocupação. 

O consórcio é uma forma de você economizar enquanto realiza seu sonho. Diferente de empréstimos que cobram juros altíssimos, no consórcio você paga apenas o valor do bem + taxa administrativa.

Vou te enviar uma simulação mostrando:
• Quanto você pagaria no consórcio
• Quanto pagaria em um financiamento tradicional
• A economia real que você teria

A diferença pode chegar a dezenas de milhares de reais!`,

    'Tempo de espera': `Excelente ponto! 

O consórcio funciona como uma poupança programada, mas com a vantagem de você poder ser contemplado antes do prazo através de lances.

Muitos dos nossos clientes são contemplados em menos de 50% do prazo. E enquanto espera, você está economizando sem juros abusivos.

Além disso, você pode dar lances opcionais para aumentar suas chances de contemplação antecipada.`,

    'Desconfiança no consórcio': `Entendo sua preocupação, e é totalmente válida.

A Prospere trabalha apenas com administradoras regulamentadas pela CVM (Comissão de Valores Mobiliários), que são as mais seguras do mercado.

Temos mais de [X] anos de experiência e milhares de clientes satisfeitos. Posso te enviar depoimentos e certificações.

O consórcio é uma modalidade totalmente legal e regulamentada, diferente de esquemas.`,

    'Preferência por financiamento': `Ótima pergunta! 

Vou te mostrar a diferença real:
• Financiamento: você paga juros altíssimos (pode chegar a 2-3% ao mês)
• Consórcio: você paga apenas o valor do bem + taxa administrativa (muito menor)

A economia pode ser de dezenas de milhares de reais!

Além disso, no consórcio você pode ser contemplado antes do prazo, enquanto no financiamento você precisa esperar todo o prazo.

Quer que eu te envie uma comparação detalhada?`,

    'Não tenho dinheiro agora': `Perfeito! Por isso o consórcio é ideal para você.

Você começa a pagar parcelas que cabem no seu bolso, e enquanto isso, está se preparando para realizar seu sonho.

Não precisa ter todo o dinheiro agora. O consórcio é justamente para quem quer realizar um objetivo grande de forma planejada.

Posso te mostrar uma proposta com parcelas que se encaixam perfeitamente no seu orçamento.`,
  }
}

export function getGatilhosMentais(objetivo: string): string[] {
  const gatilhos: Record<string, string[]> = {
    imovel: [
      'Segurança e estabilidade para sua família',
      'Investimento que valoriza com o tempo',
      'Liberdade de não pagar aluguel',
      'Patrimônio para as próximas gerações',
      'Realização do sonho da casa própria',
    ],
    carro: [
      'Mobilidade e independência',
      'Conforto e qualidade de vida',
      'Status e realização pessoal',
      'Segurança para sua família',
      'Economia com transporte',
    ],
    investimento: [
      'Multiplicação do seu patrimônio',
      'Segurança financeira futura',
      'Independência financeira',
      'Proteção contra inflação',
      'Planejamento de longo prazo',
    ],
    quitar_divida: [
      'Liberdade financeira',
      'Paz de espírito',
      'Economia com juros',
      'Recomeço financeiro',
      'Controle sobre suas finanças',
    ],
  }

  return gatilhos[objetivo] || ['Realização de objetivos', 'Segurança financeira', 'Planejamento inteligente']
}
