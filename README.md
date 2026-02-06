# 🚀 PROSPERE OS

Sistema Operacional Comercial da Prospere Consórcios e BidCon

Sistema SaaS profissional para controlar leads, vendas, metas, comissões e previsão de faturamento.

## 🛠️ Stack Tecnológica

- **Next.js 14** - Framework React
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização
- **Supabase** - Autenticação e Banco de Dados
- **Recharts** - Gráficos e visualizações
- **React Query** - Gerenciamento de estado
- **Zod** - Validação de dados
- **jsPDF** - Geração de PDFs
- **OpenAI API** - IA comercial interna

## 🎨 Design

Tema premium dark mode com cores:
- **Preto** (#000000, #0a0a0a, #1a1a1a)
- **Vermelho** (#d90000)
- **Branco** (#ffffff)

Inspirado em: XP Investimentos, BTG, Hubspot

## 📋 Funcionalidades

### ✅ Autenticação
- Login com email e senha via Supabase
- Sistema de permissões por perfil (Admin, Diretor, Gestor, Vendedor, Parceiro)

### ✅ Dashboard
- Vendas do mês
- Vendas previstas
- Meta do mês e anual
- Ticket médio
- Comissão futura
- Ranking de vendedores
- Leads novos
- Taxa de conversão
- Gráficos: funil de vendas, vendas por vendedor, comissão futura, pipeline financeiro 12 meses

### ✅ Pipeline (Kanban)
- 7 etapas: Lead Entrou, Contato Feito, Perfil Levantado, Proposta Enviada, Negociação, Fechamento, Pós-venda
- Arrastar e soltar cards
- Visualização de leads por status
- Ficha completa do cliente

### ✅ Ficha do Cliente
- Informações pessoais (nome, telefone, cidade, renda, profissão)
- Objetivo (imóvel, carro, investimento, quitar dívida)
- Dados financeiros (crédito desejado, entrada, parcela ideal, urgência)
- Probabilidade de fechamento
- Origem do lead
- Observações

### ✅ Guia Método Prospere
- 7 passos com checklist:
  1. Abordagem
  2. Levantamento
  3. Apresentação
  4. Objeções
  5. Valorização
  6. Fechamento
  7. Pós-venda

### ✅ Simulador de Consórcio
- Campos: crédito, prazo, taxa, lance
- Cálculo automático:
  - Parcela mensal
  - Valor total pago
  - Custo efetivo
  - Comissões (vendedor, gestor, empresa)
- Geração de proposta em PDF

### ✅ Módulo de Comissões
- Comissões parceladas, futuras e recebidas
- Gráfico de comissão futura (24 meses)
- Filtros por status
- Tabela detalhada

### ✅ IA Comercial
- Análise de leads com OpenAI
- Chance de fechamento
- Melhor abordagem
- Objeção provável
- Próxima ação recomendada
- Geração de scripts:
  - WhatsApp
  - Ligação telefônica

### ✅ Metas
- Meta mensal e anual
- Acompanhamento de progresso
- Cálculo de meta diária
- Rotina diária:
  - Leads do dia
  - Follow-ups
  - Propostas abertas
  - Tarefas

### ✅ BidCon
- Gestão de cartas contempladas
- Cálculo de lucro e ROI
- Tabela de operações

### ✅ Relatórios Admin
- Ranking de vendedores
- Vendas por produto
- Vendas por canal
- Cancelamentos
- Lucro total
- Comissão total
- Gráficos e visualizações

## 🚀 Instalação

### Pré-requisitos

- Node.js 18+ 
- npm ou yarn
- Conta no Supabase
- Chave da API OpenAI (opcional, para IA)

### Passos

1. **Clone o repositório**
```bash
cd COMERCIALPROSPERE
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure as variáveis de ambiente**

Crie um arquivo `.env.local` na raiz do projeto:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# OpenAI (opcional)
OPENAI_API_KEY=your_openai_api_key

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

4. **Configure o banco de dados**

Execute o SQL do arquivo `lib/supabase/schema.sql` no Supabase SQL Editor para criar todas as tabelas e políticas RLS.

5. **Execute o projeto**
```bash
npm run dev
```

6. **Acesse o sistema**
```
http://localhost:3000
```

## 📁 Estrutura do Projeto

```
prospere-os/
├── app/                    # Páginas Next.js
│   ├── dashboard/         # Dashboard principal
│   ├── pipeline/          # Pipeline Kanban
│   ├── leads/             # Lista de leads
│   ├── simulador/         # Simulador de consórcio
│   ├── comissoes/         # Módulo de comissões
│   ├── metas/             # Metas e rotina diária
│   ├── bidcon/            # Módulo BidCon
│   ├── relatorios/        # Relatórios admin
│   ├── configuracoes/     # Configurações
│   └── login/             # Página de login
├── components/            # Componentes React
│   ├── layout/           # Layout (Sidebar, Header)
│   ├── dashboard/        # Componentes do dashboard
│   └── pipeline/         # Componentes do pipeline
├── lib/                  # Bibliotecas e utilitários
│   ├── supabase/         # Cliente Supabase e tipos
│   ├── openai.ts         # Integração OpenAI
│   ├── simulador.ts      # Lógica do simulador
│   └── utils.ts          # Funções utilitárias
└── public/               # Arquivos estáticos
```

## 🔐 Perfis de Usuário

- **Admin**: Acesso total ao sistema
- **Diretor**: Visão executiva completa
- **Gestor**: Gestão de equipe e vendas
- **Vendedor**: Acesso a leads e vendas próprias
- **Parceiro**: Acesso limitado

## 📊 Banco de Dados

Tabelas principais:
- `users` - Usuários do sistema
- `leads` - Leads e clientes
- `propostas` - Propostas de consórcio
- `vendas` - Vendas realizadas
- `comissoes` - Comissões parceladas
- `metas` - Metas mensais/anuais
- `followups` - Follow-ups agendados
- `cartas` - Cartas BidCon

## 🎯 Objetivo

Escalar a empresa para **R$1 bilhão em vendas** através de:
- Organização de leads
- Aumento de conversão
- Previsão de faturamento
- Controle de comissões
- Escalabilidade da equipe

## 📝 Licença

Proprietário - Prospere Consórcios & BidCon

## 🤝 Suporte

Para dúvidas ou suporte, entre em contato com a equipe de desenvolvimento.

---

**Desenvolvido com ❤️ para Prospere Consórcios & BidCon**
