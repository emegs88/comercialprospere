# 🚀 Guia Completo - Configurar Supabase

## Passo 1: Criar Conta e Projeto no Supabase

1. Acesse: https://supabase.com
2. Clique em **"Start your project"** ou **"Sign Up"**
3. Faça login com GitHub, Google ou email
4. Clique em **"New Project"**
5. Preencha:
   - **Name**: `prospere-os` (ou outro nome)
   - **Database Password**: Crie uma senha forte (ANOTE ELA!)
   - **Region**: Escolha a mais próxima (ex: South America - São Paulo)
   - **Pricing Plan**: Free (para começar)
6. Clique em **"Create new project"**
7. Aguarde 2-3 minutos enquanto o projeto é criado

## Passo 2: Executar o Schema SQL

1. No painel do Supabase, vá em **SQL Editor** (menu lateral esquerdo)
2. Clique em **"New query"**
3. Abra o arquivo `lib/supabase/schema.sql` deste projeto
4. **Copie TODO o conteúdo** do arquivo
5. Cole no editor SQL do Supabase
6. Clique em **"Run"** ou pressione `Ctrl+Enter` (Windows) / `Cmd+Enter` (Mac)
7. Aguarde a execução (deve aparecer "Success. No rows returned")

## Passo 3: Obter as Chaves de API

1. No painel do Supabase, vá em **Settings** (ícone de engrenagem)
2. Clique em **API**
3. Você verá 3 seções importantes:

### Project URL
- Copie o valor de **Project URL**
- Exemplo: `https://abcdefghijklmnop.supabase.co`

### API Keys
- **anon public**: Esta é a chave pública (pode ser exposta no frontend)
- **service_role**: Esta é a chave secreta (NUNCA exponha no frontend!)

4. Anote esses 3 valores:
   - ✅ Project URL
   - ✅ anon public key
   - ✅ service_role key

## Passo 4: Criar Arquivo .env.local

1. Na raiz do projeto (`/Users/prospere/Desktop/COMERCIALPROSPERE`), crie um arquivo chamado `.env.local`
2. Cole o seguinte conteúdo, substituindo pelos seus valores:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://SEU-PROJETO.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anon-aqui
SUPABASE_SERVICE_ROLE_KEY=sua-chave-service-role-aqui

# OpenAI (Opcional - para funcionalidade de IA)
OPENAI_API_KEY=sk-sua-chave-openai-aqui

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

3. **Substitua**:
   - `https://SEU-PROJETO.supabase.co` → Seu Project URL
   - `sua-chave-anon-aqui` → Sua anon public key
   - `sua-chave-service-role-aqui` → Sua service_role key

## Passo 5: Criar Primeiro Usuário

1. No Supabase, vá em **Authentication** → **Users**
2. Clique em **"Add user"** → **"Create new user"**
3. Preencha:
   - **Email**: `admin@prospere.com.br` (ou outro email)
   - **Password**: Crie uma senha (ex: `Prospere2024!`)
4. Clique em **"Create user"**

### Adicionar usuário na tabela users

1. Vá em **SQL Editor** novamente
2. Execute este SQL (substitua o email pelo que você criou):

```sql
-- Inserir usuário na tabela users
INSERT INTO public.users (id, email, name, role)
SELECT id, email, 'Admin', 'admin'
FROM auth.users
WHERE email = 'admin@prospere.com.br'
ON CONFLICT (id) DO NOTHING;
```

## Passo 6: Reiniciar o Servidor

1. No terminal onde o servidor está rodando, pressione `Ctrl+C` para parar
2. Execute novamente:
   ```bash
   npm run dev
   ```
3. Aguarde a compilação
4. Acesse: http://localhost:3000

## Passo 7: Testar Login

1. Acesse: http://localhost:3000
2. Você será redirecionado para `/login`
3. Use as credenciais que criou:
   - **Email**: `admin@prospere.com.br` (ou o que você usou)
   - **Password**: A senha que você definiu
4. Clique em **"Entrar"**
5. Você deve ser redirecionado para o Dashboard!

## ✅ Verificação

Se tudo estiver correto:
- ✅ Login funciona
- ✅ Dashboard carrega
- ✅ Pipeline funciona
- ✅ Dados são salvos no banco

## 🐛 Problemas Comuns

### Erro: "Invalid API key"
- Verifique se copiou as chaves corretamente
- Certifique-se de que não há espaços extras
- Reinicie o servidor após criar o `.env.local`

### Erro: "relation does not exist"
- O schema SQL não foi executado
- Volte ao Passo 2 e execute o SQL completo

### Erro: "User not found"
- O usuário não foi criado na tabela `users`
- Execute o SQL do Passo 5

### Erro: "Connection refused"
- O servidor não está rodando
- Execute `npm run dev` novamente

## 📞 Suporte

Se tiver problemas:
1. Verifique o console do navegador (F12)
2. Verifique os logs do terminal
3. Confirme que todas as variáveis estão no `.env.local`

---

**Pronto! Seu Supabase está configurado! 🎉**
