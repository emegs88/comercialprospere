'use client'

import { MainLayout } from '@/components/layout/MainLayout'
import { AlertCircle, CheckCircle, Copy } from 'lucide-react'
import { useState } from 'react'

export default function ConfigSupabasePage() {
  const [copied, setCopied] = useState(false)
  
  const envExample = `# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anon-aqui
SUPABASE_SERVICE_ROLE_KEY=sua-chave-service-role-aqui

# OpenAI (Opcional)
OPENAI_API_KEY=sk-sua-chave-openai-aqui

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000`

  const copyToClipboard = () => {
    navigator.clipboard.writeText(envExample)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const hasConfig = typeof window !== 'undefined' && 
    process.env.NEXT_PUBLIC_SUPABASE_URL && 
    process.env.NEXT_PUBLIC_SUPABASE_URL !== 'https://seu-projeto.supabase.co'

  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Configuração do Supabase</h1>
          <p className="text-gray-400">Configure as variáveis de ambiente para usar o sistema</p>
        </div>

        {hasConfig ? (
          <div className="bg-green-500/10 border border-green-500/50 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle className="w-6 h-6 text-green-400" />
              <h2 className="text-xl font-semibold text-green-400">Supabase Configurado!</h2>
            </div>
            <p className="text-gray-300">As variáveis de ambiente estão configuradas corretamente.</p>
          </div>
        ) : (
          <div className="bg-yellow-500/10 border border-yellow-500/50 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <AlertCircle className="w-6 h-6 text-yellow-400" />
              <h2 className="text-xl font-semibold text-yellow-400">Configuração Necessária</h2>
            </div>
            <p className="text-gray-300 mb-4">
              Para usar o sistema completo, você precisa configurar o Supabase.
            </p>
          </div>
        )}

        <div className="bg-dark-card border border-dark-border rounded-xl p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Passo a Passo</h2>
          
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-medium text-white mb-2">1. Criar projeto no Supabase</h3>
              <p className="text-gray-400 mb-2">
                Acesse <a href="https://supabase.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">supabase.com</a> e crie um novo projeto.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-medium text-white mb-2">2. Executar o SQL</h3>
              <p className="text-gray-400 mb-2">
                No Supabase, vá em <strong>SQL Editor</strong> e execute o conteúdo do arquivo <code className="bg-dark-bg px-2 py-1 rounded">lib/supabase/schema.sql</code>
              </p>
            </div>

            <div>
              <h3 className="text-lg font-medium text-white mb-2">3. Copiar as chaves</h3>
              <p className="text-gray-400 mb-2">
                Vá em <strong>Settings → API</strong> e copie:
              </p>
              <ul className="list-disc list-inside text-gray-400 space-y-1 ml-4">
                <li>Project URL</li>
                <li>anon/public key</li>
                <li>service_role key (secret)</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-medium text-white mb-2">4. Criar arquivo .env.local</h3>
              <p className="text-gray-400 mb-4">
                Na raiz do projeto, crie o arquivo <code className="bg-dark-bg px-2 py-1 rounded">.env.local</code> com o seguinte conteúdo:
              </p>
              
              <div className="relative">
                <div className="absolute top-4 right-4">
                  <button
                    onClick={copyToClipboard}
                    className="flex items-center gap-2 px-3 py-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg transition-colors text-sm"
                  >
                    <Copy className="w-4 h-4" />
                    {copied ? 'Copiado!' : 'Copiar'}
                  </button>
                </div>
                <pre className="bg-dark-bg border border-dark-border rounded-lg p-4 overflow-x-auto text-sm text-gray-300">
                  <code>{envExample}</code>
                </pre>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-medium text-white mb-2">5. Reiniciar o servidor</h3>
              <p className="text-gray-400">
                Após criar o arquivo, reinicie o servidor Next.js (Ctrl+C e depois <code className="bg-dark-bg px-2 py-1 rounded">npm run dev</code>)
              </p>
            </div>
          </div>
        </div>

        <div className="bg-dark-card border border-dark-border rounded-xl p-6">
          <h2 className="text-xl font-semibold text-white mb-4">Nota Importante</h2>
          <p className="text-gray-400">
            O sistema funciona em modo de desenvolvimento sem Supabase, mas com funcionalidades limitadas. 
            Para usar autenticação, banco de dados e todas as funcionalidades, configure o Supabase.
          </p>
        </div>
      </div>
    </MainLayout>
  )
}
