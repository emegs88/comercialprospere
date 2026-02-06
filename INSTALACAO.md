# 🚀 Guia Rápido de Instalação - PROSPERE OS

## Passo a Passo Completo

### 1. Instalar Dependências

```bash
npm install
```

### 2. Configurar Supabase

1. Acesse [supabase.com](https://supabase.com) e crie uma conta
2. Crie um novo projeto
3. Vá em **SQL Editor** e execute o conteúdo do arquivo `lib/supabase/schema.sql`
4. Vá em **Settings > API** e copie:
   - Project URL
   - anon/public key
   - service_role key (secret)

### 3. Configurar Variáveis de Ambiente

Crie o arquivo `.env.local` na raiz do projeto:

```env
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anon
SUPABASE_SERVICE_ROLE_KEY=sua-chave-service-role
OPENAI_API_KEY=sk-sua-chave-openai
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Criar Primeiro Usuário

No Supabase SQL Editor, execute:

```sql
-- Criar usuário de teste (substitua email e senha)
INSERT INTO auth.users (id, email, encrypted_password, email_confirmed_at, created_at, updated_at)
VALUES (
  gen_random_uuid(),
  'admin@prospere.com.br',
  crypt('senha123', gen_salt('bf')),
  NOW(),
  NOW(),
  NOW()
);

-- Inserir na tabela users
INSERT INTO public.users (id, email, name, role)
SELECT id, email, 'Admin', 'admin'
FROM auth.users
WHERE email = 'admin@prospere.com.br';
```

### 5. Executar o Projeto

```bash
npm run dev
```

### 6. Acessar o Sistema

Abra o navegador em: `http://localhost:3000`

Login:
- Email: `admin@prospere.com.br`
- Senha: `senha123`

## ⚠️ Importante

- A chave da OpenAI é opcional (sistema funciona sem IA)
- Configure as políticas RLS no Supabase conforme necessário
- Ajuste os percentuais de comissão em `lib/simulador.ts` se necessário

## 🐛 Problemas Comuns

### Erro de autenticação
- Verifique se as variáveis de ambiente estão corretas
- Confirme que o schema SQL foi executado

### Erro ao carregar dados
- Verifique as políticas RLS no Supabase
- Confirme que o usuário tem permissões adequadas

### Erro de build
- Execute `npm install` novamente
- Limpe o cache: `rm -rf .next node_modules && npm install`
