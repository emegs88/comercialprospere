# ⚡ Quick Start - Supabase (5 minutos)

## 🎯 Resumo Rápido

1. **Criar projeto**: https://supabase.com → New Project
2. **Executar SQL**: SQL Editor → Colar `lib/supabase/schema.sql` → Run
3. **Copiar chaves**: Settings → API → Copiar URL, anon key, service_role key
4. **Criar .env.local**: Usar o script ou criar manualmente
5. **Criar usuário**: Authentication → Add user
6. **Reiniciar**: `npm run dev`

## 📋 Template .env.local

```env
NEXT_PUBLIC_SUPABASE_URL=https://SEU-PROJETO.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anon
SUPABASE_SERVICE_ROLE_KEY=sua-chave-service-role
OPENAI_API_KEY=sk-sua-chave-openai
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## 🔑 Onde Encontrar as Chaves

1. **Supabase Dashboard** → **Settings** (⚙️) → **API**
2. **Project URL**: Primeira linha
3. **anon public**: Na seção "Project API keys"
4. **service_role**: Na seção "Project API keys" (secret)

## ✅ Checklist

- [ ] Projeto criado no Supabase
- [ ] SQL executado (schema.sql)
- [ ] Arquivo .env.local criado
- [ ] Chaves configuradas
- [ ] Usuário criado
- [ ] Servidor reiniciado
- [ ] Login funcionando

## 🚀 Script Automático

Execute no terminal:
```bash
./scripts/configurar-supabase.sh
```

Ou use a página de configuração:
http://localhost:3000/config-supabase

---

**Precisa de ajuda? Veja CONFIGURAR-SUPABASE.md para guia completo!**
