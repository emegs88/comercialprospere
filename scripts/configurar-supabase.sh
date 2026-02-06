#!/bin/bash

echo "🚀 Configuração do Supabase - PROSPERE OS"
echo "=========================================="
echo ""

# Verificar se .env.local existe
if [ -f ".env.local" ]; then
    echo "⚠️  Arquivo .env.local já existe!"
    read -p "Deseja sobrescrever? (s/N): " resposta
    if [ "$resposta" != "s" ] && [ "$resposta" != "S" ]; then
        echo "Operação cancelada."
        exit 0
    fi
fi

echo ""
echo "📝 Preencha as informações do seu projeto Supabase:"
echo ""

read -p "1. Project URL (ex: https://abc123.supabase.co): " SUPABASE_URL
read -p "2. Anon Public Key: " SUPABASE_ANON_KEY
read -p "3. Service Role Key: " SUPABASE_SERVICE_KEY
read -p "4. OpenAI API Key (opcional, pressione Enter para pular): " OPENAI_KEY

echo ""
echo "Criando arquivo .env.local..."

cat > .env.local << EOF
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=${SUPABASE_URL}
NEXT_PUBLIC_SUPABASE_ANON_KEY=${SUPABASE_ANON_KEY}
SUPABASE_SERVICE_ROLE_KEY=${SUPABASE_SERVICE_KEY}

# OpenAI (Opcional)
OPENAI_API_KEY=${OPENAI_KEY:-}

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
EOF

echo "✅ Arquivo .env.local criado com sucesso!"
echo ""
echo "📋 Próximos passos:"
echo "1. Execute o SQL do arquivo lib/supabase/schema.sql no Supabase"
echo "2. Crie um usuário no Supabase Authentication"
echo "3. Reinicie o servidor: npm run dev"
echo ""
echo "📖 Para mais detalhes, consulte: CONFIGURAR-SUPABASE.md"
