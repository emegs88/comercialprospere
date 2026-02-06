export interface SimulacaoInput {
  credito: number
  prazo: number
  taxa: number
  lance?: number
}

export interface SimulacaoResult {
  parcela: number
  valorTotalPago: number
  custoEfetivo: number
  comissaoVendedor: number
  comissaoGestor: number
  comissaoEmpresa: number
}

export function calcularSimulacao(input: SimulacaoInput): SimulacaoResult {
  const { credito, prazo, taxa, lance = 0 } = input

  // Cálculo da parcela (simplificado)
  // Valor financiado = crédito - lance
  const valorFinanciado = credito - lance
  
  // Taxa mensal
  const taxaMensal = taxa / 100 / 12
  
  // Cálculo da parcela (PMT)
  const parcela = valorFinanciado * (taxaMensal * Math.pow(1 + taxaMensal, prazo)) / (Math.pow(1 + taxaMensal, prazo) - 1)
  
  // Valor total pago
  const valorTotalPago = parcela * prazo + lance
  
  // Custo efetivo (aproximado)
  const custoEfetivo = ((valorTotalPago - credito) / credito) * 100
  
  // Comissões (percentuais sobre o crédito)
  const comissaoVendedor = credito * 0.03 // 3%
  const comissaoGestor = credito * 0.01 // 1%
  const comissaoEmpresa = credito * 0.05 // 5%

  return {
    parcela: Math.round(parcela * 100) / 100,
    valorTotalPago: Math.round(valorTotalPago * 100) / 100,
    custoEfetivo: Math.round(custoEfetivo * 100) / 100,
    comissaoVendedor: Math.round(comissaoVendedor * 100) / 100,
    comissaoGestor: Math.round(comissaoGestor * 100) / 100,
    comissaoEmpresa: Math.round(comissaoEmpresa * 100) / 100,
  }
}

export function calcularMetaDiaria(metaMensal: number, diasRestantes: number, vendido: number): number {
  if (diasRestantes <= 0) return 0
  const falta = metaMensal - vendido
  return Math.max(0, falta / diasRestantes)
}
