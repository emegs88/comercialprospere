# 🚀 Configurar Git e GitHub - PROSPERE OS

## ✅ Status Atual

Você já tem conta no GitHub! Agora vamos conectar o projeto.

## 📋 Passo a Passo

### 1. Inicializar Git (se ainda não foi feito)

```bash
cd /Users/prospere/Desktop/COMERCIALPROSPERE
git init
```

### 2. Configurar Git (se ainda não configurou)

```bash
git config user.name "Seu Nome"
git config user.email "seu-email@exemplo.com"
```

### 3. Adicionar Todos os Arquivos

```bash
git add .
```

### 4. Fazer Primeiro Commit

```bash
git commit -m "Initial commit: PROSPERE OS - Sistema Operacional Comercial"
```

### 5. Criar Repositório no GitHub

1. Acesse: https://github.com/new
2. **Repository name**: `prospere-os` (ou outro nome)
3. **Description**: "Sistema Operacional Comercial da Prospere Consórcios e BidCon"
4. Escolha: **Private** (recomendado) ou **Public**
5. **NÃO** marque "Initialize with README" (já temos arquivos)
6. Clique em **"Create repository"**

### 6. Conectar ao GitHub

Após criar o repositório, o GitHub mostrará comandos. Use estes:

```bash
# Adicionar remote (substitua SEU-USUARIO pelo seu username do GitHub)
git remote add origin https://github.com/SEU-USUARIO/prospere-os.git

# Ou se preferir SSH:
git remote add origin git@github.com:SEU-USUARIO/prospere-os.git
```

### 7. Fazer Push

```bash
# Primeiro push
git branch -M main
git push -u origin main
```

## 🔐 Arquivos Protegidos

O arquivo `.gitignore` já está configurado para **NÃO** enviar:
- ✅ `.env.local` (suas chaves secretas)
- ✅ `node_modules/`
- ✅ `.next/`
- ✅ Arquivos temporários

**IMPORTANTE**: Nunca commite o arquivo `.env.local` com suas chaves reais!

## 📝 Comandos Úteis

### Ver status
```bash
git status
```

### Adicionar arquivos
```bash
git add .
# ou arquivo específico:
git add arquivo.ts
```

### Fazer commit
```bash
git commit -m "Descrição da mudança"
```

### Fazer push
```bash
git push
```

### Ver histórico
```bash
git log
```

## 🎯 Estrutura Recomendada de Commits

```
feat: Adiciona nova funcionalidade
fix: Corrige bug
docs: Atualiza documentação
style: Formatação de código
refactor: Refatoração
test: Adiciona testes
chore: Tarefas de manutenção
```

Exemplos:
```bash
git commit -m "feat: Adiciona módulo de comissões"
git commit -m "fix: Corrige erro de autenticação"
git commit -m "docs: Atualiza README com instruções"
```

## 🔄 Workflow Diário

```bash
# 1. Ver o que mudou
git status

# 2. Adicionar mudanças
git add .

# 3. Fazer commit
git commit -m "Descrição clara do que foi feito"

# 4. Enviar para GitHub
git push
```

## 🐛 Problemas Comuns

### Erro: "remote origin already exists"
```bash
# Remover remote existente
git remote remove origin

# Adicionar novamente
git remote add origin https://github.com/SEU-USUARIO/prospere-os.git
```

### Erro: "failed to push"
```bash
# Fazer pull primeiro
git pull origin main --allow-unrelated-histories

# Depois push
git push -u origin main
```

### Erro: "authentication failed"
- Verifique se está logado no GitHub
- Use Personal Access Token se necessário
- Ou configure SSH keys

## 🔑 Personal Access Token (se necessário)

1. GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Generate new token
3. Selecione escopos: `repo`
4. Copie o token
5. Use como senha ao fazer push

## ✅ Checklist

- [ ] Git inicializado
- [ ] Usuário configurado
- [ ] Arquivos adicionados
- [ ] Primeiro commit feito
- [ ] Repositório criado no GitHub
- [ ] Remote adicionado
- [ ] Push realizado com sucesso

---

**Pronto para versionar seu código! 🎉**
