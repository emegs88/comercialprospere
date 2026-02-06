#!/bin/bash

echo "🚀 Configurando Git para PROSPERE OS"
echo "===================================="
echo ""

# Verificar se Git está instalado
if ! command -v git &> /dev/null; then
    echo "❌ Git não está instalado. Instale primeiro: https://git-scm.com"
    exit 1
fi

# Inicializar Git
if [ -d ".git" ]; then
    echo "✅ Git já está inicializado"
else
    echo "📦 Inicializando Git..."
    git init
    echo "✅ Git inicializado"
fi

echo ""
echo "📝 Configuração do Git"
echo "----------------------"

# Verificar configuração atual
CURRENT_NAME=$(git config user.name)
CURRENT_EMAIL=$(git config user.email)

if [ -n "$CURRENT_NAME" ]; then
    echo "Nome atual: $CURRENT_NAME"
fi

if [ -n "$CURRENT_EMAIL" ]; then
    echo "Email atual: $CURRENT_EMAIL"
fi

echo ""
read -p "Deseja configurar/alterar nome e email? (s/N): " config_user

if [ "$config_user" = "s" ] || [ "$config_user" = "S" ]; then
    read -p "Nome completo: " git_name
    read -p "Email: " git_email
    
    git config user.name "$git_name"
    git config user.email "$git_email"
    echo "✅ Configuração salva"
fi

echo ""
echo "📋 Adicionando arquivos..."
git add .

echo ""
echo "📝 Fazendo commit inicial..."
git commit -m "Initial commit: PROSPERE OS - Sistema Operacional Comercial

- Sistema completo de gestão comercial
- Dashboard com métricas e gráficos
- Pipeline Kanban para leads
- Simulador de consórcio
- Módulo de comissões
- IA comercial integrada
- Sistema de metas e relatórios"

echo ""
echo "✅ Commit realizado com sucesso!"
echo ""
echo "🔗 Próximos passos:"
echo "1. Crie um repositório no GitHub: https://github.com/new"
echo "2. Execute estes comandos (substitua SEU-USUARIO):"
echo ""
echo "   git remote add origin https://github.com/SEU-USUARIO/prospere-os.git"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "📖 Para mais detalhes, veja: GIT-SETUP.md"
