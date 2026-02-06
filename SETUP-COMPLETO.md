# ✅ Setup Completo do Supabase - PROSPERE OS

## 🎯 O Que Já Foi Feito

✅ Arquivo `.env.local` criado na raiz do projeto
✅ Schema SQL pronto em `lib/supabase/schema.sql`
✅ Sistema configurado para funcionar com ou sem Supabase

## 📝 O Que Você Precisa Fazer Agora

### PASSO 1: Criar Projeto no Supabase (2 minutos)

1. Acesse: **https://supabase.com**
2. Clique em **"Start your project"** ou faça login
3. Clique em **"New Project"**
4. Preencha:
   - **Name**: `prospere-os`
   - **Database Password**: Crie uma senha forte (ANOTE!)
   - **Region**: South America (São Paulo) - mais próximo
   - **Pricing**: Free
5. Clique em **"Create new project"**
6. Aguarde 2-3 minutos

### PASSO 2: Executar o Schema SQL (1 minuto)

1. No Supabase, vá em **SQL Editor** (menu lateral)
2. Clique em **"New query"**
3. **Abra o arquivo** `lib/supabase/schema.sql` deste projeto
4. **Selecione TODO** o conteúdo (Ctrl+A / Cmd+A)
5. **Copie** (Ctrl+C / Cmd+C)
6. **Cole** no SQL Editor do Supabase
7. Clique em **"Run"** ou pressione `Ctrl+Enter` (Windows) / `Cmd+Enter` (Mac)
8. Deve aparecer: ✅ **"Success. No rows returned"**

### PASSO 3: Obter as Chaves de API (1 minuto)

1. No Supabase, vá em **Settings** (⚙️) → **API**
2. Você verá 3 valores importantes:

#### 📋 Copie Estes Valores:

**1. Project URL**
```
https://xxxxxxxxxxxxx.supabase.co
```
→ Copie este valor completo

**2. anon public key**
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```
→ Copie esta chave longa (anon/public)

**3. service_role key**
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```
→ Copie esta chave longa (service_role - SECRET!)

### PASSO 4: Configurar o .env.local (1 minuto)

1. Abra o arquivo `.env.local` na raiz do projeto
2. Substitua os valores:

```env
NEXT_PUBLIC_SUPABASE_URL=https://SEU-PROJETO-AQUI.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=cole-sua-chave-anon-aqui
SUPABASE_SERVICE_ROLE_KEY=cole-sua-chave-service-role-aqui
```

**Exemplo:**
```env
NEXT_PUBLIC_SUPABASE_URL=https://abcdefghijklmnop.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTYzMDAwMDAwMCwiZXhwIjoxOTQ1NTc2MDAwfQ.xxxxxxxxxxxxx
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoic2VydmljZV9yb2xlIiwiaWF0IjoxNjMwMDAwMDAwLCJleHAiOjE5NDU1NzYwMDB9.xxxxxxxxxxxxx
```

3. **Salve o arquivo**

### PASSO 5: Criar Primeiro Usuário (1 minuto)

1. No Supabase, vá em **Authentication** → **Users**
2. Clique em **"Add user"** → **"Create new user"**
3. Preencha:
   - **Email**: `admin@prospere.com.br`
   - **Password**: Crie uma senha (ex: `Prospere2024!`)
4. Clique em **"Create user"**

#### Adicionar na Tabela users

1. Vá em **SQL Editor** novamente
2. Execute este SQL:

```sql
INSERT INTO public.users (id, email, name, role)
SELECT id, email, 'Admin', 'admin'
FROM auth.users
WHERE email = 'admin@prospere.com.br'
ON CONFLICT (id) DO NOTHING;
```

3. Clique em **"Run"**
4. Deve aparecer: ✅ **"Success. 1 row inserted"**

### PASSO 6: Reiniciar o Servidor (30 segundos)

1. No terminal onde o servidor está rodando:
   - Pressione `Ctrl+C` para parar
2. Execute novamente:
   ```bash
   npm run dev
   ```
3. Aguarde a compilação (10-15 segundos)

### PASSO 7: Testar! (30 segundos)

1. Acesse: **http://localhost:3000**
2. Você será redirecionado para `/login`
3. Use as credenciais:
   - **Email**: `admin@prospere.com.br`
   - **Password**: A senha que você criou
4. Clique em **"Entrar"**
5. ✅ **Deve funcionar!**

## ✅ Checklist Final

- [ ] Projeto criado no Supabase
- [ ] SQL executado (schema.sql)
- [ ] Chaves copiadas (URL, anon, service_role)
- [ ] Arquivo .env.local configurado
- [ ] Usuário criado
- [ ] SQL do usuário executado
- [ ] Servidor reiniciado
- [ ] Login funcionando

## 🐛 Problemas?

### Erro: "Invalid API key"
→ Verifique se copiou as chaves corretamente (sem espaços extras)

### Erro: "relation does not exist"
→ O schema SQL não foi executado. Volte ao PASSO 2.

### Erro: "User not found"
→ Execute o SQL do PASSO 5 novamente.

### Erro: "Connection refused"
→ O servidor não está rodando. Execute `npm run dev`.

## 📞 Links Úteis

- **Supabase Dashboard**: https://supabase.com/dashboard
- **Documentação**: https://supabase.com/docs
- **SQL Editor**: No dashboard → SQL Editor

---

**Tempo total: ~5 minutos** ⏱️

**Pronto para usar! 🚀**
