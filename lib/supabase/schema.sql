-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (extends Supabase auth.users)
CREATE TABLE public.users (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('admin', 'diretor', 'gestor', 'vendedor', 'parceiro')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Leads table
CREATE TABLE public.leads (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  nome TEXT NOT NULL,
  telefone TEXT NOT NULL,
  email TEXT,
  cidade TEXT NOT NULL,
  renda DECIMAL(12,2) NOT NULL,
  profissao TEXT NOT NULL,
  objetivo TEXT NOT NULL CHECK (objetivo IN ('imovel', 'carro', 'investimento', 'quitar_divida')),
  credito_desejado DECIMAL(12,2) NOT NULL,
  entrada_disponivel DECIMAL(12,2) NOT NULL,
  parcela_ideal DECIMAL(12,2) NOT NULL,
  urgencia INTEGER CHECK (urgencia >= 1 AND urgencia <= 5),
  probabilidade_fechamento INTEGER CHECK (probabilidade_fechamento >= 0 AND probabilidade_fechamento <= 100),
  origem_lead TEXT,
  observacoes TEXT,
  responsavel_id UUID REFERENCES public.users(id),
  status TEXT NOT NULL DEFAULT 'lead_entrou' CHECK (status IN ('lead_entrou', 'contato_feito', 'perfil_levantado', 'proposta_enviada', 'negociacao', 'fechamento', 'pos_venda')),
  temperatura TEXT DEFAULT 'frio' CHECK (temperatura IN ('quente', 'morno', 'frio')),
  valor_potencial DECIMAL(12,2) NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Propostas table
CREATE TABLE public.propostas (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  lead_id UUID REFERENCES public.leads(id) ON DELETE CASCADE,
  credito DECIMAL(12,2) NOT NULL,
  prazo INTEGER NOT NULL,
  taxa DECIMAL(5,2) NOT NULL,
  lance DECIMAL(12,2) NOT NULL,
  parcela DECIMAL(12,2) NOT NULL,
  valor_total_pago DECIMAL(12,2) NOT NULL,
  custo_efetivo DECIMAL(5,2) NOT NULL,
  comissao_vendedor DECIMAL(12,2) NOT NULL,
  comissao_gestor DECIMAL(12,2) NOT NULL,
  comissao_empresa DECIMAL(12,2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Vendas table
CREATE TABLE public.vendas (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  lead_id UUID REFERENCES public.leads(id) ON DELETE CASCADE,
  proposta_id UUID REFERENCES public.propostas(id),
  vendedor_id UUID REFERENCES public.users(id),
  gestor_id UUID REFERENCES public.users(id),
  valor DECIMAL(12,2) NOT NULL,
  comissao_vendedor DECIMAL(12,2) NOT NULL,
  comissao_gestor DECIMAL(12,2) NOT NULL,
  comissao_empresa DECIMAL(12,2) NOT NULL,
  status TEXT NOT NULL DEFAULT 'pendente' CHECK (status IN ('pendente', 'confirmada', 'cancelada')),
  data_fechamento TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Comissoes table
CREATE TABLE public.comissoes (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  venda_id UUID REFERENCES public.vendas(id) ON DELETE CASCADE,
  vendedor_id UUID REFERENCES public.users(id),
  gestor_id UUID REFERENCES public.users(id),
  valor DECIMAL(12,2) NOT NULL,
  tipo TEXT NOT NULL CHECK (tipo IN ('parcelada', 'futura', 'recebida')),
  parcela_atual INTEGER,
  total_parcelas INTEGER,
  data_vencimento TIMESTAMP WITH TIME ZONE NOT NULL,
  status TEXT NOT NULL DEFAULT 'pendente' CHECK (status IN ('pendente', 'paga', 'cancelada')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Metas table
CREATE TABLE public.metas (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  mes INTEGER NOT NULL CHECK (mes >= 1 AND mes <= 12),
  ano INTEGER NOT NULL,
  valor DECIMAL(12,2) NOT NULL,
  atingido DECIMAL(12,2) NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, mes, ano)
);

-- Followups table
CREATE TABLE public.followups (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  lead_id UUID REFERENCES public.leads(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.users(id),
  tipo TEXT NOT NULL CHECK (tipo IN ('ligacao', 'whatsapp', 'email', 'presencial')),
  data_agendada TIMESTAMP WITH TIME ZONE NOT NULL,
  realizado BOOLEAN DEFAULT FALSE,
  observacoes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Cartas table (BidCon)
CREATE TABLE public.cartas (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  contemplada BOOLEAN NOT NULL DEFAULT FALSE,
  valor_compra DECIMAL(12,2) NOT NULL,
  valor_venda DECIMAL(12,2),
  lucro DECIMAL(12,2),
  roi DECIMAL(5,2),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX idx_leads_responsavel ON public.leads(responsavel_id);
CREATE INDEX idx_leads_status ON public.leads(status);
CREATE INDEX idx_vendas_vendedor ON public.vendas(vendedor_id);
CREATE INDEX idx_comissoes_vendedor ON public.comissoes(vendedor_id);
CREATE INDEX idx_comissoes_data_vencimento ON public.comissoes(data_vencimento);
CREATE INDEX idx_followups_data_agendada ON public.followups(data_agendada);
CREATE INDEX idx_followups_realizado ON public.followups(realizado);

-- Row Level Security (RLS) policies
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.propostas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vendas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.comissoes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.metas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.followups ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cartas ENABLE ROW LEVEL SECURITY;

-- Basic RLS policies (can be customized per role)
CREATE POLICY "Users can view own profile" ON public.users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can view leads assigned to them" ON public.leads
  FOR SELECT USING (
    responsavel_id = auth.uid() OR
    EXISTS (SELECT 1 FROM public.users WHERE id = auth.uid() AND role IN ('admin', 'diretor', 'gestor'))
  );

CREATE POLICY "Users can insert own leads" ON public.leads
  FOR INSERT WITH CHECK (auth.uid() = responsavel_id);

CREATE POLICY "Users can update own leads" ON public.leads
  FOR UPDATE USING (
    responsavel_id = auth.uid() OR
    EXISTS (SELECT 1 FROM public.users WHERE id = auth.uid() AND role IN ('admin', 'diretor', 'gestor'))
  );
